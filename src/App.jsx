import { useState, useEffect, useRef } from 'react'
import GameCanvas from './GameCanvas.jsx'
import Art from './Art.jsx'
import { CONTACT, STACK, SOCIALS, PROJECTS } from './data.js'
import { SERVICE_LINKS, matchRoute } from './seo.js'
import { LangCtx, useData, useHref, getData } from './i18n.js'

const PATHS = {
  web: <><circle cx="12" cy="12" r="9" /><path d="M3 12h18M12 3c3 3 3 15 0 18M12 3c-3 3-3 15 0 18" /></>,
  mobile: <><rect x="7" y="2.5" width="10" height="19" rx="2.5" /><path d="M11 18.5h2" /></>,
  code: <path d="M8 7l-5 5 5 5M16 7l5 5-5 5M14 4l-4 16" />,
  cloud: <path d="M7 18a4.5 4.5 0 01-.5-8.97A6 6 0 0118 10a4 4 0 010 8H7z" />,
  mail: <><rect x="3" y="5" width="18" height="14" rx="2" /><path d="M3 7l9 6 9-6" /></>,
  phone: <path d="M5 4h4l2 5-2.5 1.5a11 11 0 005 5L15 13l5 2v4a2 2 0 01-2 2A16 16 0 013 6a2 2 0 012-2z" />,
  pin: <><path d="M12 21s7-6.2 7-11.5a7 7 0 10-14 0C5 14.8 12 21 12 21z" /><circle cx="12" cy="9.5" r="2.5" /></>,
  cart: <><circle cx="9" cy="20" r="1.5" /><circle cx="18" cy="20" r="1.5" /><path d="M2 3h3l2.6 12.4a2 2 0 002 1.6h7.8a2 2 0 002-1.5L21 8H6" /></>,
  building: <><rect x="4" y="3" width="10" height="18" rx="1" /><path d="M14 9h6v12h-6M8 7h2M8 11h2M8 15h2" /></>,
  game: <><rect x="2" y="7" width="20" height="11" rx="5" /><path d="M7 10v5M4.5 12.5h5M15.5 11h.01M18 14h.01" /></>,
  layers: <path d="M12 3l9 5-9 5-9-5 9-5zM3 13l9 5 9-5M3 17.5l9 5 9-5" />,
  panel: <><rect x="3" y="4" width="18" height="16" rx="2" /><path d="M3 9h18M9 9v11" /></>,
  server: <><rect x="3" y="3" width="18" height="7" rx="2" /><rect x="3" y="14" width="18" height="7" rx="2" /><path d="M7 6.5h.01M7 17.5h.01" /></>,
  db: <><ellipse cx="12" cy="5" rx="8" ry="3" /><path d="M4 5v14c0 1.7 3.6 3 8 3s8-1.3 8-3V5M4 12c0 1.7 3.6 3 8 3s8-1.3 8-3" /></>,
  card: <><rect x="2" y="5" width="20" height="14" rx="2" /><path d="M2 10h20M6 15h4" /></>,
  zap: <path d="M13 2L4 14h7l-1 8 9-12h-7l1-8z" />,
  support: <><circle cx="12" cy="12" r="9" /><circle cx="12" cy="12" r="3.5" /><path d="M5.6 5.6l3.9 3.9M14.5 14.5l3.9 3.9M18.4 5.6l-3.9 3.9M9.5 14.5l-3.9 3.9" /></>,
  bulb: <path d="M9 18h6M10 21h4M12 3a6 6 0 00-3.5 10.9c.6.5 1 1.2 1 2V16h5v-.1c0-.8.4-1.5 1-2A6 6 0 0012 3z" />,
  monitor: <><rect x="2" y="4" width="20" height="13" rx="2" /><path d="M8 21h8M12 17v4" /></>,
  clock: <><circle cx="12" cy="12" r="9" /><path d="M12 7v5l3.5 2" /></>,
  folder: <path d="M3 7a2 2 0 012-2h4l2 2h8a2 2 0 012 2v8a2 2 0 01-2 2H5a2 2 0 01-2-2V7z" />,
  devices: <><rect x="2" y="4" width="14" height="10" rx="2" /><path d="M6 18h6M9 14v4" /><rect x="18" y="8" width="4" height="10" rx="1.5" /></>,
  arrowup: <path d="M12 19V5M5 12l7-7 7 7" />,
  chart: <path d="M4 20V10M10 20V4M16 20v-7M22 20H2" />,
  pulse: <path d="M3 12h4l3-8 4 16 3-8h4" />,
  award: <><circle cx="12" cy="9" r="6" /><path d="M8.500 14.500L7 22l5-3 5 3-1.500-7.500" /></>,
  grad: <path d="M2 9l10-5 10 5-10 5L2 9zM6 11.500V16c0 1.500 2.700 3 6 3s6-1.500 6-3v-4.500M22 9v6" />,
  mic: <><rect x="9" y="3" width="6" height="11" rx="3" /><path d="M5 11a7 7 0 0014 0M12 18v3M9 21h6" /></>,
  video: <><rect x="2" y="5" width="14" height="14" rx="3" /><path d="M16 10l6-3v10l-6-3" /></>,
  search: <><circle cx="11" cy="11" r="7" /><path d="M21 21l-5-5" /></>,
  shield: <path d="M12 3l8 3v6c0 4.500-3.200 8-8 9-4.800-1-8-4.500-8-9V6l8-3zM9 12l2 2 4-4" />,
  briefcase: <><rect x="3" y="7" width="18" height="13" rx="2" /><path d="M9 7V5a2 2 0 012-2h2a2 2 0 012 2v2M3 13h18" /></>,
  user: <><circle cx="12" cy="8" r="4" /><path d="M4 21c0-4 3.600-7 8-7s8 3 8 7" /></>,
  calendar: <><rect x="3" y="5" width="18" height="16" rx="2" /><path d="M3 10h18M8 3v4M16 3v4" /></>,
}
const Icon = ({ name, size = 28 }) => (
  <svg width={size} height={size} viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.6" strokeLinecap="round" strokeLinejoin="round">{PATHS[name]}</svg>
)

