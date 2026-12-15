// Contenido de la página BIO. Datos tomados del CV técnico (sin dirección ni datos personales).
export const BIO = {
  name: 'Flavio Vásquez Rojas',
  role: 'CEO & Fundador de CRONOSF DEV',
  headline: 'Desarrollador Full Stack · Analista cloud (AWS) · Software a medida',
  photo: null, // pon aquí la ruta de tu foto, p. ej. '/bio/flavio.jpg'
  about: [
    'Soy Flavio Vásquez Rojas, CEO y fundador de CRONOSF DEV. Egresado en Computación e Informática, con experiencia en sistemas, procesos, logística, programación, soporte IT y análisis de plataformas.',
    'Desarrollo sitios web, aplicaciones móviles y sistemas a medida con Python, .NET, PHP y JavaScript, y tengo conocimientos en arquitectura cloud en AWS. Me apoyo en inteligencia artificial (Claude) para analizar requerimientos, programar, probar y documentar más rápido, sin perder calidad.',
    'Me mueve el servicio, la mejora continua y entregar soluciones efectivas e integrales, desde la idea hasta que el sistema funciona en producción.',
  ],
  expertise: [
    { icon: 'cloud', title: 'Arquitectura cloud AWS', text: 'Diseño de soluciones en la nube con AWS, y servidores Linux (CentOS y Ubuntu) con Apache, MariaDB, PHP y firewall.', tags: ['AWS', 'Linux', 'Apache'] },
    { icon: 'web', title: 'Desarrollo web', text: 'Sitios, portales, tiendas y plataformas con PHP (Laravel), React, Vue, Angular y Vite, con API REST.', tags: ['PHP', 'React', 'Vue', 'Angular'] },
    { icon: 'mobile', title: 'Apps móviles', text: 'Aplicaciones para Android e iOS con Flutter, conectadas a bases de datos y APIs, y juegos con Flame.', tags: ['Flutter', 'Flame', 'Android', 'iOS'] },
    { icon: 'code', title: 'Software a medida', text: 'Sistemas de gestión y utilidades de escritorio con Python, .NET / VB.NET y Java.', tags: ['Python', '.NET', 'Java'] },
    { icon: 'db', title: 'Bases de datos', text: 'Diseño, mantenimiento y optimización de bases de datos, reportes y migraciones.', tags: ['MySQL', 'PostgreSQL', 'SQL Server', 'Oracle'] },
    { icon: 'bulb', title: 'Desarrollo asistido por IA', text: 'Análisis, generación y revisión de código, depuración, pruebas automatizadas y documentación con Claude, Gemini y Copilot.', tags: ['Claude Code', 'Gemini', 'Copilot'] },
    { icon: 'search', title: 'SEO y marketing digital', text: 'Posicionamiento web con Google Analytics, Search Console, Tag Manager y Google My Business; WordPress y mailings.', tags: ['SEO', 'Analytics', 'WordPress'] },
    { icon: 'shield', title: 'Servidores y seguridad', text: 'Administración de servidores (NOC), seguridad de la información (ISO 27001) y seguridad web.', tags: ['Windows Server', 'ISO 27001'] },
  ],
  stack: ['Python', 'PHP', 'JavaScript', '.NET', 'Java', 'SQL', 'Laravel', 'React', 'Vue', 'Angular', 'Vite', 'Node.js', 'Flutter', 'Flame', 'MySQL', 'PostgreSQL', 'SQL Server', 'Oracle', 'Supabase', 'AWS', 'Linux', 'Apache', 'WordPress', 'Claude Code'],
  career: [
    { period: 'Sep 2023 — Actualidad', org: 'CRONOSF DEV · Freelance', role: 'Fundador y desarrollador full stack', text: 'Desarrollo web, apps móviles y software a medida con Python, .NET, PHP y JavaScript, apoyado en IA. SEO, servidores Linux y mantenimiento de bases de datos.', now: true },
    { period: 'Sep 2020 — Ago 2023', org: 'Grupo San Pablo', role: 'Webmaster · Marketing', text: 'Aplicaciones, páginas y landing pages con PHP y JavaScript (API REST), SEO con herramientas de Google, WordPress, mailings masivos y servidores web en Linux.' },
    { period: 'Ene 2020 — Ago 2020', org: 'Solincorp S.A.C.', role: 'Desarrollador de sistemas', text: 'Aplicaciones web en PHP y Laravel, aplicaciones en Java y MySQL, y soporte en soluciones ERP.' },
    { period: 'May 2018 — Nov 2019', org: 'CICSA Perú S.A.C.', role: 'IT Senior', text: 'Desarrollo y actualización de sistemas en PHP y MySQL, administración de servidores en el NOC, sistema de tickets, reportes en Crystal Reports y seguridad ISO 27001.' },
    { period: 'Nov 2017 — May 2018', org: 'Urbano Express S.A.C.', role: 'Gestor de ruta (inhouse)', text: 'Gestión y monitoreo de rutas logísticas, administración de bases de datos y reportes.' },
    { period: 'Feb 2017 — Jun 2017', org: 'Municipalidad de San Miguel', role: 'IT Senior · Administrador de sistemas', text: 'Análisis, desarrollo e implementación de un sistema para la subgerencia de RR. HH.' },
    { period: 'Dic 2013 — Jul 2016', org: 'Axeso5 / Xplay', role: 'e-Sport Commentator · Streaming', text: 'Comentarista de torneos de e-Sports y encargado del área audiovisual (streaming en YouTube y Twitch), además de administración de bases de datos SQL Server.' },
    { period: 'Feb 2012 — Abr 2012', org: 'Servicios Aéreos Los Andes', role: 'IT Senior · Soporte ERP', text: 'Soporte de sistema ERP, consultas en SQL Server y reportes en Crystal Reports.' },
    { period: 'Sep 2011 — Ene 2012', org: 'Corplel S.A.C.', role: 'IT Senior · Soporte técnico', text: 'Soporte de equipos y servidores, administración de bases de datos y de Active Directory.' },
    { period: 'Feb 2008 — Ene 2010', org: 'Mego Networks · Accent Contact Center', role: 'IT Senior · Soporte técnico', text: 'Soporte del área de sistemas, administración de bases de datos y desarrollo de un sistema en Visual Basic .NET.' },
  ],
  games: [
    { period: '2013 — 2016', icon: 'mic', title: 'Comentarista de e-Sports', text: 'En Axeso5 / Xplay analicé y comenté torneos de Operation7 y Heroes of Newerth, y estuve a cargo del streaming y los canales de YouTube y Twitch.' },
    { period: 'Comunidad', icon: 'video', title: 'Canal de YouTube @Cronosfvr', text: 'Mi canal de YouTube, con contenido de videojuegos y tecnología.', href: 'https://www.youtube.com/@Cronosfvr' },
    { period: 'Hoy', icon: 'game', title: 'Desarrollador de videojuegos', text: 'Creo juegos web y móviles con Flutter, Flame y React: RPG táctico, shooter espacial, defensa de torretas y un juego de cartas coleccionables, con IA como copiloto de análisis y pruebas.', link: ['/proyectos/juegos-app/', 'Ver juegos'] },
  ],
  education: [
    { icon: 'award', title: 'AWS Cloud Solutions Architect', org: 'Coursera', period: '2023' },
    { icon: 'code', title: 'Python de básico a avanzado (86 h)', org: 'Udemy', period: '2025' },
    { icon: 'grad', title: 'Título en Computación e Informática', org: 'INSTTEL — Instituto Tecnológico de Lima', period: '2004 — 2007' },
    { icon: 'grad', title: 'Certificado de Tendencias Tecnológicas', org: 'INSTTEL', period: '2004 — 2007' },
    { icon: 'web', title: 'Inglés técnico avanzado', org: 'INSTTEL', period: 'Idiomas' },
  ],
  featured: ['juegos-app', 'juegos-web', 'monitoreo', 'a-medida'],
}
