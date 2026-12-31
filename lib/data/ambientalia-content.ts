// Textos verbatim de la spec de Manuel Parada (2026-12-30) para las dos páginas
// de Experiencia Ambientalia (Ansenuza y Lagos salados), en español e inglés.
// No cambiar ni una palabra sin confirmarlo con Manuel.

export type AmbientaliaLocale = "es" | "en";

export const AMBIENTALIA_PATHS = {
  es: {
    ansenuza: "/programas/ambientalia",
    salineLakes: "/programas/ambientalia/lagos-salados",
  },
  en: {
    ansenuza: "/en/programs/ambientalia",
    salineLakes: "/en/programs/ambientalia/saline-lakes",
  },
} as const;

// A1.6 — Estado de inscripción (configurable desde una sola constante).
// Valores posibles: "before" | "open" | "closed". Default: "before".
export type InscriptionStatus = "before" | "open" | "closed";
export const INSCRIPTION_STATUS: InscriptionStatus = "before";
export const INSCRIPTION_2027_URL = ""; // URL opcional del formulario 2027 (para cuando estado = "open")
export const INSTAGRAM_URL = "https://www.instagram.com/fundacionlideresdeansenuza/";
export const MARINA_EMAIL = "marina@lideresdeansenuza.org";

export interface AmbientaliaActivity {
  title: string;
  body: string;
  em?: { before: string; word: string; after: string };
}

export interface AnsenuzaCopy {
  meta: { title: string; description: string };
  coverCaption: string;
  selector: { ansenuza: string; salineLakes: string };
  pageTitle: string;
  lead: string;
  inscription: {
    before: string;
    open: string;
    closedPrefix: string;
    closedLink: string;
    closedSuffix: string;
  };
  viewProjects: string;
  organizers: string;
  lagoon: { caption: string; title: string; paragraphs: string[] };
  about: {
    title: string;
    paragraphs: string[];
    stats: { value: string; label: string }[];
  };
  activities: { title: string; items: AmbientaliaActivity[] };
  towns: { title: string; text: string; viewAll: string; zoomIn: string; zoomOut: string };
  projects: {
    title: string;
    text: string;
    filters: { all: string; conservacion: string; investigacion: string; emprendimiento: string };
    typeLabels: { conservacion: string; investigacion: string; emprendimiento: string };
    starLabel: string;
  };
  participation: {
    title: string;
    lead: string;
    faqs: { question: string; answer: string }[];
  };
  otherLakes: { title: string; text: string; button: string };
  support: {
    title: string;
    text: string;
    donate: string;
    contact: string;
    contactSubject: string;
    below: string;
  };
  carousel: { previous: string; next: string };
}

export interface SalineLakesCopy {
  meta: { title: string; description: string };
  coverCaption: string;
  selector: { ansenuza: string; salineLakes: string };
  pageTitle: string;
  organizers: string;
  network: { lead: string; text: string };
  phalarope: { title: string; paragraphs: string[]; closing: string; caption: string };
  lakes: {
    title: string;
    text: string;
    coordinatesBy: string;
    viewAll: string;
    zoomIn: string;
    zoomOut: string;
    photoPending: string;
  };
  together: {
    title: string;
    blocks: { caption: string; title: string; text: string }[];
    quote: string;
    quoteBy: string;
  };
  networkPhotos: { title: string; captions: string[] };
  whereItBegan: { title: string; text: string; button: string };
  support: AnsenuzaCopy["support"];
  carousel: { previous: string; next: string };
}

const SUPPORT_ES: AnsenuzaCopy["support"] = {
  title: "Apoyar el programa",
  text: "El programa es gratuito para todos los que participan. Las donaciones ayudan a sostenerlo.",
  donate: "Donar",
  contact: "Contactar a Marina",
  contactSubject: "Consulta sobre Experiencia Ambientalia",
  below: "Marina Castellino, coordinadora del programa. marina@lideresdeansenuza.org",
};

const SUPPORT_EN: AnsenuzaCopy["support"] = {
  title: "Support the program",
  text: "The program is free for everyone who takes part. Donations help sustain it.",
  donate: "Donate",
  contact: "Contact Marina",
  contactSubject: "Question about Experiencia Ambientalia",
  below: "Marina Castellino, Program Coordinator. marina@lideresdeansenuza.org",
};

