// ─────────────────────────────────────────────────────────────
// Camada de dados das avaliações — salvas no Supabase (tabela `avaliacoes`).
//
// O banco também valida tudo (nota 1–5, tópicos da lista, tamanhos de
// comentário e nome) e só permite ler e inserir: ninguém edita nem apaga
// pelo site. Se mudar ETIQUETAS ou LIMITES aqui, ajuste a tabela também.
//
// Formato de uma avaliação no app:
// {
//   id: string,
//   nota: 1 | 2 | 3 | 4 | 5,
//   etiquetas: string[],      // ex.: ['Design', 'Terminal']
//   comentario: string,
//   nome: string,
//   criadoEm: string,         // data ISO
// }
// ─────────────────────────────────────────────────────────────

import { createClient } from '@supabase/supabase-js'

const supabase = createClient(
  import.meta.env.VITE_SUPABASE_URL,
  import.meta.env.VITE_SUPABASE_PUBLISHABLE_KEY,
  { auth: { persistSession: false } },
)

const COLUNAS = 'id, nota, etiquetas, comentario, nome, criado_em'

const paraApp = ({ criado_em, ...resto }) => ({ ...resto, criadoEm: criado_em })

export const ETIQUETAS = ['Design', 'Animações', 'Conteúdo', 'Facilidade de uso', 'Terminal']

export const LIMITES = {
  comentarioMin: 10,
  comentarioMax: 500,
  nomeMin: 2,
  nomeMax: 60,
}

/** Retorna todas as avaliações, da mais recente para a mais antiga. */
export async function listarAvaliacoes() {
  const { data, error } = await supabase
    .from('avaliacoes')
    .select(COLUNAS)
    .order('criado_em', { ascending: false })
  if (error) throw error
  return data.map(paraApp)
}

/** Salva uma avaliação já validada e devolve o registro criado. */
export async function enviarAvaliacao({ nota, etiquetas, comentario, nome }) {
  const { data, error } = await supabase
    .from('avaliacoes')
    .insert({ nota, etiquetas, comentario: comentario.trim(), nome: nome.trim() })
    .select(COLUNAS)
    .single()
  if (error) throw error
  return paraApp(data)
}

/** Valida os campos — todos são obrigatórios. Retorna { campo: mensagem }. */
export function validarAvaliacao({ nota, etiquetas, comentario, nome }) {
  const erros = {}
  if (!nota) erros.nota = 'Escolha de 1 a 5 estrelas.'
  if (!etiquetas.length) erros.etiquetas = 'Marque pelo menos um tópico.'
  const c = comentario.trim()
  if (!c) erros.comentario = 'Escreva um comentário.'
  else if (c.length < LIMITES.comentarioMin)
    erros.comentario = `O comentário precisa ter pelo menos ${LIMITES.comentarioMin} caracteres.`
  const n = nome.trim()
  if (!n) erros.nome = 'Informe seu nome.'
  else if (n.length < LIMITES.nomeMin) erros.nome = 'Nome muito curto.'
  return erros
}

/** Média, total e distribuição (5 → 1) a partir da lista. */
export function resumir(avaliacoes) {
  const total = avaliacoes.length
  const distribuicao = [5, 4, 3, 2, 1].map((n) => ({
    nota: n,
    quantidade: avaliacoes.filter((a) => a.nota === n).length,
  }))
  const soma = avaliacoes.reduce((s, a) => s + a.nota, 0)
  return { total, media: total ? soma / total : 0, distribuicao }
}
