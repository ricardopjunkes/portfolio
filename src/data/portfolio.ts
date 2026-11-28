export const profile = {
  name: 'Ricardo Junkes',
  education: 'Análise e Desenvolvimento de Sistemas',
  institution: 'UNICESUSC',
  city: 'Florianópolis',
  region: 'Santa Catarina, Brasil',
  role: 'Desenvolvedor Full Stack em formação',
  availability: 'Disponível para estágio em desenvolvimento de software',
  intro: 'Estudante de Análise e Desenvolvimento de Sistemas, com foco na construção de aplicações web, integração de APIs e desenvolvimento Full Stack.',
  about: 'Gosto de transformar ideias em aplicações funcionais, da interface às APIs e aos bancos de dados. Uso projetos pessoais e acadêmicos para entender como essas camadas se conectam. Agora, busco minha primeira oportunidade em desenvolvimento de software.',
  email: 'ricardop.junkes@gmail.com',
  github: { handle: '@ricardopjunkes', url: 'https://github.com/ricardopjunkes' },
  linkedin: 'https://www.linkedin.com/in/ricardo-prazeres-2121223b8/',
  portrait: { src: '/images/profile.webp', width: 360, height: 480 },
  resume: { src: '/curriculo.pdf', filename: 'Ricardo-Junkes-Curriculo.pdf' },
} as const

type SemanticIcon = 'network' | 'lock' | 'database' | 'schema' | 'request' | 'cycle' | 'board' | 'test'
type Technology = { name: string } & (
  { logo: string; icon?: never } | { icon: SemanticIcon; logo?: never }
)

export type TechnologyGroup = {
  name: string
  technologies: readonly Technology[]
}

export const technologyGroups: readonly TechnologyGroup[] = [
  {
    name: 'Front-end',
    technologies: [
      { name: 'HTML5', logo: 'html5' },
      { name: 'CSS3', logo: 'css3' },
      { name: 'JavaScript', logo: 'javascript' },
      { name: 'TypeScript', logo: 'typescript' },
      { name: 'React', logo: 'react' },
      { name: 'Tailwind CSS', logo: 'tailwindcss' },
      { name: 'Bootstrap', logo: 'bootstrap' },
      { name: 'Vite', logo: 'vitejs' },
      { name: 'Recharts', logo: 'recharts' },
    ],
  },
  {
    name: 'Back-end',
    technologies: [
      { name: 'Node.js', logo: 'nodejs' },
      { name: 'Express', logo: 'express' },
      { name: 'REST API', icon: 'network' },
      { name: 'JWT', logo: 'jsonwebtokens' },
      { name: 'Zod', logo: 'zod' },
      { name: 'bcrypt', icon: 'lock' },
    ],
  },
  {
    name: 'Banco de Dados e ORM',
    technologies: [
      { name: 'PostgreSQL', logo: 'postgresql' },
      { name: 'SQL', icon: 'database' },
      { name: 'Prisma', logo: 'prisma' },
      { name: 'pgAdmin', logo: 'pgadmin' },
      { name: 'Modelagem relacional', icon: 'schema' },
    ],
  },
  {
    name: 'Ferramentas e Versionamento',
    technologies: [
      { name: 'Git', logo: 'git' },
      { name: 'GitHub', logo: 'github' },
      { name: 'VS Code', logo: 'vscode' },
      { name: 'Postman', logo: 'postman' },
      { name: 'Thunder Client', icon: 'request' },
      { name: 'Vercel', logo: 'vercel' },
    ],
  },
  {
    name: 'Gestão de Projetos',
    technologies: [
      { name: 'Jira', logo: 'jira' },
      { name: 'Trello', logo: 'trello' },
      { name: 'Scrum', icon: 'cycle' },
      { name: 'Kanban', icon: 'board' },
    ],
  },
  {
    name: 'Testes e Qualidade',
    technologies: [
      { name: 'Vitest', logo: 'vitest' },
      { name: 'Supertest', icon: 'test' },
      { name: 'ESLint', logo: 'eslint' },
      { name: 'Prettier', logo: 'prettier' },
    ],
  },
]

export type Project = {
  id: 'riftlab' | 'finantrack' | 'zenith' | 'estoque'
  title: string
  category: string
  description: string
  contribution?: string
  features: readonly string[]
  technologies: readonly string[]
  repository?: string
  screenshot?: { src: string; preview: string; alt: string; width: number; height: number }
}

