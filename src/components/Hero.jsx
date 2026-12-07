import { useEffect, useRef, useState } from 'react'
import { useApp } from '../AppContext.js'
import { frasesAvatar, perfil } from '../data/content.js'
import { useCoarsePointer } from '../hooks/useMedia.js'
import Terminal from './Terminal.jsx'
import Folhas from './Folhas.jsx'
import './Hero.css'

export default function Hero() {
  const { a, reducedMotion } = useApp()
  const coarse = useCoarsePointer()
  const sectionRef = useRef(null)
  const glowRef = useRef(null)
  const forma1Ref = useRef(null)
  const forma2Ref = useRef(null)

  // Nota 1 (brilho que segue o mouse) + Nota 4 (parallax das manchas)
  useEffect(() => {
    const section = sectionRef.current
    if (!section || reducedMotion || coarse) return

    let raf = 0
    const target = { x: 0, y: 0 }
    const pos = { x: 0, y: 0 }
    let active = false

    const tick = () => {
      pos.x += (target.x - pos.x) * 0.12
      pos.y += (target.y - pos.y) * 0.12
      if (glowRef.current) {
        glowRef.current.style.transform = `translate3d(${pos.x - 420}px, ${pos.y - 420}px, 0)`
      }
      const settled = Math.abs(target.x - pos.x) < 0.5 && Math.abs(target.y - pos.y) < 0.5
      raf = active || !settled ? requestAnimationFrame(tick) : 0
    }

    const onMove = (e) => {
      const r = section.getBoundingClientRect()
      target.x = e.clientX - r.left
      target.y = e.clientY - r.top
      if (!active) {
        active = true
        pos.x = target.x
        pos.y = target.y
        glowRef.current?.classList.add('is-on')
      }
      if (!raf) raf = requestAnimationFrame(tick)

      // -1..1 a partir do centro, manchas vão no sentido contrário
      const nx = (target.x / r.width) * 2 - 1
      const ny = (target.y / r.height) * 2 - 1
      if (forma1Ref.current) forma1Ref.current.style.translate = `${-nx * 20}px ${-ny * 20}px`
      if (forma2Ref.current) forma2Ref.current.style.translate = `${-nx * 10}px ${-ny * 10}px`
    }

    const onLeave = () => {
      active = false
      glowRef.current?.classList.remove('is-on')
      if (forma1Ref.current) forma1Ref.current.style.translate = '0 0'
      if (forma2Ref.current) forma2Ref.current.style.translate = '0 0'
    }

    section.addEventListener('pointermove', onMove)
    section.addEventListener('pointerleave', onLeave)
    return () => {
      cancelAnimationFrame(raf)
      section.removeEventListener('pointermove', onMove)
      section.removeEventListener('pointerleave', onLeave)
    }
  }, [reducedMotion, coarse])

  return (
    <section className="hero" id="topo" ref={sectionRef}>
      <div className="hero__glow" ref={glowRef} aria-hidden="true" />
      <Folhas containerRef={sectionRef} />

      <div className="container hero__inner">
        <img ref={forma1Ref} className="deco hero__forma1" src={a['forma-organica-1']} width="460" height="460" alt="" />
        <div ref={forma2Ref} className="deco hero__forma2">
          <img src={a['forma-organica-2']} width="240" height="300" alt="" />
        </div>
        <img className="deco hero__brilho hero__brilho--1" src={a['brilho-18']} alt="" />
        <img className="deco hero__brilho hero__brilho--2" src={a['brilho-22']} alt="" />
        <img className="deco hero__brilho hero__brilho--3" src={a['brilho-14']} alt="" />
        <img className="deco hero__brilho hero__brilho--4" src={a['brilho-16']} alt="" />

        <div className="hero__texto">
          <h1>{perfil.titulo}</h1>
          <p className="hero__sub">{perfil.subtitulo}</p>
          <p className="hero__dica">
            Aperte <kbd>/</kbd> para ir direto ao terminal.
          </p>
          <Apresentacao />
        </div>

        <Terminal />
      </div>
    </section>
  )
}

// Nota 7 — avatar que olha e fala
function Apresentacao() {
  const { reducedMotion } = useApp()
  const coarse = useCoarsePointer()
  const avatarRef = useRef(null)
  const olharRef = useRef(null)
  const [frase, setFrase] = useState(0)

  useEffect(() => {
    if (reducedMotion || coarse) return
    const onMove = (e) => {
      const el = avatarRef.current
      if (!el || !olharRef.current) return
      const r = el.getBoundingClientRect()
      const dx = e.clientX - (r.left + r.width / 2)
      const dy = e.clientY - (r.top + r.height / 2)
      const d = Math.hypot(dx, dy) || 1
      const k = Math.min(3, d / 40) / d
      olharRef.current.style.transform = `translate(${dx * k}px, ${dy * k}px)`
    }
    window.addEventListener('pointermove', onMove, { passive: true })
    return () => window.removeEventListener('pointermove', onMove)
  }, [reducedMotion, coarse])

  const proxima = () => setFrase((i) => (i + 1) % frasesAvatar.length)

  return (
    <div className="apresentacao">
      <div className="avatar" ref={avatarRef} aria-hidden="true">
        <span ref={olharRef} className="avatar__olhar">
          {perfil.iniciais}
        </span>
      </div>
      <button
        type="button"
        className="balao"
        onMouseEnter={coarse ? undefined : proxima}
        onClick={proxima}
        aria-live="polite"
        aria-label={`${frasesAvatar[frase]} (clique para outra frase)`}
      >
        <span key={frase} className="balao__texto">
          {frasesAvatar[frase]}
        </span>
      </button>
    </div>
  )
}
