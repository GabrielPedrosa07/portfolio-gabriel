export type ProjectCategory = 'Full-Stack' | 'Desktop & IA' | 'APIs & Automação' | 'Design & Notas'

export type ArchitectureLayerKey = 'frontend' | 'backend' | 'realtime' | 'database' | 'testing'

export interface ArchitectureProjectSpec {
  stackTitle: string
  summary: string
  artifacts: string[]
  highlights: string[]
}

export interface ArchitectureLayer {
  key: ArchitectureLayerKey
  label: string
  shortLabel: string
  question: string
  nerdfluxo: ArchitectureProjectSpec
  jarvis: ArchitectureProjectSpec
}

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
      'Hub de Comunidades com criação de servidores, canais padrão automáticos, Fórum de Dúvidas, Quizzes cronometrados e ranking de Karma.',
      'Busca Global (/busca) e de comunidades (/comunidades/buscar) com filtros por tipo, estados vazios com categorias populares e acessibilidade semântica.',
      'Diagnóstico de saúde do sistema unificado via SystemHealthInspector para o comando CLI nerdfluxo:health (--json/--strict) e card no Painel /admin.',
      'Ferramentas colaborativas no Vértice (Live Code, SQL Playground isolado e Lousa Digital) com deep-link ?tab= e suíte StudyToolsTest (22 testes / 255 asserções).',
      'FormRequests em PT-BR com trim automático e suítes Feature PHPUnit 12 em SQLite cobrindo portal, loja, contato, busca, saúde e módulo acadêmico.',
    ],
    stack: ['Laravel 13', 'PHP 8.5', 'Tailwind CSS v4', 'Vite 8', 'WebRTC', 'SQLite WAL', 'PHPUnit 12'],
    repoUrl: 'https://github.com/GabrielPedrosa07/nerdfluxo-showcase',
    repoLabel: 'Ver vitrine no GitHub',
    screenshots: [
      { src: './images/nerdfluxo-home.png', caption: 'Tela inicial — Hero editorial, destaques e acesso ao Hub & Calls' },
      { src: './images/nerdfluxo-study-tools.png', caption: 'Ferramentas Colaborativas — SQL Playground interativo, Live Code e Lousa Digital com deep-link ?tab=' },
      { src: './images/nerdfluxo-health.png', caption: 'Painel Admin — Card Diagnóstico do Sistema com SQLite WAL, migrations e storage' },
      { src: './images/nerdfluxo-hub.png', caption: 'Hub Vértice — Comunidades ativas e criação de servidores' },
      { src: './images/nerdfluxo-forum.png', caption: 'Fórum & Karma — Dúvidas resolvidas, tags, insígnias e quizzes nas comunidades' },
      { src: './images/nerdfluxo-busca.png', caption: 'Busca Global — Filtros por tipo, sugestões de tags, categorias populares e acessibilidade' },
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
      'Instância única, bandeja do Windows (Tray) com inicialização --hidden, servidor Express sob demanda e bridge IPC com contextIsolation.',
      'Empacotamento desktop com instalador Windows NSIS e desempacotamento seguro de scripts nativos (asarUnpack).',
    ],
    stack: ['Electron 41', 'Node.js', 'Express', 'Canvas 2D', 'Simplex Noise 3D', 'Vosk STT', 'PowerShell'],
    repoUrl: 'https://github.com/GabrielPedrosa07/jarvis-showcase',
    repoLabel: 'Ver vitrine no GitHub',
    screenshots: [
      { src: './images/jarvis-orb.png', caption: 'Interface futurista do J.A.R.V.I.S — grade holográfica e orbe reativo' },
      { src: './images/jarvis-desktop-tray.png', caption: 'App Desktop Electron 41 — bandeja do sistema, modo --hidden e painel de conversa' },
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
      'Pre-Commit Reviewer em Python 3.13 (stdlib) com workbench HTML/JS para inspecionar git diff --staged, detectar credenciais hardcoded, logs esquecidos e falta de testes.',
      'Webhook Contract Studio em Python 3.13 validando payloads aninhados, tipagem estrita e versionamento de APIs.',
      'Testes automatizados cobrindo casos de borda reais (como booleanos passando por inteiros em JSON/Python) e saída JSON para revisão assistida por IA.',
    ],
    stack: ['Python 3.13', 'Node.js', 'JSON Schemas', 'Webhooks', 'Git Diff', 'unittest'],
    repoUrl: 'https://github.com/GabrielPedrosa07/ai-dev-workflows',
    repoLabel: 'Explorar workflows',
    screenshots: [
      { src: './images/pre-commit-reviewer.png', caption: 'Pre-Commit Reviewer — inspeção local de git diff --staged com checklist e risk score' },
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
      'Protótipo interativo em HTML/CSS/Tailwind comparando wireframe e UI final com inspetor de tokens e estados reativos.',
      'Análise prática da família Seedance (vídeo + áudio + referências visuais) no fluxo de direção e motion.',
      'Boas práticas para manter identidade visual com tokens CSS/Tailwind ao prototipar interfaces com IA.',
      'Estudos sobre agentes navegando grafos de chamadas e xrefs via MCP em engenharia reversa (GhidraMCP e IDA MCP Server).',
    ],
    stack: ['Design Systems', 'UI & Motion', 'Seedance', 'Claude / ChatGPT', 'Engenharia de Software'],
    repoUrl: 'https://github.com/GabrielPedrosa07/tech-notes-visuals',
    repoLabel: 'Ler notas técnicas',
    screenshots: [
      { src: './images/prototipacao-codigo-ia.png', caption: 'Protótipo Interativo — Inspetor de tokens CSS, estados da UI e snippet Tailwind em código' },
      { src: './images/seedance-design.png', caption: 'Estudo visual — Seedance, Claude e ChatGPT no fluxo de design atual' },
    ],
  },
]

