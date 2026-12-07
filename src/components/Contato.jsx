import { useEffect, useRef, useState } from 'react'
import { useApp } from '../AppContext.js'
import { contato, perfil } from '../data/content.js'
import { useInViewOnce } from '../hooks/useInViewOnce.js'
import './Contato.css'

export default function Contato() {
  const { a } = useApp()
  const [ref, inView] = useInViewOnce()
  const [copiado, setCopiado] = useState(false)
  const timer = useRef(0)

  useEffect(() => () => clearTimeout(timer.current), [])

  const copiar = async () => {
    try {
      await navigator.clipboard.writeText(perfil.email)
    } catch {
      window.location.href = `mailto:${perfil.email}`
      return
    }
    setCopiado(true)
    clearTimeout(timer.current)
    timer.current = setTimeout(() => setCopiado(false), 2000)
  }

  return (
    <section id="contato" ref={ref} className={`secao pedra secao--contato ${inView ? 'is-in' : ''}`}>
      <div className="container">
        <div className="contato">
          <img className="deco contato__mancha-folha" src={a['mancha-folha']} width="300" height="300" alt="" />
          <div className="deco contato__mancha-caramelo">
            <img src={a['mancha-caramelo']} width="260" height="220" alt="" />
          </div>
          <img className="deco contato__brilho contato__brilho--1" src={a['brilho-18']} alt="" />
          <img className="deco contato__brilho contato__brilho--2" src={a['brilho-22']} alt="" />
          <img className="deco contato__brilho contato__brilho--3" src={a['brilho-14']} alt="" />

          <h2>{contato.titulo}</h2>
          <p>{contato.texto}</p>
          <a className="contato__email" href={`mailto:${perfil.email}`}>
            {perfil.email}
          </a>
          <div className="contato__botoes">
            <button type="button" className="btn btn--cta" onClick={copiar} aria-live="polite">
              {copiado ? 'E-mail copiado!' : 'Copiar e-mail'}
            </button>
            <a className="btn btn--ghost" href={perfil.github} target="_blank" rel="noreferrer">
              GitHub
            </a>
            <a className="btn btn--ghost" href={perfil.linkedin} target="_blank" rel="noreferrer">
              LinkedIn
            </a>
          </div>
        </div>
      </div>
    </section>
  )
}
