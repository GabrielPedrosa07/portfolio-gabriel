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
      'Design system escuro cinematográfico com cards de destaque, barra Em Alta e Categorias Populares em cache via PortalCacheService.',
      'Hub de Comunidades com criação de servidores, canais padrão automáticos, Fórum de Dúvidas, Quizzes cronometrados e ranking de Karma.',
      'Busca Global (/busca) e de comunidades (/comunidades/buscar) com filtros por tipo, estados vazios com categorias populares e acessibilidade semântica.',
      'Painel /admin com card Diagnóstico do Sistema (SystemHealthInspector / nerdfluxo:health), CRUD completo de categorias (/admin/categories com Category::generateUniqueSlug()), fila de Moderação & Comentários Recentes e proteção IsAdmin.',
      'Models do Hub Vértice (Presence, Message, PrivateMessage) com tipagem estrita, null safety e reações extraídas para MessageReactionHelper.',
      'Vitrine da Loja (/loja) com resumo do catálogo, faixas de preço calculadas em query SQL agregada única e ordenação rápida com paginação limpa.',
      'Ferramentas colaborativas no Vértice (Live Code, SQL Playground isolado e Lousa Digital) com deep-link ?tab= e experiência de leitura com Post::wordCount() e barra fixa.',
      'FormRequests em PT-BR com trim automático e suítes Feature PHPUnit 12 em SQLite cobrindo portal, loja, contato, busca, saúde, leitura, cache, /admin e models do Vértice.',
    ],
    stack: ['Laravel 13', 'PHP 8.5', 'Tailwind CSS v4', 'Vite 8', 'WebRTC', 'SQLite WAL', 'PHPUnit 12'],
    repoUrl: 'https://github.com/GabrielPedrosa07/nerdfluxo-showcase',
    repoLabel: 'Ver vitrine no GitHub',
    screenshots: [
      { src: './images/nerdfluxo-home.png', caption: 'Tela inicial — Hero editorial, destaques e acesso ao Hub & Calls' },
      { src: './images/nerdfluxo-admin-categorias.png', caption: 'Gerenciar Categorias (/admin/categories) — Seletor de cor editorial #RRGGBB, ícones em emoji, pré-visualização ao vivo e CRUD completo' },
      { src: './images/nerdfluxo-vertice-models.png', caption: 'Hub Vértice — Chat, reações com MessageReactionHelper e tipagem segura nos models' },
      { src: './images/nerdfluxo-loja-vitrine.png', caption: 'Vitrine da Loja (/loja) — Resumo do catálogo, faixas de preço com contadores e ordenação rápida' },
      { src: './images/nerdfluxo-admin-moderation.png', caption: 'Painel Admin — Segurança IsAdmin, gráfico por categoria e Moderação & Comentários Recentes' },
      { src: './images/nerdfluxo-reading-progress.png', caption: 'Leitura de Artigo — Pílula com tempo estimado, contagem de palavras UTF-8 e barra de progresso' },
      { src: './images/nerdfluxo-home-cache.png', caption: 'Home & Cache — Barra de Categorias Populares alimentada pelo PortalCacheService' },
      { src: './images/nerdfluxo-study-tools.png', caption: 'Ferramentas Colaborativas — SQL Playground interativo, Live Code e Lousa Digital com deep-link ?tab=' },
      { src: './images/nerdfluxo-health.png', caption: 'Diagnóstico do Sistema — SQLite WAL, migrations e storage no /admin' },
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
      'Roteador local de comandos com normalização NFD, aliases fonéticos em PT-BR, resolução de múltiplos apps na mesma frase e fallback em dois níveis (/api/resolve antes da LLM).',
      'Wake word contínuo em segundo plano (System.Speech/PowerShell) separado da transcrição offline em PT-BR com Vosk (KaldiRecognizer).',
      'Controle nativo de mídia do Windows (keybd_event + WinRT media-session.ps1), automação local do Spotify, bandeja do sistema (Tray) e instalador NSIS com asarUnpack (resolveExternalScriptPath / resolvePackagedAsset).',
    ],
    stack: ['Electron 41', 'Node.js', 'Express', 'Canvas 2D', 'Simplex Noise 3D', 'Vosk STT', 'PowerShell'],
    repoUrl: 'https://github.com/GabrielPedrosa07/jarvis-showcase',
    repoLabel: 'Ver vitrine no GitHub',
    screenshots: [
      { src: './images/jarvis-orb.png', caption: 'Interface futurista do J.A.R.V.I.S — grade holográfica e orbe reativo' },
      { src: './images/jarvis-command-router.png', caption: 'Roteador de Comandos Locais — aliases fonéticos em PT-BR, Levenshtein e fallback /api/resolve' },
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
      'HMAC Webhook Verifier em Python 3.13 (stdlib) com inspetor web HTML/JS, HMAC-SHA256 sobre bytes brutos, janela ±300s, ReplayCache (409) e rotação de chaves sem downtime.',
      'Agent Safety Guard em Python 3.13 (stdlib) com console web HTML/JS, dry-run obrigatório, isolamento em git worktree e aprovação HITL (200/422/403).',
      'Webhook Idempotency Lab em Node.js 22 (zero dependências) com Idempotency-Key, hash SHA-256 canônico, bloqueio 422 PAYLOAD_MISMATCH e RetryQueue com backoff exponencial + DLQ.',
      'Pre-Commit Reviewer em Python 3.13 (stdlib) com workbench HTML/JS para inspecionar git diff --staged, detectar credenciais hardcoded, logs esquecidos e falta de testes.',
      'Webhook Contract Studio em Python 3.13 validando payloads aninhados, tipagem estrita e versionamento de APIs.',
      'Suítes unitárias nativas (unittest em Python e node --test em Node.js) cobrindo casos de borda reais sem depender de pacotes externos.',
    ],
    stack: ['Python 3.13', 'Node.js 22', 'HMAC-SHA256', 'JSON Schemas', 'Webhooks', 'Idempotency & DLQ', 'Agent Guardrails'],
    repoUrl: 'https://github.com/GabrielPedrosa07/ai-dev-workflows',
    repoLabel: 'Explorar workflows',
    screenshots: [
      { src: './images/hmac-webhook-verifier.png', caption: 'HMAC Webhook Verifier — inspetor HMAC-SHA256 em bytes brutos, janela ±300s, ReplayCache 409 e rotação de chaves' },
      { src: './images/agent-safety-guard.png', caption: 'Agent Safety Guard — Console web com dry-run diff, isolamento git worktree, policy.json e aprovação HITL' },
      { src: './images/webhook-idempotency-lab.png', caption: 'Webhook Idempotency Lab — workbench Node.js com SHA-256, replay 200/422 e Dead-Letter Queue' },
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
      'Workbench interativo em W3C Design Tokens (2025.10) + @theme Tailwind v4 comparando tokens semânticos contra geração sem guardrails.',
      'Protótipo interativo em HTML/CSS/Tailwind comparando wireframe e UI final com inspetor de tokens e estados reativos.',
      'Análise prática da família Seedance (vídeo + áudio + referências visuais) no fluxo de direção e motion.',
      'Boas práticas para manter identidade visual com tokens CSS/Tailwind ao prototipar interfaces com IA.',
      'Estudos sobre agentes navegando grafos de chamadas e xrefs via MCP em engenharia reversa (GhidraMCP e IDA MCP Server).',
    ],
    stack: ['Design Systems', 'W3C Design Tokens', 'UI & Motion', 'Seedance', 'Claude / ChatGPT'],
    repoUrl: 'https://github.com/GabrielPedrosa07/tech-notes-visuals',
    repoLabel: 'Ler notas técnicas',
    screenshots: [
      { src: './images/design-tokens-ia.png', caption: 'Design Tokens & IA — W3C DTCG 2025.10, @theme Tailwind v4 e auditoria de consistência' },
      { src: './images/prototipacao-codigo-ia.png', caption: 'Protótipo Interativo — Inspetor de tokens CSS, estados da UI e snippet Tailwind em código' },
      { src: './images/seedance-design.png', caption: 'Estudo visual — Seedance, Claude e ChatGPT no fluxo de design atual' },
    ],
  },
]

