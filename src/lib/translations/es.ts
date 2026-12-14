/**
 * Spanish versions of content that is written in English in `content.ts`.
 * Keys are explained in `localized-content.ts`.
 */
import { gallery } from "@/lib/content";
import type { ContentOverlay } from "@/lib/localized-content";

/** Original paragraphs of a gallery entry from `from` on (used to reuse reference lists as-is). */
const originalBody = (slug: string, from: number) =>
  gallery.find((g) => g.slug === slug)?.body.slice(from) ?? [];

export const es: ContentOverlay = {
  profile: {
    role: "Licenciatura en Ciencias de la Computación e investigadora en IA explicable",
    location: "Ciudad de México, México",
    blurb:
      "Mis intereses académicos se centran en la teoría de la computación, la filosofía de la ciencia y en combinar distintas herramientas matemáticas para lograr modelos de aprendizaje automático más confiables. También tengo experiencia en DevOps, cómputo en la nube y flujos de trabajo con agentes de IA. Me apasiona construir comunidades, ser mentora de estudiantes y ayudar a otras personas a crecer.",
  },

  projects: {
    renaissance: {
      category: "IA / Startup",
      description:
        "Cofundé y fui CTO de un pequeño estudio que diseñaba flujos de trabajo con agentes de IA sobre OpenAI, Claude y DeepSeek. Vendimos y entregamos propuestas de automatización para empresas, incluidos bots de atención al cliente integrados con CRM.",
      tags: ["OpenAI", "Claude", "DeepSeek", "Flujos de agentes"],
    },
    "gnn-adhd-diagnosis": {
      title: "GNN para el diagnóstico de TDAH en mujeres",
      category: "Investigación / Aprendizaje automático",
      description:
        "Desarrollado en el Geometric Intelligence Workshop (Instituto de Matemáticas, UNAM, con UC Santa Barbara). Construí una red neuronal de grafos para explorar cómo las propiedades geométricas de Geomstats mejoran los modelos de diagnóstico con pocos datos. Ganamos el 1.er lugar del hackatón.",
      tags: ["Redes neuronales de grafos", "Geomstats", "Python", "Investigación"],
    },
    "one-connection": {
      category: "Aplicación web / Automatización",
      description:
        "Automaticé un sistema de recursos humanos para una empresa de call center, alojado como aplicación web en AWS. Incluía modelos predictivos que recomiendan el canal de comunicación y el día de cobranza más efectivos según las respuestas de cada usuario.",
      tags: ["AWS", "Automatización", "Modelos predictivos"],
    },
    doors: {
      category: "Comunidad",
      description:
        "Fundé una organización estudiantil que conecta a estudiantes con oportunidades académicas y profesionales en ciencia, arte, tecnología y diseño.",
      tags: ["Comunidad", "Educación"],
    },
    "impulsa-tu-futuro": {
      category: "Ingeniería de software",
      description:
        "Plataforma web full-stack para compartir y dar seguimiento a convocatorias de prácticas, becas y hackatones, con recomendaciones personalizadas, perfiles de usuario, notificaciones y herramientas colaborativas.",
    },
    "geometric-figure-identifier": {
      title: "Identificador de figuras geométricas",
      category: "Geometría computacional",
      description:
        "Herramienta de procesamiento de imágenes que identifica figuras geométricas en imágenes con fondo blanco mediante detección de contornos y cálculo de centroides, con algoritmos basados en distancias para contar vértices y clasificar las figuras.",
    },
  },

  experience: {
    "Grupo Salinas (Elektra)|AI Consultant": {
      role: "Consultora de IA",
      location: "Ciudad de México",
      description:
        "Desarrolladora líder de la Radiografía de Inventario, un tablero ejecutivo con agentes de IA para los KPI de retail de Elektra: inventario por estatus y ubicación, ciclo de vida del producto (Pre-LD, LD, Descontinuado), reservas, alertas y recomendaciones de descuento. Construí el pipeline semanal de datos (Python, DuckDB) sobre 6 GB de exportaciones de Tableau, un asistente con LLM con 20 herramientas SQL parametrizadas y un motor de recomendaciones basado en reglas; desplegado en Cloudflare Workers con CI en GitHub Actions.",
      stack: ["Python", "DuckDB", "Agentes LLM", "OpenAI", "Cloudflare Workers", "GitHub Actions"],
    },
    "Grupo Neoma|AI Consultant": {
      role: "Consultora de IA",
      location: "Ciudad de México",
      description:
        "Diseñé y lideré el desarrollo de flujos de trabajo con agentes de IA para automatizar procesos de negocio, integrando varios proveedores de LLM (OpenAI, Claude, DeepSeek). Entregué flujos operativos automatizados de punta a punta para cinco empresas cliente y lideré el diseño y la entrega de un sistema de admisión y emparejamiento de clientes con IA para una consultora educativa, con una arquitectura de datos híbrida centrada en la privacidad y un agente de emparejamiento con IA. Construí y vendí un sistema de automatización de propuestas comerciales, un bot de atención al cliente integrado con CRM y un sistema de generación de presentaciones y propuestas.",
      stack: ["OpenAI", "Claude", "DeepSeek", "Airtable", "Zoho Projects", "Gamma", "Integraciones con CRM"],
    },
    "Philosophy of Computing Research Group, UNAM Institute of Philosophical Research|Research Member": {
      role: "Integrante de investigación",
      org: "Grupo de Investigación en Filosofía de la Computación, Instituto de Investigaciones Filosóficas de la UNAM",
      location: "Ciudad de México",
      description:
        "Investigación sobre ética de la IA, modelos de explicabilidad, crítica computacional y marcos tecnológicos alternativos. Colaboro en la organización del 1.er Congreso Internacional de Filosofía de la Computación en la UNAM (octubre de 2025).",
      stack: ["Ética de la IA", "Explicabilidad", "Crítica computacional"],
    },
    "Teradata|Software Quality & AI Engineer": {
      role: "Ingeniera de calidad de software e IA",
      location: "Remoto",
      description:
        "Construí desde cero un agente de pruebas de interfaz de punta a punta con LangChain, razonamiento basado en LLM y agentes de Playwright. Modelé y construí desde la base una suite de pruebas completa para una plataforma de AI Studio.",
      stack: ["LangChain", "Agentes LLM", "Playwright", "Automatización de pruebas"],
    },
    "Universidad Nacional Autónoma de México (UNAM)|Teaching Assistant": {
      role: "Ayudante de profesor",
      location: "Ciudad de México",
      description:
        "Apoyé al profesor Enrique Francisco Soto Astorga en Teoría de la Computación, un curso fundamental sobre lenguajes formales, modelos de cómputo y la jerarquía de la computación, desde los autómatas finitos hasta las máquinas de Turing. Impartí dos sesiones semanales de ayudantía para 38 estudiantes de licenciatura.",
      stack: ["Teoría de la Computación", "Docencia"],
    },
    "Teradata|DevOps Engineering Intern": {
      role: "Becaria de ingeniería DevOps",
      location: "Remoto",
      description:
        "Migré pipelines de CI/CD de GitLab a GitHub Actions y desarrollé más de 300 pruebas automatizadas para el SQL Editor con WebDriverIO, Docker, Kubernetes y Jenkins, siguiendo metodologías Agile, Scrum, Kanban y cascada.",
    },
    "One Connection|Web Developer": {
      role: "Desarrolladora web",
      location: "Ciudad de México",
      description:
        "Automaticé un sistema de recursos humanos para una empresa de call center en una aplicación web alojada en AWS, con modelos de predicción del canal de comunicación y el día de cobranza más efectivos.",
      stack: ["AWS", "Automatización", "Modelos predictivos"],
    },
    "Pu++ Competitive Programming Club, Facultad de Ciencias, UNAM|Organizer & Instructor": {
      role: "Organizadora e instructora",
      org: "Club de Programación Competitiva Pu++, Facultad de Ciencias, UNAM",
      location: "Ciudad de México",
      description:
        "Enseñé introducción a la programación y resolución algorítmica de problemas, y ayudé a integrar a más de 5 equipos nuevos al Gran Premio del ICPC.",
      stack: ["Algoritmos", "Docencia", "ICPC"],
    },
    "Morelos State Mathematics Olympiad Team|Coach & Tutor": {
      role: "Entrenadora y tutora",
      org: "Equipo de la Olimpiada de Matemáticas del Estado de Morelos",
      location: "Morelos, México",
      description:
        "Entrené a niñas y niños que representan a Morelos, Oaxaca y Guerrero en competencias nacionales de matemáticas. Di clases a más de 100 estudiantes, ayudé a 4 a llegar a la selección mexicana para la IMC y organicé eventos para recaudar fondos para los viajes y el hospedaje del equipo.",
      stack: ["Mentoría", "Matemáticas", "Entrenamiento para competencias"],
    },
  },

  skillGroups: {
    "Machine Learning & AI": {
      area: "Aprendizaje automático e IA",
      items: ["Redes neuronales de grafos", "Aprendizaje profundo topológico", "IA explicable", "Geomstats"],
    },
    "Theory & Research": {
      area: "Teoría e investigación",
      items: ["Teoría de la Computación", "Filosofía de la tecnología", "Algoritmos", "Estructuras de datos"],
    },
    "Cloud & DevOps": {
      area: "Nube y DevOps",
    },
    "Languages & Methodologies": {
      area: "Lenguajes y metodologías",
    },
  },

  languages: {
    Spanish: { name: "Español", level: "Nativo" },
    English: { name: "Inglés", level: "B2 — Intermedio alto" },
    German: { name: "Alemán", level: "A2 — Básico" },
  },

  education: {
    "B.Sc. Computer Science (in progress, thesis stage)": {
      title: "Licenciatura en Ciencias de la Computación (en curso, etapa de tesis)",
    },
  },

  gallery: {
    "icpc-world-finals": {
      alt: "Laura Dimayuga en la Final Mundial del ICPC",
      title: "Final Mundial del ICPC — Luxor 2024",
      caption: "Final Mundial del ICPC — Top 2% mundial",
      body: [
        "Competí en la Final Mundial del ICPC en Luxor, Egipto, junto a los mejores equipos de programación competitiva del mundo, y quedamos dentro del 2% superior.",
        "Llegar ahí significó meses de entrenamiento algorítmico con mi equipo: practicar problemas en condiciones de concurso, afinar cómo nos repartíamos los problemas y construir el tipo de confianza que solo se logra resolviendo problemas difíciles juntos contra el reloj.",
      ],
    },
    doors: {
      alt: "Organización estudiantil Doors",
      title: "Doors — Organización estudiantil",
      caption: "Organización estudiantil Doors: cada persona es una nueva puerta a una nueva oportunidad",
      photos: [
        { src: "/gallery/doors1.JPG", alt: "Este fue el primer evento en el que presentamos a todas las comunidades de nuestra facultad" },
        { src: "/gallery/doors2.JPG", alt: "En 2023 lanzamos la versión 0 y en 2026 tuvimos la primera versión" },
        { src: "/gallery/doors3.JPG", alt: "Regalamos artículos de GitHub a las y los participantes, ya que el evento fue patrocinado por GitHub" },
        { src: "/gallery/doors4.JPG", alt: "Di una charla sobre Green Code y sobre distintos hackatones y oportunidades para atender problemas ambientales" },
        { src: "/gallery/doors5.JPG", alt: "Me encantó ver a todas mis amistades reunidas para compartir sus pasiones" },
      ],
      body: [
        "Fundé una organización estudiantil que conecta a estudiantes con oportunidades académicas y profesionales en ciencia, arte, tecnología y diseño.",
        "Organizamos talleres, programas de mentoría y eventos de networking para ayudar a las y los estudiantes a explorar sus intereses y construir vínculos significativos.",
      ],
    },
    "philosophy-of-computing-conference": {
      alt: "1.er Congreso Internacional de Filosofía de la Computación en la UNAM",
      title: "1.er Congreso Internacional de Filosofía de la Computación",
      caption: "1.er Congreso Internacional de Filosofía de la Computación, UNAM",
      body: [
        "Colaboré en la organización del 1.er Congreso Internacional de Filosofía de la Computación en la UNAM, organizado por el Grupo de Investigación en Filosofía de la Computación del Instituto de Investigaciones Filosóficas de la UNAM.",
        "Presenté sobre la imposibilidad de comprimir la realidad y la crítica computacional a las promesas tecnocientíficas, un trabajo que se sitúa en la intersección entre la teoría de la computación y la teoría crítica en la filosofía de la tecnología.",
      ],
    },
    "geometric-intelligence-hackathon": {
      alt: "Premio del hackatón del Geometric Intelligence Workshop",
      title: "Hackatón de Geometric Intelligence — 1.er lugar",
      caption: "1.er lugar, hackatón de Geometric Intelligence (UNAM)",
      body: [
        "Desarrollado en el Geometric Intelligence Workshop, organizado por el Instituto de Matemáticas de la UNAM en colaboración con UC Santa Barbara.",
        "Mi equipo desarrolló una red neuronal de grafos para explorar cómo las propiedades geométricas de Geomstats mejoran los modelos de diagnóstico de TDAH en mujeres con pocos datos (un caso poco atendido en la literatura diagnóstica) y ganamos el 1.er lugar del hackatón.",
      ],
    },
    "harvard-aspire-leaders": {
      alt: "Harvard Aspire Leaders Program",
      caption: "Harvard Aspire Leaders Program — finalista",
      body: [
        "Fui seleccionada como finalista del Harvard Aspire Leaders Program entre más de 45,000 aspirantes de todo el mundo.",
        "El programa reunió a estudiantes que trabajan en investigación, tecnología y liderazgo comunitario; una buena combinación con la mezcla de teoría, IA y mentoría que me importa.",
      ],
    },
    "mirzakhani-mural": {
      alt: "Mural de Maryam Mirzakhani en la Facultad de Ciencias, UNAM",
      title: "El mural de Mirzakhani",
      caption:
        "El mural de Maryam Mirzakhani en la Facultad de Ciencias, UNAM: una de las razones por las que este sitio es naranja y negro.",
      body: [
        "Este sitio es naranja y negro por varias razones: me encantan los atardeceres, me encanta la luz cálida y me encanta este mural de Maryam Mirzakhani en la Facultad de Ciencias de la UNAM, uno de mis murales favoritos del campus.",
        "Se sintió correcto llevar al sitio un pedazo del edificio donde paso la mayor parte del tiempo pensando.",
      ],
    },
    "connecting-dots-essay": {
      alt: "Retrato del filósofo John Searle, autor del argumento de la habitación china",
      title: "¿Aprender es solo conectar puntos (sin significado)?",
      caption: "Un ensayo sobre Turing, Searle y si el aprendizaje automático es realmente aprendizaje",
      body: [
        "Este ensayo responde principalmente a la pregunta: ¿puede aprender la inteligencia artificial (IA)? En los siguientes párrafos no intento dar una respuesta concreta, sino analizar ambas posturas. Si decimos que aprender es más que un proceso mecánico y que depende de la inteligencia, entonces desenterraremos la pregunta de Turing, ¿pueden pensar las máquinas?, y la compararemos con la postura de Searle, quien argumenta que una máquina de Turing carecería de semántica (significado) e intencionalidad. Entonces la discusión no es si los programas de IA actuales pueden aprender, sino si es posible construir una inteligencia artificial en el futuro (quizá no en una máquina de Turing) y, con ello, discutir si es posible que los agentes artificiales aprendan; y si pensamos que no podrían, ¿qué les faltaría?",
        "1. Turing y los orígenes del aprendizaje automático",
        `@quote "May not machines carry out something which ought to be described as thinking but which is very different from what a man does?" (Turing, 1950, p.435)`,
        `En 1936, Turing mostró por primera vez lo que a finales del siglo XX marcaría una nueva revolución tecnológica, "la máquina computadora", o lo que hoy conocemos como computadoras. En ese mismo artículo también pregunta "What are the possible processes that can be carried out in a computing machine?" [¿cuáles son los procesos posibles que puede llevar a cabo una máquina computadora?] (Turing, 1936, p. 249). Con esto, Turing no solo propone una máquina abstracta universal capaz de resolver cualquier problema (computable), sino que también pone un límite a lo que tal máquina puede hacer, al demostrar que no existe una máquina de Turing capaz de determinar si un programa devolverá o no un resultado en algún número finito de pasos; este problema se conoce comúnmente como el problema de la parada.`,
        "Su cuestionamiento lo llevó a pensar en las limitaciones de las máquinas más allá del problema de la parada. ¿Qué puede ser computable? ¿Qué aspectos de lo que sabemos pueden replicarse en una máquina de Turing? En resumen, cualquier proceso mecánico. La importancia de una máquina universal, como él lo escribe:",
        "@quote We do not need to have an infinity of different machines doing different jobs. A single one will suffice. The engineering problem of producing various machines for various jobs is replaced by the office work of 'programming' the universal machine to these jobs. It is found in practice that LCMs can do anything that could be described as a 'rule of thumb' or 'purely mechanical'. (Turing, 1948, p.111)",
        "Más allá de producir una máquina universal que pudiéramos programar para realizar cualquier tarea, ¿podríamos entrenar (educar) a una máquina para que encuentre por sí misma la solución a cualquier problema? ¿Que se autoprograme (que se modifique a sí misma)? ¿Puede programarse la inteligencia? Hace 75 años no tenía sentido preguntárnoslo, pero hoy es una pregunta que seguramente muchos nos hemos hecho. Como propone Turing (1948), para investigar la inteligencia es necesario abstraer la manera en que desarrollamos esta capacidad. Si un ser humano desarrolla su inteligencia a través del aprendizaje, ¿cuáles son las formas posibles en que podríamos imitar, abstraer o programar nuestras capacidades de aprendizaje? ¿Y hasta qué punto simulación = duplicación?",
        "Seguramente, si pensamos que aprender es puramente mecánico, podríamos decir que puede programarse y simularse en una máquina de Turing. Y quizá, si los programas de IA actuales no modelan exactamente el aprendizaje, encontraremos la manera de programarlo. Pero ¿qué les falta a los programas de IA actuales para aceptar que el aprendizaje automático es lo mismo que el aprendizaje humano?",
        "2. Máquinas humanas e información sintáctica",
        "Una de las cosas que más me interesaron de los escritos de Turing es esta analogía constante entre los seres humanos y las computadoras digitales como las conocemos hoy. Lo que olvidamos es que, en principio, los humanos fueron las primeras computadoras. Fueron quienes hicieron posible el descubrimiento del cometa Halley, y existían fábricas de cómputo donde las computadoras no eran máquinas sino personas. El trabajo de una computadora humana era realizar muchísimas operaciones matemáticas de la forma más mecánica posible (Grier, 2001).",
        `Así, en los artículos de Turing (1948; 1950) encontramos la definición de lo que constituiría una máquina de papel: "A man provided with paper, pencil, and rubber, and subject to strict discipline, is often a universal machine" [un hombre provisto de papel, lápiz y goma, y sujeto a una disciplina estricta, es a menudo una máquina universal] (Turing, 1948, p.113). Esta definición implica que cualquier tipo de algoritmo puede ser realizado por una máquina de papel con suficiente tiempo y vida. Y con este contexto histórico, podríamos pensar que las máquinas de Turing fueron un intento de abstraer, de la manera más eficiente y productiva, las capacidades de las computadoras humanas de la época.`,
        "Si podemos hacer la analogía entre un humano y una máquina, sería fácil extenderla a la inteligencia y las computadoras. Quizá no necesitemos replicar el cuerpo de una máquina humana con todas sus funciones para replicar su inteligencia. Duplicar con exactitud todo nuestro sistema nervioso sería demasiado difícil y costoso. Esto es algo que escribe Turing (1948):",
        "@quote Certainly the nerve has many advantages. It is extremely compact, does not wear out (probably for hundreds of years if kept in a suitable medium!) and has very low energy consumption. Against these advantages the electronic circuits have only one counter-attraction, that of speed. This advantage is, however, on such a scale that it may possibly outweigh the advantages of the nerve. (Turing, 1948, p.117)",
        "Después de esto, Turing empezó a pensar en las formas posibles de crear un programa que aprenda. El problema es que el programa de aprendizaje que queremos crear, como señaló Searle (1980), es solo un conjunto de símbolos y datos sintácticos, sin conexión con el significado. Por ejemplo, si copias una hoja de papel con símbolos chinos en un archivo de Word, con solo la hoja no tendrías idea de lo que estás escribiendo. Solo habrías copiado símbolos.",
        "Entonces, una de las mayores diferencias entre la inteligencia artificial (IA) y la inteligencia natural (IN) es que la IA solo procesa datos (solo símbolos, patrones, binario, sin significado) y, en algún momento, nuestra inteligencia natural empieza a procesar información (datos con significado). El problema puede describirse así: ¿cómo empezamos a asignar significado a los datos? ¿Cómo construimos significado a partir de nuestro entorno? (Floridi, 2004)",
        "Podemos hacer el programa tan complejo como queramos, e incluso imaginar que pudiéramos formular un programa que simule todas las sinapsis del cerebro humano. El problema es que ese programa es pura información sintáctica sin semántica, y sus conexiones pueden verse solo como entradas y salidas (binarias).",
        "Como ejemplo, déjenme explicar lo que llamo el experimento de la habitación china 2.0 (el de las tuberías de agua). Imagina que estás en una habitación con tuberías de agua y alguien te da instrucciones para mover y manipular las tuberías (el programa). Del otro lado de la habitación hay alguien que arroja símbolos chinos a las tuberías (la entrada). Tú empiezas el proceso moviendo y conectando las tuberías (piensa en esto como la relación de las conexiones neuronales). Al final, gracias a este sistema, el agua fluirá y alguien más, del otro lado de la habitación, recibirá los símbolos chinos y pensará que sabes chino, ¡pero no sabes nada! Solo hiciste un proceso mecánico sin ninguna información sobre el significado de los símbolos chinos (Searle, 1980).",
        "El problema es que, si pensamos en nuestras conexiones neuronales como algo puramente mecánico, ¿cómo construimos nosotros el significado? Quizá las computadoras solo tengan datos binarios, pero ¿qué tan diferentes son una gráfica y nuestras conexiones neuronales? ¿Podría la diferencia estar entre un estado discreto y un estado continuo?",
        "Lo que podemos concluir de este experimento es que la semántica no es sintaxis. Y podríamos pensar que es posible construir un robot con los sensores más robustos y sensibles y con un procesador extremadamente rápido. Pero si el programa que sostiene a este robot es equivalente a una máquina de Turing, entonces cae en la misma naturaleza: es puramente sintáctico, sin significado (Searle, 1980).",
        "@quote As long as the program is defined in terms of computational operations on purely formally defined elements, what the example suggests is that these by themselves have no interesting connection with understanding. (Searle, 1980, p.418)",
        "El punto es que quizá no podamos hacer un programa que corra en una máquina de Turing porque eso implica que carece de semántica. Pero si nuestros cerebros son solo procesos bioquímicos, algo que puede ser puramente mecánico, ¿cómo adquirimos el sentido de la semántica? ¿Es algo intrínseco a la naturaleza del cerebro? ¿Necesitamos carbono para crear un agente inteligente? Para crear inteligencia artificial, ¿necesitamos crear vida artificial? Y si creamos vida artificial, ¿cómo podríamos demostrar que esos agentes piensan?",
        `Floridi (2004) plantea esta pregunta como el "Turing Problem: Can (forms of) natural intelligence be fully and satisfactorily implemented nonbiological?" [problema de Turing: ¿pueden (formas de) la inteligencia natural implementarse de manera completa y satisfactoria en algo no biológico?] (p.568). El problema con este tipo de preguntas es que cualquier cosa puede ser un proceso de información con cierto nivel de abstracción. Y si nuestro pensamiento es solo una forma de procesamiento de información, ¿dónde está la línea?, ¿cuándo podríamos decir que algo tiene o no tiene conciencia?`,
        "3. ¿Imitación = aprendizaje?",
        "Lo que una máquina de Turing hace muy bien es el juego de la imitación. Un proceso de imitación. Yo misma he fallado en distinguir si estoy conversando con un humano o con un chatbot (una forma contemporánea de la prueba de Turing). Y aunque esto es una anécdota, nos estamos acercando a ese nivel de incertidumbre. En un entorno informacional, en una infosfera (Floridi, 2010), ¿cuáles serán nuestras herramientas para distinguir entre un resultado de IA y una creación humana?",
        "Tratar de demostrarle a alguien hace 75 años que, en algún momento, la pregunta ¿pueden pensar las máquinas? sería una duda popular habría requerido dar una explicación clara de las formas posibles en que veríamos algo así suceder en el futuro. Y, en mi opinión, eso es lo que Turing intenta explicar con el juego de la imitación. El argumento que creo que Turing persigue en Computing Machinery and Intelligence (1950) es explicar cómo, en el futuro, tendríamos que pasar la prueba de Turing para quienes no lo creyeran. Al inicio del texto menciona:",
        "@quote The short answer is that we are not asking whether all digital computers would do well in the game nor whether the computers at present would do well, but whether there are imaginable computers that would do well. (Turing, 1950, p.436)",
        "Si ya pasamos (o pasaremos) la prueba de Turing, ¿qué sigue? ¿Qué podemos decir que le falta a la IA en inteligencia o aprendizaje?",
        "Para Searle (1980), lo que le falta a la IA es semántica e intencionalidad, algo que para él parece ser producto del cerebro. Según él, para que la IA produzca intencionalidad debe replicar los poderes causales del cerebro. Pero ¿cuáles son esos poderes causales? Lo que Dennett responde en el mismo artículo es que con esto Searle podría estar incorporando una forma de élan vital, al comparar la intencionalidad (o la conciencia) con algo intrínseco a la naturaleza y con algo que solo la naturaleza puede replicar. Pero no creo que Searle asociara la vida con la conciencia; la verdad es que no sabemos exactamente cómo funciona nuestra conciencia y, con eso, ¿cómo podríamos saber qué se necesita para la conciencia? Para saber si algo es un duplicado de la intencionalidad, primero debemos saber qué es la intencionalidad y cómo funciona en el cuerpo humano. Tenemos corazones artificiales que funcionan tan bien como el corazón, pero ¿podríamos crear un cerebro artificial?",
        "Como afirmó Turing (1950), hay una especie de paradoja al tratar de encontrar la conciencia. Como en la respuesta de Dennett a Searle (1980), la habitación china podría caer en ser un sofisma:",
        "@quote This argument appears to be a denial of the validity of our test [The Turing Test]. According to the most extreme form of this view, the only way by which one could be sure that a machine thinks is to be the machine and to feel oneself thinking. One could then describe these feelings to the world, but of course no one would justify taking any notice. Likewise according to this view the only way to know what a man thinks is to be that particular man. It is in fact the solipsist point of view. (Turing, 1950, p.446)",
        "Pero al final de este argumento también señala los misterios que quedan sobre la conciencia.",
        `@quote "I do not wish to give the impression that I think there is no mystery about consciousness. There is, for instance, something of a paradox connected with any attempt to try to localise it. But I do not think these mysteries necessarily need to be solved before we can answer the question which is concerned in this paper". (Turing, p.446).`,
        "Con este párrafo argumentaré que Turing no quiso decir que pasar el juego de la imitación fuera prueba de conciencia; más bien, pasar la prueba de Turing es otra prueba más de que una computadora puede hacer cualquier proceso mecánico, y de que imitar, incluso a un humano, es mecánico: es solo repetición. Y si pensamos que aprender es puramente mecánico, solo un proceso de imitación que puede modelarse con recompensas y castigos, como Turing (1948) intenta abstraerlo, entonces puede replicarse en una computadora y en los humanos. Pero si nuestro aprendizaje no es puramente mecánico, debemos dar prueba de lo que falta: algo que mencionamos antes, la semántica, y lo que Turing (1948) añade, la iniciativa, algo que creo que puede parecerse a la intencionalidad.",
        "@quote To convert a brain or machine into a universal machine is the extremest form of discipline. Without something of this kind, one cannot set up proper communication. But discipline is certainly not enough in itself to produce intelligence. That which is required in addition we call initiative. (Turing, 1948, p.125)",
        "4. Conclusiones",
        "Mientras los programas de IA sigan desarrollándose e imitando cada vez más actividades humanas, estos programas, sin intencionalidad ni iniciativa, carecerán de innovación y creatividad. Podrías decir que estos adjetivos son relativos a un observador, igual que la inteligencia o la conciencia. Pero, por supuesto, podemos decir lo mismo del aprendizaje. Si una estudiante solo replica lo que enseña su profesor, ¿está aprendiendo?",
        "Así como dudamos del aprendizaje automático, podemos dudar de nuestro propio proceso de aprendizaje actual. Porque si planeamos la educación como un proceso puramente mecánico, con disciplina estricta y un sistema de recompensas y castigos, estamos haciendo lo mismo que el aprendizaje automático. ¡Quizá no tengamos escuelas, sino fábricas de máquinas de papel (humanas)!",
        "Lo que también le falta al aprendizaje automático es lo que Turing (1948) plantea sobre el estado cultural: la manera en que interactuamos con nuestro entorno social, cultural y natural. No aprendemos aislados, ni nacemos dentro de una habitación china. Aprendemos muchísimo no solo con nuestros sentidos, sino también con las ideas de los demás.",
        "@quote The remaining form of search is what I should like to call the 'cultural search'. As I have mentioned, the isolated man does not develop any intellectual power. It is necessary for him to be immersed in an environment of life. He may then perhaps do a little research of his own and make a very few discoveries which are passed on to the other men. From this point of view the search for new techniques must be regarded as carried out by the human community as a whole, rather than by the individuals. (Turing, 1948, p. 127)",
        "Preguntarnos si las máquinas con programas de IA pueden aprender depende mucho del significado que le demos al aprendizaje. Si asociamos la inteligencia con el aprendizaje, podemos hacernos más preguntas:",
        "Si lo que hacemos con nuestra vida es solo un proceso mecánico que puede reemplazarse con una máquina de Turing, ¿tiene sentido seguir haciéndolo? Si la educación solo sigue los mismos paradigmas que nuestros profesores, ¿dónde ocurre la innovación? Si los descubrimientos científicos son solo análisis de datos, ¿estamos progresando?",
        "En conclusión, lo que le falta a la IA es significado, intencionalidad y conexión con nuestro entorno sociocultural. Debemos cambiar el camino de la IA (Ignorancia Absoluta) a la AI (Amplificadora de la Inteligencia); de lo contrario, lo que hacemos es solo repetición. ¿Vamos a seguir haciendo solo el proceso mecánico? ¿O vamos a seguir nuestras intuiciones y hacer las cosas con intencionalidad? ¿Pueden pensar las máquinas? ¿O podemos pensar nosotros? Ahora sí tenemos dos caminos por seguir.",
        "Referencias",
        ...originalBody("connecting-dots-essay", 43),
      ],
    },
    "ai-ethics-essay": {
      alt: "Retrato de Aldous Huxley",
      caption: "Un ensayo sobre ChatGPT, la alineación de la IA y los riesgos éticos y existenciales de la inteligencia artificial",
    },
    "compressing-reality-essay": {
      alt: "Retrato del matemático Gregory Chaitin",
      caption:
        "Una ponencia sobre Gödel, el número Ω de Chaitin y los límites computacionales de lo que la IA puede descubrir, predecir o comprender",
    },
  },

  timeline: {
    "2026|Senate of the Republic (Senado de la República)": {
      title: "Senado de la República",
      role: "Ponente invitada",
      description: "Charla: \"El legado de Grace Hopper: historia y futuro de las mujeres en la programación\".",
    },
    "2026|CaDis 2026 - Workshop on Causal Discovery, INAOE": {
      title: "CaDis 2026 - Taller de Descubrimiento Causal, INAOE",
      role: "Ponente",
      description:
        "Presenté \"Diagnosing Causal Reasoning Failures in Large Language Models: Implications for LLM-Assisted Causal Discovery\" en el INAOE, Puebla.",
    },
    "2026|Springer Publication - CCIS vol. 3261": {
      title: "Publicación en Springer - CCIS vol. 3261",
      role: "Autora",
      description:
        "\"Diagnosing Causal Reasoning Failures in Large Language Models: Implications for LLM-Assisted Causal Discovery\", con Enrique F. Soto Astorga. Publicado en las memorias de CaDis 2026 (Springer, Communications in Computer and Information Science). Propone una metodología para ubicar los errores de los LLM en los niveles de la Escalera de la Causalidad usando el benchmark CLadder.",
    },
    "2026|3rd Symposium on Philosophy of Computing - UNAM": {
      title: "3.er Simposio de Filosofía de la Computación - UNAM",
      role: "Ponente",
      description:
        "Presenté \"Los límites de los modelos abiertos\" en el Pabellón Nacional de la Biodiversidad (UNAM), en un simposio con conferencia magistral de Giuseppe Primiero (Universidad de Milán).",
    },
    "2026|Cornell, Maryland, Max Planck Pre-doctoral Research School": {
      title: "Escuela de Investigación Predoctoral Cornell, Maryland, Max Planck",
      role: "Participante",
      description:
        "En el Instituto Max Planck de Sistemas de Software en Saarbrücken, Alemania. Asistí a clases con profesorado de las instituciones participantes sobre temas de frontera en ciencias de la computación, como cómputo social, cómputo visual, IA generativa, aprendizaje automático, toma de decisiones algorítmica, arquitecturas de cómputo reconfigurables, cómputo de alto rendimiento, sistemas de tipos y verificación de redes.",
    },
    "2026|2nd Symposium on Philosophy of Law, Ethics and Aesthetics - Faculty of Law Graduate Division, UNAM": {
      title: "2.º Simposio de Filosofía del Derecho, Ética y Estética - División de Estudios de Posgrado de la Facultad de Derecho, UNAM",
      role: "Panelista",
      description:
        "Mesa de diálogo \"Filosofía de la Computación\", sobre la incomputabilidad del derecho, la responsabilidad en el diseño tecnológico, los derechos digitales, la propiedad intelectual y la identidad computacional. Argumenté que los artefactos computacionales son y deben seguir siendo herramientas, no autoridades epistémicas, y que la privacidad y la transparencia en el manejo de datos son esenciales para reconocer nuestros propios comportamientos y mitigar los sesgos que la tecnología amplifica. Mesa con Sara Rangel, Miguel Andrade, Lucía Aumann y Axel Rodríguez.",
    },
    "2025|Harvard Aspire Leaders Program": {
      role: "Finalista - Top 9362",
      description:
        "Seleccionada como una de las 9362 finalistas entre más de 45000 estudiantes de todo el mundo para un programa de desarrollo de liderazgo",
    },
    "2025|International Conference on Philosophy of Computing": {
      title: "Congreso Internacional de Filosofía de la Computación",
      role: "Organizadora y ponente",
      description:
        "Colaboro en la organización del primer congreso internacional sobre cultura cibernética, tecnopolítica, género y sociedad en la computación y problemas éticos de la computación; presento investigación sobre críticas computacionales",
    },
    "2025|Teaching Assistant - Theory of Computation, UNAM": {
      title: "Ayudante de profesor - Teoría de la Computación, UNAM",
      role: "Ayudante de profesor",
      description:
        "Apoyé al profesor Enrique Francisco Soto Astorga en Teoría de la Computación, sobre lenguajes formales, modelos de cómputo y la jerarquía de la computación, desde los autómatas finitos hasta las máquinas de Turing; impartí dos sesiones semanales de ayudantía para 38 estudiantes de licenciatura",
    },
    "2025|Book of Proceedings, International Conference on Philosophy of Computing": {
      title: "Libro de memorias, Congreso Internacional de Filosofía de la Computación",
      role: "Autora y editora (en proceso)",
      description:
        "Autora colaboradora del volumen de memorias del primer congreso internacional; amplío la ponencia a un artículo completo sobre críticas computacionales y ética de la IA",
    },
    "2025|eDefAI Conference - Italy": {
      title: "Conferencia eDefAI - Italia",
      role: "Ponente invitada",
      description:
        "Invitada a la conferencia Ethical Design for AI - Logic for the AI Spring; presento sobre la imposibilidad de comprimir la realidad y la crítica computacional a las promesas tecnocientíficas",
    },
    "2025|Renaissance": {
      role: "CTO y cofundadora",
      description:
        "Diseñé flujos de trabajo con agentes de IA usando OpenAI, Claude y DeepSeek; vendí propuestas de automatización de negocios, bots de atención al cliente integrados con CRM y propuestas de presentaciones",
    },
    "2025|Technopolitics Congress": {
      title: "Congreso de Tecnopolítica",
      role: "Asistente",
      description: "Asistí al congreso organizado por la Escuela Nacional de Antropología e Historia",
    },
    "2025|AWS Community Day": {
      role: "Asistente",
      description: "Asistí al evento comunitario de tecnología de AWS",
    },
    "2025|Geometric Intelligence Workshop": {
      role: "1.er lugar en el hackatón",
      description:
        "Exploré aprendizaje profundo topológico, GNN y Geomstats; desarrollé una red neuronal de grafos para predecir el diagnóstico de TDAH en mujeres; ganamos el primer lugar",
    },
    "2025|AI Summit - IIMAS": {
      title: "Cumbre de IA - IIMAS",
      role: "Asistente",
      description: "Asistí a la Cumbre de IA organizada por el IIMAS (UNAM), OpenAI y Fintual",
    },
    "2025|National Development Plan": {
      title: "Plan Nacional de Desarrollo",
      role: "Participante",
      description:
        "Participé en el Plan Nacional de Desarrollo de México como parte de la comisión de Soberanía y Humanidades, Ciencia, Tecnología e Innovación",
    },
    "2025|Day of the Girl and Women in Science": {
      title: "Día Internacional de la Mujer y la Niña en la Ciencia",
      role: "Ponente invitada",
      description: "Invitada por la Secretaría de Educación al evento conmemorativo",
    },
    "2025|Intellectual Property Law Reform Forum": {
      title: "Foro sobre la Reforma a la Ley de Propiedad Intelectual",
      role: "Panelista",
      description:
        "Panelista experta en un foro institucional sobre la reforma de las leyes de propiedad intelectual e industrial",
    },
    "2024|2nd Philosophy of Computing Symposium": {
      title: "2.º Simposio de Filosofía de la Computación",
      role: "Asistente",
      description: "Asistí al simposio sobre filosofía y computación",
    },
    "2024|Code Green": {
      role: "Integrante",
      description:
        "Iniciativa estudiantil multidisciplinaria que aplica IA a problemas de cambio climático en el sur de México; desarrollamos investigación colaborativa sobre impactos ambientales y estrategias de mitigación basadas en IA",
    },
    "2024|Philosophy of Computing Research Group": {
      title: "Grupo de Investigación en Filosofía de la Computación",
      role: "Integrante de investigación",
      description:
        "Me uní al grupo de investigación que explora la ética de la IA, los modelos de explicabilidad, las críticas computacionales y los marcos tecnológicos alternativos",
    },
    "2024|Women's Mathematics Olympiad": {
      title: "Olimpiada Femenil de Matemáticas",
      role: "Líder",
      description: "Lideré la organización de la olimpiada nacional femenil de matemáticas",
    },
    "2024|Training Camp - Argentina": {
      title: "Campamento de entrenamiento - Argentina",
      role: "Participante",
      description: "Campamento de entrenamiento de programación competitiva en la Universidad Nacional de Rosario",
    },
    "2024|ICPC World Finals - Luxor Egypt": {
      title: "Final Mundial del ICPC - Luxor, Egipto",
      role: "Mención honorífica - Top 2%",
      description:
        "Representé a México en la final mundial y quedamos en el 2% superior de más de 50000 participantes de 3406 universidades de todo el mundo",
    },
    "2023|Teradata": {
      role: "Becaria de ingeniería DevOps",
      description:
        "Migración de pipelines de CI/CD de GitLab a GitHub Actions; desarrollé más de 300 pruebas automatizadas para el SQL Editor con WebDriver IO, Docker, Kubernetes y Jenkins",
    },
    "2023|1st Colloquium on Philosophy of Computing": {
      title: "1.er Coloquio de Filosofía de la Computación",
      role: "Ponente",
      description: "Presenté \"¿Podemos crear IA para el bien de la humanidad?\"",
    },
    "2023|Doors": {
      role: "Fundadora",
      description:
        "Fundé una organización estudiantil que impulsa el desarrollo comunitario y conecta a estudiantes con oportunidades académicas y profesionales a través de la ciencia, el arte, la tecnología y el diseño",
    },
    "2023|One Connection": {
      role: "Desarrolladora web",
      description:
        "Automaticé un sistema de recursos humanos para call centers con una aplicación web en AWS, incluidos modelos de predicción de los mejores canales de comunicación y días de cobranza",
    },
    "2023|Quantum Computing School": {
      title: "Escuela de Cómputo Cuántico",
      role: "Estudiante",
      description: "Completé un programa educativo de cómputo cuántico",
    },
    "2023|AWS Summit": {
      role: "Asistente",
      description: "Asistí a la cumbre de cómputo en la nube de AWS",
    },
    "2023|ICPC Latin America Regional": {
      title: "Regional Latinoamericana del ICPC",
      role: "3.er lugar en México",
      description:
        "Ganamos el 3.er lugar nacional entre más de 1000 equipos y clasificamos a la Final Mundial en Egipto",
    },
    "2022|Mate Olimpiadas Oaxaqueñas": {
      role: "Entrenadora voluntaria",
      description:
        "Durante una semana di clases de matemáticas a niñas y niños de 10 a 14 años para prepararse para la ONMAPS y la OMMEB",
    },
    "2022|ICPC Gran Premio": {
      title: "Gran Premio del ICPC",
      role: "9.º lugar - Equipo Cagua++",
      description:
        "Clasificamos al nacional entre los 47 mejores equipos de más de 250 participantes (con la mira en la Final Mundial)",
    },
    "2022|Pu++ Competitive Programming Club": {
      title: "Club de Programación Competitiva Pu++",
      role: "Organizadora e instructora",
      description:
        "Integrante organizadora; enseñé estructuras de datos y algoritmos y ayudé a que más de 5 equipos nuevos se unieran al ICPC",
    },
    "2022|14th Donald Knuth Programming Contest": {
      title: "14.º Concurso de Programación Donald Knuth",
      role: "3.er lugar femenil",
      description:
        "Competencia de programación organizada por ESCOM-IPN, patrocinada por OmegaUp y Meta (~30 participantes)",
    },
    "2022|Surrogate Motherhood Analysis Course": {
      title: "Curso de análisis sobre la gestación subrogada",
      role: "Participante",
      description:
        "Análisis feminista de la gestación subrogada en México, impartido por la Comisión de Igualdad de Género de la UNAM",
    },
    "2022|Google Career Certificates - Inroads": {
      title: "Certificados de Carrera de Google - Inroads",
      role: "Becaria",
      description: "Completé los cursos Project Management Foundations y Data Foundations",
    },
    "2022|Women in Programming Contest": {
      title: "Concurso Mujeres en Programación",
      role: "2.º lugar",
      description: "Competencia mensual de programación de Mujeres en Programación y OmegaUp (~25 participantes)",
    },
    "2022|Women's Mathematics Olympiad": {
      title: "Olimpiada Femenil de Matemáticas",
      role: "Tutora y comisionada",
      description:
        "Entrené al equipo del estado de Morelos y supervisé por Zoom los exámenes de la competencia nacional",
    },
    "2021|UNAM - Computer Science": {
      title: "UNAM - Ciencias de la Computación",
      role: "Estudiante de licenciatura",
      description:
        "Comencé la licenciatura en Ciencias de la Computación en la Facultad de Ciencias, con mención honorífica en Introducción a las Ciencias de la Computación",
    },
    "2021|FIRST Innovation Challenge": {
      role: "Representante de la escuela",
      description:
        "Hice el prototipo de un tapete de yoga inteligente con Arduino (JavaScript) para fomentar la actividad física",
    },
    "2021|Kits4Children": {
      role: "Cofundadora y embajadora",
      description:
        "Fundé una ONG con Su Ah Kim y 10 chicas de todo el mundo; dimos tutorías de inglés y matemáticas a estudiantes de México, Estados Unidos e India; recaudamos fondos y donamos 10 tabletas a una escuela en Zambia",
    },
    "2021|1000 Girls 1000 Futures": {
      role: "Participante",
      description:
        "Programa internacional de mentoría STEM de la New York Academy of Sciences; me conectó con mentoras de todo el mundo",
    },
    "2021|Euclid Mathematics Contest": {
      title: "Concurso de Matemáticas Euclid",
      role: "Medalla de la escuela",
      description: "Mejor estudiante de la escuela, con un puntaje superior al promedio global (+15000 participantes)",
    },
    "2020|Lebotics Robotics Courses": {
      title: "Cursos de robótica Lebotics",
      role: "Instructora",
      description:
        "Impartí cursos gratuitos en línea de programación y robótica a 25 estudiantes de primaria y secundaria",
    },
    "2020|Science & Technology Congress": {
      title: "Congreso de Ciencia y Tecnología",
      role: "Participante",
      description: "1.er Congreso de la Red Mundial de Jóvenes Políticos del Estado de México",
    },
    "2020|Nanotechnology Courses - INA": {
      title: "Cursos de nanotecnología - INA",
      role: "Estudiante",
      description: "Completé los cursos Introducción a la Nanotecnología y Métodos de Síntesis Bottom-Up",
    },
    "2019|OMM Bronze Medal": {
      title: "Medalla de bronce en la OMM",
      role: "Medallista de bronce",
      description: "Medalla de bronce en la Olimpiada Mexicana de Matemáticas; preseleccionada para la EGMO",
    },
    "2019|Volleyball Team - Borregas CVA": {
      title: "Equipo de voleibol - Borregas CVA",
      role: "Integrante del equipo",
      description: "Primer lugar municipal en el torneo ADECOPA",
    },
    "2019|Agua Simple Magazine - IMTA": {
      title: "Revista Agua Simple - IMTA",
      role: "Editora y traductora",
      description:
        "Traduje artículos al inglés, al alemán y a formatos de lectura fácil; los presentamos en la Feria Internacional del Libro del Palacio de Minería (FIL Minería)",
    },
    "2019|UN Model - UNCTEC": {
      title: "Modelo de la ONU - UNCTEC",
      role: "Participante - 2.ª mención honorífica",
      description:
        "Representé a Nigeria en la comisión del Banco Mundial con documentos de posición y resoluciones",
    },
    "2018|Professional Tax Consulting": {
      title: "Consultoría fiscal profesional",
      role: "Becaria",
      description:
        "Organicé facturas, creé macros y plantillas de Excel y administré las redes sociales de la empresa",
    },
    "2018|Tecnológico de Monterrey": {
      role: "Estudiante de preparatoria",
      description:
        "Comencé la preparatoria con la Beca al Talento Académico (mejor puntaje en el examen de admisión)",
    },
    "2018|Festival Matemático - UNAM": {
      role: "Staff / voluntaria",
      description:
        "Expliqué teoría de conjuntos con juegos de cartas en el festival de matemáticas del centro de Cuernavaca, organizado por el Instituto de Matemáticas de la UNAM",
    },
    "2018|Mexican Mathematics Olympiad - Trainer": {
      title: "Olimpiada Mexicana de Matemáticas - Entrenadora",
      role: "Entrenadora",
      description:
        "Comencé a entrenar a niñas y niños para las olimpiadas estatales y nacionales de matemáticas en Morelos y Guerrero (más de 200 estudiantes a lo largo de los años)",
    },
    "2018|Volunteer - CAMI": {
      title: "Voluntaria - CAMI",
      role: "Mentora",
      description:
        "Fui mentora de Yeimi (6 años), con tutorías y actividades educativas dos veces por semana durante 4 meses",
    },
    "2017|Gauss Mathematics Contest": {
      title: "Concurso de Matemáticas Gauss",
      role: "Medalla de bronce",
      description: "Competencia internacional de matemáticas",
    },
    "2017|ONMAPS & OMMEB": {
      title: "ONMAPS y OMMEB",
      role: "Medalla de plata",
      description: "Medallas nacionales de plata en competencias de matemáticas",
    },
    "2016|BBVA Chavos que Inspiran Scholarship": {
      title: "Beca BBVA Chavos que Inspiran",
      role: "Becaria - 10 años",
      description:
        "Programa de becas de 10 años con mentoría y cursos de design thinking y educación financiera",
    },
    "2015|ONMAPS (National Math Olympiad)": {
      title: "ONMAPS (Olimpiada Nacional de Matemáticas)",
      role: "Medalla de bronce",
      description:
        "Primera medalla nacional en la olimpiada de matemáticas, celebrada en Mexicali, Baja California",
    },
    "2015|Olympiad of Children's Knowledge (OCI)": {
      title: "Olimpiada del Conocimiento Infantil (OCI)",
      role: "Ganadora - 1.er lugar estatal",
      description:
        "Gané el primer lugar estatal, conocí al presidente Enrique Peña Nieto y recibí una beca de la Fundación BBVA",
    },
    "2014|Mexican Mathematics Olympiad": {
      title: "Olimpiada Mexicana de Matemáticas",
      role: "Competidora",
      description: "Empecé a competir en olimpiadas de matemáticas representando al estado de Guerrero",
    },
  },
};
