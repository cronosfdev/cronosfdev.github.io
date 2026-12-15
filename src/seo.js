import { PROJECTS } from './data.js'
import * as EN from './en.js'
import { localize } from './paths.js'

export const SITE = 'https://cronosfdev.github.io'
export const BRAND = 'CRONOSF DEV'

export const HOME_TITLE = 'Desarrollador web y de apps móviles en Lima, Perú | CRONOSF DEV'
export const HOME_DESC = 'Desarrollador web y de aplicaciones móviles en Lima, Perú. Desarrollo a medida y soluciones a medida: sitios web, apps Android e iOS y sistemas. Más de 15 años de experiencia.'
export const KEYWORDS = 'desarrollador web, desarrollador web Lima, desarrollador aplicación mobile, desarrollador de aplicaciones móviles, desarrollador app, desarrollo de apps móviles Lima, desarrollo a medida, soluciones a medida, software a medida Perú, CRONOSF DEV, cronosfdev'

export const FAQ = [
  { q: '¿Qué hace un desarrollador web y de apps móviles?', a: 'Diseña, programa y publica sitios web, tiendas online, aplicaciones móviles y sistemas. En CRONOSF DEV nos encargamos de todo el proceso: análisis de tu idea, diseño, desarrollo, publicación y soporte posterior.' },
  { q: '¿Desarrollan aplicaciones móviles para Android e iOS?', a: 'Sí. Desarrollamos aplicaciones móviles con Flutter, que permite una misma app para Android e iOS, y las conectamos con bases de datos, APIs y paneles de administración. Algunas de nuestras apps ya están publicadas.' },
  { q: '¿Qué es el desarrollo a medida?', a: 'Es crear software pensado exactamente para tu negocio, en lugar de adaptarte a una herramienta genérica. Define tus procesos, tus reportes y tu forma de trabajar, y el sistema se construye para eso.' },
  { q: '¿Qué son las soluciones a medida y para quién son?', a: 'Son sistemas, paneles, dashboards, integraciones y automatizaciones diseñados para resolver un problema concreto de tu empresa: inventarios, reservas, citas, facturación, monitoreo de servidores y más. Sirven a pequeños negocios y a empresas.' },
  { q: '¿Trabajan con clientes fuera de Lima?', a: 'Sí. Estamos en Lima, Perú, y trabajamos de forma remota con clientes de todo el país y del exterior, con reuniones por videollamada y seguimiento continuo.' },
  { q: '¿Cómo solicito una cotización?', a: 'Escríbenos desde la sección de contacto o por WhatsApp y cuéntanos qué necesitas. Te respondemos con una propuesta para tu sitio web, app móvil o sistema a medida.' },
]

