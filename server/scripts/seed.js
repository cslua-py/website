import { isDeepStrictEqual } from "node:util";
import mongoose from "mongoose";
import { MEMBER_FIELDS } from "../../client/src/data/memberSchema.js";
import { Member } from "../src/models/Member.js";
import { findProblems, loadMembers } from "../src/members-source.js";

// Copies client/src/members/*/member.js into the database. The repo is the source of truth
// until Phase 4, so a run overwrites each member by slug and never deletes anything.
// With --dry-run it reads the database and reports, but writes nothing.
const dryRun = process.argv.includes("--dry-run");
// Only the fields a member.js can set; null and missing count the same.
const pick = (doc) => Object.fromEntries(["slug", ...MEMBER_FIELDS].filter((field) => doc[field] != null).map((field) => [field, doc[field]]));
const { MONGODB_URI } = process.env;

if (!MONGODB_URI) {
  console.error("Falta MONGODB_URI. Copiá server/.env.example a server/.env.local y completalo.");
  process.exit(1);
}

const members = await loadMembers();
const problems = await findProblems(members);
if (problems.length > 0) {
  console.error("No se escribió nada: hay integrantes inválidos.");
  for (const problem of problems) console.error(`  ${problem}`);
  process.exit(1);
}

try {
  await mongoose.connect(MONGODB_URI, { serverSelectionTimeoutMS: 10_000 });
} catch (error) {
  // The URI holds the password: keep it out of anything we print.
  console.error(`No se pudo conectar a la base de datos: ${error.message.replaceAll(MONGODB_URI, "***")}`);
  process.exit(1);
}

try {
  const { host, name } = mongoose.connection;
  console.log(`Base de datos "${name}" en ${host}${dryRun ? " (simulacro: no se escribe nada)" : ""}`);

  const counts = { creado: 0, actualizado: 0, "sin cambios": 0 };
  for (const { slug, data } of members) {
    // Compare with what the database holds, so a member that did not change is not rewritten.
    const stored = await Member.findOne({ slug }).lean();
    const status = !stored ? "creado" : isDeepStrictEqual(pick(stored), pick({ slug, ...data })) ? "sin cambios" : "actualizado";
    if (!dryRun && status !== "sin cambios") {
      const member = (await Member.findOne({ slug })) ?? new Member({ slug });
      // A field missing from member.js is set to undefined, which removes it from the document.
      // Not overwrite(): it also tries to set createdAt, which is immutable.
      for (const field of MEMBER_FIELDS) member.set(field, data[field]);
      await member.save();
    }
    counts[status] += 1;
    console.log(`  ${status.padEnd(11)} ${slug}`);
  }
  console.log(`${counts.creado} creados, ${counts.actualizado} actualizados, ${counts["sin cambios"]} sin cambios.`);

  const inRepo = new Set(members.map(({ slug }) => slug));
  const orphans = (await Member.find({}, { slug: 1 }).lean()).map((member) => member.slug).filter((slug) => !inRepo.has(slug));
  if (orphans.length > 0) console.log(`En la base pero no en el repositorio (no se tocan): ${orphans.join(", ")}`);
} finally {
  await mongoose.disconnect();
}
