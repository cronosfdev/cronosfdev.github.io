import { useState, useEffect, useRef } from 'react'
import GameCanvas from './GameCanvas.jsx'
import Art from './Art.jsx'
import { CONTACT, SERVICES, SCOPE, GAMES, STACK, PROJECTS } from './data.js'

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

const NAV_LEFT = [['inicio', 'Inicio'], ['servicios', 'Servicios']]
const NAV_RIGHT = [['contacto', 'Contacto']]

export default function App() {
  const [open, setOpen] = useState(false)
  const [menu, setMenu] = useState(false)
  const [showTop, setShowTop] = useState(false)
  useEffect(() => {
    const on = () => setShowTop(window.scrollY > 500)
    on()
    window.addEventListener('scroll', on, { passive: true })
    return () => window.removeEventListener('scroll', on)
  }, [])
  const [sel, setSel] = useState('ecommerce')
  const navRef = useRef(null)
  useEffect(() => {
    const close = (e) => { if (navRef.current && !navRef.current.contains(e.target)) setMenu(false) }
    document.addEventListener('click', close)
    return () => document.removeEventListener('click', close)
  }, [])
  const pick = (id) => { setSel(id); setMenu(false); setOpen(false); document.getElementById('proyectos')?.scrollIntoView({ behavior: 'smooth' }) }
  const group = PROJECTS.find((g) => g.subs.some((x) => x.id === sel))
  const current = group.subs.find((x) => x.id === sel)
  const [form, setForm] = useState({ nombre: '', email: '', mensaje: '' })

  const send = (e) => {
    e.preventDefault()
    const subject = encodeURIComponent(`Consulta web — ${form.nombre}`)
    const body = encodeURIComponent(`${form.mensaje}\n\n— ${form.nombre} (${form.email})`)
    window.location.href = `mailto:${CONTACT.email}?subject=${subject}&body=${body}`
  }
  const change = (k) => (e) => setForm({ ...form, [k]: e.target.value })

  return (
    <>
      <header className="nav">
        <div className="container nav-inner">
          <a href="#inicio" className="brand" aria-label="CRONOSF DEV">
            <img src="/logos/logo_cronosf_test1.jpg" alt="" width="40" height="40" />
            <span className="brand-text">
              <b>CRONOS<i>F</i></b>
              <small>DEV</small>
            </span>
          </a>
          <nav className={`links ${open ? 'open' : ''}`}>
            {NAV_LEFT.map(([id, label]) => (
              <a key={id} href={`#${id}`} onClick={() => setOpen(false)}>{label}</a>
            ))}
            <div className={`dd ${menu ? 'show' : ''}`} ref={navRef} onMouseEnter={() => setMenu(true)} onMouseLeave={() => setMenu(false)}>
              <button type="button" className="dd-btn" aria-expanded={menu} onClick={() => setMenu(!menu)}>Proyectos <span aria-hidden>▾</span></button>
              <div className="dd-panel">
                {PROJECTS.map((g) => (
                  <div className="dd-col" key={g.id}>
                    <strong>{g.label}</strong>
                    {g.subs.map((x) => (
                      <button type="button" key={x.id} onClick={() => pick(x.id)}>{x.label}</button>
                    ))}
                  </div>
                ))}
              </div>
            </div>
            {NAV_RIGHT.map(([id, label]) => (
              <a key={id} href={`#${id}`} onClick={() => setOpen(false)}>{label}</a>
            ))}
            <a href="#contacto" className="btn btn-grad small" onClick={() => setOpen(false)}>Contáctanos</a>
          </nav>
          <button className="burger" aria-label="Menú" onClick={() => setOpen(!open)}>
            <span /><span /><span />
          </button>
        </div>
      </header>

      <main>
        <section id="inicio" className="hero">
          <div className="container hero-grid">
            <div>
              <p className="eyebrow">Web · Apps · Solutions</p>
              <h1>
                Ideas en código,<br />
                <span className="grad-text">soluciones reales.</span>
              </h1>
              <p className="lead">
                Somos una empresa de desarrollo profesional con más de <b>15 años de experiencia</b> creando
                aplicaciones móviles, sitios web y sistemas a medida desde Lima, Perú.
              </p>
              <div className="cta">
                <a href="#proyectos" className="btn btn-grad">Ver proyectos</a>
                <a href="#contacto" className="btn btn-outline">Contáctanos</a>
              </div>
            </div>
            <div className="hero-visual">
              <div className="glow" />
              <img src="/logos/banner-cronosf-dev.jpg" alt="CRONOSF DEV — Web · Apps · Solutions" />
              <ul className="chips">
                {STACK.map((s) => <li key={s}>{s}</li>)}
              </ul>
            </div>
          </div>
          <div className="container stats">
            <div className="stat">
              <div className="stat-icon"><Icon name="clock" size={24} /></div>
              <div className="stat-num"><Counter to={15} prefix="+" /></div>
              <b>años de experiencia</b>
              <span>desarrollando software profesional</span>
            </div>
            <div className="stat">
              <div className="stat-icon"><Icon name="folder" size={24} /></div>
              <div className="stat-num"><Counter to={TOTAL_PROJECTS} prefix="+" /></div>
              <b>proyectos en portafolio</b>
              <span>web, móviles, juegos y sistemas</span>
            </div>
            <div className="stat">
              <div className="stat-icon"><Icon name="devices" size={24} /></div>
              <div className="stat-num"><Counter to={6} /></div>
              <b>plataformas</b>
              <span>Web · Android · iOS · Windows · Linux · Mac</span>
            </div>
          </div>
        
</section>

        <section id="servicios" className="section">
          <div className="container">
            <p className="eyebrow">Tu proyecto, nuestra tecnología</p>
            <h2>Servicios</h2>
            <div className="grid4">
              {SERVICES.map((s) => (
                <article className="card" key={s.title}>
                  <div className="icon"><Icon name={s.icon} /></div>
                  <h3>{s.title}</h3>
                  <p>{s.text}</p>
                </article>
              ))}
            </div>
            <div className="sub-head">
              <p className="eyebrow">Todo en un solo equipo</p>
              <h3 className="sub">Soluciones a tu alcance</h3>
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
            <p className="eyebrow">Experiencia comprobada</p>
            <h2>Proyectos</h2>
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
            <h3 className="path"><Icon name={SUB_ICON[sel]} size={20} /> {group.label} <i>/</i> {current.label} <em>{current.items.length} {current.items.length === 1 ? "proyecto" : "proyectos"}</em></h3>
            {current.items.length ? (
              <div className="grid3">
                {current.items.map((it, i) => (
                  <article className="card pcard" key={it.title}>
                    {it.art && <div className="art"><Art kind={it.art} /></div>}
                    <div className="pcard-top">
                      {it.img ? <img className={`app-icon${it.portrait ? " portrait" : ""}`} src={it.img} alt={it.title} loading="lazy" /> : <div className="icon"><Icon name={SUB_ICON[sel]} /></div>}
                      <span className="pnum">{String(i + 1).padStart(2, '0')}</span>
                    </div>
                    <h3>{it.title}</h3>
                    <p>{it.text}</p>
                    <div className="chips-sm">
                      {it.tech.split(' · ').map((t) => <span key={t}>{t}</span>)}
                    </div>
                  </article>

                ))}
              </div>
            ) : (
              <div className="card empty">
                <h3>Próximamente en esta categoría</h3>
                <p>Estamos preparando esta galería. Si buscas una solución de {current.label}, <a href="#contacto">cuéntanos tu caso</a>.</p>
              </div>
            )}

            <div className="games">
              <div>
                <p className="eyebrow">Level up</p>
                <h2>Juegos</h2>
                <p className="lead narrow">También desarrollamos videojuegos multijugador, de cartas y 2D, construidos con apoyo de IA para llegar más rápido al siguiente nivel.</p>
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
                <div className="console-foot">▶ demo 2D · hecho con canvas</div>
              </div>
            </div>
          
</div>
        </section>

        <section id="contacto" className="section">
          <div className="container contact">
            <div>
              <p className="eyebrow">Hablemos</p>
              <h2>Cuéntanos tu idea</h2>
              <p className="lead">Escríbenos y te respondemos con una propuesta para tu app, sitio web o sistema a medida.</p>
              <ul className="info">
                <li><Icon name="mail" /><a href={`mailto:${CONTACT.email}`}>{CONTACT.email}</a></li>
                <li><Icon name="phone" /><a href={CONTACT.whatsapp} target="_blank" rel="noreferrer">{CONTACT.phoneDisplay} (WhatsApp)</a></li>
                <li><Icon name="pin" /><span>{CONTACT.location}</span></li>
              </ul>
            </div>
            <form className="card form" onSubmit={send}>
              <label>Nombre<input required value={form.nombre} onChange={change('nombre')} placeholder="Tu nombre" /></label>
              <label>Correo<input required type="email" value={form.email} onChange={change('email')} placeholder="tu@correo.com" /></label>
              <label>Mensaje<textarea required rows="5" value={form.mensaje} onChange={change('mensaje')} placeholder="¿Qué necesitas construir?" /></label>
              <button className="btn btn-grad" type="submit">Enviar mensaje</button>
            </form>
          </div>
        </section>
      </main>

      <footer className="footer">
        <div className="container foot-inner">
          <div className="brand">
            <img src="/logos/logo_cronosf_test1.jpg" alt="" width="32" height="32" />
            <span className="brand-text"><b>CRONOS<i>F</i></b><small>DEV</small></span>
          </div>
          <span>Web · Apps · Solutions</span>
          <span>© {new Date().getFullYear()} CRONOSF DEV · Lima, Perú</span>
        </div>
      </footer>

      <button type="button" className={`to-top ${showTop ? 'show' : ''}`} aria-label="Volver arriba" onClick={() => window.scrollTo({ top: 0, behavior: 'smooth' })}>
        <Icon name="arrowup" size={22} />
      </button>
    </>
  )
}
