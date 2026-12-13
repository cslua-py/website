import assert from "node:assert/strict";
import { mkdirSync, mkdtempSync, writeFileSync } from "node:fs";
import { tmpdir } from "node:os";
import { join } from "node:path";
import { test } from "node:test";
import { pathToFileURL } from "node:url";
import { findProblems, listSlugs, loadMembers } from "../src/members-source.js";

// A throwaway members folder: { slug: member data }, plus an empty template folder and a loose file.
function makeMembersDir(members) {
  const root = mkdtempSync(join(tmpdir(), "cslua-members-"));
  writeFileSync(join(root, "package.json"), '{"type":"module"}');
  mkdirSync(join(root, "_template"));
  writeFileSync(join(root, "README.md"), "not a member");
  for (const [slug, data] of Object.entries(members)) {
    mkdirSync(join(root, slug));
    writeFileSync(join(root, slug, "member.js"), `export default ${JSON.stringify(data)};`);
  }
  return pathToFileURL(`${root}/`);
}

const ana = { name: "Ana Gomez", group: "collaborators" };
const luis = { name: "Luis Paz", group: "coordinators", role: "Secretario" };

test("only member folders are listed, sorted, without the template", () => {
  assert.deepEqual(listSlugs(makeMembersDir({ luis, ana })), ["ana", "luis"]);
});

test("members load exactly as written, with no filled-in fields", async () => {
  assert.deepEqual(await loadMembers(makeMembersDir({ ana })), [{ slug: "ana", data: ana }]);
});

test("valid members have no problems", async () => {
  assert.deepEqual(await findProblems(await loadMembers(makeMembersDir({ ana, luis }))), []);
});

test("an invalid member is named in the problems, so the seed writes nothing", async () => {
  const dir = makeMembersDir({ ana, bad: { ...ana, group: "visitors" } });
  const problems = await findProblems(await loadMembers(dir));
  assert.equal(problems.length > 0, true);
  assert.equal(
    problems.every((problem) => problem.startsWith("[bad]")),
    true,
  );
});

test("a field the model does not know is a problem too", async () => {
  const problems = await findProblems([{ slug: "ana", data: { ...ana, photo: "photo.jpg" } }]);
  assert.equal(problems.length > 0, true);
});
