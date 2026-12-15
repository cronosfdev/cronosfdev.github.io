import { createContext, useContext } from 'react'
import { CONTACT, SERVICES, SCOPE, GAMES, PROJECTS, PORTFOLIO } from './data.js'
import { BIO } from './bio.js'
import { FAQ, SERVICE_PAGES } from './seo.js'
import * as EN from './en.js'
import { localize } from './paths.js'

export const LangCtx = createContext('es')
export const useLang = () => useContext(LangCtx)

const ES_UI = {
  home: 'Inicio', services: 'Servicios', projects: 'Proyectos', bio: 'BIO', contact: 'Contacto', contactUs: 'Contáctanos', menu: 'Menú',
  tagline: 'Desarrollador web y de apps móviles en Lima, Perú. Desarrollo y soluciones a medida.',
  meetCeo: 'Conoce al CEO → BIO', footLoc: 'Lima, Perú',
  waLabel: 'Escríbenos por WhatsApp', topLabel: 'Volver arriba',
  h1: 'Desarrollador web · Apps móviles · Software a medida en Lima, Perú',
  slogan1: 'Ideas en código,', slogan2: 'soluciones reales.',
  leadA: 'Somos desarrolladores web y de aplicaciones móviles con más de ', leadB: '15 años de experiencia', leadC: '. Ofrecemos desarrollo a medida y soluciones a medida: sitios web, apps para Android e iOS y sistemas para tu negocio, desde Lima, Perú.',
  viewProjects: 'Ver proyectos', heroAlt: 'CRONOSF DEV — desarrollador web y de apps móviles',
  yrs: 'años de experiencia', yrsSub: 'desarrollando software profesional',
  proj: 'proyectos en portafolio', projSub: 'web, móviles, juegos y sistemas',
  plat: 'plataformas',
  svcEyebrow: 'Tu proyecto, nuestra tecnología', svcH2: 'Servicios de desarrollo web, apps y software a medida', more: 'Ver más →',
  scopeEyebrow: 'Todo en un solo equipo', scopeH: 'Soluciones a tu alcance',
  prjEyebrow: 'Experiencia comprobada', prjH2: 'Proyectos', one: 'proyecto', many: 'proyectos', viewPage: 'Ver página →',
  soonH: 'Próximamente en esta categoría',
  soonA: (l) => `Estamos preparando esta galería. Si buscas una solución de ${l}, `, soonB: 'cuéntanos tu caso',
  gEyebrow: 'Level up', gH2: 'Juegos', gLead: 'También desarrollamos videojuegos multijugador, de cartas y 2D, construidos con apoyo de IA para llegar más rápido al siguiente nivel.', demoFoot: '▶ demo 2D · hecho con canvas',
  pwEyebrow: 'Sitios que hemos diseñado', pwLead: 'Sitios web reales y en línea, diseñados para verse bien tanto en computadora como en celular.', visit: 'Visitar', onDesktop: 'en computadora', onMobile: 'en celular', visitSite: 'Visitar sitio ↗',
  faqEyebrow: 'Resolvemos tus dudas', faqH2: 'Preguntas frecuentes',
  cEyebrow: 'Hablemos', cH2: 'Cuéntanos tu idea', cLead: 'Escríbenos y te respondemos con una propuesta para tu app, sitio web o sistema a medida.',
  name: 'Nombre', namePh: 'Tu nombre', email: 'Correo', emailPh: 'tu@correo.com', msg: 'Mensaje', msgPh: '¿Qué necesitas construir?', send: 'Enviar mensaje', subject: 'Consulta web',
  crumbs: 'Migas de pan', quote: 'Cotiza tu proyecto', waBtn: 'Escríbenos por WhatsApp', includes: 'Qué incluye', related: 'Proyectos relacionados',
  projTitle: (l) => `Proyectos de ${l}`,
  projLead: (l, g) => `Estos son proyectos de ${l.toLowerCase()} (${g.toLowerCase()}) desarrollados por CRONOSF DEV, desarrolladores web y de apps móviles en Lima, Perú. Cada uno se hizo a medida, con tecnología moderna y pensando en el negocio de nuestro cliente.`,
  similar: '¿Necesitas algo similar? Cotiza', back: 'Volver al inicio',
  bYrs: 'años de experiencia', bYrsSub: 'en sistemas y desarrollo', bProj: 'proyectos en portafolio', bProjSub: 'web, apps, juegos y sistemas',
  bOrg: 'empresas y organizaciones', bOrgSub: 'donde he trabajado',
  bTalk: 'Hablemos de tu proyecto',
  aboutEyebrow: 'Sobre mí', aboutH2: 'Código, nube e ideas que funcionan',
  expEyebrow: 'Especialidades', expH2: 'Lo que hago',
  carEyebrow: 'Trayectoria profesional', carH2: 'Más de 15 años construyendo sistemas',
  gamEyebrow: 'Línea de tiempo', gamH2: 'Mi historia con los videojuegos', viewChannel: 'Ver canal →', viewGames: 'Ver juegos',
  eduEyebrow: 'Formación', eduH2: 'Certificaciones y educación',
  featEyebrow: 'Portafolio', featH2: 'Proyectos destacados',
  jobTitle: 'CEO y fundador de CRONOSF DEV',
  knows: ['AWS', 'Arquitectura cloud', 'Desarrollo web', 'Apps móviles', 'Flutter', 'Python', 'PHP', 'Software a medida'],
  alumni: 'INSTTEL — Instituto Tecnológico de Lima',
  langLabel: 'Idioma',
}

