import { useEffect, useRef } from 'react'

// Mini runner 2D dibujado con canvas (pixel art propio, sin assets externos).
const W = 320
const H = 180
const GROUND = 142

export default function GameCanvas() {
  const ref = useRef(null)

  useEffect(() => {
    const cv = ref.current
    const ctx = cv.getContext('2d')
    ctx.imageSmoothingEnabled = false
    const reduce = window.matchMedia('(prefers-reduced-motion: reduce)').matches

    const stars = Array.from({ length: 40 }, () => ({ x: Math.random() * W, y: Math.random() * 90, s: Math.random() * 2 + 0.5 }))
    const st = { t: 0, py: GROUND - 16, vy: 0, obs: [], coins: [], score: 0, nextObs: 90, nextCoin: 40 }
    const PX = 64
    let raf
    let running = true

    const mountain = (offset, speed, base, amp, color, step) => {
      ctx.fillStyle = color
      ctx.beginPath()
      ctx.moveTo(0, GROUND)
      for (let x = 0; x <= W + step; x += step) {
        const wx = x + ((st.t * speed) % (step * 8))
        const h = base + Math.abs(Math.sin((wx + offset) / (step * 1.9))) * amp
        ctx.lineTo(x, GROUND - h)
      }
      ctx.lineTo(W, GROUND)
      ctx.closePath()
      ctx.fill()
    }

    const hero = (x, y, frame, air) => {
      const r = (c, a, b, w, h) => { ctx.fillStyle = c; ctx.fillRect(Math.round(x + a), Math.round(y + b), w, h) }
      r('#7b61ff', -3, 6, 4, 8) // capa
      r('#00d1ff', 2, 0, 9, 4) // casco
      r('#e2e8f0', 4, 1, 3, 1)
      r('#ffd9b0', 3, 4, 8, 4) // cara
      r('#0b1120', 8, 5, 2, 2)
      r('#00d1ff', 2, 8, 9, 6) // cuerpo
      r('#7b61ff', 2, 12, 9, 2) // cinturón
      r('#e2e8f0', 11, 6, 8, 2) // espada
      r('#94a3b8', 11, 8, 2, 2)
      const a = air ? 1 : frame
      r('#1e293b', a ? 2 : 4, 14, 3, 3)
      r('#1e293b', a ? 8 : 6, 14, 3, 3)
    }

    const slime = (o) => {
      const sq = Math.sin(st.t / 6 + o.x) > 0 ? 1 : 0
      ctx.fillStyle = '#7b61ff'
      ctx.fillRect(Math.round(o.x), GROUND - 10 + sq, 14, 10 - sq)
      ctx.fillRect(Math.round(o.x) + 2, GROUND - 12 + sq, 10, 2)
      ctx.fillStyle = '#e2e8f0'
      ctx.fillRect(Math.round(o.x) + 3, GROUND - 8 + sq, 3, 3)
      ctx.fillRect(Math.round(o.x) + 9, GROUND - 8 + sq, 3, 3)
      ctx.fillStyle = '#0b1120'
      ctx.fillRect(Math.round(o.x) + 4, GROUND - 7 + sq, 1, 2)
      ctx.fillRect(Math.round(o.x) + 10, GROUND - 7 + sq, 1, 2)
    }

    const frame = () => {
      if (!running) return
      st.t += 1
      const speed = 1.9

      // sky
      const g = ctx.createLinearGradient(0, 0, 0, GROUND)
      g.addColorStop(0, '#0b1120')
      g.addColorStop(1, '#2a1f6b')
      ctx.fillStyle = g
      ctx.fillRect(0, 0, W, H)
      stars.forEach((s) => {
        ctx.fillStyle = (Math.floor(st.t / 20) + Math.floor(s.x)) % 5 === 0 ? '#ffffff55' : '#e2e8f0'
        ctx.fillRect(((s.x - st.t * 0.1 * s.s) % W + W) % W, s.y, s.s > 1.8 ? 2 : 1, s.s > 1.8 ? 2 : 1)
      })
      // luna
      ctx.fillStyle = '#00d1ff'
      ctx.beginPath(); ctx.arc(262, 34, 14, 0, 7); ctx.fill()
      ctx.fillStyle = '#2a1f6b'
      ctx.beginPath(); ctx.arc(268, 30, 12, 0, 7); ctx.fill()

      // parallax (retrocede hacia la izquierda)
      mountain(0, -0.15, 20, 26, '#1b2a5a', 16)
      mountain(40, -0.4, 10, 16, '#16224a', 12)

      // suelo
      ctx.fillStyle = '#1e293b'
      ctx.fillRect(0, GROUND, W, H - GROUND)
      ctx.fillStyle = '#00d1ff'
      ctx.fillRect(0, GROUND, W, 2)
      ctx.fillStyle = '#2d3b55'
      for (let x = -((st.t * speed) % 20); x < W; x += 20) ctx.fillRect(x, GROUND + 8, 10, 2)

      // spawn
      if (--st.nextObs <= 0) { st.obs.push({ x: W + 10 }); st.nextObs = 100 + Math.random() * 90 }
      if (--st.nextCoin <= 0) { st.coins.push({ x: W + 10, y: GROUND - 34 - Math.random() * 30 }); st.nextCoin = 35 + Math.random() * 50 }

      // auto-jump
      const onGround = st.py >= GROUND - 16
      if (onGround && st.obs.some((o) => o.x - (PX + 12) < 20 && o.x - (PX + 12) > 0)) st.vy = -5.2
      st.vy += 0.28
      st.py = Math.min(st.py + st.vy, GROUND - 16)
      if (st.py >= GROUND - 16) st.vy = 0

      st.obs.forEach((o) => { o.x -= speed; slime(o) })
      st.obs = st.obs.filter((o) => o.x > -20)

      st.coins.forEach((c) => {
        c.x -= speed
        const bob = Math.sin(st.t / 8 + c.x / 10) * 2
        const w = Math.abs(Math.cos(st.t / 10 + c.x)) * 5 + 1
        ctx.fillStyle = '#ffd166'
        ctx.fillRect(Math.round(c.x + (6 - w) / 2), Math.round(c.y + bob), Math.round(w), 6)
        if (c.x > PX - 4 && c.x < PX + 14 && Math.abs(c.y + bob - st.py - 6) < 12) { c.x = -99; st.score += 1 }
      })
      st.coins = st.coins.filter((c) => c.x > -10)

      hero(PX, st.py, Math.floor(st.t / 6) % 2, st.py < GROUND - 17)

      // HUD
      ctx.fillStyle = '#e2e8f0'
      ctx.font = 'bold 10px monospace'
      ctx.fillText('COINS ' + String(st.score).padStart(3, '0'), 8, 14)
      ctx.fillStyle = '#ffd166'
      ctx.fillRect(66, 6, 6, 6)

      if (!reduce) raf = requestAnimationFrame(frame)
    }

    frame()
    const io = new IntersectionObserver(([e]) => {
      if (reduce) return
      if (e.isIntersecting && !running) { running = true; raf = requestAnimationFrame(frame) }
      else if (!e.isIntersecting) { running = false; cancelAnimationFrame(raf) }
    })
    io.observe(cv)
    return () => { running = false; cancelAnimationFrame(raf); io.disconnect() }
  }, [])

  return <canvas ref={ref} width={W} height={H} className="game-canvas" aria-label="Demo de un juego 2D de plataformas" />
}
