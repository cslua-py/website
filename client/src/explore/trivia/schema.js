// What a valid trivia category file looks like. Used by scripts/check-trivia.js (CI and the
// build), so it must not import anything from the browser or from Vite.
//
// Every file in src/explore/trivia/questions/ default-exports:
//   { category: "Historia", questions: [ { id, question, options, answer, explanation, source } ] }

export const ROUND_SIZE = 10;
export const MIN_OPTIONS = 2;
export const MAX_OPTIONS = 4;

const CATEGORY_FIELDS = ["category", "questions"];
const QUESTION_FIELDS = ["id", "question", "options", "answer", "explanation", "source"];
const ID_PATTERN = /^[a-z0-9]+(-[a-z0-9]+)*$/;

const isText = (value, max) => typeof value === "string" && value.trim() !== "" && value.length <= max;

function isHttpsUrl(value) {
  try {
    return new URL(value).protocol === "https:";
  } catch {
    return false;
  }
}

function validateQuestion(question, label) {
  if (typeof question !== "object" || question === null || Array.isArray(question)) {
    return [`${label}: debe ser un objeto.`];
  }
  const problems = [];
  for (const field of Object.keys(question)) {
    if (!QUESTION_FIELDS.includes(field)) problems.push(`${label}: campo desconocido "${field}".`);
  }
  if (typeof question.id !== "string" || !ID_PATTERN.test(question.id)) {
    problems.push(`${label}: "id" debe ser texto en minúsculas con guiones (por ejemplo "gnu-inicio").`);
  }
  if (!isText(question.question, 200)) problems.push(`${label}: "question" debe ser texto de hasta 200 caracteres.`);

  const { options } = question;
  if (!Array.isArray(options) || options.length < MIN_OPTIONS || options.length > MAX_OPTIONS) {
    problems.push(`${label}: "options" debe tener entre ${MIN_OPTIONS} y ${MAX_OPTIONS} opciones.`);
  } else {
    if (!options.every((option) => isText(option, 120))) {
      problems.push(`${label}: cada opción debe ser texto de hasta 120 caracteres.`);
    } else if (new Set(options.map((option) => option.trim().toLowerCase())).size !== options.length) {
      problems.push(`${label}: hay opciones repetidas.`);
    }
    if (!Number.isInteger(question.answer) || question.answer < 0 || question.answer >= options.length) {
      problems.push(`${label}: "answer" debe ser la posición de la opción correcta (de 0 a ${options.length - 1}).`);
    }
  }

  if (!isText(question.explanation, 400)) problems.push(`${label}: "explanation" debe ser texto de hasta 400 caracteres.`);
  if (typeof question.source !== "string" || !isHttpsUrl(question.source)) {
    problems.push(`${label}: "source" debe ser una URL completa que empiece con https://.`);
  }
  return problems;
}

// Returns a list of problems (empty when the file is valid). `file` only labels the messages.
export function validateTrivia(file, data) {
  if (typeof data !== "object" || data === null || Array.isArray(data)) {
    return [`${file}: debe exportar por defecto un objeto { category, questions }.`];
  }
  const problems = [];
  for (const field of Object.keys(data)) {
    if (!CATEGORY_FIELDS.includes(field)) problems.push(`${file}: campo desconocido "${field}".`);
  }
  if (!isText(data.category, 30)) problems.push(`${file}: "category" debe ser texto de hasta 30 caracteres.`);
  if (!Array.isArray(data.questions) || data.questions.length === 0) {
    problems.push(`${file}: "questions" debe ser una lista con al menos una pregunta.`);
    return problems;
  }
  data.questions.forEach((question, index) => {
    const label = `${file}, pregunta ${typeof question?.id === "string" ? `"${question.id}"` : `n.º ${index + 1}`}`;
    problems.push(...validateQuestion(question, label));
  });
  return problems;
}