export const DEVLOG_ENTRIES: DevlogEntry[] = [
  {
    date: '2026-12-23',
    project: 'Tech Notes & Design Lab',
    category: 'Design & Notas',
    title: 'Prototipação de interfaces direto em código com Claude e ChatGPT',
    summary:
      'Nota técnica e protótipo interativo em HTML/CSS com tokens CSS, alternância entre wireframe e interface final, simulação de estados de pagamento e comparação de viewport (1280px vs 390px).',
    linkUrl: 'https://github.com/GabrielPedrosa07/tech-notes-visuals/blob/main/notas/2026-12-23-prototipacao-codigo-claude-chatgpt.md',
    linkLabel: 'Ver nota no GitHub',
  },
  {
    date: '2026-12-23',
    project: 'NerdFluxo 2.0 + Hub Vértice',
    category: 'Full-Stack',
    title: 'Ferramentas colaborativas no Vértice: Live Code, SQL Playground e Lousa Digital',
    summary:
      'Hardening em StudyToolsController, LiveCode, SqlPlayground e Whiteboard com bloqueio de múltiplas instruções SQL e path traversal, deep-links ?tab=, substituição de diálogos nativos e suíte StudyToolsTest (22 testes / 255 asserções).',
    linkUrl: 'https://github.com/GabrielPedrosa07/nerdfluxo-showcase',
    linkLabel: 'Ver vitrine',
  },
  {
    date: '2026-12-22',
    project: 'AI Dev Workflows',
    category: 'APIs & Automação',
    title: 'Pre-Commit Reviewer — inspeção local de git diff --staged em Python 3.13',
    summary:
      'Micro-agente local (stdlib) com workbench HTML/JS em dark mode para analisar diffs em stage, detectar segredos hardcoded, logs/breakpoints, conflitos Git e mudanças sem testes, gerando checklist pré-commit e JSON (6/6 testes unitários).',
    linkUrl: 'https://github.com/GabrielPedrosa07/ai-dev-workflows/tree/main/pre-commit-reviewer',
    linkLabel: 'Ver código',
  },
  {
    date: '2026-12-22',
    project: 'NerdFluxo 2.0 + Hub Vértice',
    category: 'Full-Stack',
    title: 'Comando nerdfluxo:health, serviço SystemHealthInspector e Diagnóstico no /admin',
    summary:
      'Inspeção centralizada de infraestrutura via SystemHealthInspector compartilhada entre o comando php artisan nerdfluxo:health (--json/--strict) e o Painel Admin (/admin), validando SQLite WAL, migrations, storage e runtime (21 testes / 191 asserções).',
    linkUrl: 'https://github.com/GabrielPedrosa07/nerdfluxo-showcase',
    linkLabel: 'Ver vitrine',
  },
  {
    date: '2026-12-21',
    project: 'J.A.R.V.I.S Desktop',
    category: 'Desktop & IA',
    title: 'App Desktop nativo com Electron 41, bandeja do sistema e instalador NSIS',
    summary:
      'Empacotamento desktop com instância única (requestSingleInstanceLock), bandeja do Windows (Tray), inicialização discreta com --hidden, servidor Express embutido sob demanda, bridge IPC isolada e instalador NSIS com asarUnpack.',
    linkUrl: 'https://github.com/GabrielPedrosa07/jarvis-showcase',
    linkLabel: 'Ver vitrine',
  },
  {
    date: '2026-12-21',
    project: 'NerdFluxo 2.0 + Hub Vértice',
    category: 'Full-Stack',
    title: 'Busca Global (/busca), filtros por tipo, estados vazios e acessibilidade',
    summary:
      'Redesign da busca global e de comunidades com filtros Tudo/Artigos/Produtos, validação multi-byte no SearchController, cards de Categorias Populares no estado vazio, atributos ARIA semânticos e suíte GlobalSearchAndAccessibilityTest (21 testes / 221 asserções).',
    linkUrl: 'https://github.com/GabrielPedrosa07/nerdfluxo-showcase',
    linkLabel: 'Ver vitrine',
  },
  {
    date: '2026-12-19',
    project: 'Tech Notes & Design Lab',
    category: 'Design & Notas',
    title: 'Estudo: IA na engenharia reversa com GhidraMCP, IDA MCP Server e limites reais',
    summary:
      'Anotações técnicas sobre o salto de plugins isolados para agentes navegando xrefs e grafos de chamadas via MCP no Ghidra e IDA Pro, além de limitações reais como alucinação estrutural e filtros de segurança.',
    linkUrl: 'https://github.com/GabrielPedrosa07/tech-notes-visuals/blob/main/notas/2026-12-19-ia-engenharia-reversa-ghidra-ida-mcp.md',
    linkLabel: 'Ver nota no GitHub',
  },
  {
    date: '2026-12-19',
    project: 'NerdFluxo 2.0 + Hub Vértice',
    category: 'Full-Stack',
    title: 'Fórum de Dúvidas, Quizzes cronometrados e Sistema de Karma nas comunidades',
    summary:
      'Suíte AcademicEngagementTest (21 testes / 256 asserções) validando perguntas, troca de solução oficial com ajuste idempotente de Karma, votos úteis, quizzes e ranking, além de confirmações não bloqueantes em forum.js e quiz.js.',
    linkUrl: 'https://github.com/GabrielPedrosa07/nerdfluxo-showcase',
    linkLabel: 'Ver vitrine',
  },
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

export const ARCHITECTURE_LAYERS: ArchitectureLayer[] = [
  {
    key: 'frontend',
    label: 'Frontend & Interface',
    shortLabel: 'Frontend',
    question: 'Como cada interface entrega responsividade e identidade visual em tema escuro?',
    nerdfluxo: {
      stackTitle: 'Blade + Tailwind CSS v4 + Vite 8',
      summary:
        'Portal editorial e painel de comunidades com módulos JS dedicados, deep-links por aba (?tab=forum, ?tab=quiz) e notificações não bloqueantes.',
      artifacts: ['VerticeCore', 'forum.js', 'quiz.js', 'community.blade.php'],
      highlights: [
        'Sistema visual escuro consistente entre portal editorial, loja e salas Vértice.',
        'Substituição de alert/confirm nativos por modais e feedbacks assíncronos.',
      ],
    },
    jarvis: {
      stackTitle: 'Electron 41 + Canvas 2D + JS Puro',
      summary:
        'Interface holográfica leve na bandeja do Windows com orbe vivo animado por Simplex Noise 3D próprio, sem bibliotecas 3D pesadas.',
      artifacts: ['js/orb.js', 'js/speech.js', 'window.jarvisDesktop'],
      highlights: [
        'Permutação Fisher-Yates determinística para deformação orgânica do orbe em 60fps.',
        'Atalhos imediatos (Espaço e Shift + Espaço) integrados ao estado do microfone.',
      ],
    },
  },
  {
    key: 'backend',
    label: 'Backend & Roteamento',
    shortLabel: 'Backend',
    question: 'Como as regras de negócio, validações e comandos são orquestrados?',
    nerdfluxo: {
      stackTitle: 'Laravel 13 + PHP 8.5',
      summary:
        'Controllers desacoplados com eager loading, fallback automático na Home e FormRequests dedicados em PT-BR com trim antes da validação.',
      artifacts: ['HomeController', 'AcademicEngagementController', 'StoreCommentRequest', 'StoreContactRequest'],
      highlights: [
        'Normalização de tags, deduplicação de slugs e validação estrita de relações antes de persistir.',
        'Preservação de resposta aninhada aberta (parent_comment_id) em erros de formulário.',
      ],
    },
    jarvis: {
      stackTitle: 'Electron Main + Node.js / Express',
      summary:
        'Arquitetura híbrida que resolve comandos locais instantâneos no desktop e delega conversas abertas para o modelo Gemini.',
      artifacts: ['desktop/main.cjs', 'Express API', 'Roteador Local', 'Gemini'],
      highlights: [
        'Separação clara entre processo principal do Electron, servidor local e ponte IPC segura.',
        'Controle direto de mídia/Spotify e ações do Windows sem latência de rede.',
      ],
    },
  },
  {
    key: 'realtime',
    label: 'Tempo Real & Voz',
    shortLabel: 'Tempo Real / Voz',
    question: 'Como acontecem a comunicação contínua, chamadas P2P e captura de áudio?',
    nerdfluxo: {
      stackTitle: 'WebRTC P2P + Salas Vértice',
      summary:
        'Servidores próprios com canais padrão para texto, lousa, Live Code, SQL Playground e chamadas de áudio/vídeo P2P dentro do navegador.',
      artifacts: ['Hub Vértice', 'WebRTC Calls', 'Live Code', 'SQL Playground'],
      highlights: [
        'Separação de comunidades ativas vs. disponíveis e entrada/saída rápida de salas.',
        'Deep-links diretos para abas de fórum, debates e quizzes cronometrados.',
      ],
    },
    jarvis: {
      stackTitle: 'System.Speech + Vosk Offline STT',
      summary:
        'Pipeline em duas etapas: wake word leve em PowerShell com gramática restrita acorda a transcrição offline PT-BR em Python com corte por silêncio RMS.',
      artifacts: ['desktop/wake-word.ps1', 'desktop/native-stt.py', 'KaldiRecognizer'],
      highlights: [
        'Eventos JSON em stdout (ready, listening, partial, result, end) para feedback em tempo real.',
        'Fallback automático de cultura (pt-BR, pt-PT, en-US, en-GB) com filtro de confiança 0.56.',
      ],
    },
  },
  {
    key: 'database',
    label: 'Banco & Persistência',
    shortLabel: 'Banco',
    question: 'Onde os dados ficam salvos e como a integridade é garantida?',
    nerdfluxo: {
      stackTitle: 'SQLite WAL + Eloquent ORM',
      summary:
        'Modelagem relacional cobrindo artigos, comentários aninhados, comunidades, canais, fórum, quizzes e pontuação transacional de Karma.',
      artifacts: ['SQLite WAL', 'Gamification::adjustKarma', 'Forum', 'Quiz'],
      highlights: [
        'Idempotência ao remarcar solução oficial (evita duplicar +30 pts de Karma).',
        'Contagens filtradas com withCount para evitar consultas N+1 no portal.',
      ],
    },
    jarvis: {
      stackTitle: 'Memória Local + Estado Desktop',
      summary:
        'Persistência local no ambiente do usuário combinada a configurações de inicialização na bandeja e histórico contextual leve.',
      artifacts: ['Memória Persistente', 'JSON Events', 'Config Local'],
      highlights: [
        'Funcionamento offline-first para comandos locais e reconhecimento de fala.',
        'Baixo consumo de memória mesmo com escuta contínua em segundo plano.',
      ],
    },
  },
  {
    key: 'testing',
    label: 'Testes & Empacotamento',
    shortLabel: 'Testes & Build',
    question: 'Como a estabilidade e a entrega são validadas no dia a dia?',
    nerdfluxo: {
      stackTitle: 'PHPUnit 12 Feature Suites',
      summary:
        'Cobertura automatizada em SQLite para rotas protegidas, portal, loja, validação PT-BR, Fórum, Quizzes e regras de Karma.',
      artifacts: ['VerticeHubAndCommunitiesTest', 'CommentAndContactValidationTest', 'AcademicEngagementTest'],
      highlights: [
        '21 testes / 256 asserções na suíte acadêmica + 22 testes / 208 asserções na validação de contato e comentários.',
        'Checagem de edge cases reais como auto-voto bloqueado e troca de solução oficial.',
      ],
    },
    jarvis: {
      stackTitle: 'Instalador Windows NSIS + asarUnpack',
      summary:
        'Empacotamento desktop preservando binários e scripts nativos fora do arquivo ASAR para execução confiável no Windows.',
      artifacts: ['NSIS Installer', 'asarUnpack', 'windowsHide: true'],
      highlights: [
        'Scripts PowerShell e Python desempacotados com caminho seguro em runtime.',
        'Processo em segundo plano oculto sem janelas extras de terminal piscando na tela.',
      ],
    },
  },
]
