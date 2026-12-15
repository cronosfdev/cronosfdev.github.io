import { useState, useEffect, useRef } from 'react'
import { CONTACT, SERVICES, SCOPE, GAMES, STACK, PROJECTS } from './data.js'

const Icon = ({ name }) => {
  const p = { width: 28, height: 28, viewBox: '0 0 24 24', fill: 'none', stroke: 'currentColor', strokeWidth: 1.6, strokeLinecap: 'round', strokeLinejoin: 'round' }
  switch (name) {
    case 'web': return <svg {...p}><circle cx="12" cy="12" r="9" /><path d="M3 12h18M12 3c3 3 3 15 0 18M12 3c-3 3-3 15 0 18" /></svg>
    case 'mobile': return <svg {...p}><rect x="7" y="2.5" width="10" height="19" rx="2.5" /><path d="M11 18.5h2" /></svg>
    case 'code': return <svg {...p}><path d="M8 7l-5 5 5 5M16 7l5 5-5 5M14 4l-4 16" /></svg>
    case 'cloud': return <svg {...p}><path d="M7 18a4.5 4.5 0 01-.5-8.97A6 6 0 0118 10a4 4 0 010 8H7z" /></svg>
    case 'mail': return <svg {...p}><rect x="3" y="5" width="18" height="14" rx="2" /><path d="M3 7l9 6 9-6" /></svg>
    case 'phone': return <svg {...p}><path d="M5 4h4l2 5-2.5 1.5a11 11 0 005 5L15 13l5 2v4a2 2 0 01-2 2A16 16 0 013 6a2 2 0 012-2z" /></svg>
    case 'pin': return <svg {...p}><path d="M12 21s7-6.2 7-11.5a7 7 0 10-14 0C5 14.8 12 21 12 21z" /><circle cx="12" cy="9.5" r="2.5" /></svg>
    default: return null
  }
}

const NAV_LEFT = [['inicio', 'Inicio'], ['servicios', 'Servicios']]
const NAV_RIGHT = [['contacto', 'Contacto']]

export default function App() {
  const [open, setOpen] = useState(false)
  const [menu, setMenu] = useState(false)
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
                      <button type="button" key={x.id} onClick={() => pick(x.id)}>→ {x.label}</button>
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
            <div><strong>+15</strong><span>años de experiencia</span></div>
            <div><strong>Web · Móvil · Sistemas</strong><span>soluciones de punta a punta</span></div>
            <div><strong>Lima, Perú</strong><span>atención a todo el país y el exterior</span></div>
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
            <h3 className="sub">SOLUCIONES A TU ALCANCE</h3>
            <ul className="scope">
              {SCOPE.map((s) => <li key={s}>{s}</li>)}
            </ul>
          </div>
        </section>

        <section id="proyectos" className="section alt">
          <div className="container">
            <p className="eyebrow">Experiencia comprobada</p>
            <h2>Proyectos</h2>
            <div className="ptabs">
              {PROJECTS.map((g) => (
                <div key={g.id} className="pgroup">
                  <span>{g.label}</span>
                  {g.subs.map((x) => (
                    <button type="button" key={x.id} className={x.id === sel ? 'on' : ''} onClick={() => setSel(x.id)}>{x.label}</button>
                  ))}
                </div>
              ))}
            </div>
            <h3 className="path">{group.label} <i>→</i> {current.label}</h3>
            {current.items.length ? (
              <div className="grid3">
                {current.items.map((it) => (
                  <article className="card" key={it.title}>
                    <span className="tag">{it.tech}</span>
                    <h3>{it.title}</h3>
                    <p>{it.text}</p>
                  </article>
                ))}
              </div>
            ) : (
              <div className="card empty">
                <h3>Próximamente en esta categoría</h3>
                <p>Estamos preparando esta galería. Si buscas una solución de {current.label}, <a href="#contacto">cuéntanos tu caso</a>.</p>
              </div>
            )}

            <h2 className="mt">Juegos</h2>
            <p className="lead narrow">También desarrollamos videojuegos, muchos de ellos construidos junto a Claude, la IA de Anthropic.</p>
            <div className="grid3">
              {GAMES.map((g) => (
                <article className="card game" key={g.title}>
                  <h3>{g.title}</h3>
                  <p>{g.text}</p>
                </article>
              ))}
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
    </>
  )
}
