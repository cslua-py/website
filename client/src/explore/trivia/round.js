// Builds one round of the trivia: a random sample of the pool, with the options of each question
// in random order. Pure (the randomness is a parameter), so it can be tried without a browser.
import { ROUND_SIZE } from "./schema.js";

// Fisher–Yates on a copy.
export function shuffle(items, random = Math.random) {
  const copy = [...items];
  for (let i = copy.length - 1; i > 0; i--) {
    const j = Math.floor(random() * (i + 1));
    [copy[i], copy[j]] = [copy[j], copy[i]];
  }
  return copy;
}

// `pool` is a list of { category, ...question }. A round has `size` questions (all of the pool
// if it has fewer). `answer` in the result points at the correct option after shuffling.
export function buildRound(pool, size = ROUND_SIZE, random = Math.random) {
  return shuffle(pool, random)
    .slice(0, size)
    .map((question) => {
      const correct = question.options[question.answer];
      const options = shuffle(question.options, random);
      return { ...question, options, answer: options.indexOf(correct) };
    });
}
