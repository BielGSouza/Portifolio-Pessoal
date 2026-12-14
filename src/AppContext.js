import { createContext, useContext } from 'react'
import { projetos } from './data/content.js'

export const AppContext = createContext(null)
export const useApp = () => useContext(AppContext)

// "Abra outro projeto" só vale quando há pelo menos 2 projetos para alternar
export const DESCOBERTAS = [
  { id: 'terminal', dica: 'Rode um comando no terminal' },
  { id: 'tema', dica: 'Troque o tema' },
  { id: 'cubo', dica: 'Gire um cubo da stack' },
  ...(projetos.length > 1 ? [{ id: 'projeto', dica: 'Abra outro projeto' }] : []),
  { id: 'folha', dica: 'Pegue uma folha caindo' },
]
