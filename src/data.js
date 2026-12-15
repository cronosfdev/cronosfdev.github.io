// Contenido editable del sitio. Cambia textos aquí sin tocar los componentes.

export const CONTACT = {
  email: 'cronosfvr@gmail.com',
  phoneDisplay: '+51 994 370 414',
  whatsapp: 'https://wa.me/51994370414',
  location: 'Lima, Perú',
}

export const SERVICES = [
  { icon: 'web', title: 'Sitios Web', text: 'Modernos, rápidos y escalables: corporativos, portales, landing pages y tiendas online.' },
  { icon: 'mobile', title: 'Apps Móviles', text: 'Aplicaciones nativas y multiplataforma para iOS & Android, listas para las tiendas.' },
  { icon: 'code', title: 'Desarrollo a medida', text: 'Sistemas de gestión, paneles de administración y software diseñado para tu operación.' },
  { icon: 'cloud', title: 'Soluciones Digitales', text: 'Integraciones, automatización, APIs y servicios en la nube para hacer crecer tu negocio.' },
]

export const SCOPE = [
  'Sitios corporativos y portales',
  'Tiendas online y e-commerce',
  'Apps móviles iOS & Android',
  'Sistemas de gestión a medida',
  'Paneles de administración',
  'APIs y backend',
  'Bases de datos y migraciones',
  'Pasarelas de pago e integraciones',
  'Automatización de procesos',
  'Videojuegos web y móviles',
  'Mantenimiento y soporte',
  'Consultoría técnica',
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
        { title: 'Risava Company', tech: 'React · Web corporativa', text: 'Sitio web corporativo de la empresa Risava: presentación de servicios, identidad de marca y contacto, con carga rápida y diseño adaptable.' },
        { title: 'Catálogo industrial CIRSA', tech: 'HTML · CSS · JavaScript', text: 'Sitio corporativo con catálogo por categorías de producto: acoples, abrazaderas y adaptadores hidráulicos, con fichas claras y navegación por familia.' },
        { title: 'Portal de salud "Mes del corazón"', tech: 'HTML · PHP', text: 'Sitio informativo de prevención cardiovascular (chequeos médicos, hábitos) con formulario de contacto por correo.' },
      ]},
    ],
  },
  {
    id: 'juegos', label: 'JUEGOS',
    subs: [
      { id: 'juegos-web', label: 'Web', items: [
        { title: 'MapleBull Web', tech: 'React · PHP · MySQL', text: 'Portal para un servidor de juego: registro, login, recuperación de contraseña, perfil de cuenta y panel de administración conectado al esquema real del servidor.' },
        { title: 'Liga de clanes', tech: 'PHP · MySQL', text: 'Sistema web de liga para comunidades de jugadores: clanes, partidas, resultados y tablas de posiciones.' },
        { title: 'Ranking y monedas (Leaderboard)', tech: 'PHP · API REST', text: 'Servicio para juegos que guarda usuarios, monedas y puntuación, y devuelve el ranking en tiempo real.' },
      ]},
      { id: 'juegos-app', label: 'App móvil', items: [] },
      { id: 'juegos-retro', label: 'Retro', items: [
        { title: 'Traducciones de juegos retro (SNES)', tech: 'Python · ROM hacking', text: 'Traducción al español de clásicos de Super Nintendo: extracción de textos, edición de fuentes, diálogos y reinserción en la ROM, con herramientas propias en Python.' },
      ]},
    ],
  },
  {
    id: 'soluciones', label: 'SOLUCIONES',
    subs: [
      { id: 'sap', label: 'SAP', items: [] },
      { id: 'erp', label: 'ERP', items: [
        { title: 'Sistema de inventario', tech: 'Python · Base de datos', text: 'Control de productos y existencias: altas, bajas, consultas y reportes de stock para pequeños y medianos negocios.' },
      ]},
      { id: 'utilidades', label: 'Utilidades PC', items: [
        { title: 'PC Remote', tech: 'Python', text: 'Herramienta para controlar tu PC a distancia desde otro dispositivo: acciones remotas rápidas sin instalar software pesado.' },
        { title: 'LimpiadorPC', tech: 'Python · Tkinter', text: 'App de escritorio para Windows que limpia archivos basura, mueve carpetas pesadas a otro disco mediante junctions y audita rutas en proyectos. Se distribuye como .exe.' },
      ]},
      { id: 'agendas', label: 'Agendas', items: [
        { title: 'Agenda de citas médicas', tech: 'Web / App móvil', text: 'Gestión de citas para clínicas y consultorios: reserva por paciente y especialista, calendario y control de la atención.' },
      ]},
    ],
  },
]