const SUB_ICON = { ecommerce: 'cart', corporativas: 'building', 'juegos-web': 'web', 'juegos-app': 'mobile', sap: 'db', erp: 'layers', 'a-medida': 'code', utilidades: 'monitor', agendas: 'calendar', dashboards: 'chart', paneles: 'panel', monitoreo: 'pulse' }
const GROUP_ICON = { web: 'web', juegos: 'game', soluciones: 'layers' }

function useInView(ref) {
  const [seen, setSeen] = useState(false)
  useEffect(() => {
    const el = ref.current
    if (!el) return
    const io = new IntersectionObserver(([e]) => { if (e.isIntersecting) { setSeen(true); io.disconnect() } }, { threshold: 0.4 })
    io.observe(el)
    return () => io.disconnect()
  }, [ref])
  return seen
}

function Counter({ to, prefix = '', suffix = '', duration = 1600 }) {
  const ref = useRef(null)
  const seen = useInView(ref)
  const [n, setN] = useState(0)
  useEffect(() => {
    if (!seen) return
    if (window.matchMedia('(prefers-reduced-motion: reduce)').matches) { setN(to); return }
    let raf, t0
    const tick = (t) => {
      if (t0 === undefined) t0 = t
      const k = Math.min((t - t0) / duration, 1)
      setN(Math.round(to * (1 - Math.pow(1 - k, 3))))
      if (k < 1) raf = requestAnimationFrame(tick)
    }
    raf = requestAnimationFrame(tick)
    return () => cancelAnimationFrame(raf)
  }, [seen, to, duration])
  return <span ref={ref}>{prefix}{n}{suffix}</span>
}

const TOTAL_PROJECTS = PROJECTS.reduce((n, g) => n + g.subs.reduce((m, x) => m + x.items.length, 0), 0)


const WA_PATH = 'M12 2a10 10 0 00-8.600 15.100L2 22l5-1.300A10 10 0 1012 2zm0 18.200a8.200 8.200 0 01-4.200-1.200l-.3-.2-3 .8.8-2.900-.2-.3A8.200 8.200 0 1112 20.200zm4.500-6.100c-.2-.1-1.500-.7-1.700-.8s-.4-.1-.6.100-.6.800-.8 1-.3.200-.5.100a6.700 6.700 0 01-3.300-2.900c-.2-.4.200-.4.700-1.300a.5.5 0 000-.5l-.8-1.900c-.2-.5-.4-.4-.6-.4h-.5a1 1 0 00-.7.300 3 3 0 00-.9 2.200 5.200 5.200 0 001.100 2.800 11.900 11.900 0 004.600 4.100c1.700.7 2.400.8 3.200.7a2.700 2.700 0 001.800-1.300 2.200 2.200 0 00.2-1.300c-.1-.1-.3-.2-.5-.3z'
const SOCIAL_PATHS = {
  linkedin: <path d="M4 9h4v11H4zM6 3.5a2.3 2.3 0 110 4.6 2.3 2.3 0 010-4.6zM10 9h3.8v1.6c.6-1 1.9-1.9 3.7-1.9 3.4 0 4.5 2 4.5 5V20h-4v-5.5c0-1.4-.3-2.6-1.9-2.6-1.7 0-2.1 1.2-2.1 2.6V20h-4z" />,
  facebook: <path d="M14 8h3V4h-3a4 4 0 00-4 4v2H7v4h3v7h4v-7h3l1-4h-4V8.5c0-.3.2-.5.5-.5z" />,
  youtube: <path d="M21.6 7.2a2.6 2.6 0 00-1.8-1.8C18.2 5 12 5 12 5s-6.200 0-7.800.4A2.600 2.600 0 002.400 7.200C2 8.800 2 12 2 12s0 3.200.4 4.800a2.600 2.600 0 001.800 1.800C5.800 19 12 19 12 19s6.200 0 7.800-.4a2.600 2.600 0 001.800-1.800c.4-1.600.4-4.800.4-4.800s0-3.200-.4-4.800zM10 15V9l5.200 3z" />,
  discord: <path d="M19.300 5.400A16 16 0 0015.400 4.200l-.5 1a14.800 14.800 0 00-4.400 0l-.5-1a16 16 0 00-3.900 1.200C3.600 9.100 3 12.700 3.300 16.300a16 16 0 004.800 2.400l1-1.600c-.6-.2-1.100-.5-1.600-.8l.4-.3c3.100 1.400 6.500 1.400 9.600 0l.4.300c-.5.300-1 .6-1.600.8l1 1.600a16 16 0 004.800-2.400c.4-4.200-.7-7.800-2.800-10.900zM9.200 14.100c-.9 0-1.600-.8-1.600-1.800s.7-1.800 1.600-1.800 1.600.8 1.600 1.800-.7 1.800-1.600 1.800zm5.600 0c-.9 0-1.600-.8-1.600-1.800s.7-1.800 1.600-1.800 1.600.8 1.600 1.800-.7 1.800-1.600 1.800z" />,
}
const ldJson = (obj) => <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(obj) }} />
const hasItems = (x) => x.items.length > 0
const chunk = (arr, n) => Array.from({ length: Math.ceil(arr.length / n) }, (_, i) => arr.slice(i * n, i * n + n))

