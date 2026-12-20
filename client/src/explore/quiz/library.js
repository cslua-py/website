// Every file in src/explore/quiz/quizzes/ is a quiz; nothing is registered by hand. The file name
// is the quiz's slug. scripts/check-quiz.js validates them before the build.
const FILES = import.meta.glob(["./quizzes/*.js", "!./quizzes/_*.js"], { eager: true });

export const QUIZZES = Object.entries(FILES)
  .map(([path, module]) => ({ slug: path.split("/").pop().replace(/\.js$/, ""), ...module.default }))
  .sort((a, b) => a.slug.localeCompare(b.slug));

export const getQuiz = (slug) => QUIZZES.find((quiz) => quiz.slug === slug);
