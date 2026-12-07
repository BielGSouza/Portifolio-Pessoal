import { useEffect, useMemo, useState } from 'react'
import { useApp } from '../AppContext.js'
import { useInViewOnce } from '../hooks/useInViewOnce.js'
import {
  ETIQUETAS,
  LIMITES,
  enviarAvaliacao,
  listarAvaliacoes,
  resumir,
  validarAvaliacao,
} from '../services/avaliacoes.js'
import './Avaliacao.css'

const ROTULOS_NOTA = ['', 'Ruim', 'Regular', 'Bom', 'Muito bom', 'Excelente']
const VAZIO = { nota: 0, etiquetas: [], comentario: '', nome: '' }

const formatarMedia = (m) => m.toLocaleString('pt-BR', { minimumFractionDigits: 1, maximumFractionDigits: 1 })

export default function Avaliacao() {
  const [ref, inView] = useInViewOnce()
  const [avaliacoes, setAvaliacoes] = useState([])
  const [carregando, setCarregando] = useState(true)
  const [erroCarga, setErroCarga] = useState(false)

  useEffect(() => {
    let ativo = true
    listarAvaliacoes()
      .then((lista) => ativo && setAvaliacoes(lista))
      .catch(() => ativo && setErroCarga(true))
      .finally(() => ativo && setCarregando(false))
    return () => {
      ativo = false
    }
  }, [])

  const resumo = useMemo(() => resumir(avaliacoes), [avaliacoes])
  const ultimas = avaliacoes.slice(0, 3)

  return (
    <section id="avaliacao" ref={ref} className={`secao pedra secao--avaliacao ${inView ? 'is-in' : ''}`}>
      <div className="container">
        <header className="titulo-secao">
          <h2>O que você achou do portfólio?</h2>
          <p>Sua opinião me ajuda a melhorar. Leva menos de um minuto.</p>
        </header>

        <div className="avaliacao__grade">
          <Resumo resumo={resumo} carregando={carregando} />
          <Formulario onEnviada={(nova) => setAvaliacoes((prev) => [nova, ...prev])} />
        </div>

        {ultimas.length > 0 && (
          <ul className="comentarios" aria-label="Avaliações mais recentes">
            {ultimas.map((a) => (
              <Comentario key={a.id} avaliacao={a} />
            ))}
          </ul>
        )}

        <p className="avaliacao__nota">
          {erroCarga
            ? 'Não foi possível carregar as avaliações agora.'
            : ultimas.length
              ? ultimas.length === 1
                ? 'Mostrando a avaliação mais recente.'
                : `Mostrando as ${ultimas.length} avaliações mais recentes.`
              : carregando
                ? 'Carregando avaliações…'
                : 'Ainda não há avaliações. Seja a primeira pessoa a deixar a sua!'}
        </p>
      </div>
    </section>
  )
}

/* ── Estrelas ─────────────────────────────────────────────── */

// Estrelas de exibição: as cheias são recortadas pela porcentagem da nota
function EstrelasExibicao({ valor, tamanho, gap }) {
  const { a } = useApp()
  const src = a[`estrela-${tamanho}`]
  const largura = tamanho * 5 + gap * 4
  // Recorte considera os espaços entre as estrelas
  const inteiras = Math.floor(valor)
  const fracao = valor - inteiras
  const corte = Math.min(largura, inteiras * (tamanho + gap) + fracao * tamanho)

  return (
    <span className="estrelas" style={{ width: largura, height: tamanho, gap }} role="img" aria-label={`${formatarMedia(valor)} de 5 estrelas`}>
      <span className="estrelas__trilha" style={{ gap }}>
        {[0, 1, 2, 3, 4].map((i) => (
          <img key={i} src={src} width={tamanho} height={tamanho} alt="" />
        ))}
      </span>
      <span className="estrelas__cheias" style={{ gap, width: corte }}>
        {[0, 1, 2, 3, 4].map((i) => (
          <img key={i} src={src} width={tamanho} height={tamanho} alt="" />
        ))}
      </span>
    </span>
  )
}

/* ── Resumo (média + distribuição) ────────────────────────── */

