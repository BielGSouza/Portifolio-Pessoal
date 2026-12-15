import { useEffect, useRef } from 'react'
import { useApp } from '../AppContext.js'
import { projetos, stack } from '../data/content.js'
import { useInViewOnce } from '../hooks/useInViewOnce.js'
import { TituloMarcado } from './Rabisco.jsx'
import TechLogo from './TechLogo.jsx'
import './Stack.css'

export default function Stack() {
  const { techId, selectTech, openProject } = useApp()
  const [ref, inView] = useInViewOnce()
  const tech = stack.find((t) => t.id === techId) ?? stack[0]
  const usadoEm = tech.projetos.map((id) => projetos.find((x) => x.id === id)).filter(Boolean)

  return (
    <section id="stack" ref={ref} className={`secao inverse pedra secao--stack ${inView ? 'is-in' : ''}`}>
      <div className="container">
        <header className="titulo-secao titulo-secao--centro">
          <h2>
            <TituloMarcado texto="Gire, arraste e descubra minha stack." marca="stack." inverso centro />
          </h2>
          <p>
            {projetos.length
              ? 'Cada cubo é uma tecnologia que uso. Clique em um para ver em quais projetos ela apareceu.'
              : 'Cada cubo é uma tecnologia que uso. Clique em um para saber mais.'}
          </p>
        </header>

        <div className="cubos" role="group" aria-label="Tecnologias">
          {stack.map((t, i) => (
            <TechCard
              key={t.id}
              tech={t}
              inclinacao={i % 2 ? 1.6 : -1.6}
              selected={t.id === techId}
              onSelect={() => selectTech(t.id)}
            />
          ))}
        </div>

        <div className="detalhe" aria-live="polite">
          <h3 key={tech.id}>{tech.nome}</h3>
          <p>{tech.descricao}</p>
          {usadoEm.length > 0 && (
            <div className="detalhe__usei">
              <span>Usei em:</span>
              {usadoEm.map((p) => (
                <button key={p.id} type="button" className="pill" onClick={() => openProject(p.id, { scroll: true })}>
                  {p.nome}
                </button>
              ))}
            </div>
          )}
        </div>
      </div>
    </section>
  )
}

// Rotação isométrica de partida (igual ao Figma)
const ISO = { x: -35.264, y: 45 }

function TechCard({ tech, inclinacao, selected, onSelect }) {
  const { reducedMotion, discover } = useApp()
  const cubeRef = useRef(null)
  const s = useRef({ rx: ISO.x, ry: ISO.y, vx: 0, vy: 0, raf: 0, drag: null })

  const apply = () => {
    const { rx, ry } = s.current
    if (cubeRef.current) cubeRef.current.style.transform = `rotateX(${rx}deg) rotateY(${ry}deg)`
  }

  // Nota 5 — inércia: velocidade × 0.95 por frame
  const spin = () => {
    const st = s.current
    cancelAnimationFrame(st.raf)
    if (reducedMotion) return
    const step = () => {
      st.rx += st.vx
      st.ry += st.vy
      st.vx *= 0.95
      st.vy *= 0.95
      apply()
      if (Math.abs(st.vx) > 0.02 || Math.abs(st.vy) > 0.02) st.raf = requestAnimationFrame(step)
    }
    st.raf = requestAnimationFrame(step)
  }

  useEffect(() => () => cancelAnimationFrame(s.current.raf), [])

  const onPointerDown = (e) => {
    if (e.button !== 0) return
    const st = s.current
    cancelAnimationFrame(st.raf)
    st.drag = { x: e.clientX, y: e.clientY, lx: e.clientX, ly: e.clientY, moved: false }
    e.currentTarget.setPointerCapture(e.pointerId)
  }

  const onPointerMove = (e) => {
    const st = s.current
    const d = st.drag
    if (!d) return
    const dx = e.clientX - d.lx
    const dy = e.clientY - d.ly
    d.lx = e.clientX
    d.ly = e.clientY
    if (!d.moved && Math.hypot(e.clientX - d.x, e.clientY - d.y) > 4) {
      d.moved = true
      discover('cubo')
    }
    if (!d.moved) return
    st.ry += dx * 0.6
    st.rx -= dy * 0.6
    st.vy = dx * 0.6
    st.vx = -dy * 0.6
    apply()
  }

  const onPointerUp = () => {
    const d = s.current.drag
    s.current.drag = null
    if (!d) return
    if (d.moved) spin()
    else onSelect()
  }

  const onKeyDown = (e) => {
    const st = s.current
    const impulso = 5
    if (e.key === 'ArrowLeft') st.vy -= impulso
    else if (e.key === 'ArrowRight') st.vy += impulso
    else if (e.key === 'ArrowUp') st.vx += impulso
    else if (e.key === 'ArrowDown') st.vx -= impulso
    else if (e.key === 'Enter' || e.key === ' ') {
      e.preventDefault()
      onSelect()
      return
    } else return
    e.preventDefault()
    discover('cubo')
    if (reducedMotion) {
      st.rx += st.vx * 6
      st.ry += st.vy * 6
      st.vx = st.vy = 0
      apply()
    } else spin()
  }

  return (
    <div className="tech-slot">
      <div
        className={`tech ${selected ? 'is-selected' : ''}`}
        style={{
          '--inclinacao': `${inclinacao}deg`,
          '--cubo-face': tech.cores.face,
          '--cubo-logo': tech.cores.logo,
          '--cubo-lado': tech.cores.lado,
          '--cubo-logo-lado': tech.cores.logoLado,
          '--cubo-topo': tech.cores.topo,
        }}
        role="button"
        tabIndex={0}
        aria-pressed={selected}
        aria-label={`${tech.nome}. Enter para ver detalhes, setas para girar o cubo.`}
        onPointerDown={onPointerDown}
        onPointerMove={onPointerMove}
        onPointerUp={onPointerUp}
        onPointerCancel={() => (s.current.drag = null)}
        onKeyDown={onKeyDown}
      >
        <div className="cubo-cena" aria-hidden="true">
          <div className="cubo" ref={cubeRef}>
            <span className="face face--frente"><TechLogo id={tech.id} className="face__logo" /></span>
            <span className="face face--tras"><TechLogo id={tech.id} className="face__logo" /></span>
            <span className="face face--esq"><TechLogo id={tech.id === 'git' ? 'github' : tech.id} className="face__logo" /></span>
            <span className="face face--dir"><TechLogo id={tech.id === 'git' ? 'github' : tech.id} className="face__logo" /></span>
            <span className="face face--topo" />
            <span className="face face--base" />
          </div>
        </div>
        <span className="tech__nome">{tech.nome}</span>
      </div>
    </div>
  )
}
