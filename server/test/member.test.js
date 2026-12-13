import assert from "node:assert/strict";
import { test } from "node:test";
import { loadMembers } from "../src/members-source.js";
import { Member } from "../src/models/Member.js";

const members = await loadMembers();

const isValid = async (slug, data) => {
  try {
    await new Member({ slug, ...data }).validate();
    return true;
  } catch {
    return false;
  }
};

test("there are members to check", () => assert.ok(members.length > 0));

for (const { slug, data } of members) {
  test(`member "${slug}" is valid for the Member model`, async () => {
    assert.equal(await isValid(slug, data), true);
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
