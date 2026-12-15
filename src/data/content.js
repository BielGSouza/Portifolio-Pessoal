// ─────────────────────────────────────────────────────────────
// Todo o conteúdo do portfólio fica aqui.
// Troque nome, textos, projetos e links sem mexer nos componentes.
// ─────────────────────────────────────────────────────────────

export const perfil = {
  nome: 'Gabriel de Souza',
  slug: 'gabriel-souza', // aparece no logo "~/gabriel-souza" e no terminal
  iniciais: 'GS',
  titulo: 'Oi, eu sou o Gabriel. Eu escrevo código.',
  subtitulo:
    'Aqui o portfólio é uma conversa: digite um comando ou toque num atalho e eu te mostro meu trabalho.',
  disponivel: true,
  email: 'gabrieldesouzaal007@gmail.com',
  github: 'https://github.com/BielGSouza',
  linkedin: 'https://www.linkedin.com/in/bielgsz/',
}

// Frases do balão ao lado do avatar (trocam ao passar o mouse ou clicar)
export const frasesAvatar = [
  'Oi! Pode clicar, arrastar e girar tudo por aqui.',
  'Experimente digitar help no terminal ao lado.',
  'Os cubos da stack giram de verdade. Arrasta um!',
  'Se gostar do que viu, me chama pra um café.',
]

// Linhas de boas-vindas do terminal (comando whoami)
export const terminalBoasVindas = [
  'Oi! Que bom te ver por aqui. Eu sou o Gabriel de Souza.',
  'Sou desenvolvedor e gosto de transformar ideias em software simples de usar.',
]

// Enquanto a lista estiver vazia, a seção mostra "primeiro projeto a caminho".
// Para adicionar um projeto, copie o modelo abaixo para dentro da lista:
//
//   {
//     id: 'meu-projeto',              // sem espaços nem acentos
//     nome: 'Meu Projeto',
//     arquivo: 'meu-projeto.app',     // aparece na barra da janela da prévia
//     descricao: 'O que ele faz, em uma ou duas frases.',
//     tags: ['React', 'JavaScript'],  // tecnologias usadas
//     chips: ['React', 'JavaScript'], // 2 etiquetas que flutuam na prévia
//     preview: 'kanban',              // desenho da prévia: kanban | api | grafico | grade
//     link: 'https://…',              // site do projeto no ar
//     github: 'https://github.com/BielGSouza/…',
//   },
//
// Depois, coloque o `id` dele em `projetos` das tecnologias da stack abaixo.
export const projetos = []

// `projetos` lista os ids de projetos onde a tecnologia foi usada
// `cores` pinta o cubo com as cores da marca: face/logo = frente e trás, lado/logoLado = laterais, topo = cima e baixo
export const stack = [
  {
    id: 'react',
    nome: 'React',
    cores: { face: '#20232A', logo: '#61DAFB', lado: '#61DAFB', logoLado: '#20232A', topo: '#149ECA' },
    descricao: 'Interfaces com componentes, estado e rotas.',
    projetos: [],
  },
  {
    id: 'java',
    nome: 'Java',
    cores: { face: '#E76F00', logo: '#FFFFFF', lado: '#5382A1', logoLado: '#FFFFFF', topo: '#B85A00' },
    descricao: 'APIs e serviços orientados a objetos, com testes.',
    projetos: [],
  },
  {
    id: 'python',
    nome: 'Python',
    cores: { face: '#3776AB', logo: '#FFD43B', lado: '#FFD43B', logoLado: '#3776AB', topo: '#2B5B84' },
    descricao: 'Automações, scripts e tratamento de dados.',
    projetos: [],
  },
  {
    id: 'javascript',
    nome: 'JavaScript',
    cores: { face: '#F7DF1E', logo: '#1E1E1E', lado: '#F7DF1E', logoLado: '#1E1E1E', topo: '#D4BE0A' },
    descricao: 'Interatividade no navegador e lógica de front-end.',
    projetos: [],
  },
  {
    id: 'sql',
    nome: 'SQL',
    cores: { face: '#336791', logo: '#FFFFFF', lado: '#F29111', logoLado: '#FFFFFF', topo: '#24496B' },
    descricao: 'Modelagem e consultas em bancos relacionais.',
    projetos: [],
  },
  {
    id: 'git',
    nome: 'Git & GitHub',
    cores: { face: '#F05032', logo: '#FFFFFF', lado: '#181717', logoLado: '#FFFFFF', topo: '#C93C22' },
    descricao: 'Versionamento, branches, pull requests e trabalho em equipe.',
    projetos: [],
  },
]

export const sobre = {
  titulo: 'Tecnologia com os pés no chão.',
  marca: 'no chão.', // trecho do título que ganha o rabisco
  paragrafos: [
    'Desenvolvo do front-end ao back-end, transformando problemas reais em software simples de usar. Valorizo código legível, boas práticas e aprendizado constante.',
    'Abra cada etapa ao lado para ver como cheguei até aqui.',
  ],
}

export const historico = [
  {
    titulo: 'Primeiros commits',
    quando: '2022',
    texto: 'Comecei com lógica de programação, HTML, CSS e meus primeiros repositórios no GitHub.',
  },
  {
    titulo: 'React e Primeiro Projeto',
    quando: '2024',
    texto: 'Aprendi React e criei meu primeiro projeto completo, do front-end ao back-end, com deploy. Chamado MarmoDesk.',
  },
  {
    titulo: 'Back-end e automações',
    quando: '2025',
    texto: 'Aprofundei em back-end, APIs e automações com Python, SQL e Java. Criei sistemas de gestão e scripts para relatórios.',
  },
  {
    titulo: 'Hoje',
    quando: 'agora',
    texto: 'Busco minha próxima oportunidade para crescer em um time e entregar software de verdade. Atualmente faço faculdade de Engenharia de Software na FIAP.',
  },
]

export const contato = {
  titulo: 'Bora tomar um café e construir algo juntos?',
  texto: 'Conta pra mim o que você tem em mente. Eu respondo pessoalmente.',
}

export const rodape = {
  esquerda: '© 2026 Gabriel de Souza',
  direita: 'Feito com código e café.',
}