function ProjectCard({ it, i, icon }) {
  return (
    <article className="card pcard">
      {it.art && <div className="art"><Art kind={it.art} /></div>}
      <div className="pcard-top">
        {it.img ? <img className={`app-icon${it.portrait ? ' portrait' : ''}`} src={it.img} alt={it.title} loading="lazy" /> : <div className="icon"><Icon name={icon} /></div>}
        <span className="pnum">{String(i + 1).padStart(2, '0')}</span>
      </div>
      <h3>{it.title}</h3>
      <p>{it.text}</p>
      <div className="chips-sm">
        {it.tech.split(' · ').map((t) => <span key={t}>{t}</span>)}
      </div>
    </article>
  )
}

function Faq({ items }) {
  return (
    <>
      <div className="faq">
        {items.map((f) => (
          <details key={f.q}>
            <summary>{f.q}</summary>
            <p>{f.a}</p>
          </details>
        ))}
      </div>
      {ldJson({ '@context': 'https://schema.org', '@type': 'FAQPage', mainEntity: items.map((f) => ({ '@type': 'Question', name: f.q, acceptedAnswer: { '@type': 'Answer', text: f.a } })) })}
    </>
  )
}

function ContactSection() {
  const { UI } = useData()
  const [form, setForm] = useState({ nombre: '', email: '', mensaje: '' })
  const send = (e) => {
    e.preventDefault()
    const subject = encodeURIComponent(`${UI.subject} — ${form.nombre}`)
    const body = encodeURIComponent(`${form.mensaje}\n\n— ${form.nombre} (${form.email})`)
    window.location.href = `mailto:${CONTACT.email}?subject=${subject}&body=${body}`
  }
  const change = (k) => (e) => setForm({ ...form, [k]: e.target.value })
  return (
    <section id="contacto" className="section">
      <div className="container contact">
        <div>
          <p className="eyebrow">{UI.cEyebrow}</p>
          <h2>{UI.cH2}</h2>
          <p className="lead">{UI.cLead}</p>
          <ul className="info">
            <li><Icon name="mail" /><a href={`mailto:${CONTACT.email}`}>{CONTACT.email}</a></li>
            <li><Icon name="phone" /><a href={CONTACT.whatsapp} target="_blank" rel="noreferrer">{CONTACT.phoneDisplay} (WhatsApp)</a></li>
            <li><Icon name="pin" /><span>{CONTACT.location}</span></li>
          </ul>
        </div>
        <form className="card form" onSubmit={send}>
          <label>{UI.name}<input required value={form.nombre} onChange={change('nombre')} placeholder={UI.namePh} /></label>
          <label>{UI.email}<input required type="email" value={form.email} onChange={change('email')} placeholder={UI.emailPh} /></label>
          <label>{UI.msg}<textarea required rows="5" value={form.mensaje} onChange={change('mensaje')} placeholder={UI.msgPh} /></label>
          <button className="btn btn-grad" type="submit">{UI.send}</button>
        </form>
      </div>
    </section>
  )
}

