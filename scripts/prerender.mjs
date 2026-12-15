// Genera una página HTML estática por ruta (con su título, descripción y contenido) y el sitemap.
import { readFileSync, writeFileSync, readdirSync, rmSync, mkdirSync } from 'node:fs'
import { fileURLToPath, pathToFileURL } from 'node:url'
import { join } from 'node:path'

const ssrDir = fileURLToPath(new URL('../dist-ssr/', import.meta.url))
const distDir = fileURLToPath(new URL('../dist/', import.meta.url))
const entry = readdirSync(ssrDir).find((f) => /^entry-server\.m?js$/.test(f))
const { render, getRoutes, SITE } = await import(pathToFileURL(join(ssrDir, entry)).href)

const template = readFileSync(join(distDir, 'index.html'), 'utf8')
const esc = (s) => s.replace(/&/g, '&amp;').replace(/"/g, '&quot;').replace(/</g, '&lt;')
const must = (html, re, to) => {
  const out = html.replace(re, () => to)
  if (out === html && !html.includes(to)) throw new Error('Plantilla sin: ' + re)
  return out
}

const page = (r, html) => {
  const url = SITE + r.path
  let out = template
  out = must(out, /<title>.*?<\/title>/s, `<title>${esc(r.title)}</title>`)
  out = must(out, /<meta name="description" content="[^"]*" \/>/, `<meta name="description" content="${esc(r.description)}" />`)
  out = must(out, /<meta name="keywords" content="[^"]*" \/>/, `<meta name="keywords" content="${esc(r.keywords)}" />`)
  out = must(out, /<link rel="canonical" href="[^"]*" \/>/, `<link rel="canonical" href="${url}" />`)
  out = must(out, /<meta property="og:title" content="[^"]*" \/>/, `<meta property="og:title" content="${esc(r.title)}" />`)
  out = must(out, /<meta property="og:description" content="[^"]*" \/>/, `<meta property="og:description" content="${esc(r.description)}" />`)
  out = must(out, /<meta property="og:url" content="[^"]*" \/>/, `<meta property="og:url" content="${url}" />`)
  out = must(out, /<meta name="twitter:title" content="[^"]*" \/>/, `<meta name="twitter:title" content="${esc(r.title)}" />`)
  out = must(out, /<meta name="twitter:description" content="[^"]*" \/>/, `<meta name="twitter:description" content="${esc(r.description)}" />`)
  if (r.lang === 'en') {
    out = out.replace('<html lang="es">', '<html lang="en">').replace('content="es_PE"', 'content="en_US"')
  }
  if (r.alt) {
    const es = r.lang === 'es' ? r.path : r.alt
    const en = r.lang === 'en' ? r.path : r.alt
    out = out.replace('</head>', `    <link rel="alternate" hreflang="es" href="${SITE}${es}" />\n    <link rel="alternate" hreflang="en" href="${SITE}${en}" />\n    <link rel="alternate" hreflang="x-default" href="${SITE}${es}" />\n  </head>`)
  }
  return must(out, '<div id="root"></div>', `<div id="root">${html}</div>`)
}

const routes = getRoutes()
for (const r of routes) {
  const html = render(r.path)
  const dir = r.path === '/' ? distDir : join(distDir, r.path)
  mkdirSync(dir, { recursive: true })
  writeFileSync(join(dir, 'index.html'), page(r, html))
}

// 404: misma app, sin indexar
const home = routes[0]
writeFileSync(join(distDir, '404.html'), page({ ...home, path: '/', title: 'Página no encontrada | CRONOSF DEV' }, render('/')).replace('<meta name="robots" content="index, follow, max-image-preview:large" />', '<meta name="robots" content="noindex" />'))

const today = new Date().toISOString().slice(0, 10)
writeFileSync(join(distDir, 'sitemap.xml'), `<?xml version="1.0" encoding="UTF-8"?>\n<urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9">\n${routes.map((r) => `  <url>\n    <loc>${SITE}${r.path}</loc>\n    <lastmod>${today}</lastmod>\n    <priority>${r.priority}</priority>\n  </url>`).join('\n')}\n</urlset>\n`)

rmSync(ssrDir, { recursive: true, force: true })
console.log(`prerender OK: ${routes.length} paginas`)
