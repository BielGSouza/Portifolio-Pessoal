import { useCallback, useEffect, useMemo, useRef, useState } from 'react'
import { useApp } from '../AppContext.js'
import { perfil, projetos, sobre, stack, terminalBoasVindas } from '../data/content.js'
import './Terminal.css'

const PROMPT = '~/portfolio $ '
const ATALHOS = ['sobre', 'projetos', 'stack', 'contato', 'help', 'tema']

const COMANDOS = [
  ['help', 'mostra esta lista'],
  ['whoami', 'quem sou eu'],
  ['sobre', 'minha história'],
  ['projetos', 'lista meus projetos'],
  ['stack', 'tecnologias que uso'],
  ['contato', 'como falar comigo'],
  ['avaliar', 'deixe sua avaliação'],
  ['tema', 'alterna claro/escuro'],
  ['limpar', 'limpa o terminal'],
]

// Uma linha é uma lista de segmentos { t, c?, action? }
const promptLine = (cmd) => [{ t: PROMPT, c: 'prompt' }, { t: cmd }]

const whoamiLines = () => [
  ...terminalBoasVindas.map((t) => [{ t }]),
  ...(perfil.disponivel ? [[{ t: '● ', c: 'cta' }, { t: 'disponível para trabalho' }]] : []),
]

const projetoLine = (p) => [
  { t: p.nome, c: 'cta', action: { type: 'projeto', id: p.id } },
  { t: `   ${p.tags.join(', ')}`, c: 'dim' },
]

// Sem projetos ainda: avisa que o primeiro está a caminho
const projetosLines = (limite = Infinity) =>
  projetos.length
    ? [[{ t: 'Meus projetos (clique para abrir):' }], ...projetos.slice(0, limite).map(projetoLine)]
    : [
        [{ t: 'Meu primeiro projeto está em construção.' }],
        [{ t: '● ', c: 'cta' }, { t: 'em breve por aqui', c: 'dim' }],
      ]

function buildIntro() {
  return [
    promptLine('whoami'),
    ...whoamiLines(),
    [
      { t: 'Fique à vontade: digite ', c: 'dim' },
      { t: 'help', c: 'cta' },
      { t: ' ou toque num atalho.', c: 'dim' },
    ],
    'spacer',
    promptLine('projetos'),
    ...projetosLines(2),
  ]
}

const lineLength = (line) => (line === 'spacer' ? 0 : line.reduce((n, s) => n + s.t.length, 0))

