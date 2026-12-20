export default {
  category: "Distros",
  questions: [
    {
      id: "slackware-antigua",
      question: "¿Cuál de estas distribuciones es la más antigua que todavía se mantiene?",
      options: ["Debian", "Slackware", "Fedora", "Arch Linux"],
      answer: 1,
      explanation:
        "Slackware 1.0 salió el 17 de julio de 1993. Debian la sigue de cerca: su primer lanzamiento es del 16 de agosto de 1993.",
      source: "https://en.wikipedia.org/wiki/Slackware",
    },
    {
      id: "debian-nombre",
      question: "¿De dónde sale el nombre «Debian»?",
      options: [
        "De una ciudad de Alemania",
        "De los nombres de su creador, Ian, y de su novia, Debra",
        "De «DEBugged IAN», un chiste interno",
        "De un tipo de manzana",
      ],
      answer: 1,
      explanation:
        "Ian Murdock lo bautizó juntando su nombre con el de Debra Lynn, entonces su novia y más tarde su esposa.",
      source: "https://en.wikipedia.org/wiki/Ian_Murdock",
    },
    {
      id: "ubuntu-significado",
      question: "En lenguas bantúes como el zulú y el xhosa, ¿qué significa «ubuntu», la palabra que da nombre a la distro?",
      options: ["Humanidad", "Libertad", "Código abierto", "Tierra firme"],
      answer: 0,
      explanation:
        "Describe la creencia en un vínculo universal que conecta a todas las personas. La distribución toma su nombre de esa filosofía.",
      source: "https://en.wikipedia.org/wiki/Ubuntu_philosophy",
    },
    {
      id: "arch-rolling",
      question: "¿Cómo se llama el modelo de Arch Linux, donde no hay versiones numeradas sino actualizaciones continuas?",
      options: ["Release fijo", "Rolling release", "Soporte extendido (LTS)", "Snapshot mensual"],
      answer: 1,
      explanation:
        "En un rolling release instalás una vez y vas actualizando de forma continua, sin reinstalar para saltar de versión.",
      source: "https://wiki.archlinux.org/title/Arch_Linux",
    },
  ],
};
