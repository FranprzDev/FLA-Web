export interface PlaceSection {
  title: string;
  paragraphs: string[];
  items?: string[];
}

export interface PlaceFact {
  value: string;
  label: string;
}

export interface PlaceLink {
  name: string;
  href: string;
  detail: string;
}

export interface PlaceContent {
  title: string;
  region: string;
  coordinates: string;
  lead: string;
  facts: PlaceFact[];
  sections: PlaceSection[];
  otherPlaces: PlaceLink[];
}

export interface PlaceEntry {
  href: string;
  es: PlaceContent;
  en: PlaceContent;
}

export const PLACES: PlaceEntry[] = [
  {
    href: "/mar-chiquita",
    es: {
      title: "Laguna de Mar Chiquita",
      region: "Mar de Ansenuza, Córdoba, Argentina",
      coordinates: "30.6° S, 62.9° O",
      lead: "Es el lugar donde nació Experiencia Ambientalia en 2021 y hoy reúne a 21 localidades de la región de Ansenuza alrededor del humedal más grande de Argentina.",
      facts: [
        { value: "21", label: "localidades de Ansenuza" },
        { value: "8 meses", label: "dura cada edición" },
        { value: "+700", label: "estudiantes y docentes desde 2021" },
        { value: "62", label: "proyectos comunitarios" },
      ],
      sections: [
        {
          title: "El sitio donde empezó todo",
          paragraphs: [
            "El programa nació en el sitio RHRAP Laguna Mar Chiquita y desde 2021 se lleva adelante todos los años junto a Manomet Conservation Sciences y la Oficina Ejecutiva de la RHRAP. La laguna es el humedal salado más grande de Argentina y el corazón de la región de Ansenuza.",
            "El objetivo es el mismo en cada sitio: que los jóvenes conozcan su ecosistema, entiendan sus amenazas y diseñen proyectos que las mitiguen en su propia comunidad.",
          ],
        },
        {
          title: "Cómo se cursa",
          paragraphs: [
            "Durante 8 meses los participantes recorren un camino de encuentros presenciales, clases virtuales sincrónicas y asincrónicas, visitas de acompañamiento a cada escuela, salidas de campo y desafíos online. El programa es gratuito y de modalidad mixta.",
          ],
          items: [
            "Capacitaciones para docentes, antes y durante el recorrido.",
            "Salidas de campo para observar la biodiversidad del humedal.",
            "Feria de proyectos, donde cada equipo presenta lo que implementó.",
            "Foro de Líderes Ambientales, que cierra el año con talleres y charlas de especialistas.",
          ],
        },
        {
          title: "Quiénes participan",
          paragraphs: [
            "Estudiantes de 4º a 7º año de escuelas secundarias de Miramar de Ansenuza, Balnearia, Marull, La Para, Obispo Trejo, Altos de Chipión, Villa Rosario del Saladillo, Las Arrias, Toro Pujio, La Puerta, Villa Fontana, La Posta, Sebastián Elcano, La Paquita, Morteros, Brinkmann, Seeber, Porteña, Colonia San Pedro, Colonia Vignaud y La Rinconada.",
            "La inscripción se hace en grupos de 3 a 7 estudiantes, con un docente tutor que acompaña el proyecto de principio a fin.",
          ],
        },
        {
          title: "Lo que dejan los proyectos",
          paragraphs: [
            "Desde 2021 pasaron más de 700 estudiantes y docentes y se desarrollaron 62 proyectos comunitarios. Varios trascendieron la escuela: impulsaron ordenanzas municipales de cuidado del ambiente y llegaron a la política pública local y provincial.",
            "En 2022, estudiantes del programa estuvieron en el Senado de la Nación durante la sesión que sancionó la ley del Parque Nacional Ansenuza.",
          ],
        },
      ],
      otherPlaces: [
        {
          name: "Tucumán",
          href: "/tucuman",
          detail: "El sitio nuevo de 2026, con el río Salí y la cuenca Salí-Dulce como ecosistema de trabajo.",
        },
        {
          name: "Mono Lake",
          href: "/mono-lake",
          detail: "El lago salado hermano en California y el intercambio juvenil de 2024.",
        },
      ],
    },
    en: {
      title: "Laguna de Mar Chiquita",
      region: "Mar de Ansenuza, Córdoba, Argentina",
      coordinates: "30.6° S, 62.9° W",
      lead: "This is where Experiencia Ambientalia began in 2021, and today it brings 21 towns of the Ansenuza region together around the largest wetland in Argentina.",
      facts: [
        { value: "21", label: "towns of Ansenuza" },
        { value: "8 months", label: "each edition lasts" },
        { value: "700+", label: "students and teachers since 2021" },
        { value: "62", label: "community projects" },
      ],
      sections: [
        {
          title: "The site where it all started",
          paragraphs: [
            "The program was born at the RHRAP Laguna Mar Chiquita site and since 2021 has run every year together with Manomet Conservation Sciences and the RHRAP Executive Office. The lagoon is the largest salt wetland in Argentina and the heart of the Ansenuza region.",
            "The goal is the same at every site: for young people to know their ecosystem, understand its threats and design projects that address them in their own community.",
          ],
        },
        {
          title: "How it works",
          paragraphs: [
            "For eight months participants move through in-person meetups, synchronous and asynchronous virtual classes, support visits to every school, field trips and online challenges. The program is free and mixes both formats.",
          ],
          items: [
            "Teacher training before and during the journey.",
            "Field trips to observe the wetland's biodiversity.",
            "Project fair, where each team presents what it implemented.",
            "Environmental Leaders Forum, which closes the year with workshops and talks by specialists.",
          ],
        },
        {
          title: "Who takes part",
          paragraphs: [
            "Students in the last four years of secondary school in Miramar de Ansenuza, Balnearia, Marull, La Para, Obispo Trejo, Altos de Chipión, Villa Rosario del Saladillo, Las Arrias, Toro Pujio, La Puerta, Villa Fontana, La Posta, Sebastián Elcano, La Paquita, Morteros, Brinkmann, Seeber, Porteña, Colonia San Pedro, Colonia Vignaud and La Rinconada.",
            "Registration happens in groups of 3 to 7 students, with a teacher tutor who follows the project from start to finish.",
          ],
        },
        {
          title: "What the projects leave behind",
          paragraphs: [
            "Since 2021 more than 700 students and teachers have taken part and 62 community projects have been developed. Several went beyond the school: they pushed municipal environmental ordinances and reached local and provincial public policy.",
            "In 2022, students from the program were in the National Senate during the session that passed the Ansenuza National Park law.",
          ],
        },
      ],
      otherPlaces: [
        {
          name: "Tucumán",
          href: "/tucuman",
          detail: "The new 2026 site, with the Salí river and the Salí-Dulce basin as its working ecosystem.",
        },
        {
          name: "Mono Lake",
          href: "/mono-lake",
          detail: "The sister salt lake in California and the 2024 youth exchange.",
        },
      ],
    },
  },
  {
    href: "/tucuman",
    es: {
      title: "Tucumán",
      region: "San Miguel de Tucumán, río Salí y cuenca Salí-Dulce, Argentina",
      coordinates: "26.8° S, 65.2° O",
      lead: "En 2026 Experiencia Ambientalia abrió un sitio nuevo en San Miguel de Tucumán, con el río Salí y la cuenca Salí-Dulce como ecosistema de trabajo.",
      facts: [
        { value: "2026", label: "primer año en Tucumán" },
        { value: "4", label: "encuentros, de noviembre a marzo" },
        { value: "4º a 7º", label: "año de secundaria" },
        { value: "Gratis", label: "sin costo para participantes" },
      ],
      sections: [
        {
          title: "El río Salí como punto de partida",
          paragraphs: [
            "El Salí atraviesa San Miguel de Tucumán y sigue viaje hacia el sur hasta desembocar en la Laguna Mar Chiquita. El programa en Tucumán arranca ahí: leer el río, reconocer sus amenazas y pensar qué puede hacer cada escuela para cuidarlo.",
            "Ambientalia se lleva adelante en cada sitio con un socio local, y por eso la duración, las actividades y el enfoque cambian. En Tucumán el eje es la cuenca Salí-Dulce, un ecosistema de río en lugar de un humedal salado, con la misma idea que el programa sostiene desde 2021 en Ansenuza.",
          ],
        },
        {
          title: "Cómo se cursa",
          paragraphs: [
            "Son cuatro encuentros entre noviembre y marzo, gratuitos, para estudiantes de 4º a 7º año de escuelas secundarias de San Miguel de Tucumán. Los grupos trabajan sobre la cuenca y cierran el recorrido con un proyecto propio para su comunidad.",
          ],
        },
        {
          title: "Por qué la cuenca Salí-Dulce",
          paragraphs: [
            "La cuenca Salí-Dulce atraviesa varias provincias del norte argentino y desemboca en la Laguna Mar Chiquita. Trabajar en Tucumán conecta a los estudiantes con el mismo sistema hídrico que sostiene a Ansenuza, río arriba.",
            "Esa continuidad es parte de lo que el programa enseña: lo que pasa en el río se siente en el humedal, y lo que se hace en el humedal también se siente en el río.",
          ],
        },
      ],
      otherPlaces: [
        {
          name: "Laguna de Mar Chiquita",
          href: "/mar-chiquita",
          detail: "Donde nació el programa: 21 localidades de Ansenuza y 8 meses de recorrido.",
        },
        {
          name: "Mono Lake",
          href: "/mono-lake",
          detail: "El lago salado hermano en California y el intercambio juvenil de 2024.",
        },
      ],
    },
    en: {
      title: "Tucumán",
      region: "San Miguel de Tucumán, Salí river and Salí-Dulce basin, Argentina",
      coordinates: "26.8° S, 65.2° W",
      lead: "In 2026 Experiencia Ambientalia opened a new site in San Miguel de Tucumán, with the Salí river and the Salí-Dulce basin as its working ecosystem.",
      facts: [
        { value: "2026", label: "first year in Tucumán" },
        { value: "4", label: "meetups, November to March" },
        { value: "4th to 7th", label: "year of secondary school" },
        { value: "Free", label: "no cost for participants" },
      ],
      sections: [
        {
          title: "The Salí river as a starting point",
          paragraphs: [
            "The Salí crosses San Miguel de Tucumán and keeps travelling south until it flows into Laguna Mar Chiquita. The program in Tucumán starts there: read the river, recognise its threats and think about what each school can do to take care of it.",
            "Ambientalia runs at every site with a local partner, which is why length, activities and focus change. In Tucumán the axis is the Salí-Dulce basin, a river ecosystem instead of a salt wetland, with the same idea the program has held since 2021 in Ansenuza.",
          ],
        },
        {
          title: "How it works",
          paragraphs: [
            "There are four free meetups between November and March for students in the last four years of secondary school in San Miguel de Tucumán. Teams work on the basin and close the journey with a project of their own for their community.",
          ],
        },
        {
          title: "Why the Salí-Dulce basin",
          paragraphs: [
            "The Salí-Dulce basin crosses several provinces of northern Argentina and flows into Laguna Mar Chiquita. Working in Tucumán connects students with the same water system that sustains Ansenuza, upstream.",
            "That continuity is part of what the program teaches: what happens in the river is felt in the wetland, and what is done in the wetland is felt in the river too.",
          ],
        },
      ],
      otherPlaces: [
        {
          name: "Laguna de Mar Chiquita",
          href: "/mar-chiquita",
          detail: "Where the program began: 21 towns of Ansenuza and 8 months of journey.",
        },
        {
          name: "Mono Lake",
          href: "/mono-lake",
          detail: "The sister salt lake in California and the 2024 youth exchange.",
        },
      ],
    },
  },
  {
    href: "/mono-lake",
    es: {
      title: "Mono Lake",
      region: "California, Estados Unidos",
      coordinates: "38.0° N, 119.0° O",
      lead: "Mono Lake es el lago salado hermano de la Laguna Mar Chiquita. Allí el programa se lleva adelante con socios locales y en 2024 recibió el primer intercambio juvenil entre los dos lagos.",
      facts: [
        { value: "2024", label: "primer intercambio juvenil" },
        { value: "5 + 1", label: "estudiantes y una docente de viaje" },
        { value: "2", label: "lagos salados hermanos" },
        { value: "4", label: "lagos de EE. UU. con programa" },
      ],
      sections: [
        {
          title: "Un lago salado del otro lado del continente",
          paragraphs: [
            "Mono Lake está en California, al este de la Sierra Nevada, y comparte con Mar Chiquita lo que importa: agua salada sin salida al mar, aves playeras que dependen de él y una comunidad que discute cómo usarlo sin secarlo.",
            "El programa también se implementa en otros lagos de Estados Unidos, el Gran Lago Salado, Walker y Abert, cada uno con un socio local y con su propia duración y actividades. Mono es el más cercano a la experiencia de Ansenuza.",
          ],
        },
        {
          title: "El intercambio de 2024",
          paragraphs: [
            "En 2024, cinco estudiantes y una docente de la región de Mar Chiquita viajaron a California para participar del primer intercambio juvenil entre lagos salados. Fue una experiencia sin precedentes entre dos ecosistemas hermanos: la Laguna Mar Chiquita y el Lago Mono.",
            "Durante el intercambio los participantes conocieron el lago, se encontraron con jóvenes del programa en Estados Unidos y compartieron los proyectos que cada grupo desarrolló en su comunidad.",
          ],
        },
        {
          title: "Por qué importa la conexión",
          paragraphs: [
            "Mar Chiquita y Mono Lake están unidos por las aves playeras migratorias, como el falaropo, que van y vienen entre ambos hemisferios. Lo que pasa en un lago se siente en el otro.",
            "El intercambio pone a los estudiantes frente a jóvenes que viven los mismos problemas ambientales a miles de kilómetros de distancia, y les muestra que su trabajo local forma parte de algo más grande.",
          ],
        },
      ],
      otherPlaces: [
        {
          name: "Laguna de Mar Chiquita",
          href: "/mar-chiquita",
          detail: "Donde nació el programa: 21 localidades de Ansenuza y 8 meses de recorrido.",
        },
        {
          name: "Tucumán",
          href: "/tucuman",
          detail: "El sitio nuevo de 2026, con el río Salí y la cuenca Salí-Dulce como ecosistema de trabajo.",
        },
      ],
    },
    en: {
      title: "Mono Lake",
      region: "California, United States",
      coordinates: "38.0° N, 119.0° W",
      lead: "Mono Lake is the sister salt lake of Laguna Mar Chiquita. The program runs there with local partners and in 2024 hosted the first youth exchange between the two lakes.",
      facts: [
        { value: "2024", label: "first youth exchange" },
        { value: "5 + 1", label: "students and a teacher travelling" },
        { value: "2", label: "sister salt lakes" },
        { value: "4", label: "US lakes with the program" },
      ],
      sections: [
        {
          title: "A salt lake on the other side of the continent",
          paragraphs: [
            "Mono Lake sits in California, east of the Sierra Nevada, and shares with Mar Chiquita what matters: salt water with no outlet to the sea, shorebirds that depend on it and a community debating how to use it without draining it.",
            "The program also runs at other lakes in the United States, the Great Salt Lake, Walker and Abert, each with a local partner and its own length and activities. Mono is the closest to the Ansenuza experience.",
          ],
        },
        {
          title: "The 2024 exchange",
          paragraphs: [
            "In 2024, five students and a teacher from the Mar Chiquita region travelled to California for the first youth exchange between salt lakes. It was an unprecedented experience between two sister ecosystems: Laguna Mar Chiquita and Mono Lake.",
            "During the exchange participants got to know the lake, met young people from the program in the United States and shared the projects each group had developed in its community.",
          ],
        },
        {
          title: "Why the connection matters",
          paragraphs: [
            "Mar Chiquita and Mono Lake are linked by migratory shorebirds such as the phalarope, which travel back and forth between both hemispheres. What happens in one lake is felt in the other.",
            "The exchange puts students in front of young people living through the same environmental problems thousands of kilometres away, and shows them that their local work is part of something larger.",
          ],
        },
      ],
      otherPlaces: [
        {
          name: "Laguna de Mar Chiquita",
          href: "/mar-chiquita",
          detail: "Where the program began: 21 towns of Ansenuza and 8 months of journey.",
        },
        {
          name: "Tucumán",
          href: "/tucuman",
          detail: "The new 2026 site, with the Salí river and the Salí-Dulce basin as its working ecosystem.",
        },
      ],
    },
  },
];

export function getPlace(href: string): PlaceEntry | undefined {
  return PLACES.find((place) => place.href === href);
}