export const SERVICE_PAGES = [
  {
    slug: 'desarrollador-web', crumb: 'Desarrollador web', icon: 'web',
    title: 'Desarrollador web en Lima, Perú — Sitios y tiendas online | CRONOSF DEV',
    description: 'Desarrollador web en Lima, Perú. Creamos sitios web corporativos, tiendas online, portales y paneles de administración rápidos, seguros y optimizados para Google.',
    keywords: 'desarrollador web, desarrollador web Lima, desarrollo de páginas web Perú, tienda online, sitio web corporativo',
    eyebrow: 'Desarrollo web profesional', h1: 'Desarrollador web en Lima, Perú',
    intro: ['Creamos sitios web modernos, rápidos y fáciles de administrar: webs corporativas, tiendas online, portales con cuentas de usuario y plataformas a medida. Cada proyecto se diseña para que tus clientes te encuentren, confíen en ti y te contacten.', 'Con más de 15 años de experiencia, trabajamos con React, PHP, Node.js y bases de datos MySQL y PostgreSQL, y entregamos un sitio listo para publicar, con panel para que gestiones tus contenidos.'],
    points: [
      { icon: 'building', t: 'Sitios corporativos', d: 'Presencia profesional con catálogo, servicios, blog y formularios de contacto.' },
      { icon: 'cart', t: 'Tiendas online', d: 'Catálogo, carrito, pagos, pedidos y facturación electrónica.' },
      { icon: 'panel', t: 'Paneles y CMS', d: 'Edita textos, imágenes, menús y proyectos sin tocar código.' },
      { icon: 'zap', t: 'Rápidas y optimizadas', d: 'Carga ágil, diseño adaptable a móvil y buenas prácticas de SEO.' },
      { icon: 'card', t: 'Pagos e integraciones', d: 'PayPal, correo, Google Analytics y servicios de terceros.' },
      { icon: 'support', t: 'Soporte continuo', d: 'Mantenimiento, mejoras y actualizaciones después de publicar.' },
    ],
    related: ['ecommerce', 'corporativas', 'paneles'],
  },
  {
    slug: 'desarrollo-apps-moviles', crumb: 'Desarrollo de apps móviles', icon: 'mobile',
    title: 'Desarrollador de aplicaciones móviles Android e iOS en Lima | CRONOSF DEV',
    description: 'Desarrollador de apps móviles en Lima, Perú. Aplicaciones Android e iOS con Flutter, conectadas a tu base de datos y panel de administración. Publicación en tiendas.',
    keywords: 'desarrollador aplicación mobile, desarrollador app, desarrollador de aplicaciones móviles, desarrollo de apps móviles Lima, apps Android iOS, Flutter',
    eyebrow: 'Apps para Android e iOS', h1: 'Desarrollador de aplicaciones móviles (Android e iOS)',
    intro: ['Desarrollamos aplicaciones móviles para negocios, servicios y videojuegos: desde la idea y el diseño hasta la publicación en las tiendas. Con Flutter creamos una sola app para Android e iOS, con buen rendimiento y una experiencia fluida.', 'Conectamos tu app con bases de datos, APIs y paneles de administración, e incluimos funciones como inicio de sesión, notificaciones, pagos, mapas, tiempo real y actualizaciones dentro de la app.'],
    points: [
      { icon: 'mobile', t: 'Android e iOS', d: 'Una base de código para ambas plataformas con Flutter.' },
      { icon: 'server', t: 'Conectadas a tu sistema', d: 'API y base de datos para que tu app y tu web compartan información.' },
      { icon: 'game', t: 'Juegos móviles', d: 'RPG, defensa, cartas y shooters 2D, con multijugador y rankings.' },
      { icon: 'card', t: 'Compras y anuncios', d: 'Pagos dentro de la app y monetización cuando el proyecto lo necesita.' },
      { icon: 'cloud', t: 'Publicación y updates', d: 'Subida a las tiendas y actualizaciones automáticas dentro de la app.' },
      { icon: 'support', t: 'Mantenimiento', d: 'Correcciones, mejoras y nuevas versiones tras el lanzamiento.' },
    ],
    related: ['juegos-app', 'a-medida'],
  },
  {
    slug: 'desarrollo-a-medida', crumb: 'Desarrollo a medida', icon: 'code',
    title: 'Desarrollo a medida: software y sistemas hechos para tu negocio | CRONOSF DEV',
    description: 'Desarrollo a medida en Lima, Perú: software, sistemas de gestión, ERP, agendas y paneles hechos para tu negocio. Análisis, desarrollo, puesta en marcha y soporte.',
    keywords: 'desarrollo a medida, software a medida Perú, sistema a medida, ERP a medida, desarrollo de software Lima',
    eyebrow: 'Software hecho para ti', h1: 'Desarrollo a medida: software hecho para tu negocio',
    intro: ['El desarrollo a medida construye el sistema que tu negocio necesita, sin pagar por funciones que no usas ni adaptar tu forma de trabajar a un software genérico. Analizamos tus procesos y diseñamos una solución a tu medida.', 'Hemos creado sistemas de inventario, gestión hotelera, agendas de citas médicas, aplicativos móviles para empresas de servicios y paneles de control, entre otros.'],
    points: [
      { icon: 'layers', t: 'Sistemas de gestión', d: 'Inventarios, ventas, clientes, reservas y reportes en un solo sistema.' },
      { icon: 'calendar', t: 'Agendas y citas', d: 'Reservas, calendarios y control de atención para clínicas y servicios.' },
      { icon: 'mobile', t: 'Apps para tu equipo', d: 'Visitas técnicas, informes, asistencia y trabajo en campo desde el móvil.' },
      { icon: 'db', t: 'Datos y migraciones', d: 'Bases de datos bien diseñadas y migración desde tus archivos actuales.' },
      { icon: 'zap', t: 'Automatización', d: 'Elimina tareas repetitivas con herramientas hechas a tu proceso.' },
      { icon: 'bulb', t: 'Acompañamiento', d: 'Te ayudamos a definir alcance y prioridades antes de programar.' },
    ],
    related: ['erp', 'agendas', 'a-medida'],
  },
  {
    slug: 'soluciones-a-medida', crumb: 'Soluciones a medida', icon: 'cloud',
    title: 'Soluciones a medida: dashboards, paneles, ERP y automatización | CRONOSF DEV',
    description: 'Soluciones a medida para empresas en Perú: dashboards, paneles administrativos, monitoreo de servidores, ERP, integraciones y automatización de procesos.',
    keywords: 'soluciones a medida, soluciones digitales, dashboard a medida, panel administrativo, monitoreo de servidores, automatización de procesos',
    eyebrow: 'Soluciones digitales', h1: 'Soluciones a medida para tu empresa',
    intro: ['Diseñamos soluciones digitales a medida para problemas concretos: ver tus datos en un dashboard, administrar tu negocio desde un panel, monitorear tus servidores, integrar sistemas o automatizar procesos que hoy haces a mano.', 'Cada solución se construye sobre tecnología probada y queda documentada, con paneles claros para que tu equipo pueda usarla desde el primer día.'],
    points: [
      { icon: 'chart', t: 'Dashboards', d: 'Métricas y reportes claros, conectados a tus propios datos.' },
      { icon: 'panel', t: 'Paneles administrativos', d: 'Usuarios, roles, contenidos, pedidos y ajustes en un solo lugar.' },
      { icon: 'pulse', t: 'Monitoreo de servidores', d: 'CPU, memoria, usuarios, base de datos y alertas en tiempo real.' },
      { icon: 'server', t: 'APIs e integraciones', d: 'Conecta tus sistemas, tu web, tus apps y servicios de terceros.' },
      { icon: 'zap', t: 'Automatización', d: 'Procesos que se ejecutan solos y te ahorran horas de trabajo.' },
      { icon: 'cloud', t: 'Nube y despliegue', d: 'Puesta en marcha en servidores propios o en la nube, con soporte.' },
    ],
    related: ['dashboards', 'paneles', 'monitoreo'],
  },
]
export const SERVICE_LINKS = ['/desarrollador-web/', '/desarrollo-apps-moviles/', '/desarrollo-a-medida/', '/soluciones-a-medida/']

