import { useState } from 'react'
import { useApp } from '../AppContext.js'
import { historico, sobre } from '../data/content.js'
import { useInViewOnce } from '../hooks/useInViewOnce.js'
import { TituloMarcado } from './Rabisco.jsx'
import './Sobre.css'

export default function Sobre() {
  const { a } = useApp()
  const [ref, inView] = useInViewOnce()
  const [aberta, setAberta] = useState(2)

  return (
    <section id="sobre" ref={ref} className={`secao inverse pedra secao--sobre ${inView ? 'is-in' : ''}`}>
      <div className="container sobre">
        <div className="sobre__texto titulo-secao">
          <h2>
            <TituloMarcado texto={sobre.titulo} marca={sobre.marca} inverso />
          </h2>
          {sobre.paragrafos.map((p) => (
            <p key={p}>{p}</p>
          ))}
        </div>

        <ol className="historico">
          <span className="historico__linha" aria-hidden="true" />
          {historico.map((etapa, i) => {
            const open = aberta === i
            return (
              <li key={etapa.titulo} className={`etapa ${open ? 'is-open' : ''}`}>
                <img
                  className="etapa__marcador"
                  src={open ? a['marcador-ativo'] : a.marcador}
                  width="14"
                  height="14"
                  alt=""
                />
                <button
                  type="button"
                  className="etapa__resumo"
                  aria-expanded={open}
                  aria-controls={`etapa-${i}`}
                  onClick={() => setAberta(open ? -1 : i)}
                >
                  <span className="etapa__titulo">{etapa.titulo}</span>
                  <span className="etapa__quando">{etapa.quando}</span>
                </button>
                <div className="etapa__corpo" id={`etapa-${i}`} role="region">
                  <div>
                    <p>{etapa.texto}</p>
                  </div>
                </div>
              </li>
            )
          })}
        </ol>
      </div>
    </section>
  )
}
