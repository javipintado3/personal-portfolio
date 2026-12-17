export type ExperienceEntry = {
  role: string;
  company: string;
  logoUrl?: string;
  period: string;
  /** Texto fijo. En los puestos en curso se calcula a partir de `since`. */
  duration?: string;
  /** Fecha de inicio (AAAA-MM-DD) de un puesto en curso: la duración se calcula sola. */
  since?: string;
  location: string;
  workMode: string;
  description: string;
  bullets?: string[];
  tags: string[];
};

export type ProjectEntry = {
  name: string;
  period: string;
  description: string;
  tags: string[];
  /** Repositorio público, si lo hay. */
  github?: string;
  /** Enlace a la aplicación desplegada, si la hay. */
  demo?: string;
  /** Capturas del proyecto: miniaturas que se abren en grande. */
  images?: { src: string; alt: string }[];
  /** `mobile` enseña las capturas dentro de un marco de teléfono. */
  imagesVariant?: 'desktop' | 'mobile';
  /** Estado del proyecto: se enseña como una etiqueta de color junto al nombre. */
  status: { label: string; color: 'success' | 'warning' | 'info' };
  /** Tres datos clave del proyecto, en una línea con iconos. */
  highlights: string[];
};


export type HobbyAnimation = 'rowing' | 'running' | 'gym';

export type HobbyEntry = {
  title: string;
  /** Ilustración animada que sale al darse la vuelta la tarjeta. */
  animation: HobbyAnimation;
  description: string;
  /** Enlace destacado en la cara de atrás: `caption` explica a dónde lleva. */
  cta?: { label: string; href: string; caption?: string };
};

export const profile = {
  name: 'Javier Pintado Navarro',
  roles: [
    'Frontend con React y TypeScript',
    'Interfaces con Material UI',
    'APIs con Java y Spring Boot',
    'Remero y corredor de media maratón',
  ],
  tagline: 'Construyo interfaces React cuidadas, con un backend sólido detrás.',
  headline: 'Desarrollador Full-Stack en Viafirma',
  location: 'Camas, Andalucía, España',
  about:
    'Empecé mi camino en la tecnología como técnico IoT e informático, hasta que la pasión por construir aplicaciones me llevó al desarrollo Full Stack: hoy trabajo sobre todo en frontend con React, aunque también toco backend con Java. Fuera del código, siete años compitiendo en remo de alto rendimiento me enseñaron una disciplina que aplico igual al trabajo en equipo: aprender rápido, cuidar cada detalle y no conformarme con que algo simplemente funcione.',
  email: 'jpintadonav@gmail.com',
  linkedin: 'https://www.linkedin.com/in/javier-pintado-navarro-06811a2ab/',
  github: 'https://github.com/javipintado3',
};


export const skillGroups: { title: string; skills: string[] }[] = [
  {
    title: 'Frontend',
    skills: ['React.js', 'React Native', 'TypeScript', 'JavaScript', 'Angular', 'Material UI', 'Vite', 'CSS'],
  },
  {
    title: 'Backend',
    skills: ['Spring Boot', 'Java', 'PostgreSQL', 'Flyway', 'JWT', 'Django', 'Python'],
  },
  {
    title: 'Herramientas',
    skills: ['Git', 'Docker', 'Scrum', 'Active Directory', 'Claude Code'],
  },
];

export const hobbies: HobbyEntry[] = [
  {
    title: 'Remo de alto rendimiento',
    animation: 'rowing',
    description:
      '7 años compitiendo en el Club Náutico Sevilla, llegando a formar parte del equipo de alto rendimiento y proclamándome varias veces campeón de Andalucía. De ahí viene gran parte de mi disciplina y constancia.',
  },
  {
    title: 'Running',
    animation: 'running',
    description:
      'Sigo entrenando y compitiendo fuera del agua: corrí la media maratón de El Puerto de Santa María en 2026, con la maratón completa como objetivo a largo plazo.',
    cta: {
      label: 'Ver mi marca en Strava',
      href: 'https://strava.app.link/zoB6vMhHD6b',
      caption: 'Media Maratón de El Puerto de Santa María',
    },
  },
  {
    title: 'Gimnasio y nutrición',
    animation: 'gym',
    description:
      'Entreno con regularidad, lo que me ha llevado a formarme por mi cuenta en nutrición deportiva.',
  },
];