export const featuredProjects: readonly Project[] = [
  {
    id: 'finantrack',
    title: 'FinanTrack',
    category: 'Aplicação Full Stack',
    description: 'Sistema de gestão financeira pessoal com dashboard interativo, transações, categorias, metas, orçamentos e relatórios. Usa autenticação de usuários, integração com API REST e persistência em PostgreSQL.',
    technologies: ['React', 'TypeScript', 'Node.js', 'Express', 'Prisma', 'PostgreSQL', 'Recharts'],
    features: [
      'Autenticação e controle de sessões',
      'CRUD de transações e categorias',
      'Gráficos interativos de receitas, despesas e saldo',
      'Gerenciamento de metas e orçamentos',
      'Exportação de relatórios em CSV',
      'Arquitetura modular e testes automatizados',
      'Validação de dados e proteção das sessões',
    ],
    repository: 'https://github.com/ricardopjunkes/finantrack',
    screenshot: {
      src: '/images/projects/finantrack.png',
      preview: '/images/projects/finantrack.webp',
      alt: 'Dashboard do FinanTrack com resumo financeiro e gráficos de fluxo, gastos por categoria e evolução do saldo',
      width: 2047,
      height: 783,
    },
  },
  {
    id: 'riftlab',
    title: 'RiftLab Web',
    category: 'Projeto pessoal',
    description: 'Plataforma web de estratégia para League of Legends que ajuda jogadores a analisar campeões, montar composições e planejar partidas.',
    technologies: ['HTML', 'CSS', 'JavaScript', 'Node.js', 'Express', 'PostgreSQL'],
    features: [
      'Consulta a atributos e habilidades de campeões',
      'Montagem e análise de composições por rota',
      'Simulação de escolhas e banimentos no draft',
      'Comparação de confrontos entre campeões',
      'Integração com o Data Dragon da Riot Games',
      'Interface responsiva com identidade visual própria',
      'Ferramentas organizadas em módulos reutilizáveis',
    ],
    repository: 'https://github.com/ricardopjunkes/RiftLab-Web',
    screenshot: {
      src: '/images/projects/riftlab.png',
      preview: '/images/projects/riftlab.webp',
      alt: 'Página inicial do RiftLab com destaques em verde-limão e um mapa tático de Summoner’s Rift',
      width: 1422,
      height: 917,
    },
  },
  {
    id: 'zenith',
    title: 'Zenith App',
    category: 'Projeto acadêmico colaborativo',
    description: 'Aplicação Full Stack desenvolvida em equipe para acompanhar metas e progresso pessoal.',
    contribution: 'Desenvolvi o Dashboard Central, responsável por exibir indicadores e integrar os dados da API REST.',
    technologies: ['React', 'TypeScript', 'Node.js', 'Express', 'Prisma', 'PostgreSQL'],
    features: [
      'Dashboard Central com indicadores de produtividade',
      'Integração entre o dashboard e a API REST',
      'Registro e acompanhamento do progresso de metas',
      'Consultas de dados com Prisma',
      'Persistência de dados em PostgreSQL',
      'Desenvolvimento colaborativo com Git e GitHub',
    ],
    repository: 'https://github.com/Joao-Healy/Zenith-App',
  },
  {
    id: 'estoque',
    title: 'Controle de Estoque',
    category: 'Desenvolvimento Back-end e API REST',
    description: 'API para gerenciar produtos e categorias, com operações CRUD, consultas SQL e persistência de dados em banco relacional.',
    technologies: ['JavaScript', 'Node.js', 'Express', 'PostgreSQL'],
    features: [
      'CRUD de produtos e categorias por endpoints REST',
      'Consultas SQL com relacionamento entre tabelas',
      'Persistência em PostgreSQL',
      'Validação de dados e tratamento de erros',
      'Separação entre rotas e repositórios',
      'Testes manuais dos endpoints com Thunder Client',
    ],
  },
]

export const contacts = [
  { id: 'github', label: 'GitHub', detail: profile.github.handle, href: profile.github.url },
  { id: 'linkedin', label: 'LinkedIn', detail: 'Perfil profissional', href: profile.linkedin },
  { id: 'email', label: 'E-mail', detail: profile.email, href: `mailto:${profile.email}` },
] as const
