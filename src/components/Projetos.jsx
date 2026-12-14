import { useRef } from 'react'
import { useApp } from '../AppContext.js'
import { perfil, projetos } from '../data/content.js'
import { useInViewOnce } from '../hooks/useInViewOnce.js'
import { useCoarsePointer } from '../hooks/useMedia.js'
import { TituloMarcado } from './Rabisco.jsx'
import './Projetos.css'

// Prévia usada enquanto ainda não há projetos publicados
const EM_CONSTRUCAO = {
  id: 'construcao',
  arquivo: 'primeiro-projeto.app',
  chips: ['em breve', 'WIP'],
  preview: 'construcao',
}

export default function Projetos() {
  const { projectId, openProject } = useApp()
  const [ref, inView] = useInViewOnce()
  const projeto = projetos.find((p) => p.id === projectId) ?? projetos[0]

  return (
    <section id="projetos" ref={ref} className={`secao pedra secao--projetos ${inView ? 'is-in' : ''}`}>
      <div className="container">
        <header className="titulo-secao">
          <h2>
            <TituloMarcado texto="Projetos para explorar." marca="Projetos" />
          </h2>
          <p>
            {projeto
              ? 'Escolha um projeto na lista e incline a prévia com o mouse.'
              : 'O primeiro está saindo do forno. Enquanto isso, incline a prévia com o mouse.'}
          </p>
        </header>

        {projeto ? <ListaProjetos projeto={projeto} openProject={openProject} /> : <SemProjetos />}
      </div>
    </section>
  )
}

function SemProjetos() {
  return (
    <div className="projetos">
      <div className="painel">
        <Palco projeto={EM_CONSTRUCAO} />
        <div className="painel__info">
          <h3>Primeiro projeto a caminho</h3>
          <p>
            Estou finalizando meu primeiro projeto completo. Assim que ele estiver no ar, aparece aqui com
            prévia, código e link.
          </p>
          <div className="painel__acoes">
            <a className="btn btn--outline" href={perfil.github} target="_blank" rel="noreferrer">
              Acompanhar no GitHub
            </a>
          </div>
        </div>
      </div>
    </div>
  )
}

function ListaProjetos({ projeto, openProject }) {
  return (
        <div className="projetos">
          <div className="projetos__lista" role="tablist" aria-label="Projetos">
            {projetos.map((p) => (
              <button
                key={p.id}
                type="button"
                role="tab"
                id={`aba-${p.id}`}
                aria-selected={p.id === projeto.id}
                aria-controls="painel-projeto"
                className={`aba ${p.id === projeto.id ? 'is-active' : ''}`}
                onClick={() => openProject(p.id)}
              >
                <span className="aba__nome">{p.nome}</span>
                <span className="aba__tags">{p.tags.join(', ')}</span>
              </button>
            ))}
          </div>

          <div className="painel" id="painel-projeto" role="tabpanel" aria-labelledby={`aba-${projeto.id}`}>
            <Palco projeto={projeto} />
            <div className="painel__info" key={projeto.id}>
              <h3>{projeto.nome}</h3>
              <p>{projeto.descricao}</p>
              <ul className="painel__tags">
                {projeto.tags.map((t) => (
                  <li key={t}>{t}</li>
                ))}
              </ul>
              <div className="painel__acoes">
                <a className="btn btn--cta" href={projeto.link} target="_blank" rel="noreferrer">
                  Ver projeto
                </a>
                <a className="btn btn--outline" href={projeto.github} target="_blank" rel="noreferrer">
                  GitHub
                </a>
              </div>
            </div>
          </div>
        </div>
  )
}

const BASE = { x: 8, y: -12 }

function Palco({ projeto }) {
  const { a, reducedMotion } = useApp()
  const coarse = useCoarsePointer()
  const janelaRef = useRef(null)

  const incline = (x, y, rapido) => {
    const el = janelaRef.current
    if (!el) return
    el.style.transition = `transform ${rapido ? 0.12 : 0.5}s ease-out`
    el.style.transform = `rotateX(${x}deg) rotateY(${y}deg)`
  }

  const onMove = (e) => {
    if (reducedMotion || coarse) return
    const r = e.currentTarget.getBoundingClientRect()
    const nx = (e.clientX - r.left) / r.width - 0.5
    const ny = (e.clientY - r.top) / r.height - 0.5
    incline(BASE.x - ny * 22, BASE.y + nx * 34, true)
  }

  return (
    <div className="palco" onPointerMove={onMove} onPointerLeave={() => incline(BASE.x, BASE.y)} aria-hidden="true">
      <div className="janela" ref={janelaRef}>
        <div className="janela__barra">
          <img src={a['janela-dot']} width="7" height="7" alt="" />
          <img src={a['janela-dot']} width="7" height="7" alt="" />
          <img src={a['janela-dot']} width="7" height="7" alt="" />
          <span>{projeto.arquivo}</span>
        </div>
        <Preview tipo={projeto.preview} key={projeto.id} />
      </div>
      <span className="chip chip--1">{projeto.chips[0]}</span>
      <span className="chip chip--2">{projeto.chips[1]}</span>
    </div>
  )
}

function Preview({ tipo }) {
  if (tipo === 'construcao') {
    return (
      <div className="prev prev--construcao">
        <span>
          <b>$</b> git commit -m "quase lá"
        </span>
        <span>
          <b>$</b> npm run build
        </span>
        <span className="construcao__barra">
          <i />
        </span>
        <span className="construcao__status">
          compilando<em>_</em>
        </span>
      </div>
    )
  }

  if (tipo === 'api') {
    const rotas = [
      ['GET', '/clientes', '200'],
      ['POST', '/pedidos', '201'],
      ['GET', '/pedidos/7', '200'],
      ['PUT', '/clientes/3', '200'],
      ['DEL', '/itens/9', '204'],
    ]
    return (
      <div className="prev prev--api">
        {rotas.map(([m, r, s]) => (
          <div key={r} className="prev__rota">
            <span>
              <b>{m}</b> {r}
            </span>
            <i>{s}</i>
          </div>
        ))}
      </div>
    )
  }

  if (tipo === 'grafico') {
    const barras = [
      [38, 'p'],
      [66, 'p'],
      [50, 'c'],
      [94, 'p'],
      [60, 'p'],
      [104, 'c'],
      [76, 'p'],
    ]
    return (
      <div className="prev prev--grafico">
        {barras.map(([h, c], i) => (
          <span key={i} className={`bar bar--${c}`} style={{ height: h, animationDelay: `${i * 50}ms` }} />
        ))}
      </div>
    )
  }

  if (tipo === 'grade') {
    return (
      <div className="prev prev--grade">
        {['p', 'c', 'p', 'c', 'p', 'c'].map((c, i) => (
          <span key={i} className="item">
            <span className={`bar--${c}`} />
          </span>
        ))}
      </div>
    )
  }

  // kanban
  const colunas = [
    [['l', 20], ['p', 28], ['l', 16]],
    [['l', 28], ['p', 20]],
    [['c', 16], ['p', 28], ['c', 20]],
  ]
  return (
    <div className="prev prev--kanban">
      {colunas.map((col, i) => (
        <div key={i} className="coluna">
          {col.map(([c, h], j) => (
            <span key={j} className={`card bar--${c}`} style={{ height: h }} />
          ))}
        </div>
      ))}
    </div>
  )
}
