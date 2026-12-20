// What a valid quiz file looks like. Used by scripts/check-quiz.js (CI and the build), so it must
// not import anything from the browser or from Vite.
//
// Every file in src/explore/quiz/quizzes/ default-exports:
//   {
//     title, intro,
//     questions: [ { id, question, options: [ { text, points: { <resultId>: 1..5 } } ] } ],
//     results:   [ { id, name, url, description, pros: [..], con } ],
//   }
// The file name (without .js) is the quiz's address: distro.js is /explore/quiz/distro.

export const MIN_QUESTIONS = 3;
export const MAX_QUESTIONS = 15;
export const MIN_RESULTS = 2;
export const MAX_RESULTS = 12;
export const MIN_OPTIONS = 2;
export const MAX_OPTIONS = 5;
export const MIN_PROS = 2;
export const MAX_PROS = 4;
export const MAX_POINTS = 5;

export const SLUG_PATTERN = /^[a-z0-9]+(-[a-z0-9]+)*$/;

const QUIZ_FIELDS = ["title", "intro", "questions", "results"];
const QUESTION_FIELDS = ["id", "question", "options"];
const OPTION_FIELDS = ["text", "points"];
const RESULT_FIELDS = ["id", "name", "url", "description", "pros", "con"];

const isObject = (value) => typeof value === "object" && value !== null && !Array.isArray(value);
const isText = (value, max) => typeof value === "string" && value.trim() !== "" && value.length <= max;

function isHttpsUrl(value) {
  try {
    return new URL(value).protocol === "https:";
  } catch {
    return false;
  }
}

function unknownFields(object, allowed, label) {
  return Object.keys(object)
    .filter((field) => !allowed.includes(field))
    .map((field) => `${label}: campo desconocido "${field}".`);
}

function validateResult(result, label) {
  if (!isObject(result)) return [`${label}: debe ser un objeto.`];
  const problems = unknownFields(result, RESULT_FIELDS, label);
  if (typeof result.id !== "string" || !SLUG_PATTERN.test(result.id)) {
    problems.push(`${label}: "id" debe ser texto en minúsculas con guiones (por ejemplo "linux-mint").`);
  }
  if (!isText(result.name, 40)) problems.push(`${label}: "name" debe ser texto de hasta 40 caracteres.`);
  if (typeof result.url !== "string" || !isHttpsUrl(result.url)) {
    problems.push(`${label}: "url" debe ser la URL completa del sitio oficial, con https://.`);
  }
  if (!isText(result.description, 300)) problems.push(`${label}: "description" debe ser texto de hasta 300 caracteres.`);
  const { pros } = result;
  if (!Array.isArray(pros) || pros.length < MIN_PROS || pros.length > MAX_PROS || !pros.every((pro) => isText(pro, 160))) {
    problems.push(`${label}: "pros" debe tener entre ${MIN_PROS} y ${MAX_PROS} frases de hasta 160 caracteres.`);
  }
  if (!isText(result.con, 200)) {
    problems.push(`${label}: falta "con": una sola cosa en contra, de hasta 200 caracteres.`);
  }
  return problems;
}

function validateQuestion(question, label, resultIds) {
  if (!isObject(question)) return [`${label}: debe ser un objeto.`];
  const problems = unknownFields(question, QUESTION_FIELDS, label);
  if (typeof question.id !== "string" || !SLUG_PATTERN.test(question.id)) {
    problems.push(`${label}: "id" debe ser texto en minúsculas con guiones.`);
  }
  if (!isText(question.question, 200)) problems.push(`${label}: "question" debe ser texto de hasta 200 caracteres.`);
  const { options } = question;
  if (!Array.isArray(options) || options.length < MIN_OPTIONS || options.length > MAX_OPTIONS) {
    problems.push(`${label}: "options" debe tener entre ${MIN_OPTIONS} y ${MAX_OPTIONS} opciones.`);
    return problems;
  }
  options.forEach((option, index) => {
    const where = `${label}, opción ${index + 1}`;
    if (!isObject(option)) return problems.push(`${where}: debe ser un objeto { text, points }.`);
    problems.push(...unknownFields(option, OPTION_FIELDS, where));
    if (!isText(option.text, 120)) problems.push(`${where}: "text" debe ser texto de hasta 120 caracteres.`);
    if (!isObject(option.points)) return problems.push(`${where}: "points" debe ser un objeto { resultado: puntos }.`);
    for (const [resultId, points] of Object.entries(option.points)) {
      if (!resultIds.has(resultId)) problems.push(`${where}: "points" nombra un resultado que no existe ("${resultId}").`);
      if (!Number.isInteger(points) || points < 1 || points > MAX_POINTS) {
        problems.push(`${where}: los puntos de "${resultId}" deben ser un entero de 1 a ${MAX_POINTS}.`);
      }
    }
  });
  return problems;
}

// Returns a list of problems (empty when the file is valid). `file` only labels the messages.
export function validateQuiz(file, data) {
  if (!isObject(data)) return [`${file}: debe exportar por defecto un objeto { title, intro, questions, results }.`];
  const problems = unknownFields(data, QUIZ_FIELDS, file);
  if (!isText(data.title, 60)) problems.push(`${file}: "title" debe ser texto de hasta 60 caracteres.`);
  if (!isText(data.intro, 240)) problems.push(`${file}: "intro" debe ser texto de hasta 240 caracteres.`);

  const { results, questions } = data;
  if (!Array.isArray(results) || results.length < MIN_RESULTS || results.length > MAX_RESULTS) {
    problems.push(`${file}: "results" debe tener entre ${MIN_RESULTS} y ${MAX_RESULTS} resultados.`);
  }
  if (!Array.isArray(questions) || questions.length < MIN_QUESTIONS || questions.length > MAX_QUESTIONS) {
    problems.push(`${file}: "questions" debe tener entre ${MIN_QUESTIONS} y ${MAX_QUESTIONS} preguntas.`);
  }
  if (!Array.isArray(results) || !Array.isArray(questions)) return problems;

  const resultIds = new Set();
  results.forEach((result, index) => {
    const label = `${file}, resultado ${typeof result?.id === "string" ? `"${result.id}"` : `n.º ${index + 1}`}`;
    problems.push(...validateResult(result, label));
    if (typeof result?.id === "string") {
      if (resultIds.has(result.id)) problems.push(`${label}: el id está repetido.`);
      resultIds.add(result.id);
    }
  });

  const questionIds = new Set();
  questions.forEach((question, index) => {
    const label = `${file}, pregunta ${typeof question?.id === "string" ? `"${question.id}"` : `n.º ${index + 1}`}`;
    problems.push(...validateQuestion(question, label, resultIds));
    if (typeof question?.id === "string") {
      if (questionIds.has(question.id)) problems.push(`${label}: el id está repetido.`);
      questionIds.add(question.id);
    }
  });
  return problems;
}
