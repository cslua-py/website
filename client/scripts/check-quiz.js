// Validates every file in src/explore/quiz/quizzes/ (run by `npm run check:quiz`, CI and the build).
// A broken quiz should fail here, with a clear message, instead of reaching the site. Besides the
// shape of the file, it checks that every result can win: answering, in each question, the option
// that gives that result the most points must put it first.
import { readdirSync } from "node:fs";
import path from "node:path";
import { fileURLToPath, pathToFileURL } from "node:url";
import { SLUG_PATTERN, validateQuiz } from "../src/explore/quiz/schema.js";
import { bestPicksFor, rank } from "../src/explore/quiz/score.js";

const QUIZZES_DIR = path.join(path.dirname(fileURLToPath(import.meta.url)), "../src/explore/quiz/quizzes");

const problems = [];

const entries = readdirSync(QUIZZES_DIR, { withFileTypes: true }).filter((entry) => !entry.name.startsWith("_"));
const files = entries.filter((entry) => entry.isFile() && entry.name.endsWith(".js")).map((entry) => entry.name);
for (const entry of entries) {
  if (!files.includes(entry.name)) {
    problems.push(`  quizzes/${entry.name}: solo se aceptan archivos .js con un quiz cada uno.`);
  }
}

let resultsTotal = 0;
for (const file of files) {
  const slug = file.replace(/\.js$/, "");
  if (!SLUG_PATTERN.test(slug)) {
    problems.push(`  quizzes/${file}: el nombre del archivo es la dirección del quiz; usá minúsculas y guiones (por ejemplo "editor-de-texto.js").`);
  }

  let data;
  try {
    ({ default: data } = await import(pathToFileURL(path.join(QUIZZES_DIR, file)).href));
  } catch (error) {
    problems.push(`  quizzes/${file}: tiene un error de sintaxis: ${error.message}`);
    continue;
  }

  const found = validateQuiz(`quizzes/${file}`, data);
  for (const message of found) problems.push(`  ${message}`);
  if (found.length > 0) continue;

  resultsTotal += data.results.length;
  for (const result of data.results) {
    const winner = rank(data, bestPicksFor(data, result.id))[0].result;
    if (winner.id !== result.id) {
      problems.push(
        `  quizzes/${file}, resultado "${result.id}": nadie puede quedar con él (aun eligiendo siempre lo que más puntos le da, gana "${winner.id}"). Revisá los puntos o su lugar en la lista.`,
      );
    }
  }
}

if (files.length === 0) problems.push("  No hay ningún quiz en src/explore/quiz/quizzes/.");

if (problems.length > 0) {
  console.error(`Se encontraron ${problems.length} problema(s) en los quizzes:\n${problems.join("\n")}`);
  process.exit(1);
}
console.log(`Quizzes revisados: ${files.length} (${resultsTotal} resultados), todo en orden.`);