function Layout({ onPick, alt, children }) {
  const { UI, PROJECTS, SERVICE_PAGES, lang } = useData()
  const h = useHref()
  const [open, setOpen] = useState(false)
  const [menu, setMenu] = useState(false)
  const [showTop, setShowTop] = useState(false)
  const navRef = useRef(null)
  useEffect(() => {
    const on = () => setShowTop(window.scrollY > 500)
    on()
    window.addEventListener('scroll', on, { passive: true })
    const close = (e) => { if (navRef.current && !navRef.current.contains(e.target)) setMenu(false) }
    document.addEventListener('click', close)
    return () => { window.removeEventListener('scroll', on); document.removeEventListener('click', close) }
  }, [])
  const subHref = (x) => (hasItems(x) ? h(`/proyectos/${x.id}/`) : h('/#proyectos'))
  const subClick = (x) => (e) => { setMenu(false); setOpen(false); if (onPick) { e.preventDefault(); onPick(x.id) } }
  const close = () => setOpen(false)

  return (
    <>
      <header className="nav">
        <div className="container nav-inner">
          <a href={h('/')} className="brand" aria-label="CRONOSF DEV">
            <img src="/logos/logo_cronosf_test1.jpg" alt="" width="40" height="40" />
            <span className="brand-text"><b>CRONOS<i>F</i></b><small>DEV</small></span>
          </a>
          <nav className={`links ${open ? 'open' : ''}`}>
            <a href={h('/')} onClick={close}>{UI.home}</a>
            <a href={h('/#servicios')} onClick={close}>{UI.services}</a>
            <div className={`dd ${menu ? 'show' : ''}`} ref={navRef} onMouseEnter={() => setMenu(true)} onMouseLeave={() => setMenu(false)}>
              <button type="button" className="dd-btn" aria-expanded={menu} onClick={() => setMenu(!menu)}>{UI.projects} <span aria-hidden>▾</span></button>
              <div className="dd-panel">
                {PROJECTS.map((g) => (
                  <div className="dd-col" key={g.id}>
                    <strong>{g.label}</strong>
                    {g.subs.map((x) => <a key={x.id} href={subHref(x)} onClick={subClick(x)}>{x.label}</a>)}
                  </div>
                ))}
              </div>
            </div>
            <a href={h('/bio/')} onClick={close}>{UI.bio}</a>
            <a href={h('/#contacto')} onClick={close}>{UI.contact}</a>
            <div className="lang" role="group" aria-label={UI.langLabel}>
              <a href={lang === 'es' ? '/' : alt?.es || '/'} hrefLang="es" lang="es" className={lang === 'es' ? 'on' : ''} aria-current={lang === 'es' ? 'true' : undefined} onClick={close}>ES</a>
              <a href={lang === 'en' ? '/en/' : alt?.en || '/en/'} hrefLang="en" lang="en" className={lang === 'en' ? 'on' : ''} aria-current={lang === 'en' ? 'true' : undefined} onClick={close}>EN</a>
            </div>
            <a href={h('/#contacto')} className="btn btn-grad small" onClick={close}>{UI.contactUs}</a>
          </nav>
          <button className="burger" aria-label={UI.menu} onClick={() => setOpen(!open)}><span /><span /><span /></button>
        </div>
      </header>

      <main>{children}</main>

      <footer className="footer">
        <div className="container">
          <div className="foot-cols">
            <div>
              <div className="brand">
                <img src="/logos/logo_cronosf_test1.jpg" alt="" width="32" height="32" />
                <span className="brand-text"><b>CRONOS<i>F</i></b><small>DEV</small></span>
              </div>
              <p className="foot-text">{UI.tagline}</p>
              <a className="more" href={h('/bio/')}>{UI.meetCeo}</a>
              <div className="socials">
                {SOCIALS.map((s) => (
                  <a key={s.id} href={s.url} target="_blank" rel="noopener noreferrer me" aria-label={s.label} title={s.label} className={`social ${s.id}`}>
                    <svg width="20" height="20" viewBox="0 0 24 24" fill="currentColor" aria-hidden="true">{SOCIAL_PATHS[s.id]}</svg>
                  </a>
                ))}
              </div>
            </div>
            <nav aria-label={UI.services}>
              <strong>{UI.services}</strong>
              {SERVICE_PAGES.map((p, i) => <a key={p.slug} href={h(SERVICE_LINKS[i])}>{p.crumb}</a>)}
            </nav>
            {chunk(PROJECTS.flatMap((g) => g.subs).filter(hasItems), 4).map((col, i) => (
              <nav key={i} aria-label={i === 0 ? UI.projects : `${UI.projects} ${i + 1}`}>
                <strong aria-hidden={i > 0 ? 'true' : undefined}>{i === 0 ? UI.projects : '\u00a0'}</strong>
                {col.map((x) => <a key={x.id} href={h(`/proyectos/${x.id}/`)}>{x.label}</a>)}
              </nav>
            ))}
          </div>
          <div className="foot-inner">
            <span>Web · Apps · Solutions</span>
            <span>© {new Date().getFullYear()} CRONOSF DEV · {UI.footLoc}</span>
          </div>
        </div>
      </footer>

      <a href={CONTACT.whatsapp} target="_blank" rel="noopener noreferrer" className={`wa-fab ${showTop ? 'up' : ''}`} aria-label={UI.waLabel} title={UI.waLabel}>
        <svg width="26" height="26" viewBox="0 0 24 24" fill="currentColor" aria-hidden="true"><path d={WA_PATH} /></svg>
      </a>
      <button type="button" className={`to-top ${showTop ? 'show' : ''}`} aria-label={UI.topLabel} onClick={() => window.scrollTo({ top: 0, behavior: 'smooth' })}>
        <Icon name="arrowup" size={22} />
      </button>
    </>
  )
}