function Resumo({ resumo, carregando }) {
  const { a } = useApp()
  const { total, media, distribuicao } = resumo

  return (
    <div className="resumo" aria-busy={carregando}>
      <div className="resumo__media">
        <span className="resumo__numero">{total ? formatarMedia(media) : '–'}</span>
        <div className="resumo__estrelas">
          <EstrelasExibicao valor={media} tamanho={20} gap={4} />
          <span className="resumo__total">
            {total === 1 ? '1 avaliação' : `${total} avaliações`}
          </span>
        </div>
      </div>

      <ul className="distribuicao">
        {distribuicao.map(({ nota, quantidade }) => (
          <li key={nota} className="distribuicao__linha">
            <span className="distribuicao__rotulo">
              {nota}
              <img src={a['estrela-12']} width="12" height="12" alt="" />
            </span>
            <span className="distribuicao__trilha">
              <span style={{ width: total ? `${(quantidade / total) * 100}%` : 0 }} />
            </span>
            <span className="distribuicao__qtd">
              {quantidade}
              <span className="sr-only"> avaliações com {nota} estrelas</span>
            </span>
          </li>
        ))}
      </ul>
    </div>
  )
}

/* ── Formulário ───────────────────────────────────────────── */

function Formulario({ onEnviada }) {
  const { a } = useApp()
  const [dados, setDados] = useState(VAZIO)
  const [erros, setErros] = useState({})
  const [tentou, setTentou] = useState(false)
  const [hover, setHover] = useState(0)
  const [estado, setEstado] = useState('ocioso') // ocioso | enviando | enviado | falhou

  const atualizar = (campo, valor) => {
    const novo = { ...dados, [campo]: valor }
    setDados(novo)
    if (tentou) setErros(validarAvaliacao(novo))
    if (estado !== 'ocioso' && estado !== 'enviando') setEstado('ocioso')
  }

  const alternarEtiqueta = (e) =>
    atualizar(
      'etiquetas',
      dados.etiquetas.includes(e) ? dados.etiquetas.filter((x) => x !== e) : [...dados.etiquetas, e],
    )

  const onSubmit = async (ev) => {
    ev.preventDefault()
    setTentou(true)
    const v = validarAvaliacao(dados)
    setErros(v)
    if (Object.keys(v).length) {
      document.getElementById(`campo-${Object.keys(v)[0]}`)?.focus()
      return
    }
    setEstado('enviando')
    try {
      const nova = await enviarAvaliacao(dados)
      onEnviada(nova)
      setDados(VAZIO)
      setTentou(false)
      setErros({})
      setEstado('enviado')
    } catch (erro) {
      // PT429 = limite de envios do banco (3 por hora por pessoa)
      setEstado(erro?.code === 'PT429' ? 'limite' : 'falhou')
    }
  }

  const notaVisivel = hover || dados.nota

  return (
    <form className="formulario" onSubmit={onSubmit} noValidate>
      <h3>Deixe sua avaliação</h3>

      <fieldset className="campo" aria-describedby={erros.nota ? 'erro-nota' : undefined}>
        <legend className="campo__rotulo">Sua nota</legend>
        <div className="nota" onMouseLeave={() => setHover(0)}>
          {[1, 2, 3, 4, 5].map((n) => (
            <label
              key={n}
              className={`nota__estrela ${n <= notaVisivel ? 'is-on' : ''}`}
              onMouseEnter={() => setHover(n)}
            >
              <input
                id={n === 1 ? 'campo-nota' : undefined}
                type="radio"
                name="nota"
                value={n}
                checked={dados.nota === n}
                onChange={() => atualizar('nota', n)}
                className="sr-only"
              />
              <img src={a['estrela-40']} width="40" height="40" alt="" />
              <span className="sr-only">
                {n} {n === 1 ? 'estrela' : 'estrelas'}
              </span>
            </label>
          ))}
          <span className="nota__rotulo" aria-hidden="true">
            {ROTULOS_NOTA[notaVisivel]}
          </span>
        </div>
        {erros.nota && <Erro id="erro-nota">{erros.nota}</Erro>}
      </fieldset>

      <fieldset className="campo" aria-describedby={erros.etiquetas ? 'erro-etiquetas' : undefined}>
        <legend className="campo__rotulo">O que mais chamou atenção?</legend>
        <div className="etiquetas">
          {ETIQUETAS.map((e, i) => (
            <button
              key={e}
              id={i === 0 ? 'campo-etiquetas' : undefined}
              type="button"
              className={`etiqueta ${dados.etiquetas.includes(e) ? 'is-on' : ''}`}
              aria-pressed={dados.etiquetas.includes(e)}
              onClick={() => alternarEtiqueta(e)}
            >
              {e}
            </button>
          ))}
        </div>
        {erros.etiquetas && <Erro id="erro-etiquetas">{erros.etiquetas}</Erro>}
      </fieldset>

      <div className="campo">
        <label htmlFor="campo-comentario" className="sr-only">
          Comentário
        </label>
        <textarea
          id="campo-comentario"
          className={`entrada entrada--area ${erros.comentario ? 'is-erro' : ''}`}
          placeholder="Conta o que você curtiu ou o que posso melhorar…"
          value={dados.comentario}
          maxLength={LIMITES.comentarioMax}
          onChange={(e) => atualizar('comentario', e.target.value)}
          aria-invalid={!!erros.comentario}
          aria-describedby={erros.comentario ? 'erro-comentario' : undefined}
          required
        />
        {erros.comentario && <Erro id="erro-comentario">{erros.comentario}</Erro>}
      </div>

      <div className="campo">
        <label htmlFor="campo-nome" className="sr-only">
          Seu nome
        </label>
        <input
          id="campo-nome"
          className={`entrada ${erros.nome ? 'is-erro' : ''}`}
          placeholder="Seu nome"
          value={dados.nome}
          maxLength={LIMITES.nomeMax}
          autoComplete="name"
          onChange={(e) => atualizar('nome', e.target.value)}
          aria-invalid={!!erros.nome}
          aria-describedby={erros.nome ? 'erro-nome' : undefined}
          required
        />
        {erros.nome && <Erro id="erro-nome">{erros.nome}</Erro>}
      </div>

      <div className="formulario__rodape">
        <button type="submit" className="btn btn--cta formulario__enviar" disabled={estado === 'enviando'}>
          {estado === 'enviando' ? 'Enviando…' : 'Enviar avaliação'}
        </button>
        <p className="formulario__status" role="status">
          {estado === 'enviado' && 'Obrigado! Sua avaliação foi enviada.'}
          {estado === 'falhou' && 'Não consegui enviar agora. Tente de novo em instantes.'}
          {estado === 'limite' && 'Você já enviou várias avaliações agora há pouco. Tente de novo mais tarde.'}
        </p>
      </div>
    </form>
  )
}

function Erro({ id, children }) {
  return (
    <p id={id} className="campo__erro">
      {children}
    </p>
  )
}

/* ── Comentário ───────────────────────────────────────────── */

function Comentario({ avaliacao }) {
  const { a } = useApp()
  const { nome, nota, comentario, etiquetas } = avaliacao
  return (
    <li className="comentario">
      <div className="comentario__cabecalho">
        <span className="comentario__avatar" aria-hidden="true">
          {nome.trim().charAt(0).toUpperCase()}
        </span>
        <div className="comentario__quem">
          <span className="comentario__nome">{nome}</span>
          <span className="comentario__estrelas" role="img" aria-label={`${nota} de 5 estrelas`}>
            {[1, 2, 3, 4, 5].map((n) =>
              n <= nota ? (
                <img key={n} src={a['estrela-14']} width="14" height="14" alt="" />
              ) : (
                <img key={n} className="estrela-vazia" src={a['estrela-vazia-14']} width="15.6001" height="15.6" alt="" />
              ),
            )}
          </span>
        </div>
      </div>
      <p className="comentario__texto">{comentario}</p>
      {etiquetas?.length > 0 && <p className="comentario__tags">{etiquetas.join(' · ')}</p>}
    </li>
  )
}
