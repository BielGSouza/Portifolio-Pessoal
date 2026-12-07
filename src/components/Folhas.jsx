import { useEffect, useRef } from 'react'
import { useApp } from '../AppContext.js'
import { useCoarsePointer, useMedia } from '../hooks/useMedia.js'
import './Folhas.css'

// Notas 2 e 3 — folhas caindo que fogem do cursor
const CORES = ['var(--accent-pastel)', 'var(--accent-primary)', 'var(--cta)']
const MAX_FOLHAS = 7

const rand = (min, max) => min + Math.random() * (max - min)

function novaFolha(w, h, noTopo) {
  const duracao = rand(14, 22) // segundos para atravessar o hero
  return {
    x: rand(0, w),
    y: noTopo ? rand(-60, -24) : rand(-40, h),
    vy: (h + 80) / duracao,
    amp: rand(20, 40),
    freq: rand(0.25, 0.5),
    fase: rand(0, Math.PI * 2),
    rot: rand(0, 360),
    vrot: rand(-360, 360) / duracao, // até 360° durante a queda
    push: { x: 0, y: 0 },
    morrendo: 0,
  }
}

export default function Folhas({ containerRef }) {
  const { reducedMotion, discover } = useApp()
  const coarse = useCoarsePointer()
  const pequeno = useMedia('(max-width: 720px)')
  const total = pequeno ? 5 : MAX_FOLHAS
  const els = useRef([])
  const state = useRef([])

  useEffect(() => {
    const container = containerRef.current
    if (!container || reducedMotion) return

    let w = container.clientWidth
    let h = container.clientHeight
    state.current = Array.from({ length: total }, () => novaFolha(w, h, false))

    const mouse = { x: -9999, y: -9999 }
    let raf = 0
    let last = performance.now()
    let visivel = true
    let t = 0

    const onMove = (e) => {
      const r = container.getBoundingClientRect()
      mouse.x = e.clientX - r.left
      mouse.y = e.clientY - r.top
    }
    const onLeave = () => {
      mouse.x = mouse.y = -9999
    }
    const onResize = () => {
      w = container.clientWidth
      h = container.clientHeight
    }

    const frame = (now) => {
      const dt = Math.min(0.05, (now - last) / 1000)
      last = now
      t += dt
      state.current.forEach((f, i) => {
        const el = els.current[i]
        if (!el) return

        if (f.morrendo) {
          f.morrendo += dt
          if (f.morrendo > 0.4) {
            Object.assign(f, novaFolha(w, h, true))
          }
        } else {
          f.y += f.vy * dt
          f.rot += f.vrot * dt
          if (f.y > h + 30) Object.assign(f, novaFolha(w, h, true))
        }

        const baseX = f.x + Math.sin(t * f.freq * Math.PI * 2 + f.fase) * f.amp
        // Repulsão: raio 90px, empurrão até 24px, retorno suave (~600ms)
        let tx = 0
        let ty = 0
        if (!coarse) {
          const dx = baseX - mouse.x
          const dy = f.y - mouse.y
          const d = Math.hypot(dx, dy)
          if (d < 90 && d > 0.01) {
            const forca = 24 * (1 - d / 90) + 8
            tx = (dx / d) * forca
            ty = (dy / d) * forca
          }
        }
        const k = 1 - Math.exp(-dt / (tx || ty ? 0.08 : 0.2))
        f.push.x += (tx - f.push.x) * k
        f.push.y += (ty - f.push.y) * k

        const giro = f.morrendo ? (f.morrendo / 0.4) * 360 : 0
        const escala = f.morrendo ? 1 - f.morrendo / 0.4 : 1
        el.style.transform = `translate3d(${baseX + f.push.x}px, ${f.y + f.push.y}px, 0) rotate(${f.rot + giro}deg) scale(${escala})`
        el.style.opacity = f.morrendo ? String(0.5 * escala) : ''
      })
      raf = visivel && !document.hidden ? requestAnimationFrame(frame) : 0
    }

    // Pausa fora da viewport e com a aba oculta
    const io = new IntersectionObserver(([entry]) => {
      visivel = entry.isIntersecting
      if (visivel && !raf) {
        last = performance.now()
        raf = requestAnimationFrame(frame)
      }
    })
    io.observe(container)

    const onVisibility = () => {
      if (!document.hidden && visivel && !raf) {
        last = performance.now()
        raf = requestAnimationFrame(frame)
      }
    }

    container.addEventListener('pointermove', onMove)
    container.addEventListener('pointerleave', onLeave)
    window.addEventListener('resize', onResize)
    document.addEventListener('visibilitychange', onVisibility)
    raf = requestAnimationFrame(frame)

    return () => {
      cancelAnimationFrame(raf)
      io.disconnect()
      container.removeEventListener('pointermove', onMove)
      container.removeEventListener('pointerleave', onLeave)
      window.removeEventListener('resize', onResize)
      document.removeEventListener('visibilitychange', onVisibility)
    }
  }, [containerRef, reducedMotion, coarse, total])

  if (reducedMotion) return null

  const pegar = (i) => {
    const f = state.current[i]
    if (f && !f.morrendo) {
      f.morrendo = 0.0001
      discover('folha')
    }
  }

  return (
    <div className="folhas" aria-hidden="true">
      {Array.from({ length: total }, (_, i) => {
        const tamanho = 14 + ((i * 37) % 9) // 14–22px
        return (
          <button
            key={i}
            type="button"
            tabIndex={-1}
            className="folha"
            ref={(el) => (els.current[i] = el)}
            onPointerDown={() => pegar(i)}
            style={{ width: tamanho, height: tamanho, color: CORES[i % CORES.length] }}
          >
            <svg viewBox="0 0 24 24" width={tamanho} height={tamanho}>
              <path
                d="M12 1.5C6.2 5.4 3.6 11 5.6 17.2c1 3 3.6 5.3 6.4 5.3s5.4-2.3 6.4-5.3C20.4 11 17.8 5.4 12 1.5z"
                fill="currentColor"
              />
              <path d="M12 6v16" stroke="rgba(0,0,0,.28)" strokeWidth="1.2" strokeLinecap="round" fill="none" />
            </svg>
          </button>
        )
      })}
    </div>
  )
}