export const ANSENUZA_COPY: Record<AmbientaliaLocale, AnsenuzaCopy> = {
  es: {
    meta: {
      title: "Experiencia Ambientalia en Ansenuza · Fundación Líderes de Ansenuza",
      description:
        "Programa gratuito de educación ambiental para estudiantes secundarios de la región de Ansenuza, Córdoba.",
    },
    coverCaption: "Observación de aves en la costa de Mar Chiquita, julio de 2026",
    selector: { ansenuza: "Ansenuza", salineLakes: "Lagos salados" },
    pageTitle: "en Ansenuza",
    lead: "Un programa gratuito de educación ambiental para estudiantes secundarios de las localidades que rodean la laguna Mar Chiquita, en Córdoba, Argentina.",
    inscription: {
      before: "La inscripción para la edición 2027 abre en marzo.",
      open: "Inscripción 2027",
      closedPrefix:
        "La inscripción 2027 ya cerró. La próxima edición se anuncia en ",
      closedLink: "las redes",
      closedSuffix: " de la Fundación.",
    },
    viewProjects: "Ver los proyectos",
    organizers: "Organizan",
    lagoon: {
      caption: "Flamencos australes",
      title: "La laguna Mar Chiquita",
      paragraphs: [
        "Mar Chiquita, también llamada Mar de Ansenuza, es la laguna salada más grande de Sudamérica. Está en el noreste de Córdoba y recibe el agua de tres ríos: el Dulce, el Suquía y el Xanaes. No tiene salida al mar: el agua se evapora y la sal queda.",
        "Junto con los Bañados del Río Dulce, reúne el 66 % de las especies de aves migratorias y playeras registradas en la Argentina. También viven ahí las tres especies de flamencos de Sudamérica. Desde 2022, la zona está protegida por el Parque Nacional Ansenuza.",
      ],
    },
    about: {
      title: "Qué es Experiencia Ambientalia",
      paragraphs: [
        "Muchos chicos y chicas crecen al lado de la laguna con pocas oportunidades de conocerla. Experiencia Ambientalia nació en 2021 para cambiar eso.",
        "Durante ocho meses, estudiantes y docentes recorren la región, aprenden sobre el ambiente y llevan adelante un proyecto propio en su comunidad.",
      ],
      stats: [
        { value: "+800", label: "estudiantes y docentes desde 2021" },
        { value: "96", label: "proyectos liderados por jóvenes" },
        { value: "22", label: "localidades de la región" },
      ],
    },
    activities: {
      title: "Las actividades",
      items: [
        {
          title: "Desarrollo de proyectos",
          body: "Cada bandada, como se llama a los equipos, detecta un problema ambiental de su localidad y arma un proyecto para resolverlo, con la ayuda de un docente y de asesores.",
        },
        {
          title: "Salidas de campo",
          body: "Los estudiantes recorren la laguna, el monte y los pueblos de la región para conocer de cerca sus ambientes y sus aves.",
        },
        {
          title: "Actividades internacionales",
          body: "Jóvenes de Ansenuza comparten encuentros virtuales y viajes de intercambio con estudiantes de otros lagos salados de Argentina y Estados Unidos.",
        },
        {
          title: "Actividades comunitarias",
          body: "Las bandadas organizan limpiezas y plantaciones junto a vecinos e instituciones de su localidad.",
        },
        {
          title: "Liderazgo",
          body: "Con mentorías, trabajo en equipo y talleres de comunicación, los estudiantes ganan confianza y herramientas para liderar.",
        },
        {
          title: "Feria de Proyectos",
          body: "Las bandadas presentan su trabajo a la comunidad. Los proyectos destacados reciben premios, como viajes o materiales.",
        },
        {
          title: "Foro de Líderes Ambientales",
          body: "Los participantes más destacados comparten tres días de talleres y charlas con especialistas en Miramar de Ansenuza.",
        },
      ],
    },
    towns: {
      title: "Dónde se realiza",
      text: "El programa llega a 22 localidades alrededor de la laguna.",
      viewAll: "Ver todo",
      zoomIn: "Acercar",
      zoomOut: "Alejar",
    },
    projects: {
      title: "Proyectos de los estudiantes",
      text: "Cada bandada elige una de tres áreas y trabaja con el apoyo de un docente y un asesor especializado.",
      filters: {
        all: "Todos",
        conservacion: "Conservación",
        investigacion: "Investigación",
        emprendimiento: "Emprendimiento sustentable",
      },
      typeLabels: {
        conservacion: "Conservación",
        investigacion: "Investigación",
        emprendimiento: "Emprendimiento sustentable",
      },
      starLabel: "Sin foto",
    },
    participation: {
      title: "Quiénes pueden participar",
      lead: "Participan estudiantes de 4.º a 7.º año de las escuelas secundarias de la región. Los equipos son de 3 a 7 integrantes y tienen al menos un docente a cargo.",
      faqs: [
        {
          question: "¿Tiene algún costo?",
          answer: "No. El programa es gratuito para estudiantes y docentes.",
        },
        {
          question: "¿Cuántos docentes acompañan a cada equipo?",
          answer:
            "Uno como mínimo y dos como máximo. Pueden ser de escuelas distintas.",
        },
        {
          question: "¿Qué pasa si un integrante deja el equipo?",
          answer:
            "El resto sigue adelante. Si queda una sola persona, el programa le busca lugar en otro equipo, o puede terminar el proyecto por su cuenta.",
        },
        {
          question: "¿Los menores necesitan autorización?",
          answer:
            "Sí. Al comienzo de cada edición, las familias completan una autorización general.",
        },
        {
          question: "¿Cómo se obtiene más información?",
          answer:
            "La coordinadora del programa, Marina Castellino, responde consultas en marina@lideresdeansenuza.org.",
        },
      ],
    },
    otherLakes: {
      title: "El programa en otros lagos salados",
      text: "Experiencia Ambientalia también se realiza en otros cinco lagos salados de Argentina y Estados Unidos.",
      button: "Conocer los lagos",
    },
    support: SUPPORT_ES,
    carousel: { previous: "Anterior", next: "Siguiente" },
  },
  en: {
    meta: {
      title: "Experiencia Ambientalia in Ansenuza · Fundación Líderes de Ansenuza",
      description:
        "Free environmental education program for high school students in the Ansenuza region of Córdoba, Argentina.",
    },
    coverCaption: "Birdwatching on the shore of Mar Chiquita, July 2026",
    selector: { ansenuza: "Ansenuza", salineLakes: "Saline Lakes" },
    pageTitle: "in Ansenuza",
    lead: "A free environmental education program for high school students in the towns around Laguna Mar Chiquita, in Córdoba, Argentina.",
    inscription: {
      before: "Applications for the 2027 edition open in March.",
      open: "Apply for 2027",
      closedPrefix:
        "Applications for 2027 are closed. The next edition will be announced on the Foundation’s ",
      closedLink: "social media",
      closedSuffix: ".",
    },
    viewProjects: "View the projects",
    organizers: "Organized by",
    lagoon: {
      caption: "Chilean flamingos",
      title: "Laguna Mar Chiquita",
      paragraphs: [
        "Mar Chiquita, also called Mar de Ansenuza, is the largest saline lake in South America. It lies in northeastern Córdoba and receives water from three rivers: the Dulce, the Suquía and the Xanaes. It has no outlet to the sea: the water evaporates and the salt remains.",
        "Together with the Bañados del Río Dulce wetlands, it is home to 66% of the migratory and shorebird species recorded in Argentina. South America’s three flamingo species also live there. Since 2022, the area has been protected by Ansenuza National Park.",
      ],
    },
    about: {
      title: "What Experiencia Ambientalia is",
      paragraphs: [
        "Many young people grow up beside the lake with few chances to get to know it. Experiencia Ambientalia began in 2021 to change that.",
        "For eight months, students and teachers explore the region, learn about the environment and carry out a project of their own in their community.",
      ],
      stats: [
        { value: "800+", label: "students and teachers since 2021" },
        { value: "96", label: "youth-led projects" },
        { value: "22", label: "towns in the region" },
      ],
    },
    activities: {
      title: "Activities",
      items: [
        {
          title: "Project development",
          body: "Each team, known as a bandada (flock), identifies an environmental problem in its town and creates a project to solve it, with help from a teacher and advisors.",
          em: {
            before: "Each team, known as a ",
            word: "bandada",
            after:
              " (flock), identifies an environmental problem in its town and creates a project to solve it, with help from a teacher and advisors.",
          },
        },
        {
          title: "Field trips",
          body: "Students explore the lake, the woodlands and the towns of the region to see their environments and birds up close.",
        },
        {
          title: "International activities",
          body: "Young people from Ansenuza share virtual meetings and exchange trips with students from other saline lakes in Argentina and the United States.",
        },
        {
          title: "Community activities",
          body: "Teams organize cleanups and tree plantings with neighbors and local institutions.",
        },
        {
          title: "Leadership",
          body: "Through mentoring, teamwork and communication workshops, students gain confidence and tools to lead.",
        },
        {
          title: "Project Fair",
          body: "Teams present their work to the community. Outstanding projects receive prizes such as trips or materials.",
        },
        {
          title: "Environmental Leaders Forum",
          body: "The most outstanding participants spend three days in workshops and talks with specialists in Miramar de Ansenuza.",
        },
      ],
    },
    towns: {
      title: "Where it takes place",
      text: "The program reaches 22 towns around the lake.",
      viewAll: "View all",
      zoomIn: "Zoom in",
      zoomOut: "Zoom out",
    },
    projects: {
      title: "Student projects",
      text: "Each team chooses one of three areas and works with the support of a teacher and a specialist advisor.",
      filters: {
        all: "All",
        conservacion: "Conservation",
        investigacion: "Research",
        emprendimiento: "Sustainable business",
      },
      typeLabels: {
        conservacion: "Conservation",
        investigacion: "Research",
        emprendimiento: "Sustainable business",
      },
      starLabel: "No photo",
    },
    participation: {
      title: "Who can take part",
      lead: "Students in the last years of high school (4th to 7th year) from schools in the region take part. Teams have 3 to 7 members and at least one teacher in charge.",
      faqs: [
        {
          question: "Is there a cost?",
          answer: "No. The program is free for students and teachers.",
        },
        {
          question: "How many teachers support each team?",
          answer:
            "At least one and no more than two. They may be from different schools.",
        },
        {
          question: "What happens if a member leaves the team?",
          answer:
            "The others carry on. If only one person is left, the program finds them a place on another team, or they can finish the project on their own.",
        },
        {
          question: "Do minors need permission?",
          answer:
            "Yes. At the start of each edition, families complete a general permission form.",
        },
        {
          question: "How can more information be obtained?",
          answer:
            "The program coordinator, Marina Castellino, answers questions at marina@lideresdeansenuza.org.",
        },
      ],
    },
    otherLakes: {
      title: "The program at other saline lakes",
      text: "Experiencia Ambientalia also takes place at five other saline lakes in Argentina and the United States.",
      button: "Explore the lakes",
    },
    support: SUPPORT_EN,
    carousel: { previous: "Previous", next: "Next" },
  },
};