export const DEVLOG_ENTRIES: DevlogEntry[] = [
  {
    date: '2027-01-01',
    project: 'AI Dev Workflows',
    category: 'APIs & Automação',
    title: 'HMAC Webhook Verifier — validação HMAC-SHA256, ReplayCache e rotação de chaves',
    summary:
      'Laboratório em Python 3.13 (stdlib) com inspetor visual interativo (POST /webhooks/verify): assinatura HMAC-SHA256 calculada sobre raw_body antes do parse JSON, comparação em tempo constante via hmac.compare_digest, janela de timestamp ±300s (401), ReplayCache por X-Delivery-Id (409), rotação de segredos active/previous sem downtime e suíte unitária (9/9 testes com unittest).',
    linkUrl: 'https://github.com/GabrielPedrosa07/ai-dev-workflows/tree/main/hmac-webhook-verifier',
    linkLabel: 'Ver código',
  },
  {
    date: '2026-12-31',
    project: 'J.A.R.V.I.S Desktop',
    category: 'Desktop & IA',
    title: 'Empacotamento seguro de scripts nativos no Electron com asarUnpack',
    summary:
      'Separação de scripts .ps1 e .py via build.asarUnpack no electron-builder com resolução em três níveis (app.asar.unpacked, diretório app plano e extração sob demanda para runtime) em resolveExternalScriptPath (backend/server.js) e resolvePackagedAsset (desktop/main.cjs).',
    linkUrl: 'https://github.com/GabrielPedrosa07/jarvis-showcase',
    linkLabel: 'Ver vitrine',
  },
  {
    date: '2026-12-31',
    project: 'NerdFluxo 2.0 + Hub Vértice',
    category: 'Full-Stack',
    title: 'CRUD completo de Categorias no Painel Admin (/admin/categories)',
    summary:
      'Gerenciamento completo com FormRequests compartilhados em PT-BR (StoreCategoryRequest e UpdateCategoryRequest), seletor de cor editorial #RRGGBB e ícones em emoji com pré-visualização ao vivo, deduplicação segura em Category::generateUniqueSlug(), bloqueio de exclusão com posts vinculados e suíte AdminCategoryCrudTest (20 testes / 210 asserções).',
    linkUrl: 'https://github.com/GabrielPedrosa07/nerdfluxo-showcase',
    linkLabel: 'Ver vitrine',
  },
  {
    date: '2026-12-30',
    project: 'Tech Notes & Design Lab',
    category: 'Design & Notas',
    title: 'Consistência visual com IA: W3C Design Tokens 2025.10 e @theme no Tailwind v4',
    summary:
      'Nota técnica e workbench interativo em HTML/CSS comparando tokens semânticos (design.tokens.json no padrão W3C DTCG 2025.10 mapeado para @theme no Tailwind v4) contra geração sem guardrails, com auditoria de desvios e contraste.',
    linkUrl: 'https://github.com/GabrielPedrosa07/tech-notes-visuals/blob/main/notas/2026-12-30-design-tokens-ia-consistencia.md',
    linkLabel: 'Ver nota no GitHub',
  },
  {
    date: '2026-12-30',
    project: 'NerdFluxo 2.0 + Hub Vértice',
    category: 'Full-Stack',
    title: 'Refatoração de tipagem, null safety e testes nos models do Vértice',
    summary:
      'Tipagem estrita e proteção de casos nulos em Presence, Message e PrivateMessage com extração do helper MessageReactionHelper, migration idempotente e suítes VerticeModelsHelpersTest e VerticeModelsNullSafetyTest (23 testes / 275 asserções).',
    linkUrl: 'https://github.com/GabrielPedrosa07/nerdfluxo-showcase',
    linkLabel: 'Ver vitrine',
  },
  {
    date: '2026-12-29',
    project: 'AI Dev Workflows',
    category: 'APIs & Automação',
    title: 'Agent Safety Guard — dry-run obrigatório, git worktree e aprovação HITL em Python 3.13',
    summary:
      'Guardrails locais (stdlib Python 3.13) com console web HTML/JS e audit trail determinístico: isolamento obrigatório em git worktree (bloqueio em main/master), políticas allowlist/denylist (200/422/403), inspeção de diff em dry-run e suíte unitária (7/7 testes com unittest).',
    linkUrl: 'https://github.com/GabrielPedrosa07/ai-dev-workflows/tree/main/agent-safety-guard',
    linkLabel: 'Ver código',
  },
  {
    date: '2026-12-29',
    project: 'NerdFluxo 2.0 + Hub Vértice',
    category: 'Full-Stack',
    title: 'Vitrine da Loja (/loja) com faixas de preço agregadas e ordenação rápida',
    summary:
      'Redesign da vitrine em tema escuro com resumo do catálogo, pílulas de faixa de preço calculadas em query SQL agregada única (COUNT, MIN, MAX e SUM), atalhos de ordenação em 1 clique com desempate determinístico em App\\Models\\Product e suíte ShopShowcaseTest (19 testes / 186 asserções).',
    linkUrl: 'https://github.com/GabrielPedrosa07/nerdfluxo-showcase',
    linkLabel: 'Ver vitrine',
  },
  {
    date: '2026-12-28',
    project: 'J.A.R.V.I.S Desktop',
    category: 'Desktop & IA',
    title: 'Roteador de comandos locais, aliases fonéticos em PT-BR e fallback em dois níveis',
    summary:
      'Funil de resolução local em js/command-router.js e js/transcript-processor.js com normalização NFD, aliases fonéticos para apps e mídia, abertura combinada de múltiplos apps na mesma frase, fallback POST /api/resolve no Express e distância de Levenshtein antes de acionar a LLM.',
    linkUrl: 'https://github.com/GabrielPedrosa07/jarvis-showcase',
    linkLabel: 'Ver vitrine',
  },
  {
    date: '2026-12-28',
    project: 'NerdFluxo 2.0 + Hub Vértice',
    category: 'Full-Stack',
    title: 'Segurança, moderação e fila de comentários recentes no Painel Admin (/admin)',
    summary:
      'Suíte AdminPanelSecurityAndModerationTest (22 testes / 334 asserções) validando proteção IsAdmin (redirecionamento e 403), aprovação idempotente em Admin\\CommentController, fallback de slug em PostController/ProductController e painel Moderação & Comentários Recentes.',
    linkUrl: 'https://github.com/GabrielPedrosa07/nerdfluxo-showcase',
    linkLabel: 'Ver vitrine',
  },
  {
    date: '2026-12-25',
    project: 'AI Dev Workflows',
    category: 'APIs & Automação',
    title: 'Webhook Idempotency Lab — Idempotency-Key, SHA-256, backoff e DLQ em Node.js',
    summary:
      'Laboratório em Node.js 22 sem dependências externas com IdempotencyStore (hash SHA-256 canônico, X-Idempotent-Replay: true, conflito 409 e 422 PAYLOAD_MISMATCH), RetryQueue com backoff exponencial, Dead-Letter Queue e workbench HTML/JS (6/6 testes com node --test).',
    linkUrl: 'https://github.com/GabrielPedrosa07/ai-dev-workflows/tree/main/webhook-idempotency-lab',
    linkLabel: 'Ver código',
  },
  {
    date: '2026-12-25',
    project: 'NerdFluxo 2.0 + Hub Vértice',
    category: 'Full-Stack',
    title: 'Experiência de leitura em /posts/{post} com contagem UTF-8 e barra de progresso',
    summary:
      'Tokenização Unicode em Post::wordCount() garantindo tempo mínimo de 1 min sem quebrar acentos, pílula com palavras e percentual lido em tempo real, barra fixa em reading-progress.js via scaleX e suíte PostShowReadingExperienceTest (19 testes / 179 asserções).',
    linkUrl: 'https://github.com/GabrielPedrosa07/nerdfluxo-showcase',
    linkLabel: 'Ver vitrine',
  },
  {
    date: '2026-12-24',
    project: 'J.A.R.V.I.S Desktop',
    category: 'Desktop & IA',
    title: 'Controle de mídia do Windows (WinRT) e automação local do Spotify via PowerShell',
    summary:
      'Integração nativa em backend/server.js com teclas virtuais keybd_event via user32.dll, automação do Spotify via -EncodedCommand (spotify-controller.ps1) e validação real de troca de faixa via GlobalSystemMediaTransportControlsSessionManager (WinRT) em media-session.ps1.',
    linkUrl: 'https://github.com/GabrielPedrosa07/jarvis-showcase',
    linkLabel: 'Ver vitrine',
  },
  {
    date: '2026-12-24',
    project: 'NerdFluxo 2.0 + Hub Vértice',
    category: 'Full-Stack',
    title: 'Cache inteligente na Home (PortalCacheService) e barra de Categorias Populares',
    summary:
      'Persistência de arrays primitivos com reidratação Eloquent compatível com serializable_classes => false do Laravel 13, barra de Categorias Populares abaixo do Hero, hooks de invalidação no AppServiceProvider e suíte HomeCacheAndPopularCategoriesTest (19 testes / 198 asserções).',
    linkUrl: 'https://github.com/GabrielPedrosa07/nerdfluxo-showcase',
    linkLabel: 'Ver vitrine',
  },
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
