// One quiz per file; the file name is its address (/explore/quiz/distro). The winner is the result
// with the most points; ties go to the one listed first in `results`. Every result needs 2 to 4
// "pros" and exactly one "con", which is shown with it. See CONTRIBUTING.md.
export default {
  title: "¿Qué distro es para vos?",
  intro:
    "Respondé nueve preguntas y descubrí qué distro de Linux va con tu forma de usar la computadora. Es un juego: no reemplaza probarlas.",
  results: [
    {
      id: "ubuntu",
      name: "Ubuntu",
      url: "https://ubuntu.com",
      description:
        "La distro más conocida: pensada para que instales, uses y no tengas que preocuparte por la parte técnica. Si buscás una respuesta en internet, casi seguro hay una hecha para Ubuntu.",
      pros: [
        "Es la que tiene más guías, foros y respuestas en internet.",
        "Las versiones LTS reciben cinco años de mantenimiento de seguridad.",
        "Funciona de entrada en la mayoría de los equipos y trae un instalador sencillo.",
      ],
      con: "Empuja los paquetes Snap, y el servidor de la tienda de Snap (su backend) no es software libre.",
    },
    {
      id: "linux-mint",
      name: "Linux Mint",
      url: "https://linuxmint.com",
      description:
        "Se apoya en Ubuntu y apuesta por un escritorio clásico, familiar para quien viene de Windows. Está pensada para que todo funcione desde el primer arranque.",
      pros: [
        "Su escritorio Cinnamon resulta familiar si venís de Windows.",
        "Trae soporte multimedia (códecs) listo desde la instalación.",
        "Aprovecha la base y el catálogo de programas de Ubuntu.",
      ],
      con: "Al seguir las versiones LTS de Ubuntu, el software de base no es de lo más reciente.",
    },
    {
      id: "fedora",
      name: "Fedora",
      url: "https://fedoraproject.org",
      description:
        "Combina programas bastante nuevos con un acabado cuidado. La respalda Red Hat, suele adoptar primero las tecnologías nuevas y es una elección habitual para programar.",
      pros: [
        "Trae programas recientes sin ser una rolling release.",
        "Suele adoptar primero las tecnologías nuevas del escritorio Linux, como Wayland y PipeWire.",
        "La respalda Red Hat y tiene una comunidad grande.",
      ],
      con: "Cada versión recibe soporte por poco más de un año, así que hay que actualizar de versión con frecuencia.",
    },
    {
      id: "debian",
      name: "Debian",
      url: "https://www.debian.org",
      description:
        "El clásico sólido: un proyecto de comunidad, enorme y muy respetado, que se toma su tiempo para que todo funcione bien. Es la base de muchas otras distros, entre ellas Ubuntu y Linux Mint.",
      pros: [
        "La versión Stable se prueba a fondo antes de salir, y eso se nota en su estabilidad.",
        "Es un proyecto de comunidad, guiado por un Contrato Social público.",
        "Tiene un catálogo enorme de paquetes y es la base de muchas otras distros.",
      ],
      con: "Prioriza la estabilidad sobre la novedad: en Stable, los programas suelen ser más viejos que en casi cualquier otra distro.",
    },
    {
      id: "opensuse",
      name: "openSUSE",
      url: "https://www.opensuse.org",
      description:
        "Una distro versátil y muy completa, que sirve tanto para el escritorio como para servidores. Tenés dos caminos: Tumbleweed, que se actualiza de forma continua, o Leap, más estable y de versiones fijas.",
      pros: [
        "Podés elegir entre Tumbleweed (siempre al día) y Leap (versiones estables).",
        "Incluye Snapper para tomar capturas del sistema (snapshots) y volver atrás si algo sale mal.",
        "Detrás tiene el Open Build Service, que sirve para construir paquetes de muchas distros.",
      ],
      con: "Es menos popular que Ubuntu, Fedora o Arch, así que hay menos tutoriales y respuestas en foros.",
    },
    {
      id: "arch",
      name: "Arch Linux",
      url: "https://archlinux.org",
      description:
        "La distro del «hacelo vos». Instalás una base mínima y la vas armando pieza por pieza, siempre con las versiones más nuevas. Enseña muchísimo, a cambio de que te hagas cargo del sistema.",
      pros: [
        "Es una rolling release: recibís siempre las versiones más nuevas de los programas.",
        "Armás el sistema con solo lo que querés, sin extras que no pediste.",
        "Su wiki (la ArchWiki) es referencia incluso para quienes usan otras distros.",
      ],
      con: "Una actualización puede romper algo y arreglarlo es tarea tuya: conviene leer las novedades antes de actualizar.",
    },
    {
      id: "garuda",
      name: "Garuda Linux",
      url: "https://garudalinux.org",
      description:
        "Basada en Arch, con todas sus ediciones sobre la misma base: lo que cambia es el entorno de escritorio o el gestor de ventanas. Es muy modular y fácil de adaptar, algo raro en una distro que no es de las más populares.",
      pros: [
        "Hay ediciones con KDE Plasma, GNOME, Cinnamon, Xfce, i3, Hyprland y más: cambiar de entorno es fácil.",
        "Usa Btrfs con snapshots accesibles desde el arranque, para volver atrás si algo falla.",
        "Tiene instalador gráfico y herramientas visuales, aunque debajo sea Arch.",
      ],
      con: "Es un proyecto más joven y mucho más chico que Arch, Fedora o Debian, con menos gente y menos historia detrás.",
    },
    {
      id: "nixos",
      name: "NixOS",
      url: "https://nixos.org",
      description:
        "Una distro distinta a todas: describís el sistema entero en archivos de configuración y NixOS lo construye igual cada vez. Ideal si querés reproducir tu entorno en otra máquina sin repetir pasos a mano.",
      pros: [
        "La configuración es declarativa: todo el sistema se describe en archivos que podés versionar.",
        "Podés volver a una versión anterior del sistema si una actualización sale mal.",
        "Es reproducible: la misma configuración da el mismo sistema en otra máquina.",
      ],
      con: "La curva de aprendizaje es empinada: hay que aprender el lenguaje Nix y una forma de trabajar distinta a la de otras distros.",
    },
    {
      id: "gentoo",
      name: "Gentoo",
      url: "https://www.gentoo.org",
      description:
        "Para quien quiere control total. Gentoo te deja decidir con qué opciones se construye cada programa, y por eso se la conoce como la distro de «compilalo vos mismo». Se aprende un montón de cómo funciona Linux por dentro.",
      pros: [
        "Elegís con qué opciones se compila cada programa (las USE flags).",
        "Su gestor de paquetes, Portage, es muy flexible.",
        "Es una forma excelente de aprender cómo funciona Linux por dentro.",
      ],
      con: "Compilar desde el código fuente consume mucho tiempo y recursos (hay paquetes binarios opcionales para aliviarlo).",
    },
  ],
  questions: [
    {
      id: "experiencia",
      question: "¿Cuánta experiencia tenés con Linux?",
      options: [
        { text: "Recién empiezo", points: { ubuntu: 3, "linux-mint": 3, fedora: 1 } },
        {
          text: "Me defiendo con lo básico",
          points: { ubuntu: 1, "linux-mint": 1, fedora: 2, debian: 1, opensuse: 2, garuda: 2 },
        },
        {
          text: "Ya tengo bastante recorrido",
          points: { debian: 2, opensuse: 1, arch: 1, garuda: 1, nixos: 2, gentoo: 1 },
        },
        { text: "Vivo en la terminal", points: { arch: 2, nixos: 2, gentoo: 3 } },
      ],
    },
    {
      id: "dia-uno",
      question: "¿Cómo querés que sea tu primer día con el sistema?",
      options: [
        {
          text: "Instalar y que todo ande, sin tocar nada",
          points: { ubuntu: 3, "linux-mint": 3, fedora: 2, opensuse: 1, garuda: 1 },
        },
        { text: "Un sistema sólido, sin sorpresas", points: { ubuntu: 1, "linux-mint": 1, debian: 3, opensuse: 2 } },
        {
          text: "Algo cómodo de entrada que después pueda moldear a mi gusto",
          points: { fedora: 1, opensuse: 1, garuda: 3 },
        },
        { text: "Una hoja en blanco: armo todo yo", points: { arch: 3, nixos: 2, gentoo: 3 } },
      ],
    },
    {
      id: "versiones",
      question: "¿Qué pasa con las versiones de los programas?",
      options: [
        {
          text: "Prefiero lo probado, aunque sea más viejo",
          points: { ubuntu: 1, "linux-mint": 2, debian: 3, opensuse: 1 },
        },
        {
          text: "Un equilibrio: novedades cada pocos meses",
          points: { ubuntu: 2, "linux-mint": 1, fedora: 3, opensuse: 2 },
        },
        { text: "Lo más nuevo, siempre", points: { opensuse: 1, arch: 3, garuda: 3, nixos: 1, gentoo: 1 } },
        { text: "Quiero decidir yo cada versión", points: { nixos: 2, gentoo: 3 } },
      ],
    },
    {
      id: "terminal",
      question: "¿Cómo te llevás con la terminal?",
      options: [
        { text: "Prefiero el mouse y las ventanas", points: { ubuntu: 2, "linux-mint": 3, fedora: 1, garuda: 1 } },
        {
          text: "La uso cuando hace falta",
          points: { ubuntu: 1, fedora: 2, debian: 1, opensuse: 1, garuda: 1 },
        },
        {
          text: "Me gusta y la uso seguido",
          points: { fedora: 1, debian: 1, opensuse: 1, arch: 1, garuda: 1, nixos: 1 },
        },
        { text: "Es mi casa", points: { arch: 2, nixos: 2, gentoo: 2 } },
      ],
    },
    {
      id: "escritorio",
      question: "¿Y con el escritorio?",
      options: [
        { text: "Uno familiar, parecido al de Windows", points: { "linux-mint": 3, opensuse: 1, garuda: 1 } },
        { text: "Uno moderno y pulido, que no estorbe", points: { ubuntu: 2, fedora: 3, opensuse: 1 } },
        {
          text: "Quiero poder cambiar de entorno o probar gestores de ventanas sin drama",
          points: { opensuse: 1, arch: 2, garuda: 3, nixos: 1, gentoo: 1 },
        },
        { text: "Uno mínimo, armado a mi medida", points: { debian: 1, arch: 2, nixos: 2, gentoo: 2 } },
      ],
    },
    {
      id: "uso",
      question: "¿Para qué lo vas a usar más?",
      options: [
        { text: "Estudiar y el día a día", points: { ubuntu: 2, "linux-mint": 2, fedora: 1, debian: 1 } },
        { text: "Programar", points: { ubuntu: 1, fedora: 3, debian: 1, opensuse: 2, nixos: 1 } },
        { text: "Servidores o infraestructura", points: { ubuntu: 1, fedora: 1, debian: 3, opensuse: 2 } },
        {
          text: "Experimentar y entender cómo funciona por dentro",
          points: { arch: 2, garuda: 1, nixos: 2, gentoo: 3 },
        },
      ],
    },
    {
      id: "mantenimiento",
      question: "¿Cuánto tiempo querés dedicarle a mantenerlo?",
      options: [
        {
          text: "Ninguno: que se cuide solo",
          points: { ubuntu: 3, "linux-mint": 3, fedora: 1, debian: 2, opensuse: 1 },
        },
        {
          text: "Un ratito de vez en cuando",
          points: { ubuntu: 1, "linux-mint": 1, fedora: 2, opensuse: 2, garuda: 2 },
        },
        { text: "No me molesta dedicarle tiempo", points: { opensuse: 1, arch: 2, garuda: 1, nixos: 2 } },
        { text: "Es parte del hobby", points: { arch: 2, nixos: 2, gentoo: 3 } },
      ],
    },
    {
      id: "actualizacion-rota",
      question: "Si una actualización rompe algo, ¿qué esperás?",
      options: [
        { text: "Que casi nunca pase, aunque tenga que esperar", points: { ubuntu: 2, "linux-mint": 2, debian: 3 } },
        { text: "Poder volver atrás fácil", points: { fedora: 1, opensuse: 3, garuda: 3, nixos: 3 } },
        { text: "Arreglarlo yo: es parte del juego", points: { arch: 3, garuda: 1, gentoo: 2 } },
        { text: "No me importa: reinstalo y sigo", points: { ubuntu: 1, fedora: 1 } },
      ],
    },
    {
      id: "configuracion",
      question: "¿Cómo querés manejar la configuración del sistema?",
      options: [
        { text: "No quiero pensar en eso", points: { ubuntu: 2, "linux-mint": 2, fedora: 1 } },
        {
          text: "Tocar lo justo, con herramientas gráficas",
          points: { "linux-mint": 1, fedora: 1, debian: 1, opensuse: 2, garuda: 2 },
        },
        { text: "Todo en archivos que pueda versionar y repetir", points: { arch: 1, nixos: 4, gentoo: 1 } },
        { text: "Decidir cada pieza del sistema", points: { arch: 3, nixos: 1, gentoo: 3 } },
      ],
    },
  ],
};
