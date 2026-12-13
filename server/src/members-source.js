import { readdirSync } from "node:fs";
import { Member } from "./models/Member.js";

// Where the members come from today: one folder per member in the client. The seed and the
// tests both read them through here, so they agree on what counts as a member.
export const MEMBERS_DIR = new URL("../../client/src/members/", import.meta.url);

// Folders starting with "_" (the template) are skipped, as in client/src/data/team.js.
export const listSlugs = (dir = MEMBERS_DIR) =>
  readdirSync(dir, { withFileTypes: true })
    .filter((entry) => entry.isDirectory() && !entry.name.startsWith("_"))
    .map((entry) => entry.name)
    .sort();

// The data exactly as written in member.js: nothing is filled in or normalized.
export const loadMembers = (dir = MEMBERS_DIR) =>
  Promise.all(
    listSlugs(dir).map(async (slug) => ({
      slug,
      data: (await import(new URL(`${slug}/member.js`, dir).href)).default,
    })),
  );

// Checks every member against the Member model. Returns one line per problem, empty when
// all are valid, so a caller can refuse to write anything if the list is not empty.
export async function findProblems(members) {
  const problems = [];
  for (const { slug, data } of members) {
    try {
      await new Member({ slug, ...data }).validate();
    } catch (error) {
      const messages = error.errors ? Object.values(error.errors).map((problem) => problem.message) : [error.message];
      for (const message of messages) problems.push(`[${slug}] ${message}`);
    }
  }
  return problems;
}