function Home({ sel, setSel }) {
  const { UI, SERVICES, SCOPE, GAMES, PORTFOLIO, FAQ, PROJECTS } = useData()
  const h = useHref()
  const group = PROJECTS.find((g) => g.subs.some((x) => x.id === sel))
  const current = group.subs.find((x) => x.id === sel)
  return (
    <>
      <section id="inicio" className="hero">
        <div className="container hero-grid">
          <div>
            <h1 className="eyebrow">{UI.h1}</h1>
            <div className="slogan">
              {UI.slogan1}<br />
              <span className="grad-text">{UI.slogan2}</span>
            </div>
            <p className="lead">
              {UI.leadA}<b>{UI.leadB}</b>{UI.leadC}
            </p>
            <div className="cta">
              <a href={h('/#proyectos')} className="btn btn-grad">{UI.viewProjects}</a>
              <a href={h('/#contacto')} className="btn btn-outline">{UI.contactUs}</a>
            </div>
          </div>
          <div className="hero-visual">
            <div className="glow" />
            <img src="/logos/banner-cronosf-dev.jpg" alt={UI.heroAlt} />
            <ul className="chips">{STACK.map((s) => <li key={s}>{s}</li>)}</ul>
          </div>
        </div>
        <div className="container stats">
          <div className="stat">
            <div className="stat-icon"><Icon name="clock" size={24} /></div>
            <div className="stat-num"><Counter to={15} prefix="+" /></div>
            <b>{UI.yrs}</b>
            <span>{UI.yrsSub}</span>
          </div>
          <div className="stat">
            <div className="stat-icon"><Icon name="folder" size={24} /></div>
            <div className="stat-num"><Counter to={TOTAL_PROJECTS} prefix="+" /></div>
            <b>{UI.proj}</b>
            <span>{UI.projSub}</span>
          </div>
          <div className="stat">
            <div className="stat-icon"><Icon name="devices" size={24} /></div>
            <div className="stat-num"><Counter to={6} /></div>
            <b>{UI.plat}</b>
            <span>Web · Android · iOS · Windows · Linux · Mac</span>
          </div>
        </div>
      </section>

      <section id="servicios" className="section">
        <div className="container">
          <p className="eyebrow">{UI.svcEyebrow}</p>
          <h2>{UI.svcH2}</h2>
          <div className="grid4">
            {SERVICES.map((s, i) => (
              <article className="card" key={s.title}>
                <div className="icon"><Icon name={s.icon} /></div>
                <h3>{s.title}</h3>
                <p>{s.text}</p>
                <a className="more" href={h(SERVICE_LINKS[i])}>{UI.more}</a>
              </article>
            ))}
          </div>
          <div className="sub-head">
            <p className="eyebrow">{UI.scopeEyebrow}</p>
            <h3 className="sub">{UI.scopeH}</h3>
          </div>
          <div className="scope">
            {SCOPE.map((s) => (
              <div className="scope-item" key={s.title}>
                <div className="scope-icon"><Icon name={s.icon} size={22} /></div>
                <div><b>{s.title}</b><span>{s.text}</span></div>
              </div>
            ))}
          </div>
        </div>
      </section>

      <section id="proyectos" className="section alt">
        <div className="container">
          <p className="eyebrow">{UI.prjEyebrow}</p>
          <h2>{UI.prjH2}</h2>
          <div className="ptabs">
            {PROJECTS.map((g) => (
              <div key={g.id} className="pgroup">
                <span><Icon name={GROUP_ICON[g.id]} size={16} /> {g.label}</span>
                {g.subs.map((x) => (
                  <button type="button" key={x.id} className={x.id === sel ? 'on' : ''} onClick={() => setSel(x.id)}><Icon name={SUB_ICON[x.id]} size={15} /> {x.label}</button>
                ))}
              </div>
            ))}
          </div>
          <h3 className="path">
            <Icon name={SUB_ICON[sel]} size={20} /> {group.label} <i>/</i> {current.label}{' '}
            <em>{current.items.length} {current.items.length === 1 ? UI.one : UI.many}</em>
            {hasItems(current) && <a className="more" href={h(`/proyectos/${current.id}/`)}>{UI.viewPage}</a>}
          </h3>
          {hasItems(current) ? (
            <div className="grid3">
              {current.items.map((it, i) => <ProjectCard key={it.title} it={it} i={i} icon={SUB_ICON[sel]} />)}
            </div>
          ) : (
            <div className="card empty">
              <h3>{UI.soonH}</h3>
              <p>{UI.soonA(current.label)}<a href={h('/#contacto')}>{UI.soonB}</a>.</p>
            </div>
          )}

          <div className="games">
            <div>
              <p className="eyebrow">{UI.gEyebrow}</p>
              <h2>{UI.gH2}</h2>
              <p className="lead narrow">{UI.gLead}</p>
              <div className="game-list">
                {GAMES.map((g, i) => (
                  <article className="game-item" key={g.title}>
                    <div className="icon"><Icon name={['web', 'mobile', 'bulb'][i]} /></div>
                    <div><h3>{g.title}</h3><p>{g.text}</p></div>
                  </article>
                ))}
              </div>
            </div>
            <div className="console">
              <div className="console-bar"><i /><i /><i /><span>CRONOSF_RUNNER.exe</span></div>
              <GameCanvas />
              <div className="console-foot">{UI.demoFoot}</div>
            </div>
          </div>
        </div>
      </section>

      <section id="portfolio-webs" className="section">
        <div className="container">
          <p className="eyebrow">{UI.pwEyebrow}</p>
          <h2>PORTFOLIO WEBS</h2>
          <p className="lead narrow">{UI.pwLead}</p>
          <div className="portfolio">
            {PORTFOLIO.map((w) => (
              <article className="site-card" key={w.id}>
                <a className="devices" href={w.url} target="_blank" rel="noopener noreferrer" aria-label={`${UI.visit} ${w.name}`}>
                  <div className="browser">
                    <div className="browser-bar"><i /><i /><i /><span>{w.url.replace(/^https?:\/\/(www\.)?/, '').replace(/\/$/, '')}</span></div>
                    <img src={`/portfolio/${w.id}-desktop.jpg`} alt={`${w.name} ${UI.onDesktop}`} loading="lazy" width="960" height="600" />
                  </div>
                  <div className="phone">
                    <img src={`/portfolio/${w.id}-mobile.jpg`} alt={`${w.name} ${UI.onMobile}`} loading="lazy" width="390" height="844" />
                  </div>
                  <span className="shine" />
                </a>
                <h3>{w.name}</h3>
                <p>{w.text}</p>
                <div className="chips-sm">{w.tags.map((t) => <span key={t}>{t}</span>)}</div>
                <a className="more" href={w.url} target="_blank" rel="noopener noreferrer">{UI.visitSite}</a>
              </article>
            ))}
          </div>
        </div>
      </section>

      <section id="faq" className="section alt">
        <div className="container">
          <p className="eyebrow">{UI.faqEyebrow}</p>
          <h2>{UI.faqH2}</h2>
          <Faq items={FAQ} />
        </div>
      </section>

      <ContactSection />
    </>
  )
}