export default function Terminal() {
  const { a, reducedMotion, toggleTheme, theme, openProject, selectTech, scrollToId, discover } = useApp()
  const intro = useMemo(buildIntro, [])
  const introLength = useMemo(() => intro.reduce((n, l) => n + lineLength(l), 0), [intro])

  const [lines, setLines] = useState(intro)
  const [typed, setTyped] = useState(reducedMotion ? Infinity : 0)
  const [value, setValue] = useState('')
  const [focused, setFocused] = useState(false)
  const historyRef = useRef([])
  const historyIdx = useRef(-1)
  const inputRef = useRef(null)
  const saidaRef = useRef(null)
  const rootRef = useRef(null)

  const typing = typed < introLength

  // Nota 6 — texto de boas-vindas digitado, 35ms por caractere
  useEffect(() => {
    if (!typing) return
    const id = setInterval(() => setTyped((n) => n + 1), 35)
    return () => clearInterval(id)
  }, [typing])

  useEffect(() => {
    if (reducedMotion) setTyped(Infinity)
  }, [reducedMotion])

  // Rola a saída para o fim a cada nova linha
  useEffect(() => {
    const el = saidaRef.current
    if (el) el.scrollTop = el.scrollHeight
  }, [lines, typed])

  // Atalho global: "/" foca o terminal
  useEffect(() => {
    const onKey = (e) => {
      if (e.key !== '/' || e.ctrlKey || e.metaKey || e.altKey) return
      const tag = document.activeElement?.tagName
      if (tag === 'INPUT' || tag === 'TEXTAREA') return
      e.preventDefault()
      rootRef.current?.scrollIntoView({ behavior: 'smooth', block: 'center' })
      inputRef.current?.focus({ preventScroll: true })
    }
    window.addEventListener('keydown', onKey)
    return () => window.removeEventListener('keydown', onKey)
  }, [])

  const print = useCallback((...newLines) => setLines((prev) => [...prev, ...newLines]), [])

  const run = useCallback(
    (raw) => {
      setTyped(Infinity)
      const cmd = raw.trim().toLowerCase()
      if (cmd === 'limpar' || cmd === 'clear') {
        setLines([])
        discover('terminal')
        return
      }
      const out = [promptLine(raw.trim())]
      switch (cmd) {
        case '':
          break
        case 'help':
        case 'ajuda':
          out.push([{ t: 'Comandos disponíveis:' }])
          COMANDOS.forEach(([c, d]) =>
            out.push([
              { t: `  ${c.padEnd(10)}`, c: 'cta', action: { type: 'run', cmd: c } },
              { t: d, c: 'dim' },
            ]),
          )
          break
        case 'whoami':
          out.push(...whoamiLines())
          break
        case 'sobre':
          out.push([{ t: sobre.paragrafos[0] }], [{ t: '→ levando você até a seção Sobre…', c: 'dim' }])
          scrollToId('sobre')
          break
        case 'projetos':
          out.push(...projetosLines())
          if (!projetos.length) scrollToId('projetos')
          break
        case 'stack':
          out.push([{ t: 'Minha stack (clique para ver detalhes):' }])
          out.push(
            stack.flatMap((s, i) => [
              ...(i ? [{ t: ' · ', c: 'dim' }] : []),
              { t: s.nome, c: 'cta', action: { type: 'tech', id: s.id } },
            ]),
          )
          break
        case 'contato':
          out.push(
            [{ t: 'e-mail    ', c: 'dim' }, { t: perfil.email, c: 'cta', action: { type: 'link', href: `mailto:${perfil.email}` } }],
            [{ t: 'github    ', c: 'dim' }, { t: perfil.github.replace(/^https?:\/\//, ''), c: 'cta', action: { type: 'link', href: perfil.github } }],
            [{ t: 'linkedin  ', c: 'dim' }, { t: perfil.linkedin.replace(/^https?:\/\/(www\.)?/, ''), c: 'cta', action: { type: 'link', href: perfil.linkedin } }],
          )
          break
        case 'avaliar':
          out.push([{ t: 'Obrigado! Levando você até o formulário de avaliação…', c: 'dim' }])
          scrollToId('avaliacao')
          break
        case 'tema':
          out.push([{ t: `Tema alterado para ${theme === 'dark' ? 'claro' : 'escuro'}.`, c: 'dim' }])
          toggleTheme()
          break
        default:
          out.push([
            { t: `comando não encontrado: ${cmd}. `, c: 'dim' },
            { t: 'digite ', c: 'dim' },
            { t: 'help', c: 'cta', action: { type: 'run', cmd: 'help' } },
          ])
      }
      out.push('spacer')
      print(...out)
      if (cmd) discover('terminal')
    },
    [discover, print, scrollToId, theme, toggleTheme],
  )

  const onAction = (action) => {
    if (action.type === 'projeto') openProject(action.id, { scroll: true })
    else if (action.type === 'tech') selectTech(action.id, { scroll: true })
    else if (action.type === 'run') run(action.cmd)
    else if (action.type === 'link') window.open(action.href, '_blank', 'noopener')
  }

  const onSubmit = (e) => {
    e.preventDefault()
    if (value.trim()) historyRef.current.unshift(value)
    historyIdx.current = -1
    run(value)
    setValue('')
  }

  const onKeyDown = (e) => {
    const hist = historyRef.current
    if (e.key === 'ArrowUp' && hist.length) {
      e.preventDefault()
      historyIdx.current = Math.min(historyIdx.current + 1, hist.length - 1)
      setValue(hist[historyIdx.current])
    } else if (e.key === 'ArrowDown') {
      e.preventDefault()
      historyIdx.current = Math.max(historyIdx.current - 1, -1)
      setValue(historyIdx.current === -1 ? '' : hist[historyIdx.current])
    }
  }

  // Renderiza as linhas respeitando quantos caracteres já foram "digitados"
  let budget = typed
  const rendered = []
  for (let i = 0; i < lines.length && budget > 0; i++) {
    const line = lines[i]
    if (line === 'spacer') {
      rendered.push(<div key={i} className="term__spacer" />)
      continue
    }
    const segs = []
    for (let j = 0; j < line.length && budget > 0; j++) {
      const s = line[j]
      const text = s.t.slice(0, budget)
      budget -= s.t.length
      const cls = s.c ? `term__${s.c}` : undefined
      segs.push(
        s.action && text === s.t ? (
          <button key={j} type="button" className={`${cls} term__link`} onClick={() => onAction(s.action)}>
            {text}
          </button>
        ) : (
          <span key={j} className={cls}>
            {text}
          </span>
        ),
      )
    }
    rendered.push(
      <p key={i} className="term__linha">
        {segs}
        {typing && budget <= 0 && <span className="term__cursor term__cursor--inline" />}
      </p>,
    )
  }

  return (
    <div className="terminal" ref={rootRef}>
      <div className="term__barra">
        <img src={a['terminal-dot']} width="11" height="11" alt="" />
        <img src={a['terminal-dot']} width="11" height="11" alt="" />
        <img src={a['terminal-dot']} width="11" height="11" alt="" />
        <span className="term__titulo">terminal: {perfil.slug}</span>
        <button type="button" className="term__limpar" onClick={() => run('limpar')}>
          limpar
        </button>
      </div>

      <div
        className="term__saida"
        ref={saidaRef}
        role="log"
        aria-live="polite"
        onClick={() => typing && setTyped(Infinity)}
      >
        {rendered}
      </div>

      <form className={`term__entrada ${focused ? 'is-focused' : ''}`} onSubmit={onSubmit}>
        <label htmlFor="term-input" className="term__prompt">
          ~/portfolio $
        </label>
        <span className="term__digitado" aria-hidden="true">
          {value}
        </span>
        <span className="term__cursor" aria-hidden="true" />
        <input
          id="term-input"
          ref={inputRef}
          className="term__input"
          value={value}
          onChange={(e) => setValue(e.target.value)}
          onKeyDown={onKeyDown}
          onFocus={() => setFocused(true)}
          onBlur={() => setFocused(false)}
          autoComplete="off"
          autoCapitalize="off"
          spellCheck="false"
          aria-label="Digite um comando (help para ver a lista)"
        />
      </form>

      <div className="term__atalhos" aria-label="Atalhos de comandos">
        {ATALHOS.map((c) => (
          <button key={c} type="button" className="term__atalho" onClick={() => run(c)}>
            {c}
          </button>
        ))}
      </div>
    </div>
  )
}
