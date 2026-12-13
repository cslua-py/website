import assert from "node:assert/strict";
import { readdirSync } from "node:fs";
import { test } from "node:test";
import { pathToFileURL } from "node:url";
import { Member } from "../src/models/Member.js";

const MEMBERS_DIR = new URL("../../client/src/members/", import.meta.url);
const slugs = readdirSync(MEMBERS_DIR, { withFileTypes: true })
  .filter((entry) => entry.isDirectory() && !entry.name.startsWith("_"))
  .map((entry) => entry.name);

const load = async (slug) => (await import(pathToFileURL(new URL(`${slug}/member.js`, MEMBERS_DIR).pathname).href)).default;
const isValid = async (slug, data) => {
  try {
    await new Member({ slug, ...data }).validate();
    return true;
  } catch {
    return false;
  }
};

test("there are members to check", () => assert.ok(slugs.length > 0));

for (const slug of slugs) {
  test(`member "${slug}" is valid for the Member model`, async () => {
    assert.equal(await isValid(slug, await load(slug)), true);
  });
}

test("invalid members are rejected", async () => {
  const good = { name: "Ana Gomez", group: "collaborators" };
  assert.equal(await isValid("ana-gomez", good), true);
  assert.equal(await isValid("ana-gomez", { ...good, group: "visitors" }), false);
  assert.equal(await isValid("Ana Gomez", good), false);
  assert.equal(await isValid("ana-gomez", { ...good, links: { github: "http://github.com/ana" } }), false);
  assert.equal(await isValid("ana-gomez", { ...good, links: { twitter: "https://x.com/ana" } }), false);
  assert.equal(await isValid("ana-gomez", { ...good, theme: { "--bogus": "#fff" } }), false);
});
