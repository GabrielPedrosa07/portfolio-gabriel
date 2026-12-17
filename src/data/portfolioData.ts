export type ProjectCategory = 'Full-Stack' | 'Desktop & IA' | 'APIs & Automação' | 'Design & Notas'

export interface ProjectScreenshot {
  src: string
  caption: string
}

export interface PortfolioProject {
  id: string
  title: string
  tagline: string
  category: ProjectCategory
  featured?: boolean
  status: string
  accent: 'red' | 'cyan' | 'emerald' | 'violet'
  summary: string
  highlights: string[]
  stack: string[]
  repoUrl: string
  repoLabel: string
  screenshots: ProjectScreenshot[]
}

export interface DevlogEntry {
  date: string
  project: string
  category: ProjectCategory
  title: string
  summary: string
  linkUrl: string
  linkLabel: string
}

export const PORTFOLIO_PROJECTS: PortfolioProject[] = [
  {
    id: 'nerdfluxo',
    title: 'NerdFluxo 2.0 + Hub Vértice',
    tagline: 'Portal editorial geek/tech integrado a comunidades ao vivo, chat e chamadas WebRTC.',
    category: 'Full-Stack',
    featured: true,
    status: 'Em evolução ativa',
    accent: 'red',
    summary:
      'Plataforma full-stack construída em Laravel 13, PHP 8.5, Tailwind CSS v4 e Vite 8. Une portal de artigos, reviews, vitrine de loja e o ecossistema Vértice com servidores próprios, chat em tempo real, chamadas P2P WebRTC, editor de código colaborativo, SQL Playground e quizzes.',
    highlights: [
      'Design system escuro cinematográfico com cards de destaque, barra Em Alta e navegação responsiva.',
      'Hub de Comunidades com criação de servidores, canais padrão automáticos e deduplicação segura de slugs.',
      'FormRequests em PT-BR com trim automático e suíte PHPUnit 12 em SQLite cobrindo portal, loja, contato e Vértice (22 testes / 208 asserções).',
    ],
    stack: ['Laravel 13', 'PHP 8.5', 'Tailwind CSS v4', 'Vite 8', 'WebRTC', 'SQLite WAL', 'PHPUnit 12'],
    repoUrl: 'https://github.com/GabrielPedrosa07/nerdfluxo-showcase',
    repoLabel: 'Ver vitrine no GitHub',
    screenshots: [
      { src: './images/nerdfluxo-home.png', caption: 'Tela inicial — Hero editorial, destaques e acesso ao Hub & Calls' },
      { src: './images/nerdfluxo-hub.png', caption: 'Hub Vértice — Comunidades ativas e criação de servidores' },
      { src: './images/nerdfluxo-posts.png', caption: 'Portal de Postagens — Busca, barra Em Alta e filtros por categoria' },
      { src: './images/nerdfluxo-loja.png', caption: 'Loja NerdFluxo — Vitrine em tema escuro com busca e ordenação' },
      { src: './images/nerdfluxo-contato.png', caption: 'Canal de Contato — Layout em duas colunas, FormRequests em PT-BR e contador ao vivo' },
    ],
  },
  {
    id: 'jarvis',
    title: 'J.A.R.V.I.S Desktop',
    tagline: 'Assistente pessoal desktop com interface holográfica, voz offline em PT-BR e wake word.',
    category: 'Desktop & IA',
    featured: true,
    status: 'App Desktop ativo',
    accent: 'cyan',
    summary:
      'Assistente desktop construído com Electron 41, Node.js/Express e JavaScript puro. Roda na bandeja do Windows com inicialização nativa, reconhecimento de fala offline em português, atalhos de voz, controle de mídia/Spotify e memória local persistente.',
    highlights: [
      'Orbe central vivo animado em Canvas 2D usando um motor compacto de Simplex Noise 3D em JS puro.',
      'Wake word contínuo em segundo plano (System.Speech/PowerShell) separado da transcrição offline em PT-BR com Vosk (KaldiRecognizer).',
      'Arquitetura híbrida combinando roteador local de comandos rápidos com modelo Gemini para conversas abertas.',
      'Empacotamento desktop com instalador Windows NSIS e desempacotamento seguro de scripts nativos (asarUnpack).',
    ],
    stack: ['Electron 41', 'Node.js', 'Express', 'Canvas 2D', 'Simplex Noise 3D', 'Vosk STT', 'PowerShell'],
    repoUrl: 'https://github.com/GabrielPedrosa07/jarvis-showcase',
    repoLabel: 'Ver vitrine no GitHub',
    screenshots: [
      { src: './images/jarvis-orb.png', caption: 'Interface futurista do J.A.R.V.I.S — grade holográfica e orbe reativo' },
    ],
  },
  {
    id: 'ai-dev-workflows',
    title: 'AI Dev Workflows & APIs',
    tagline: 'Micro-agentes, validadores JSON/webhooks e fluxos práticos com Claude, ChatGPT e Antigravity.',
    category: 'APIs & Automação',
    status: 'Laboratório contínuo',
    accent: 'emerald',
    summary:
      'Coleção pública de ferramentas pequenas e bem testadas em Python e Node.js focadas em integração de APIs, validação de contratos JSON em webhooks (padrões comuns em delivery e marketplaces) e automações assistidas por agentes de IA.',
    highlights: [
      'Webhook Contract Studio em Python 3.13 validando payloads aninhados, tipagem estrita e versionamento de APIs.',
      'Testes automatizados cobrindo pegadinhas reais como booleanos passando por inteiros em JSON/Python.',
      'Fluxos reproduzíveis combinando Claude, ChatGPT e Antigravity para gerar fixtures, casos de borda e documentação.',
    ],
    stack: ['Python 3.13', 'Node.js', 'JSON Schemas', 'Webhooks', 'unittest', 'Agentes de IA'],
    repoUrl: 'https://github.com/GabrielPedrosa07/ai-dev-workflows',
    repoLabel: 'Explorar workflows',
    screenshots: [
      { src: './images/webhook-contract-studio.png', caption: 'Webhook Contract Studio — validação de contratos JSON e webhooks' },
    ],
  },
  {
    id: 'tech-notes-visuals',
    title: 'Tech Notes & Design Lab',
    tagline: 'Estudos visuais sobre design moderno, Seedance, IA multimodal e engenharia reversa.',
    category: 'Design & Notas',
    status: 'Atualizado na semana',
    accent: 'violet',
    summary:
      'Base pública de anotações técnicas e resumos visuais acompanhando a evolução de modelos multimodais (como Seedance, Claude e ChatGPT), prototipação direta em código, design systems e o uso de IA na engenharia de software e engenharia reversa.',
    highlights: [
      'Análise prática da família Seedance (vídeo + áudio + referências visuais) no fluxo de direção e motion.',
      'Boas práticas para manter identidade visual com tokens CSS/Tailwind ao prototipar interfaces com IA.',
      'Cards editoriais minimalistas pensados para documentação clara e referência rápida.',
    ],
    stack: ['Design Systems', 'UI & Motion', 'Seedance', 'Claude / ChatGPT', 'Engenharia de Software'],
    repoUrl: 'https://github.com/GabrielPedrosa07/tech-notes-visuals',
    repoLabel: 'Ler notas técnicas',
    screenshots: [
      { src: './images/seedance-design.png', caption: 'Estudo visual — Seedance, Claude e ChatGPT no fluxo de design atual' },
    ],
  },
]

