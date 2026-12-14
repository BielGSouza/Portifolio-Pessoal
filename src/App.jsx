import { useCallback, useEffect, useMemo, useState } from 'react'
import { AppContext } from './AppContext.js'
import { getAssets } from './assets.js'
import { projetos, stack } from './data/content.js'
import { useReducedMotion } from './hooks/useMedia.js'
import Nav from './components/Nav.jsx'
import Hero from './components/Hero.jsx'
import Stack from './components/Stack.jsx'
import Projetos from './components/Projetos.jsx'
import Sobre from './components/Sobre.jsx'
import Avaliacao from './components/Avaliacao.jsx'
import Contato from './components/Contato.jsx'
import Rodape from './components/Rodape.jsx'

export default function App() {
  const reducedMotion = useReducedMotion()
  const [theme, setTheme] = useState(
    () => document.documentElement.dataset.theme || 'dark',
  )
  const [found, setFound] = useState(() => new Set())
  const [projectId, setProjectId] = useState(projetos[0]?.id ?? null)
  const [techId, setTechId] = useState(stack[0].id)

  useEffect(() => {
    document.documentElement.dataset.theme = theme
    try {
      localStorage.setItem('tema', theme)
    } catch {
      /* armazenamento indisponível */
    }
  }, [theme])

  const discover = useCallback((id) => {
    setFound((prev) => (prev.has(id) ? prev : new Set(prev).add(id)))
  }, [])

  const scrollToId = useCallback(
    (id) => {
      document
        .getElementById(id)
        ?.scrollIntoView({ behavior: reducedMotion ? 'auto' : 'smooth', block: 'start' })
    },
    [reducedMotion],
  )

  const toggleTheme = useCallback(() => {
    setTheme((t) => (t === 'dark' ? 'light' : 'dark'))
    discover('tema')
  }, [discover])

  const openProject = useCallback(
    (id, { scroll = false } = {}) => {
      setProjectId(id)
      if (id !== projetos[0]?.id) discover('projeto')
      if (scroll) scrollToId('projetos')
    },
    [discover, scrollToId],
  )

  const selectTech = useCallback(
    (id, { scroll = false } = {}) => {
      setTechId(id)
      if (scroll) scrollToId('stack')
    },
    [scrollToId],
  )

  const value = useMemo(
    () => ({
      theme,
      toggleTheme,
      a: getAssets(theme),
      found,
      discover,
      projectId,
      openProject,
      techId,
      selectTech,
      scrollToId,
      reducedMotion,
    }),
    [theme, toggleTheme, found, discover, projectId, openProject, techId, selectTech, scrollToId, reducedMotion],
  )

  return (
    <AppContext.Provider value={value}>
      <a className="sr-only" href="#conteudo">
        Pular para o conteúdo
      </a>
      <Nav />
      <main className="page" id="conteudo">
        <Hero />
        <Stack />
        <Projetos />
        <Sobre />
        <Avaliacao />
        <Contato />
      </main>
      <Rodape />
    </AppContext.Provider>
  )
}
