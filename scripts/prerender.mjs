// Inserta el HTML renderizado de la app en dist/index.html para que los buscadores lean el contenido sin ejecutar JS.
import { readFileSync, writeFileSync, readdirSync, rmSync } from 'node:fs'
import { fileURLToPath, pathToFileURL } from 'node:url'
import { join } from 'node:path'

const ssrDir = fileURLToPath(new URL('../dist-ssr/', import.meta.url))
const entry = readdirSync(ssrDir).find((f) => /^entry-server\.m?js$/.test(f))
const { render } = await import(pathToFileURL(join(ssrDir, entry)).href)

const indexPath = fileURLToPath(new URL('../dist/index.html', import.meta.url))
const html = readFileSync(indexPath, 'utf8')
const out = html.replace('<div id="root"></div>', () => `<div id="root">${render()}</div>`)
if (out === html) throw new Error('No se encontro <div id="root"></div> en dist/index.html')
writeFileSync(indexPath, out)
rmSync(ssrDir, { recursive: true, force: true })
console.log('prerender OK')