const subs = PROJECTS.flatMap((g) => g.subs.map((s) => ({ ...s, group: g })))
export const projectSubs = () => subs.filter((s) => s.items.length > 0)
export const findSub = (id) => subs.find((s) => s.id === id)

const esRoutes = () => [
  { path: '/', kind: 'home', title: HOME_TITLE, description: HOME_DESC, keywords: KEYWORDS, priority: '1.0' },
  { path: '/bio/', kind: 'bio', title: 'Flavio Vásquez Rojas — CEO de CRONOSF DEV | Desarrollador y analista cloud AWS', description: 'Flavio Vásquez Rojas, CEO de CRONOSF DEV: desarrollador full stack y analista cloud con conocimientos en arquitectura AWS. Trayectoria, tecnologías, certificaciones y proyectos en Lima, Perú.', keywords: 'Flavio Vásquez Rojas, CEO CRONOSF DEV, desarrollador full stack Lima, analista cloud AWS, arquitectura cloud AWS, desarrollador web, desarrollador de apps móviles', priority: '0.8' },
  ...SERVICE_PAGES.map((p) => ({ path: `/${p.slug}/`, kind: 'service', page: p, title: p.title, description: p.description, keywords: p.keywords, priority: '0.9' })),
  ...projectSubs().map((s) => ({
    path: `/proyectos/${s.id}/`, kind: 'project', sub: s.id,
    title: `Proyectos de ${s.label} (${s.group.label.toLowerCase()}) | ${BRAND}`,
    description: `Proyectos de ${s.label} desarrollados por ${BRAND} en Lima, Perú: ${s.items.slice(0, 3).map((i) => i.title.split(' — ')[0]).join(', ')}. Desarrollo a medida de ${s.group.label.toLowerCase()}.`,
    keywords: `proyectos de ${s.label}, desarrollo a medida, ${KEYWORDS.split(', ').slice(0, 3).join(', ')}`,
    priority: '0.7',
  })),
]

const enRoute = (r) => {
  const base = { ...r, lang: 'en', path: localize(r.path, 'en'), alt: r.path }
  if (r.kind === 'home') return { ...base, title: EN.HOME_TITLE, description: EN.HOME_DESC, keywords: EN.KEYWORDS }
  if (r.kind === 'bio') return { ...base, ...EN.BIO_SEO }
  if (r.kind === 'service') { const e = EN.SERVICE_PAGES[r.page.slug]; return { ...base, title: e.title, description: e.description, keywords: e.keywords } }
  const e = EN.SUBS[r.sub]
  const grp = EN.GROUPS[findSub(r.sub).group.id]
  return {
    ...base,
    title: `${e.label} projects (${grp.toLowerCase()}) | ${BRAND}`,
    description: `${e.label} projects developed by ${BRAND} in Lima, Peru: ${e.items.slice(0, 3).map((i) => i.title.split(' — ')[0]).join(', ')}. Custom ${grp.toLowerCase()} development.`,
    keywords: `${e.label} projects, custom development, ${EN.KEYWORDS.split(', ').slice(0, 3).join(', ')}`,
  }
}

let routesCache
export const getRoutes = () => {
  if (routesCache) return routesCache
  const es = esRoutes().map((r) => ({ ...r, lang: 'es', alt: localize(r.path, 'en') }))
  routesCache = [...es, ...es.map((r) => enRoute({ ...r, alt: undefined }))]
  return routesCache
}

export const matchRoute = (pathname) => {
  const p = (pathname.endsWith('/') ? pathname : pathname + '/')
  return getRoutes().find((r) => r.path === p) || getRoutes()[0]
}