export const SALINE_LAKES_COPY: Record<AmbientaliaLocale, SalineLakesCopy> = {
  es: {
    meta: {
      title:
        "Experiencia Ambientalia en los lagos salados de América · Fundación Líderes de Ansenuza",
      description:
        "Una red de educación ambiental que conecta a jóvenes de seis lagos salados de Argentina y Estados Unidos.",
    },
    coverCaption:
      "Jóvenes de Mono Lake, Pozuelos y Mar Chiquita en el intercambio de julio de 2026",
    selector: { ansenuza: "Ansenuza", salineLakes: "Lagos salados" },
    pageTitle: "en los lagos salados de América",
    organizers: "Organizan",
    network: {
      lead: "Experiencia Ambientalia nació en 2021 en la laguna Mar Chiquita, en Argentina. En 2023 llegó a Mono Lake, en Estados Unidos, y desde entonces se sumaron otros cuatro lagos.",
      text: "En cada lugar, una organización o una escuela coordina el programa y lo adapta a su comunidad. Todos comparten el mismo objetivo: que los jóvenes conozcan el lago que tienen cerca y participen en su cuidado.",
    },
    phalarope: {
      title: "El falaropo y los lagos salados",
      paragraphs: [
        "Los lagos salados no son lugares aislados. Son una parte vital de las rutas migratorias que conectan los ecosistemas de América. Cada año, las aves viajan miles de kilómetros y paran en estos lagos para descansar y alimentarse.",
        "Una de esas viajeras es el falaropo común, un ave playera pequeña, conocida por girar sobre sí misma en el agua. Las mismas aves que visitan un lago en Argentina también se ven en Estados Unidos y Canadá.",
      ],
      closing:
        "Por eso, cuidar cada lago es importante para la región y para todo el continente.",
      caption: "Falaropo común",
    },
    lakes: {
      title: "Los seis lagos",
      text: "Tres están en Argentina y tres en Estados Unidos. En cada uno, una organización o una escuela local lleva adelante el programa.",
      coordinatesBy: "Lo coordina",
      viewAll: "Ver todo",
      zoomIn: "Acercar",
      zoomOut: "Alejar",
      photoPending: "Foto pendiente del lago",
    },
    together: {
      title: "Lo que hacen en conjunto",
      blocks: [
        {
          caption: "Limpieza en Laguna de los Pozuelos, 2026",
          title: "Un calendario compartido",
          text: "A lo largo del año, los lagos celebran las mismas fechas ambientales, como el Día de los Humedales, el Día de la Tierra y el Día Mundial de las Aves Migratorias. Algunas actividades son virtuales y otras se hacen en paralelo en cada lugar. Desde 2023 fueron más de 30.",
        },
        {
          caption: "Navegación por Mar Chiquita, intercambio 2026",
          title: "Viajes de intercambio",
          text: "Los estudiantes viajan a conocer otro lago y a los jóvenes que viven ahí. Ya se hicieron cuatro intercambios, con más de 40 estudiantes. En julio de 2026, jóvenes de Mono Lake y de Laguna de los Pozuelos pasaron una semana en Ansenuza.",
        },
      ],
      quote:
        "“Aunque vivamos muy lejos unos de otros, todos queremos cuidar el ambiente”.",
      quoteBy: "Participante de Laguna de los Pozuelos, 2026",
    },
    networkPhotos: {
      title: "La red en fotos",
      captions: [
        "Observación de aves en Mar Chiquita, intercambio 2025",
        "En la costa de Mono Lake, junio de 2026",
        "Limpieza en la región de Ansenuza, 2026",
        "Limpieza del grupo de Mono Lake, 2026",
        "Caminata por el monte, intercambio 2025",
      ],
    },
    whereItBegan: {
      title: "Donde empezó todo",
      text: "En la región de Ansenuza, el programa lleva seis ediciones, con más de 800 participantes, 96 proyectos y 22 localidades.",
      button: "Conocer el programa en Ansenuza",
    },
    support: SUPPORT_ES,
    carousel: { previous: "Anterior", next: "Siguiente" },
  },
  en: {
    meta: {
      title:
        "Experiencia Ambientalia at the Saline Lakes of the Americas · Fundación Líderes de Ansenuza",
      description:
        "An environmental education network connecting young people from six saline lakes in Argentina and the United States.",
    },
    coverCaption:
      "Young people from Mono Lake, Pozuelos and Mar Chiquita at the July 2026 exchange",
    selector: { ansenuza: "Ansenuza", salineLakes: "Saline Lakes" },
    pageTitle: "at the Saline Lakes of the Americas",
    organizers: "Organized by",
    network: {
      lead: "Experiencia Ambientalia began in 2021 at Laguna Mar Chiquita, in Argentina. In 2023 it reached Mono Lake, in the United States, and four more lakes have joined since then.",
      text: "At each site, a local organization or school coordinates the program and adapts it to its community. All share the same goal: for young people to get to know the lake near them and take part in its care.",
    },
    phalarope: {
      title: "The phalarope and the saline lakes",
      paragraphs: [
        "Saline lakes are not isolated places. They are a vital part of the migratory routes that connect ecosystems across the Americas. Every year, birds travel thousands of kilometers and stop at these lakes to rest and feed.",
        "One of these travelers is Wilson’s Phalarope, a small shorebird known for spinning on the water. The same birds that visit a lake in Argentina are also seen in the United States and Canada.",
      ],
      closing:
        "That is why caring for each lake matters to its region and to the whole continent.",
      caption: "Wilson’s Phalarope",
    },
    lakes: {
      title: "The six lakes",
      text: "Three are in Argentina and three in the United States. At each one, a local organization or school runs the program.",
      coordinatesBy: "Coordinated by",
      viewAll: "View all",
      zoomIn: "Zoom in",
      zoomOut: "Zoom out",
      photoPending: "Lake photo pending",
    },
    together: {
      title: "What they do together",
      blocks: [
        {
          caption: "Cleanup at Laguna de los Pozuelos, 2026",
          title: "A shared calendar",
          text: "Throughout the year, the lakes celebrate the same environmental dates, such as World Wetlands Day, Earth Day and World Migratory Bird Day. Some activities are virtual and others take place in parallel at each site. There have been more than 30 since 2023.",
        },
        {
          caption: "Boat trip on Mar Chiquita, 2026 exchange",
          title: "Exchange trips",
          text: "Students travel to visit another lake and meet the young people who live there. There have been four exchanges so far, with more than 40 students. In July 2026, young people from Mono Lake and Laguna de los Pozuelos spent a week in Ansenuza.",
        },
      ],
      quote:
        "“Even though we live very far from one another, we all want to care for the environment.”",
      quoteBy: "Participant from Laguna de Pozuelos, 2026",
    },
    networkPhotos: {
      title: "The network in photos",
      captions: [
        "Birdwatching at Mar Chiquita, 2025 exchange",
        "On the shore of Mono Lake, June 2026",
        "Cleanup in the Ansenuza region, 2026",
        "Cleanup by the Mono Lake group, 2026",
        "Walk through the woodland, 2025 exchange",
      ],
    },
    whereItBegan: {
      title: "Where it all began",
      text: "In the Ansenuza region, the program has completed six editions, with more than 800 participants, 96 projects and 22 towns.",
      button: "Explore the program in Ansenuza",
    },
    support: SUPPORT_EN,
    carousel: { previous: "Previous", next: "Next" },
  },
};
