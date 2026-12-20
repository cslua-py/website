import assert from "node:assert/strict";
import { once } from "node:events";
import { test } from "node:test";
import { compareMembers, normalizeMember } from "../../client/src/data/memberSchema.js";
import { createApp } from "../src/app.js";
import { UnavailableError } from "../src/member-store.js";
import { loadMembers } from "../src/members-source.js";

const real = await loadMembers();

// The real members as the database holds them: what member.js says, plus Mongo's own fields.
const docs = real.map(({ slug, data }) => ({
  _id: `id-${slug}`,
  __v: 0,
  createdAt: new Date(),
  updatedAt: new Date(),
  slug,
  ...data,
}));
const expected = real.map(({ slug, data }) => normalizeMember(slug, data)).sort(compareMembers);
const asJson = (value) => JSON.parse(JSON.stringify(value));

const memory = (calls = { get: [] }) => ({
  calls,
  list: async () => [...docs].reverse(),
  get: async (slug) => {
    calls.get.push(slug);
    return docs.find((doc) => doc.slug === slug);
  },
});

// Opens the app on a free port for the length of one test and returns its address.
async function serve(t, store) {
  const server = createApp({ members: store }).listen(0);
  await once(server, "listening");
  t.after(() => {
    server.closeAllConnections();
    server.close();
  });
  return `http://127.0.0.1:${server.address().port}`;
}

test("there are members to serve", () => assert.ok(real.length > 0));

test("GET /api/team lists every member in the order of the site", async (t) => {
  const response = await fetch(`${await serve(t, memory())}/api/team`);
  assert.equal(response.status, 200);
  assert.match(response.headers.get("content-type"), /json/);
  const body = await response.json();
  assert.deepEqual(body, asJson(expected));
  assert.equal(body.length, real.length);
  const groups = body.map((member) => member.group);
  assert.deepEqual(groups, [...groups].sort((a, b) => (a === "coordinators" ? -1 : 1) - (b === "coordinators" ? -1 : 1)));
});

for (const { slug, data } of real) {
  test(`GET /api/team/${slug} returns the public shape, with no photo`, async (t) => {
    const response = await fetch(`${await serve(t, memory())}/api/team/${slug}`);
    assert.equal(response.status, 200);
    const body = await response.json();
    assert.deepEqual(body, asJson(normalizeMember(slug, data)));
    assert.equal(body.photo, null);
  });
}

test("nothing of Mongo's own fields is shown", async (t) => {
  const url = await serve(t, memory());
  const publicKeys = Object.keys(normalizeMember("x", { name: "X", group: "collaborators" }));
  const list = await (await fetch(`${url}/api/team`)).json();
  const one = await (await fetch(`${url}/api/team/${real[0].slug}`)).json();
  for (const member of [...list, one]) {
    for (const key of Object.keys(member)) assert.ok(publicKeys.includes(key), `unexpected key "${key}"`);
    for (const key of ["_id", "__v", "createdAt", "updatedAt"]) assert.ok(!(key in member), `${key} leaked`);
  }
});

test("a member that does not exist is a 404", async (t) => {
  const store = memory();
  const response = await fetch(`${await serve(t, store)}/api/team/nobody`);
  assert.equal(response.status, 404);
  assert.deepEqual(await response.json(), { error: "not_found" });
  assert.deepEqual(store.calls.get, ["nobody"]);
});

test("a slug that cannot exist is refused without asking the store", async (t) => {
  const store = memory();
  const url = await serve(t, store);
  for (const bad of ["A%20B", "..%2Fx", "%7B%22%24ne%22%3A%22%22%7D", "ana_gomez", "-x"]) {
    const response = await fetch(`${url}/api/team/${bad}`);
    assert.equal(response.status, 404, bad);
    assert.deepEqual(await response.json(), { error: "not_found" }, bad);
  }
  assert.deepEqual(store.calls.get, []);
});

test("an unknown API path is a JSON 404", async (t) => {
  const response = await fetch(`${await serve(t, memory())}/api/nope`);
  assert.equal(response.status, 404);
  assert.deepEqual(await response.json(), { error: "not_found" });
});

test("a database that is not connected is a 503", async (t) => {
  const down = {
    list: async () => {
      throw new UnavailableError();
    },
    get: async () => {
      throw new UnavailableError();
    },
  };
  const url = await serve(t, down);
  for (const path of ["/api/team", "/api/team/fede"]) {
    const response = await fetch(url + path);
    assert.equal(response.status, 503, path);
    assert.deepEqual(await response.json(), { error: "unavailable" }, path);
  }
});

test("any other failure is a 500 that tells nothing about the cause", async (t) => {
  t.mock.method(console, "error", () => {});
  const broken = {
    list: async () => {
      throw new Error("secret detail mongodb://user:pass@host");
    },
    get: async () => {
      throw new Error("secret detail mongodb://user:pass@host");
    },
  };
  const url = await serve(t, broken);
  for (const path of ["/api/team", "/api/team/fede"]) {
    const response = await fetch(url + path);
    assert.equal(response.status, 500, path);
    const text = await response.text();
    assert.deepEqual(JSON.parse(text), { error: "server_error" }, path);
    assert.ok(!text.includes("secret"), path);
  }
});

test("/api/health still answers, 503 while there is no database", async (t) => {
  const response = await fetch(`${await serve(t, memory())}/api/health`);
  assert.equal(response.status, 503);
  assert.deepEqual(await response.json(), { ok: false, db: "disconnected" });
});
