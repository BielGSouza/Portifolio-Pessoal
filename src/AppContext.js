import { createContext, useContext } from 'react'

export const AppContext = createContext(null)
export const useApp = () => useContext(AppContext)

export const DESCOBERTAS = [
  { id: 'terminal', dica: 'Rode um comando no terminal' },
  { id: 'tema', dica: 'Troque o tema' },
  { id: 'cubo', dica: 'Gire um cubo da stack' },
  { id: 'projeto', dica: 'Abra outro projeto' },
  { id: 'folha', dica: 'Pegue uma folha caindo' },
]
