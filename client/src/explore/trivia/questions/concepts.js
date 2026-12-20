export default {
  category: "Conceptos",
  questions: [
    {
      id: "cuatro-libertades",
      question: "Según la Free Software Foundation, ¿cuántas libertades esenciales definen al software libre?",
      options: ["Tres", "Cuatro", "Cinco", "Siete"],
      answer: 1,
      explanation:
        "Son cuatro y están numeradas del 0 al 3: ejecutar el programa como quieras, estudiarlo y cambiarlo, redistribuir copias y distribuir tus versiones modificadas.",
      source: "https://www.gnu.org/philosophy/free-sw.html",
    },
    {
      id: "libre-significado",
      question: "En «software libre», ¿qué significa «libre»?",
      options: [
        "Que no cuesta nada",
        "Que respeta la libertad de quienes lo usan",
        "Que no tiene licencia",
        "Que lo escribió una sola persona",
      ],
      answer: 1,
      explanation:
        "Habla de libertad, no de precio: el software libre puede venderse. En inglés se dice «free» como en «free speech», no como en «free beer».",
      source: "https://www.gnu.org/philosophy/free-sw.html",
    },
    {
      id: "copyleft",
      question: "¿Qué exige una licencia con copyleft, como la GPL, a quien distribuye una versión modificada?",
      options: [
        "Que la comparta con las mismas libertades",
        "Que le pague regalías al autor original",
        "Que le cambie el nombre al programa",
        "Que no publique el código",
      ],
      answer: 0,
      explanation:
        "El copyleft usa los derechos de autor al revés: garantiza que las versiones modificadas sigan siendo libres.",
      source: "https://www.gnu.org/licenses/copyleft.html",
    },
    {
      id: "agpl-red",
      question: "¿Qué agrega la AGPL, la licencia de este sitio, respecto de la GPL?",
      options: [
        "Obliga a ofrecer el código a quienes usan el programa por red",
        "Prohíbe el uso comercial",
        "Permite cerrar el código de las versiones modificadas",
        "Solo vale para programas escritos en C",
      ],
      answer: 0,
      explanation:
        "Si modificás un programa y sus usuarios interactúan con él por red, por ejemplo en una página web, tenés que ofrecerles el código fuente. Por eso el pie de este sitio enlaza al repositorio.",
      source: "https://www.gnu.org/licenses/agpl-3.0.html",
    },
    {
      id: "gnu-acronimo",
      question: "¿Qué significa «GNU»?",
      options: ["General Network Utilities", "GNU's Not Unix", "Great New Unix", "Global Nerd Union"],
      answer: 1,
      explanation:
        "Es un acrónimo recursivo: la primera letra es el propio acrónimo. Stallman ya lo usaba en el anuncio del proyecto, en 1983.",
      source: "https://www.gnu.org/gnu/initial-announcement.html",
    },
  ],
};
