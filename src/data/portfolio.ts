export const profile = {
  name: 'Ricardo Junkes',
  education: 'Análise e Desenvolvimento de Sistemas',
  institution: 'UNICESUSC',
  city: 'Florianópolis',
  region: 'Santa Catarina, Brasil',
  role: 'Desenvolvedor Full Stack em formação',
  availability: 'Disponível para estágio em desenvolvimento de software',
  intro: 'Estudante de Análise e Desenvolvimento de Sistemas em busca de estágio em desenvolvimento Full Stack. Em meus projetos, pratico a integração de inteligência artificial em aplicações Full Stack.',
  about: 'Gosto de transformar ideias em aplicações funcionais, da interface às APIs e aos bancos de dados. Uso projetos pessoais e acadêmicos para entender como essas camadas se conectam. Agora, busco minha primeira oportunidade em desenvolvimento de software.',
  email: 'ricardop.junkes@gmail.com',
  github: { handle: '@ricardopjunkes', url: 'https://github.com/ricardopjunkes' },
  linkedin: 'https://www.linkedin.com/in/ricardo-prazeres-2121223b8/',
  portrait: { src: '/images/profile.webp', width: 360, height: 480 },
  resume: { src: '/curriculo.pdf', filename: 'Ricardo-Junkes-Curriculo.pdf' },
} as const

type SemanticIcon = 'network' | 'database' | 'schema' | 'cycle' | 'ai' | 'workflow' | 'cloud' | 'document' | 'lock' | 'request' | 'board' | 'test'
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
      { name: 'React', logo: 'react' },
      { name: 'TypeScript', logo: 'typescript' },
      { name: 'JavaScript', logo: 'javascript' },
      { name: 'HTML5', logo: 'html5' },
      { name: 'CSS3', logo: 'css3' },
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
      { name: 'pgvector', icon: 'database' },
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
    ],
  },
  {
    name: 'Gestão de Projetos',
    technologies: [
      { name: 'Jira', logo: 'jira' },
      { name: 'Trello', logo: 'trello' },
      { name: 'Scrum', icon: 'cycle' },
      { name: 'Kanban', icon: 'board' },
      { name: 'PRD', icon: 'document' },
      { name: 'UML', icon: 'schema' },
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
  {
    name: 'Inteligência Artificial',
    technologies: [
      { name: 'LLM', icon: 'ai' },
      { name: 'RAG', icon: 'document' },
      { name: 'AI Agents', icon: 'ai' },
      { name: 'Function Calling', icon: 'workflow' },
      { name: 'Embeddings', icon: 'schema' },
      { name: 'Gemini', icon: 'ai' },
      { name: 'Ollama', icon: 'ai' },
    ],
  },
  {
    name: 'Automação e Integração',
    technologies: [
      { name: 'MCP', icon: 'network' },
      { name: 'n8n', icon: 'workflow' },
    ],
  },
  {
    name: 'Cloud e Deploy',
    technologies: [
      { name: 'Vercel', logo: 'vercel' },
      { name: 'Render', icon: 'cloud' },
      { name: 'Neon', icon: 'database' },
    ],
  },
]

export type Project = {
  id: 'riftlab' | 'finantrack' | 'jarvis' | 'estoque'
  title: string
  category: string
  description: string
  contribution?: string
  features: readonly string[]
  technologies: readonly string[]
  repository?: string
  demo?: string
  screenshot?: { src: string; preview: string; alt: string; width: number; height: number }
}

export const featuredProjects: readonly Project[] = [
  {
    id: 'finantrack',
    title: 'FinanTrack — Gestão Financeira com IA',
    category: 'Aplicação Full Stack',
    description: 'Aplicação full-stack de gestão financeira com controle de transações, metas, orçamentos, dashboards e assistente financeiro inteligente.',
    technologies: ['React', 'TypeScript', 'Vite', 'Node.js', 'Express', 'Prisma', 'PostgreSQL', 'Gemini', 'Ollama', 'RAG', 'Function Calling', 'AI Agents', 'Embeddings', 'pgvector'],
    features: [
      'Assistente financeiro com IA',
      'Agente que consulta dados financeiros por meio de ferramentas',
      'RAG para análise de documentos PDF',
      'Autenticação e isolamento de dados por usuário',
      'Gemini em produção e Ollama no ambiente local',
      'Deploy com Vercel, Render e Neon',
    ],
    repository: 'https://github.com/ricardopjunkes/finantrack',
    demo: 'https://finantrack-self.vercel.app',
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
    id: 'jarvis',
    title: 'JARVIS — Assistente Pessoal',
    category: 'Aplicação desktop · Beta',
    description: 'Assistente pessoal para Windows com conversa em português, IA local e automações sob controle do usuário. Reúne rotinas, lembretes e recursos de voz em uma interface desktop.',
    technologies: ['Electron', 'React', 'TypeScript', 'Vite', 'CSS', 'Python', 'FastAPI', 'Pydantic', 'SQLite', 'Ollama'],
    features: [
      'Conversas com contexto recente e modelos locais',
      'Reconhecimento e síntese de voz locais',
      'Rotinas com prévia e aprovação do usuário',
      'Lembretes, temporizadores e notificações locais',
      'Pesquisa opcional com respostas acompanhadas de fontes',
      'Preferências persistidas em SQLite mediante autorização',
    ],
    repository: 'https://github.com/ricardopjunkes/jarvis',
    screenshot: {
      src: '/images/projects/jarvis.png',
      preview: '/images/projects/jarvis.png',
      alt: 'Interface do JARVIS com conversa e painel de atividade do assistente',
      width: 1308,
      height: 868,
    },
  },
  {
    id: 'estoque',
    title: 'StockFlow — Gestão Inteligente de Estoque',
    category: 'Aplicação Full Stack · Execução local',
    description: 'Sistema full-stack de gestão de estoque com automações de reposição, agentes de inteligência artificial, análise de riscos, controle de permissões e dashboards interativos.',
    technologies: ['React', 'TypeScript', 'Node.js', 'Express', 'Prisma', 'PostgreSQL', 'Tailwind CSS', 'Recharts', 'n8n', 'Ollama', 'LLM', 'MCP', 'RAG', 'REST API'],
    features: [
      'Gestão de produtos, categorias e fornecedores',
      'Controle de movimentações e histórico auditável',
      'Dashboards, indicadores e relatórios',
      'Autenticação e controle de acesso por papéis',
      'Automação de reposição com n8n e aprovação humana',
      'Agentes de IA para análise de estoque e riscos',
      'LLM local com Ollama',
      'Integração MCP e RAG',
      'Testes automatizados e operações transacionais',
    ],
    repository: 'https://github.com/ricardopjunkes/controle_estoque',
    screenshot: {
      src: '/images/projects/stockflow.png',
      preview: '/images/projects/stockflow.webp',
      alt: 'Dashboard do StockFlow com indicadores, movimentações e inventário de produtos',
      width: 2048,
      height: 844,
    },
  },
]

export const contacts = [
  { id: 'github', label: 'GitHub', detail: profile.github.handle, href: profile.github.url },
  { id: 'linkedin', label: 'LinkedIn', detail: 'Perfil profissional', href: profile.linkedin },
  { id: 'email', label: 'E-mail', detail: profile.email, href: `mailto:${profile.email}` },
] as const