export const DEVLOG_ENTRIES: DevlogEntry[] = [
  {
    date: '2026-12-17',
    project: 'J.A.R.V.I.S Desktop',
    category: 'Desktop & IA',
    title: 'Reconhecimento de fala offline em PT-BR (Vosk) e Wake Word em segundo plano',
    summary:
      'Arquitetura em duas etapas separando wake word contínuo em PowerShell (System.Speech com gramática restrita e fallback pt-BR/en-US) da transcrição local em Python com Vosk KaldiRecognizer e detecção de silêncio por energia RMS.',
    linkUrl: 'https://github.com/GabrielPedrosa07/jarvis-showcase',
    linkLabel: 'Ver vitrine',
  },
  {
    date: '2026-12-17',
    project: 'NerdFluxo 2.0 + Hub Vértice',
    category: 'Full-Stack',
    title: 'FormRequests em PT-BR, nova UI /contato e validação de respostas aninhadas',
    summary:
      'Extração das regras para StoreCommentRequest e StoreContactRequest com trim automático, nova página de contato em duas colunas com contador de caracteres e suíte CommentAndContactValidationTest (22 testes / 208 asserções).',
    linkUrl: 'https://github.com/GabrielPedrosa07/nerdfluxo-showcase',
    linkLabel: 'Ver vitrine',
  },
  {
    date: '2026-12-16',
    project: 'Tech Notes & Design Lab',
    category: 'Design & Notas',
    title: 'Estudo: Seedance, Claude e ChatGPT no fluxo de design e prototipação',
    summary:
      'Análise prática de como modelos multimodais de vídeo com controle de câmera e prototipação direta em código encurtam o ciclo criativo sem abrir mão de um design system consistente.',
    linkUrl: 'https://github.com/GabrielPedrosa07/tech-notes-visuals/blob/main/notas/2026-12-16-seedance-claude-chatgpt-design.md',
    linkLabel: 'Ver nota no GitHub',
  },
  {
    date: '2026-12-16',
    project: 'AI Dev Workflows',
    category: 'APIs & Automação',
    title: 'Webhook Contract Studio — validador de payloads JSON em Python 3.13',
    summary:
      'Ferramenta CLI e testes unitários cobrindo contratos aninhados, moeda permitida, valores negativos, pegadinha de bool/int em Python e detecção de campos extras de APIs.',
    linkUrl: 'https://github.com/GabrielPedrosa07/ai-dev-workflows/tree/main/webhook-contract-studio',
    linkLabel: 'Ver código',
  },
  {
    date: '2026-12-16',
    project: 'J.A.R.V.I.S Desktop',
    category: 'Desktop & IA',
    title: 'Documentação da interface holográfica e orbe com Simplex Noise 3D',
    summary:
      'Registro visual da UI em Electron + Canvas 2D e detalhes do motor leve de Simplex Noise 3D em JavaScript puro que anima o orbe sem bibliotecas 3D pesadas.',
    linkUrl: 'https://github.com/GabrielPedrosa07/jarvis-showcase',
    linkLabel: 'Ver vitrine',
  },
  {
    date: '2026-12-16',
    project: 'NerdFluxo 2.0 + Hub Vértice',
    category: 'Full-Stack',
    title: 'Cobertura Feature PHPUnit para o Hub de Comunidades Vértice',
    summary:
      'Novos testes validando proteção de rotas para visitantes, separação de comunidades ativas vs. disponíveis, canais padrão automáticos e deduplicação de slug (19 testes / 179 asserções).',
    linkUrl: 'https://github.com/GabrielPedrosa07/nerdfluxo-showcase',
    linkLabel: 'Ver vitrine',
  },
  {
    date: '2026-12-14',
    project: 'NerdFluxo 2.0 + Hub Vértice',
    category: 'Full-Stack',
    title: 'Testes Feature do Portal Editorial e Loja NerdFluxo',
    summary:
      'Validação de filtros de busca, ordenação por popularidade e preço, contagem de visualizações, respostas 404 e uso de assertViewHas para isolar o paginador da barra Em Alta.',
    linkUrl: 'https://github.com/GabrielPedrosa07/nerdfluxo-showcase',
    linkLabel: 'Ver vitrine',
  },
]

export const CRAFT_PILLARS = [
  {
    title: 'Full-Stack Web',
    desc: 'Aplicações completas com Laravel 13, PHP 8.5, React, TypeScript, Tailwind CSS v4, bancos relacionais e testes automatizados.',
    tags: ['Laravel', 'React / TS', 'Tailwind v4', 'PHPUnit'],
  },
  {
    title: 'Integrações, APIs & JSON',
    desc: 'Estudo contínuo de webhooks, contratos JSON, validações estritas, idempotência e comunicação entre plataformas.',
    tags: ['REST APIs', 'Webhooks', 'JSON', 'Python / Node'],
  },
  {
    title: 'Desktop & Automação Local',
    desc: 'Apps híbridos em Electron + Node.js, interfaces em Canvas 2D, controle do sistema operacional e scripts de produtividade.',
    tags: ['Electron', 'Node.js', 'Canvas 2D', 'PowerShell'],
  },
  {
    title: 'Agentes de IA & Design Moderno',
    desc: 'Fluxos práticos com Claude, ChatGPT e Antigravity unidos a design systems dark, micro-interações e prototipação rápida.',
    tags: ['Agentes IA', 'UI Craft', 'Motion', 'Prototipação'],
  },
]
