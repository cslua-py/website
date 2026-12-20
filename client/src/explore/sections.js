import Quiz from "../pages/Quiz.jsx";
import QuizPlay from "../pages/QuizPlay.jsx";
import Trivia from "../pages/Trivia.jsx";

// The features under /explore. The hub page lists them and src/pages/routes.js turns each one into
// the route /explore/<slug>, so a new feature is one entry here plus its page. They are app-only:
// they need JavaScript, so the text-mode site (/lite) leaves them out. A section can have more
// routes of its own (`routes`, paths relative to /explore, like "quiz/:quizSlug").
export const SECTIONS = [
  {
    slug: "trivia",
    title: "Trivia",
    text: "Preguntas sobre la historia, las distros, las personas y las ideas del software libre. ¿Cuántas acertás?",
    Component: Trivia,
  },
  {
    slug: "quiz",
    title: "¿Cuál X es para vos?",
    text: "Respondé unas preguntas y descubrí qué distro de Linux va con vos. Más adelante, también editores y lenguajes.",
    Component: Quiz,
    routes: [{ path: "quiz/:quizSlug", Component: QuizPlay }],
  },
];
