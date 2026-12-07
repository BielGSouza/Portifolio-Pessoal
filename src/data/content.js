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

export const projetos = [
  {
    id: 'tarefas',
    nome: 'Painel de tarefas',
    arquivo: 'tarefas.app',
    descricao:
      'Aplicação web para organizar tarefas e prazos, com filtros e interface responsiva.',
    tags: ['React', 'JavaScript', 'Git'],
    chips: ['React', 'JavaScript'],
    preview: 'kanban',
    link: '#',
    github: 'https://github.com/BielGSouza',
  },
  {
    id: 'api',
    nome: 'API de gestão',
    arquivo: 'api-gestao',
    descricao:
      'API REST para cadastro e controle de dados, com autenticação e documentação clara.',
    tags: ['Java', 'SQL', 'Git'],
    chips: ['Java', 'SQL'],
    preview: 'api',
    link: '#',
    github: 'https://github.com/BielGSouza',
  },
  {
    id: 'automacao',
    nome: 'Automação de dados',
    arquivo: 'relatorios.py',
    descricao:
      'Scripts que coletam, tratam e transformam dados em relatórios prontos para uso.',
    tags: ['Python', 'SQL'],
    chips: ['Python', 'SQL'],
    preview: 'grafico',
    link: '#',
    github: 'https://github.com/BielGSouza',
  },
  {
    id: 'catalogo',
    nome: 'Catálogo de produtos',
    arquivo: 'catalogo.web',
    descricao:
      'Vitrine com busca e categorias, pensada para carregar rápido no celular.',
    tags: ['React', 'JavaScript', 'SQL'],
    chips: ['React', 'JavaScript'],
    preview: 'grade',
    link: '#',
    github: 'https://github.com/BielGSouza',
  },
]

// `projetos` lista os ids de projetos onde a tecnologia foi usada
export const stack = [
  {
    id: 'react',
    nome: 'React',
    sigla: 'Re',
    simbolo: '</>',
    descricao: 'Interfaces com componentes, estado e rotas.',
    projetos: ['tarefas', 'catalogo'],
  },
  {
    id: 'java',
    nome: 'Java',
    sigla: 'Jv',
    simbolo: '{ }',
    descricao: 'APIs e serviços orientados a objetos, com testes.',
    projetos: ['api'],
  },
  {
    id: 'python',
    nome: 'Python',
    sigla: 'Py',
    simbolo: '>_',
    descricao: 'Automações, scripts e tratamento de dados.',
    projetos: ['automacao'],
  },
  {
    id: 'javascript',
    nome: 'JavaScript',
    sigla: 'JS',
    simbolo: '()',
    descricao: 'Interatividade no navegador e lógica de front-end.',
    projetos: ['tarefas', 'catalogo'],
  },
  {
    id: 'sql',
    nome: 'SQL',
    sigla: 'SQL',
    simbolo: '[ ]',
    descricao: 'Modelagem e consultas em bancos relacionais.',
    projetos: ['api', 'automacao', 'catalogo'],
  },
  {
    id: 'git',
    nome: 'Git & GitHub',
    sigla: 'Git',
    simbolo: '~/',
    descricao: 'Versionamento, branches, pull requests e trabalho em equipe.',
    projetos: ['tarefas', 'api'],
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
