import Trivia from "../pages/Trivia.jsx";

// The features under /explore. The hub page lists them and src/pages/routes.js turns each one into
// the route /explore/<slug>, so a new feature is one entry here plus its page. They are app-only:
// they need JavaScript, so the text-mode site (/lite) leaves them out.
export const SECTIONS = [
  {
    slug: "trivia",
    title: "Trivia",
    text: "Preguntas sobre la historia, las distros, las personas y las ideas del software libre. ¿Cuántas acertás?",
    Component: Trivia,
  },
];