function Crumbs({ items }) {
  return (
    <nav className="crumbs" aria-label={useData().UI.crumbs}>
      {items.map(([label, href], i) => (
        <span key={label}>{href ? <a href={href}>{label}</a> : <b>{label}</b>}{i < items.length - 1 && ' / '}</span>
      ))}
    </nav>
  )
}

function ServicePage({ page }) {
  const { UI, FAQ, findSub } = useData()
  const h = useHref()
  const relatedSubs = page.related.map(findSub).filter(Boolean).filter(hasItems)
  return (
    <>
      <section className="page-hero">
        <div className="container">
          <Crumbs items={[[UI.home, h('/')], [UI.services, h('/#servicios')], [page.crumb]]} />
          <p className="eyebrow">{page.eyebrow}</p>
          <h1 className="page-title">{page.h1}</h1>
          {page.intro.map((t) => <p className="lead wide" key={t}>{t}</p>)}
          <div className="cta">
            <a href="#contacto" className="btn btn-grad">{UI.quote}</a>
            <a href={CONTACT.whatsapp} target="_blank" rel="noreferrer" className="btn btn-outline">{UI.waBtn}</a>
          </div>
        </div>
      </section>
      <section className="section alt">
        <div className="container">
          <h2>{UI.includes}</h2>
          <div className="grid3">
            {page.points.map((p) => (
              <article className="card" key={p.t}>
                <div className="icon"><Icon name={p.icon} /></div>
                <h3>{p.t}</h3>
                <p>{p.d}</p>
              </article>
            ))}
          </div>
        </div>
      </section>
      {relatedSubs.length > 0 && (
        <section className="section">
          <div className="container">
            <h2>{UI.related}</h2>
            <div className="related">
              {relatedSubs.map((x) => (
                <a key={x.id} className="rel-card" href={h(`/proyectos/${x.id}/`)}>
                  <Icon name={SUB_ICON[x.id]} size={22} />
                  <b>{x.label}</b>
                  <span>{x.items.length} {x.items.length === 1 ? UI.one : UI.many}</span>
                </a>
              ))}
            </div>
          </div>
        </section>
      )}
      <section className="section alt">
        <div className="container">
          <h2>{UI.faqH2}</h2>
          <Faq items={FAQ} />
        </div>
      </section>
      <ContactSection />
      {ldJson({ '@context': 'https://schema.org', '@type': 'Service', name: page.h1, description: page.description, areaServed: 'PE', provider: { '@type': 'ProfessionalService', name: 'CRONOSF DEV', url: 'https://cronosfdev.github.io/' } })}
    </>
  )
}

