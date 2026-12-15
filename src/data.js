// Contenido editable del sitio. Cambia textos aquí sin tocar los componentes.

export const CONTACT = {
  email: 'cronosfvr@gmail.com',
  phoneDisplay: '+51 994 370 414',
  whatsapp: 'https://wa.me/51994370414?text=Hola%20CRONOSF%20DEV%2C%20estoy%20interesado%20en%20consultar%20sobre%20un%20desarrollo',
  location: 'Lima, Perú',
}

export const SOCIALS = [
  { id: 'linkedin', label: 'LinkedIn', url: 'https://www.linkedin.com/in/flavio-vasquez' },
  { id: 'facebook', label: 'Facebook', url: 'https://www.facebook.com/cronosf' },
  { id: 'youtube', label: 'YouTube', url: 'https://www.youtube.com/@Cronosfvr' },
  { id: 'discord', label: 'Discord', url: 'https://discord.com/users/331504835180363787' },
]

export const SERVICES = [
  { icon: 'web', title: 'Sitios Web', text: 'Modernos, rápidos y escalables: corporativos, portales, landing pages y tiendas online.' },
  { icon: 'mobile', title: 'Apps Móviles', text: 'Aplicaciones nativas y multiplataforma para iOS & Android, listas para las tiendas.' },
  { icon: 'code', title: 'Desarrollo a medida', text: 'Sistemas de gestión, paneles de administración y software diseñado para tu operación.' },
  { icon: 'cloud', title: 'Soluciones Digitales', text: 'Integraciones, automatización, APIs y servicios en la nube para hacer crecer tu negocio.' },
]

export const SCOPE = [
  { icon: 'web', title: 'Sitios corporativos y portales', text: 'Presencia profesional, rápida y optimizada para buscadores.' },
  { icon: 'cart', title: 'Tiendas online y e-commerce', text: 'Catálogo, carrito, pagos y gestión de pedidos.' },
  { icon: 'mobile', title: 'Apps móviles iOS & Android', text: 'Aplicaciones nativas y multiplataforma con Flutter.' },
  { icon: 'layers', title: 'Sistemas de gestión a medida', text: 'ERP, inventarios y flujos de trabajo a tu medida.' },
  { icon: 'panel', title: 'Paneles de administración', text: 'Control total de tus datos, usuarios y contenidos.' },
  { icon: 'server', title: 'APIs y backend', text: 'Servicios seguros y escalables para tus apps.' },
  { icon: 'db', title: 'Bases de datos y migraciones', text: 'Diseño, optimización y traslado sin perder información.' },
  { icon: 'card', title: 'Pasarelas de pago e integraciones', text: 'PayPal, facturación electrónica y servicios de terceros.' },
  { icon: 'zap', title: 'Automatización de procesos', text: 'Menos tareas repetitivas, más tiempo para tu negocio.' },
  { icon: 'game', title: 'Videojuegos web y móviles', text: 'Juegos multijugador, cartas, 2D y más.' },
  { icon: 'support', title: 'Mantenimiento y soporte', text: 'Actualizaciones, mejoras y atención cuando la necesites.' },
  { icon: 'bulb', title: 'Consultoría técnica', text: 'Te ayudamos a elegir la mejor tecnología para tu idea.' },
]

export const GAMES = [
  { title: 'Juegos web', text: 'Juegos para navegador creados con JavaScript y React, jugables en cualquier dispositivo.' },
  { title: 'Juegos móviles', text: 'Prototipos y juegos para Android desarrollados con enfoque en rendimiento y diversión.' },
  { title: 'Analizados junto con IA', text: 'Analizamos y construimos con apoyo de IA (Claude) para iterar más rápido sin perder calidad.' },
]

export const STACK = ['React', 'Flutter', 'Node.js', 'JavaScript', 'PHP', 'Python', 'MySQL', 'PostgreSQL', 'Android', 'iOS']

