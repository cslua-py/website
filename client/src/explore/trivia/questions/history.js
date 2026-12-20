// One file per category: the site loads every .js file in this folder, nothing is registered by
// hand. `answer` is the position (from 0) of the correct option; the order is shuffled on screen.
// Every question needs a `source` (https) so the fact can be checked. See CONTRIBUTING.md.
export default {
  category: "Historia",
  questions: [
    {
      id: "gnu-inicio",
      question: "¿Quién anunció en 1983 el proyecto GNU, que buscaba escribir un sistema tipo Unix completamente libre?",
      options: ["Linus Torvalds", "Richard Stallman", "Ian Murdock", "Eric Raymond"],
      answer: 1,
      explanation:
        "Richard Stallman publicó el anuncio el 27 de septiembre de 1983. En la práctica, el trabajo recién empezó en enero de 1984.",
      source: "https://www.gnu.org/gnu/initial-announcement.html",
    },
    {
      id: "linux-1991",
      question: "¿En qué año empezó Linus Torvalds, entonces estudiante en Finlandia, el proyecto que se volvería el kernel Linux?",
      options: ["1983", "1991", "1999", "2004"],
      answer: 1,
      explanation: "Linux nació en 1991 como un proyecto personal para crear un nuevo kernel libre.",
      source: "https://en.wikipedia.org/wiki/History_of_Linux",
    },
    {
      id: "open-source-termino",
      question: "¿Quién sugirió el término «open source» en una reunión en Palo Alto, en 1998?",
      options: ["Christine Peterson", "Bruce Perens", "Tim O'Reilly", "Richard Stallman"],
      answer: 0,
      explanation:
        "Se buscaba una etiqueta nueva después de que Netscape liberara el código de su navegador, y «open source» fue sugerida por Christine Peterson.",
      source: "https://opensource.org/history",
    },
    {
      id: "git-origen",
      question: "¿Por qué Linus Torvalds y la comunidad del kernel crearon Git en 2005?",
      options: [
        "Porque BitKeeper, la herramienta que usaban, dejó de ser gratuita",
        "Para reemplazar a un sistema que usaba una empresa de hosting",
        "Porque habían perdido el historial del kernel",
        "Para ganar un concurso de programación",
      ],
      answer: 0,
      explanation:
        "Desde 2002 el kernel usaba BitKeeper, una herramienta propietaria. En 2005 se rompió la relación con la empresa que la desarrollaba y se revocó su uso gratuito, así que la comunidad hizo la suya.",
      source: "https://git-scm.com/book/en/v2/Getting-Started-A-Short-History-of-Git",
    },
    {
      id: "mozilla-netscape",
      question: "¿El código de qué navegador se liberó en 1998 y dio origen al proyecto Mozilla?",
      options: ["Internet Explorer", "Netscape", "Opera", "Safari"],
      answer: 1,
      explanation:
        "El proyecto Mozilla se creó en 1998 con la liberación del código de la suite de Netscape, con la idea de aprovechar el trabajo de miles de programadores en internet.",
      source: "https://www.mozilla.org/en-US/about/history/",
    },
  ],
};
