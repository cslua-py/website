// Validates every file in src/explore/trivia/questions/ (run by `npm run check:trivia`, CI and the
// build). A broken question should fail here, with a clear message, instead of reaching the site.
import { readdirSync } from "node:fs";
import path from "node:path";
import { fileURLToPath, pathToFileURL } from "node:url";
import { validateTrivia } from "../src/explore/trivia/schema.js";

const QUESTIONS_DIR = path.join(path.dirname(fileURLToPath(import.meta.url)), "../src/explore/trivia/questions");

const problems = [];
const seenIds = new Map();
let total = 0;

const entries = readdirSync(QUESTIONS_DIR, { withFileTypes: true }).filter((entry) => !entry.name.startsWith("_"));
const files = entries.filter((entry) => entry.isFile() && entry.name.endsWith(".js")).map((entry) => entry.name);
for (const entry of entries) {
  if (!files.includes(entry.name)) {
    problems.push(`  questions/${entry.name}: solo se aceptan archivos .js con una categoría cada uno.`);
  }
}

for (const file of files) {
  let data;
  try {
    ({ default: data } = await import(pathToFileURL(path.join(QUESTIONS_DIR, file)).href));
  } catch (error) {
    problems.push(`  questions/${file}: tiene un error de sintaxis: ${error.message}`);
    continue;
  }
  for (const message of validateTrivia(`questions/${file}`, data)) problems.push(`  ${message}`);
  for (const question of Array.isArray(data?.questions) ? data.questions : []) {
    total++;
    if (typeof question?.id !== "string") continue;
    if (seenIds.has(question.id)) {
      problems.push(`  questions/${file}: el id "${question.id}" ya existe en ${seenIds.get(question.id)}.`);
    } else {
      seenIds.set(question.id, file);
    }
  }
}

if (files.length === 0) problems.push("  No hay ninguna categoría en src/explore/trivia/questions/.");

if (problems.length > 0) {
  console.error(`Se encontraron ${problems.length} problema(s) en la trivia:\n${problems.join("\n")}`);
  process.exit(1);
}
console.log(`Trivia revisada: ${total} preguntas en ${files.length} categorías, todo en orden.`);