// Explorador de proyectos (menú "Proyectos"). Edita/añade items aquí.
// Cada item: { title, tech, text, kind }
export const PROJECTS = [
  {
    id: 'web', label: 'WEB',
    subs: [
      { id: 'ecommerce', label: 'E-commerce', items: [
        { title: 'Disfraces Charo', tech: 'PHP · MySQL · CMS', text: 'Tienda online de disfraces con catálogo, detalle de producto, carrito, checkout, cuentas de cliente y confirmación de pedido. Incluye panel de administración, CMS de contenidos, API para app móvil y base para facturación electrónica.' },
        { title: 'BlackDrama Shop', tech: 'Tienda online', text: 'Tienda online de moda con catálogo visual, imágenes de producto cuidadas y experiencia de compra pensada para móvil.' },
        { title: 'Tienda móvil con Flutter y MySQL', tech: 'Flutter · MySQL', text: 'Aplicación de tienda en línea conectada a una base de datos MySQL: catálogo de productos, carrito y gestión de pedidos desde el móvil.' },
      ]},
      { id: 'corporativas', label: 'Corporativas', items: [
        { title: 'Full Ice E.I.R.L', tech: 'PHP · MySQL · Panel admin', text: 'Sitio web de empresa de aire acondicionado: servicios, planes y precios, equipo, testimonios, preguntas frecuentes y solicitud de cotización en línea. Incluye panel de administración para gestionar contenidos, mensajes y formularios recibidos, y una API que alimenta su aplicativo móvil.' },
        { title: 'The RIVA Company', tech: 'React · Vite · Supabase · CMS', text: 'Sitio corporativo en inglés para una marca de pisos de madera de roble europeo: colecciones de producto, proyectos, profesionales, localizador de showrooms, blog y preguntas frecuentes. Incluye CMS propio para editar páginas, menús, proyectos, blog, formularios y mensajes, con SEO optimizado.' },
        { title: 'Catálogo industrial CIRSA', tech: 'HTML · CSS · JavaScript', text: 'Sitio corporativo con catálogo por categorías de producto: acoples, abrazaderas y adaptadores hidráulicos, con fichas claras y navegación por familia.' },
        { title: 'Portal de salud "Mes del corazón"', tech: 'HTML · PHP', text: 'Sitio informativo de prevención cardiovascular (chequeos médicos, hábitos) con formulario de contacto por correo.' },
      ]},
    ],
  },
  {
    id: 'juegos', label: 'JUEGOS',
    subs: [
      { id: 'juegos-web', label: 'Web', items: [
        { title: 'Bull Games TCG — versión web', img: '/games/card-back.png', portrait: true, tech: 'React · TypeScript · Node · Supabase', text: 'Plataforma web de juego de cartas multijugador: tablero con fases de turno, partidas PvP y contra IA, selección de mazos, amigos y chat, rankings, tienda con pagos PayPal y panel de administración. Backend en Node con motor de juego y sockets en tiempo real.' },
        { title: 'MapleBull Web', tech: 'React · PHP · MySQL', text: 'Portal para un servidor de juego: registro, login, recuperación de contraseña, perfil de cuenta y panel de administración conectado al esquema real del servidor.' },
        { title: 'Liga de clanes', tech: 'PHP · MySQL', text: 'Sistema web de liga para comunidades de jugadores: clanes, partidas, resultados y tablas de posiciones.' },
        { title: 'Ranking y monedas (Leaderboard)', tech: 'PHP · API REST', text: 'Servicio para juegos que guarda usuarios, monedas y puntuación, y devuelve el ranking en tiempo real.' },
      ]},
      { id: 'juegos-app', label: 'App móvil', items: [
        { title: 'PlayerTracker', img: '/games/playertracker.png', tech: 'Flutter · Android · APIs de juegos', text: 'Tu perfil en todos los juegos: consulta estadísticas, rangos y progreso de jugadores de distintos títulos desde una sola app. Publicada para Android con versiones en distribución, anuncios y compras integradas.' },
        { title: 'Bull Games TCG — app Android', img: '/games/card-back.png', portrait: true, tech: 'Flutter · Socket · Android', text: 'Juego de cartas coleccionables (TCG) para móvil: colección, mazos, sobres de cartas, partidas PvP en tiempo real con lobby, amigos y chat, rankings, tienda con Bull Coins y panel de administración.' },
        { title: 'Defenders Tactics (Kryvandel)', img: '/games/defenders-tactics.png', tech: 'Flutter · Flame · Android', text: 'RPG táctico isométrico por turnos con arte pixel art: campaña con mundos y niveles, héroes y enemigos con habilidades, magias, objetos y tienda, duelos por escuadrones y actualizaciones dentro de la app.' },
        { title: 'Galaxy Impact', img: '/games/galaxy-impact.png', tech: 'Flutter · Android', text: 'Shooter espacial de acción con niveles temáticos (planeta de hielo, mundo volcánico, nebulosa), jefes finales, efectos y música, con estética sci-fi neón retro.' },
        { title: 'Turrets Defend — Endless Mode', img: '/games/turrets-defend.png', tech: 'Flutter · API · Android', text: 'Juego de defensa con torretas: coloca y mejora tus defensas contra oleadas sin fin, con jefes, efectos de ataque y explosiones, audio, idiomas y servidor propio para datos y actualizaciones.' },
      ]},
    ],
  },
  {
    id: 'soluciones', label: 'SOLUCIONES',
    subs: [
      { id: 'sap', label: 'SAP', items: [] },
      { id: 'erp', label: 'ERP', items: [
        { title: 'Sistema Hotelero', tech: 'Sistema a medida', text: 'Sistema de gestión hotelera a medida: reservas, control de habitaciones, check-in y check-out, clientes, cobros y reportes para hoteles y hostales, adaptado a la operación de cada negocio.' },
        { title: 'Sistema de inventario', tech: 'Python · Base de datos', text: 'Control de productos y existencias: altas, bajas, consultas y reportes de stock para pequeños y medianos negocios.' },
      ]},
      { id: 'dashboards', label: 'Dashboards', items: [
        { title: 'Dashboard de analíticas de tienda', art: 'dashboard', tech: 'PHP · Google Analytics 4 · MySQL', text: 'Tablero para una tienda online con métricas de visitas y pedidos conectado a Google Analytics 4, y reportes de pedidos en PDF para exportar o imprimir.' },
        { title: 'Dashboard de operación (Full Ice)', art: 'dashboard', tech: 'PHP · MySQL · Estadísticas', text: 'Tablero para una empresa de servicios con estadísticas, cotizaciones recibidas, mensajes, formularios y notificaciones en un solo lugar.' },
      ]},
      { id: 'paneles', label: 'Paneles admin', items: [
        { title: 'Panel de administración de comunidad (Dabrezz Retro)', art: 'admin', tech: 'Python · Tkinter · MariaDB', text: 'Panel con roles (Player, Admin, Developer) para gestionar jugadores: búsqueda, baneos, expulsiones, silencios, fecha de acceso, cambio de nick y contraseña, banderas anti-colusión, ajustes del servidor y anuncios a todos los conectados.' },
        { title: 'CMS de The RIVA Company', art: 'admin', tech: 'React · Supabase', text: 'Panel para editar páginas, menús, pie de página, blog, proyectos, formularios y mensajes, con gestión de usuarios, ajustes del sitio e integración con Search Console.' },
        { title: 'Panel de administración Full Ice', art: 'admin', tech: 'PHP · MySQL', text: 'Gestión de servicios, precios, equipo, testimonios, textos, tema visual, correo SMTP, formularios y cotizaciones recibidas de todo el sitio web.' },
        { title: 'Panel de tienda Disfraces Charo', art: 'admin', tech: 'PHP · MySQL · SUNAT', text: 'Administración de productos y pedidos con comprobantes en PDF y módulo de facturación electrónica (SUNAT), más correo de prueba y analíticas.' },
      ]},
      { id: 'monitoreo', label: 'Monitoreo de servidores', items: [
        { title: 'SALUD SERVER — monitor de servidor en vivo', art: 'monitor', tech: 'Python · asyncio · Linux', text: 'Monitor integrado al panel de un servidor de juegos en línea: CPU y RAM del proceso y del sistema, usuarios y salas activas, retraso del bucle de eventos, consultas SQL (tiempo medio, máximo y espera), tráfico de red, relay, hilos y descriptores. Gráficas de 15 minutos, 1 hora y 24 horas, con alertas automáticas con hora y carga del momento. Muy ligero: no expone nada en internet.' },
      ]},
      { id: 'utilidades', label: 'Utilidades PC', items: [
        { title: 'TRADUCING — Escucha. Traduce. Conecta.', img: '/games/traducing.png', tech: 'Python · Whisper · Piper · Windows', text: 'Traductor de voz en tiempo real para Windows: captura el audio del PC (Meet, Zoom, Discord, navegadores), lo reconoce, lo traduce y lo lee en tu idioma con voz natural, sin configurar nada en esas apps. Funciona con modelos locales sin conexión y también traduce documentos.' },
        { title: 'PC Mote', img: '/games/pcmote.png', tech: 'Flutter · Python · PHP', text: 'Control remoto de PCs Windows desde el celular: app móvil con inicio de sesión, lista de equipos en línea y comandos (apagar, reiniciar), junto a un agente en Python con bandeja del sistema que reporta el estado del equipo y ejecuta las acciones.' },
        { title: 'CleanMaster PC', img: '/games/cleanmaster.png', tech: 'Python · Tkinter', text: 'Limpieza inteligente para Windows: app de escritorio que limpia archivos basura, mueve carpetas pesadas a otro disco mediante junctions y audita rutas en proyectos. Se distribuye como .exe.' },
      ]},
      { id: 'agendas', label: 'Agendas', items: [
        { title: 'Sistema de citas médicas', tech: 'Next.js · Supabase · Tailwind', text: 'Plataforma de agenda para clínicas con varias sedes: recepción con la tabla del día, calendario, registro de pacientes y médicos, especialidades y ajustes. Con roles (administrador y personal), gestión de usuarios y cuatro temas visuales (claro, oscuro, sunset y aurora).' },
      ]},
      { id: 'a-medida', label: 'Solución a medida', items: [
        { title: 'Full Ice App — aplicativo a medida', tech: 'Flutter · API REST · Android/iOS', text: 'Aplicación móvil de gestión para una empresa de aire acondicionado: empresas y clientes, visitas técnicas, informes y reportes, adendas, marcación de asistencia, historial, envío por correo y módulo de administración. Conectada a la web mediante API.' },
      ]},
    ],
  },
]