function ProjectsPage({ subId }) {
  const { UI, PROJECTS, findSub } = useData()
  const h = useHref()
  const sub = findSub(subId)
  const group = PROJECTS.find((g) => g.subs.some((x) => x.id === subId))
  return (
    <>
      <section className="page-hero">
        <div className="container">
          <Crumbs items={[[UI.home, h('/')], [UI.projects, h('/#proyectos')], [`${sub.label}`]]} />
          <p className="eyebrow">{group.label}</p>
          <h1 className="page-title">{UI.projTitle(sub.label)}</h1>
          <p className="lead wide">{UI.projLead(sub.label, group.label)}</p>
          <div className="ptabs plain">
            {PROJECTS.flatMap((g) => g.subs).filter(hasItems).map((x) => (
              <a key={x.id} className={`pill ${x.id === subId ? 'on' : ''}`} href={h(`/proyectos/${x.id}/`)}><Icon name={SUB_ICON[x.id]} size={15} /> {x.label}</a>
            ))}
          </div>
        </div>
      </section>
      <section className="section alt">
        <div className="container">
          <div className="grid3">
            {sub.items.map((it, i) => <ProjectCard key={it.title} it={it} i={i} icon={SUB_ICON[sub.id]} />)}
          </div>
          <div className="cta center">
            <a href="#contacto" className="btn btn-grad">{UI.similar}</a>
            <a href={h('/')} className="btn btn-outline">{UI.back}</a>
          </div>
        </div>
      </section>
      <ContactSection />
    </>
  )
}