const byIndex = (es, en) => (en ? es.map((x, i) => ({ ...x, ...(en[i] || {}) })) : es)

const build = (lang) => {
  if (lang !== 'en') {
    const subs = PROJECTS.flatMap((g) => g.subs)
    return { lang, UI: ES_UI, CONTACT, SERVICES, SCOPE, GAMES, PROJECTS, PORTFOLIO, BIO, FAQ, SERVICE_PAGES, findSub: (id) => subs.find((s) => s.id === id) }
  }
  const projects = PROJECTS.map((g) => ({
    ...g, label: EN.GROUPS[g.id] || g.label,
    subs: g.subs.map((s) => {
      const e = EN.SUBS[s.id]
      return { ...s, label: e.label, items: byIndex(s.items, e.items) }
    }),
  }))
  const subs = projects.flatMap((g) => g.subs)
  const bio = { ...BIO, ...EN.BIO,
    expertise: byIndex(BIO.expertise, EN.BIO.expertise),
    career: byIndex(BIO.career, EN.BIO.career),
    games: byIndex(BIO.games, EN.BIO.games).map((g) => (g.link ? { ...g, link: [g.link[0], EN.UI.viewGames] } : g)),
    education: byIndex(BIO.education, EN.BIO.education),
  }
  return {
    lang, UI: EN.UI, CONTACT, projects: undefined,
    SERVICES: byIndex(SERVICES, EN.SERVICES), SCOPE: byIndex(SCOPE, EN.SCOPE), GAMES: byIndex(GAMES, EN.GAMES),
    PROJECTS: projects,
    PORTFOLIO: PORTFOLIO.map((w) => ({ ...w, ...(EN.PORTFOLIO[w.id] || {}) })),
    BIO: bio, FAQ: EN.FAQ,
    SERVICE_PAGES: SERVICE_PAGES.map((p) => {
      const e = EN.SERVICE_PAGES[p.slug]
      return { ...p, ...e, points: byIndex(p.points, e.points) }
    }),
    findSub: (id) => subs.find((s) => s.id === id),
  }
}
const cache = {}
export const getData = (lang) => (cache[lang] ||= build(lang))
export const useData = () => getData(useLang())
export const useHref = () => { const l = useLang(); return (p) => localize(p, l) }