// Sitios web publicados (miniaturas en /public/portfolio, generadas con scripts/shots.mjs)
export const PORTFOLIO = [
  { id: 'riva', name: 'The RIVA Company', url: 'https://www.therivacompany.com/', text: 'Sitio corporativo en inglés para pisos de madera de roble europeo, con colecciones, proyectos, showrooms y CMS propio.', tags: ['React', 'Supabase', 'CMS'] },
  { id: 'fullice', name: 'Full Ice Perú', url: 'https://fulliceperu.com/', text: 'Aire acondicionado en Lima: servicios, cotización en línea y panel de administración, conectado a su app móvil.', tags: ['PHP', 'MySQL', 'Panel admin'] },
  { id: 'blackdrama', name: 'Blackdrama Shop', url: 'https://theblackdrama.com/', text: 'Tienda online de streetwear premium con catálogo visual, pagos con Mercado Pago y Yape, y app Android.', tags: ['E-commerce', 'Pagos'] },
  { id: 'charo', name: 'Disfraces Charos', url: 'https://disfracescharos.com/', text: 'Tienda online de disfraces con catálogo, carrito, checkout, panel de administración y facturación electrónica.', tags: ['PHP', 'MySQL', 'SUNAT'] },
  { id: 'dabrezz', name: 'Dabrezz Store', url: 'https://dabrezzstore.com/', text: 'Tienda online de consolas retro, videojuegos y coleccionables con envíos a todo el Perú, catálogo con filtros, cuentas de cliente y panel de administración (CMS).', tags: ['Next.js', 'PHP', 'MySQL', 'CMS'] },
  { id: 'cirsa', name: 'CIRSA Perú', url: 'https://cirsaperu.com/', text: 'Sitio corporativo con catálogo de mangueras, acoples y productos industriales para la industria y la minería.', tags: ['HTML', 'CSS', 'JavaScript'] },
]
