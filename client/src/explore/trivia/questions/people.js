export default {
  category: "Personas",
  questions: [
    {
      id: "gkh-rol",
      question: "¿Qué rol cumple Greg Kroah-Hartman dentro del kernel Linux?",
      options: [
        "Mantiene la rama estable (-stable) y varios subsistemas del kernel",
        "Creó el kernel junto con Linus Torvalds",
        "Dirige la Free Software Foundation",
        "Diseñó la mascota Tux",
      ],
      answer: 0,
      explanation:
        "Es uno de los desarrolladores más importantes del kernel. Mantiene la rama -stable, que recibe las correcciones de errores, y subsistemas como USB y el driver core.",
      source: "https://en.wikipedia.org/wiki/Greg_Kroah-Hartman",
    },
    {
      id: "emacs-autor",
      question: "¿Quién empezó a desarrollar GNU Emacs en 1984?",
      options: ["Bram Moolenaar", "Richard Stallman", "Linus Torvalds", "Ken Thompson"],
      answer: 1,
      explanation:
        "Richard Stallman, fundador del Proyecto GNU. Emacs es un editor de texto y también una suite de herramientas libres, y sigue en desarrollo.",
      source: "https://en.wikipedia.org/wiki/GNU_Emacs",
    },
    {
      id: "vim-creador",
      question: "¿Quién creó Vim, el editor inspirado en vi?",
      options: ["Bram Moolenaar", "Bill Joy", "Richard Stallman", "Rob Pike"],
      answer: 0,
      explanation:
        "Bram Moolenaar empezó a trabajar en Vim en 1988, a partir de un clon de vi, y su primera versión pública llegó a principios de los años 90.",
      source: "https://en.wikipedia.org/wiki/Vim_(text_editor)",
    },
    {
      id: "torvalds-git",
      question: "Linus Torvalds creó el kernel Linux. ¿Qué otra herramienta famosa creó?",
      options: ["Git", "Emacs", "GCC", "Vim"],
      answer: 0,
      explanation: "Git, el sistema de control de versiones que hoy usan casi todos los proyectos, libres o no.",
      source: "https://git-scm.com/book/en/v2/Getting-Started-A-Short-History-of-Git",
    },
  ],
};