function BioPage() {
  const { UI, BIO, findSub } = useData()
  const h = useHref()
  const initials = BIO.name.split(' ').filter((w) => w.length > 2).slice(0, 2).map((w) => w[0]).join('')
  const stats = [
    { icon: 'clock', to: 15, prefix: '+', label: UI.bYrs, sub: UI.bYrsSub },
    { icon: 'folder', to: TOTAL_PROJECTS, prefix: '+', label: UI.bProj, sub: UI.bProjSub },
    { icon: 'briefcase', to: BIO.career.length, prefix: '+', label: UI.bOrg, sub: UI.bOrgSub },
    { icon: 'devices', to: 6, label: UI.plat, sub: 'Web · Android · iOS · Windows · Linux · Mac' },
  ]
  const featured = BIO.featured.map(findSub).filter(Boolean).filter(hasItems)
  return (
    <>
      <section className="bio-hero">
        <div className="container bio-grid">
          <div>
            <span className="badge"><i /> {BIO.role}</span>
            <h1 className="bio-name">{BIO.name.split(' ').slice(0, -2).join(' ')} <span className="grad-text">{BIO.name.split(' ').slice(-2).join(' ')}</span></h1>
            <p className="bio-headline">{BIO.headline}</p>
            <p className="lead">{BIO.about[0]}</p>
            <div className="cta">
              <a href={h('/#contacto')} className="btn btn-grad">{UI.bTalk}</a>
              <a href={CONTACT.whatsapp} target="_blank" rel="noopener noreferrer" className="btn btn-outline">WhatsApp</a>
            </div>
            <div className="socials bio-socials">
              {SOCIALS.map((s) => (
                <a key={s.id} href={s.url} target="_blank" rel="noopener noreferrer me" aria-label={s.label} title={s.label} className={`social ${s.id}`}>
                  <svg width="20" height="20" viewBox="0 0 24 24" fill="currentColor" aria-hidden="true">{SOCIAL_PATHS[s.id]}</svg>
                </a>
              ))}
            </div>
          </div>
          <div className="portrait-wrap">
            <div className="orbit o1" /><div className="orbit o2" />
            <div className="portrait">
              {BIO.photo ? <img src={BIO.photo} alt={BIO.name} /> : <span>{initials}</span>}
            </div>
            <div className="float-chip c1"><Icon name="cloud" size={18} /> AWS</div>
            <div className="float-chip c2"><Icon name="mobile" size={18} /> Flutter</div>
            <div className="float-chip c3"><Icon name="code" size={18} /> Python · PHP</div>
          </div>
        </div>
        <div className="container stats stats4">
          {stats.map((s) => (
            <div className="stat" key={s.label}>
              <div className="stat-icon"><Icon name={s.icon} size={24} /></div>
              <div className="stat-num"><Counter to={s.to} prefix={s.prefix || ''} /></div>
              <b>{s.label}</b>
              <span>{s.sub}</span>
            </div>
          ))}
        </div>
      </section>

      <section className="section" id="sobre-mi">
        <div className="container about-grid">
          <div>
            <p className="eyebrow">{UI.aboutEyebrow}</p>
            <h2>{UI.aboutH2}</h2>
          </div>
          <div>
            {BIO.about.slice(1).map((t) => <p className="lead wide" key={t}>{t}</p>)}
            <ul className="chips about-chips">{BIO.stack.map((s) => <li key={s}>{s}</li>)}</ul>
          </div>
        </div>
      </section>

      <div className="section-divider" />

      <section className="section alt" id="especialidades">
        <div className="container">
          <p className="eyebrow">{UI.expEyebrow}</p>
          <h2>{UI.expH2}</h2>
          <div className="grid4 expert">
            {BIO.expertise.map((e, i) => (
              <article className="card beam" key={e.title}>
                <div className="pcard-top"><div className="icon"><Icon name={e.icon} /></div><span className="pnum">{String(i + 1).padStart(2, '0')}</span></div>
                <h3>{e.title}</h3>
                <p>{e.text}</p>
                <div className="chips-sm">{e.tags.map((t) => <span key={t}>{t}</span>)}</div>
              </article>
            ))}
          </div>
        </div>
      </section>

      <section className="section" id="trayectoria">
        <div className="container">
          <p className="eyebrow">{UI.carEyebrow}</p>
          <h2>{UI.carH2}</h2>
          <ol className="timeline">
            {BIO.career.map((c) => (
              <li key={c.period + c.org} className={c.now ? 'now' : ''}>
                <span className="tl-dot"><Icon name="briefcase" size={14} /></span>
                <div className="tl-card">
                  <span className="tl-period">{c.period}</span>
                  <h3>{c.role}</h3>
                  <b className="tl-org">{c.org}</b>
                  <p>{c.text}</p>
                </div>
              </li>
            ))}
          </ol>
        </div>
      </section>

      <section className="section alt" id="videojuegos">
        <div className="container">
          <p className="eyebrow">{UI.gamEyebrow}</p>
          <h2>{UI.gamH2}</h2>
          <ol className="timeline violet">
            {BIO.games.map((g) => (
              <li key={g.title}>
                <span className="tl-dot"><Icon name={g.icon} size={14} /></span>
                <div className="tl-card">
                  <span className="tl-period">{g.period}</span>
                  <h3>{g.title}</h3>
                  <p>{g.text}</p>
                  {g.href && <a className="more" href={g.href} target="_blank" rel="noopener noreferrer">{UI.viewChannel}</a>}
                  {g.link && <a className="more" href={h(g.link[0])}>{g.link[1]} →</a>}
                </div>
              </li>
            ))}
          </ol>
        </div>
      </section>

      <section className="section" id="formacion">
        <div className="container">
          <p className="eyebrow">{UI.eduEyebrow}</p>
          <h2>{UI.eduH2}</h2>
          <div className="grid3">
            {BIO.education.map((e) => (
              <article className="card edu" key={e.title}>
                <div className="icon"><Icon name={e.icon} /></div>
                <span className="tl-period">{e.period}</span>
                <h3>{e.title}</h3>
                <p>{e.org}</p>
              </article>
            ))}
          </div>
        </div>
      </section>

      <section className="section alt" id="proyectos-destacados">
        <div className="container">
          <p className="eyebrow">{UI.featEyebrow}</p>
          <h2>{UI.featH2}</h2>
          <div className="related">
            {featured.map((x) => (
              <a key={x.id} className="rel-card" href={h(`/proyectos/${x.id}/`)}>
                <Icon name={SUB_ICON[x.id]} size={22} />
                <b>{x.label}</b>
                <span>{x.items.length} {x.items.length === 1 ? UI.one : UI.many}</span>
              </a>
            ))}
          </div>
        </div>
      </section>

      <ContactSection />
      {ldJson({
        '@context': 'https://schema.org', '@type': 'Person', name: BIO.name, jobTitle: UI.jobTitle, description: BIO.headline,
        url: `https://cronosfdev.github.io${h('/bio/')}`, worksFor: { '@type': 'Organization', name: 'CRONOSF DEV', url: 'https://cronosfdev.github.io/' },
        address: { '@type': 'PostalAddress', addressLocality: 'Lima', addressCountry: 'PE' },
        sameAs: SOCIALS.filter((s) => s.id !== 'discord').map((s) => s.url),
        knowsAbout: UI.knows,
        alumniOf: { '@type': 'EducationalOrganization', name: UI.alumni },
      })}
    </>
  )
}

export default function App({ path = '/' }) {
  const route = matchRoute(path)
  const lang = route.lang || 'es'
  const [sel, setSel] = useState(route.sub || 'ecommerce')
  const pick = (id) => { setSel(id); document.getElementById('proyectos')?.scrollIntoView({ behavior: 'smooth' }) }
  const page = route.kind === 'service' ? getData(lang).SERVICE_PAGES.find((x) => x.slug === route.page.slug) : null
  return (
    <LangCtx.Provider value={lang}>
      <Layout onPick={route.kind === 'home' ? pick : null} alt={route.alt ? (lang === 'es' ? { en: route.alt } : { es: route.alt }) : null}>
        {route.kind === 'service' && <ServicePage page={page} />}
        {route.kind === 'project' && <ProjectsPage subId={route.sub} />}
        {route.kind === 'bio' && <BioPage />}
        {route.kind === 'home' && <Home sel={sel} setSel={setSel} />}
      </Layout>
    </LangCtx.Provider>
  )
}
