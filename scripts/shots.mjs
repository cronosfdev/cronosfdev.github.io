// Captura miniaturas de escritorio y móvil de los sitios del portafolio (emulación real con CDP).
import { spawn } from 'node:child_process'
import { writeFileSync, mkdirSync } from 'node:fs'

const [,, outDir, chromePath, profileDir, only, scrollM] = process.argv
const SITES = [
  ['riva', 'https://www.therivacompany.com/'],
  ['fullice', 'https://fulliceperu.com/'],
  ['blackdrama', 'https://theblackdrama.com/'],
  ['charo', 'https://disfracescharos.com/'],
  ['cirsa', 'https://cirsaperu.com/'],
  ['dabrezz', 'https://dabrezzstore.com/'],
]
const UA_M = 'Mozilla/5.0 (iPhone; CPU iPhone OS 17_0 like Mac OS X) AppleWebKit/605.1.15 (KHTML, like Gecko) Version/17.0 Mobile/15E148 Safari/604.1'
const UA_D = 'Mozilla/5.0 (Windows NT 10.0; Win64; x64) AppleWebKit/537.36 (KHTML, like Gecko) Chrome/124.0 Safari/537.36'
const sleep = (ms) => new Promise((r) => setTimeout(r, ms))

mkdirSync(outDir, { recursive: true })
const chrome = spawn(chromePath, ['--headless=new', '--disable-gpu', '--hide-scrollbars', '--remote-debugging-port=9333', `--user-data-dir=${profileDir}`, 'about:blank'], { stdio: 'ignore' })
try {
  let targets
  for (let i = 0; i < 40; i++) {
    try { targets = await (await fetch('http://127.0.0.1:9333/json')).json(); if (targets.find((t) => t.type === 'page')) break } catch {}
    await sleep(300)
  }
  const ws = new WebSocket(targets.find((t) => t.type === 'page').webSocketDebuggerUrl)
  await new Promise((r) => (ws.onopen = r))
  let id = 0
  const pending = new Map()
  const waiters = []
  ws.onmessage = (e) => {
    const m = JSON.parse(e.data)
    if (m.id && pending.has(m.id)) { pending.get(m.id)(m); pending.delete(m.id) }
    else if (m.method) waiters.filter((w) => w.method === m.method).forEach((w) => w.resolve())
  }
  const send = (method, params = {}) => new Promise((res) => { const i = ++id; pending.set(i, res); ws.send(JSON.stringify({ id: i, method, params })) })
  const once = (method, ms = 25000) => new Promise((res) => { const w = { method, resolve: res }; waiters.push(w); setTimeout(res, ms) })

  await send('Page.enable')
  const DISMISS = `(() => { const els=[...document.querySelectorAll('button,a,[role=button]')]; const pick=(re)=>els.find(e=>re.test((e.innerText||'').trim()) && e.offsetParent!==null); const b=pick(/solo (las )?esenciales|solo necesarias|rechazar/i)||pick(/aceptar|accept|entendido|de acuerdo/i); if(b)b.click(); els.filter(e=>(/^(×|✕|✖|x)$/i.test((e.innerText||'').trim())||/cerrar|close/i.test(e.getAttribute('aria-label')||''))&&e.offsetParent!==null).forEach(e=>e.click()); return !!b })()`

  for (const [name, url] of SITES.filter(([n]) => !only || only === 'all' || n === only)) {
    for (const mode of ['d', 'm']) {
      const mobile = mode === 'm'
      await send('Emulation.setDeviceMetricsOverride', mobile ? { width: 390, height: 844, deviceScaleFactor: 2, mobile: true } : { width: 1440, height: 900, deviceScaleFactor: 1, mobile: false })
      await send('Emulation.setUserAgentOverride', { userAgent: mobile ? UA_M : UA_D })
      await send('Emulation.setTouchEmulationEnabled', { enabled: mobile })
      const loaded = once('Page.loadEventFired')
      await send('Page.navigate', { url })
      await loaded
      await sleep(7000)
      await send('Runtime.evaluate', { expression: DISMISS })
      await sleep(2500)
      if (mobile && scrollM) { await send('Runtime.evaluate', { expression: `window.scrollTo(0, ${Number(scrollM)})` }); await sleep(2500) }
      const shot = await send('Page.captureScreenshot', { format: 'png' })
      writeFileSync(`${outDir}/${name}-${mode}.png`, Buffer.from(shot.result.data, 'base64'))
      console.log('ok', name, mode)
    }
  }
  ws.close()
} finally {
  chrome.kill()
}