export const projects: ProjectEntry[] = [
  {
    name: 'Strappr',
    period: 'Proyecto personal · En proceso desde 2026',
    description:
      'Red social móvil para registrar y compartir entrenos de fuerza, hecha a mi medida porque ninguna app me dejaba apuntar el agarre de cada ejercicio ni personalizar el gimnasio donde entreno. Creas tu split con sus rutinas, entrenas con el cronómetro y las series en vivo, y la app te recuerda lo que levantaste la última vez con ese ejercicio, ese agarre y ese gimnasio. Las series se pueden marcar (con ayuda, con correas, acompañado), y el perfil guarda el historial, los récords y un calendario con tu racha semanal. Cada ejercicio lleva su dibujo y la app te avisa cuando superas un récord. API con Java 21, Spring Boot y PostgreSQL, y una app para iOS, Android y web con React Native, Expo y Tamagui, con tests automáticos y despliegue con Docker.',
    tags: ['React Native', 'Expo', 'TypeScript', 'Java', 'Spring Boot', 'PostgreSQL', 'Docker'],
    status: { label: 'En desarrollo', color: 'warning' },
    highlights: ['iOS, Android y web', 'Récords y rachas', 'API propia con tests'],
    imagesVariant: 'mobile',
    images: [
      { src: '/projects/strappr/workout.png', alt: 'Entreno en curso con cronómetro, dibujos de los ejercicios y aviso de récords' },
      { src: '/projects/strappr/profile.png', alt: 'Perfil con la racha semanal y el calendario de entrenos' },
      { src: '/projects/strappr/routine-editor.png', alt: 'Editor de rutina con sus ejercicios, series y repeticiones' },
      { src: '/projects/strappr/splits.png', alt: 'Mis splits y plantillas listas para usar' },
    ],
  },
  {
    name: 'Stash',
    period: 'Proyecto personal · 2026',
    description:
      'App móvil para repartir el sueldo en sobres y saber siempre cuánto te queda, pensada para mi uso personal: controlar mis ahorros y planificar mi futuro con una guía clara. Planificas el mes una vez (sueldo, ahorro, aportaciones fijas y un presupuesto por categoría) y después apuntas los gastos con dos toques. El resumen te enseña lo gastado y lo que queda en cada categoría, te avisa al llegar al 80 % del presupuesto y calcula tu ahorro real frente a tu meta anual. Incluye gastos recurrentes que se apuntan solos, gráficas de los últimos meses, modo claro y oscuro, y copia de seguridad. Cuentas con Firebase Authentication y datos en Firestore, con las mismas cifras en todos los dispositivos y uso sin conexión. Se instala como PWA en el móvil y se despliega en Vercel.',
    tags: ['React', 'TypeScript', 'Material UI', 'Zustand', 'Firebase', 'PWA'],
    github: 'https://github.com/javipintado3/stash',
    demo: 'https://stash-six-rho.vercel.app',
    status: { label: 'En producción', color: 'success' },
    highlights: ['Instalable como PWA', 'Funciona sin conexión', 'Modo claro y oscuro'],
    imagesVariant: 'mobile',
    images: [
      { src: '/projects/stash/summary.png', alt: 'Resumen del mes con el sueldo, el ahorro real y el progreso de cada categoría' },
      { src: '/projects/stash/plan.png', alt: 'Planificación del mes con el importe que queda por repartir' },
      { src: '/projects/stash/charts.png', alt: 'Gráficas del ahorro de los últimos 6 meses y del gasto por categoría' },
      { src: '/projects/stash/summary-dark.png', alt: 'Resumen del mes en modo oscuro' },
    ],
  },
  {
    name: 'EduVibe v2',
    period: 'Trabajo Fin de Grado · CFGS DAW (v1, 2024) · Renovado como v2 en 2026',
    description:
      'Nació como mi Trabajo Fin de Grado: una plataforma educativa con clases, tareas y comunicación entre profesorado y alumnado. Dos años después le he dado una vuelta de tuerca y la he renovado como v2, entre Google Classroom y Moodle: rúbricas y calificaciones ponderadas, exámenes con corrección automática, foros y calendario, registro por solicitud con aprobación del administrador, verificación en dos pasos y flujos RGPD. API con Spring Boot y permisos resueltos en el servidor, 159 tests y despliegue con Docker o en planes gratuitos (Neon, Render y Vercel).',
    tags: ['Angular', 'TypeScript', 'Java', 'Spring Boot', 'PostgreSQL', 'Docker'],
    github: 'https://github.com/javipintado3/Eduvibe-v2',
    demo: 'https://eduvibe-v2.vercel.app',
    status: { label: 'En producción', color: 'success' },
    highlights: ['159 tests automáticos', 'Verificación en dos pasos', 'Cumple RGPD'],
    images: [
      { src: '/projects/eduvibe/login.jpg', alt: 'Pantalla de inicio de sesión' },
      { src: '/projects/eduvibe/solicitar-cuenta.png', alt: 'Solicitud de cuenta con mensaje para la administración' },
      { src: '/projects/eduvibe/solicitudes-registro.png', alt: 'Panel de solicitudes de registro del administrador' },
      { src: '/projects/eduvibe/mis-clases.jpg', alt: 'Mis clases' },
      { src: '/projects/eduvibe/trabajo-de-clase.jpg', alt: 'Módulo de una clase: tareas, fechas límite y estado de entrega' },
    ],
  },
  {
    name: 'Pac-Man',
    period: 'Trabajo de HLC (grado medio, v1) · Reconstruido como v2 en 2026',
    description:
      'Nació como mi trabajo final del módulo HLC del grado medio de Sistemas Microinformáticos y Redes, cuando daba mis primeros pasos programando. Años después lo he reconstruido desde cero con JavaScript y Canvas, sin frameworks ni paso de compilación: dos estilos (Bits, de recreativa antigua, y HD, con neón), cuatro modos, siete tipos de fantasma con su propia personalidad, varios laberintos, skins desbloqueables y un modo de dos jugadores, por turnos o a la vez en el mismo laberinto. El sonido se genera al vuelo con la API Web Audio, sin archivos de audio. Es una PWA instalable que funciona sin conexión, con estadísticas y logros, y se adapta a móviles pequeños. Viene con carátula y contraportada dibujadas por código y un manual de instrucciones en PDF, como los juegos de antaño.',
    tags: ['JavaScript', 'Canvas', 'Web Audio', 'PWA', 'HTML', 'CSS'],
    github: 'https://github.com/javipintado3/Pacman',
    demo: 'https://javipintado3.github.io/Pacman/',
    status: { label: 'En producción', color: 'success' },
    highlights: ['Dos jugadores a la vez', 'Instalable y sin conexión', 'Sonido hecho con código'],
    imagesVariant: 'mobile',
    images: [
      { src: '/projects/pacman/game.png', alt: 'Partida en estilo Bits con los fantasmas asustados' },
      { src: '/projects/pacman/together.png', alt: 'Dos Pac-Man, J1 y J2, en el mismo laberinto' },
      { src: '/projects/pacman/skins.png', alt: 'Pantalla de skins con las bloqueadas y desbloqueadas' },
      { src: '/projects/pacman/stats.png', alt: 'Estadísticas y logros' },
    ],
  },
];

export const experience: ExperienceEntry[] = [
  {
    role: 'Desarrollador full stack',
    company: 'Viafirma',
    logoUrl: '/logos/viafirma.png',
    period: 'sept. 2025 - actualidad',
    since: '2025-09-01',
    location: 'Tomares, Andalucía, España',
    workMode: 'Presencial',
    description:
      'Responsable de nuevas funcionalidades y de la migración a React del panel de gestión de identidad y firma electrónica de Viafirma.',
    bullets: [
      'Lideré la migración completa del panel de administración de identidad y firma electrónica, de Vaadin a React (Hooks, SWR, Material UI), desarrollando desde cero los módulos de usuarios, grupos, certificados digitales, autoridades de certificación y autenticación multifactor.',
      'Diseñé la integración del frontend con la nueva API v2 del producto, sustituyendo la comunicación heredada con el backend.',
      'Colaboré en el sistema de autenticación corporativo, trabajando tanto en su interfaz en React como en su backend en Java (Spring Boot), en los flujos de login, verificación en dos pasos y gestión de sesiones.',
      'Desarrollé en React el sistema de notificaciones de la empresa.',
      'Impulsé la modernización a TypeScript de aplicaciones internas existentes.',
      'Incorporé Claude Code como herramienta avanzada de trabajo, diseñando skills y flujos propios para automatizar tareas de desarrollo, revisión de código y despliegues.',
    ],
    tags: ['React.js', 'TypeScript', 'Spring Boot', 'Material UI'],
  },
  {
    role: 'Desarrollador / IoT Technician',
    company: 'Cibernos',
    logoUrl: '/logos/cibernos.png',
    period: 'oct. 2024 - sept. 2025',
    duration: '1 año',
    location: 'Sevilla, Andalucía, España',
    workMode: 'Presencial',
    description:
      'Soporte y gestión remota de una red de dispositivos IoT distribuidos, combinando automatización en Python con despliegues en contenedores.',
    bullets: [
      'Di soporte remoto a una red distribuida de dispositivos IoT, diagnosticando y resolviendo incidencias de conectividad y funcionamiento en producción.',
      'Instalé y configuré contenedores Docker para desplegar plataformas de virtualización y orquestación de flujos de datos.',
      'Automaticé pruebas y el procesado de datos con scripts en Python, adaptando también el comportamiento de los sensores a cada despliegue.',
      'Integré dispositivos IoT en plataformas centralizadas de monitorización mediante el protocolo MQTT.',
      'Administré la asignación de red de los dispositivos conectados mediante DHCP.',
    ],
    tags: ['Docker', 'Python', 'MQTT', 'DHCP'],
  },
  {
    role: 'Desarrollador full stack',
    company: 'Eviden',
    logoUrl: '/logos/eviden.png',
    period: 'mar. 2024 - jun. 2024',
    duration: '4 meses · Contrato de prácticas',
    location: 'Sevilla, Andalucía, España',
    workMode: 'Híbrido',
    description:
      'Formación intensiva en Angular, Spring Boot y Git, seguida del desarrollo en equipo del prototipo funcional de una aplicación interna.',
    bullets: [
      'Completé 4 semanas de formación intensiva en Angular, Spring Boot y Git como preparación técnica previa al proyecto.',
      'Formé parte de un equipo de 6 personas que diseñó y construyó desde cero el prototipo funcional de una aplicación interna, con metodología Scrum.',
      'Desarrollé funcionalidades tanto en el frontend, con Angular, como en el backend, con Spring Boot.',
      'Participé en todas las fases del proyecto, desde la conceptualización y el diseño hasta las pruebas y la demo final.',
    ],
    tags: ['Angular', 'Spring Boot', 'Git', 'Scrum'],
  },
  {
    role: 'Técnico informático',
    company: 'Casa Hospital San Juan de Dios',
    logoUrl: '/logos/san-juan-de-dios.svg',
    period: 'mar. 2022 - jun. 2022',
    duration: '4 meses · Contrato de prácticas',
    location: 'Bormujos, Andalucía, España',
    workMode: 'Presencial',
    description:
      'Soporte técnico y gestión de incidencias en el hospital, con administración de accesos de usuario a través de Active Directory.',
    bullets: [
      'Diagnostiqué y reparé equipos informáticos, resolviendo incidencias de hardware y software del personal médico y administrativo.',
      'Administré permisos y cuentas de usuario mediante Active Directory, garantizando un acceso adecuado a los recursos según cada perfil.',
      'Di soporte técnico presencial a los distintos departamentos, priorizando las incidencias críticas en un entorno asistencial.',
    ],
    tags: ['Active Directory', 'Resolución de problemas'],
  },
];
