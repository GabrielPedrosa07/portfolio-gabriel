import { useEffect, useState } from 'react'
import { AnimatePresence, motion } from 'framer-motion'
import {
  ArrowUpRight,
  Code2,
  Cpu,
  ExternalLink,
  Github,
  Layers,
  Linkedin,
  Sparkles,
  Terminal,
  X,
} from 'lucide-react'
import {
  CRAFT_PILLARS,
  DEVLOG_ENTRIES,
  PORTFOLIO_PROJECTS,
  type PortfolioProject,
  type ProjectCategory,
} from './data/portfolioData'

const CATEGORIES: Array<'Todos' | ProjectCategory> = [
  'Todos',
  'Full-Stack',
  'Desktop & IA',
  'APIs & Automação',
  'Design & Notas',
]

const ACCENT_STYLES: Record<PortfolioProject['accent'], { badge: string; dot: string; ring: string }> = {
  red: {
    badge: 'bg-rose-500/12 text-rose-300 border-rose-500/30',
    dot: 'bg-rose-400',
    ring: 'hover:border-rose-500/40',
  },
  cyan: {
    badge: 'bg-cyan-500/12 text-cyan-300 border-cyan-500/30',
    dot: 'bg-cyan-400',
    ring: 'hover:border-cyan-500/40',
  },
  emerald: {
    badge: 'bg-emerald-500/12 text-emerald-300 border-emerald-500/30',
    dot: 'bg-emerald-400',
    ring: 'hover:border-emerald-500/40',
  },
  violet: {
    badge: 'bg-violet-500/12 text-violet-300 border-violet-500/30',
    dot: 'bg-violet-400',
    ring: 'hover:border-violet-500/40',
  },
}

export default function App() {
  const [selectedCategory, setSelectedCategory] = useState<'Todos' | ProjectCategory>('Todos')
  const [heroShowcaseIndex, setHeroShowcaseIndex] = useState(0)
  const [activeProject, setActiveProject] = useState<PortfolioProject | null>(null)
  const [activeShotIndex, setActiveShotIndex] = useState(0)

  const heroSlides = [
    {
      label: 'NerdFluxo 2.0',
      subtitle: 'Laravel 13 · Hub Vértice · WebRTC',
      image: './images/nerdfluxo-home.png',
      projectId: 'nerdfluxo',
    },
    {
      label: 'J.A.R.V.I.S Desktop',
      subtitle: 'Electron 41 · Canvas Simplex Noise 3D',
      image: './images/jarvis-orb.png',
      projectId: 'jarvis',
    },
    {
      label: 'Hub de Comunidades',
      subtitle: 'Dark UI · Salas & Calls Ao Vivo',
      image: './images/nerdfluxo-hub.png',
      projectId: 'nerdfluxo',
    },
  ]

  useEffect(() => {
    const timer = window.setInterval(() => {
      setHeroShowcaseIndex((prev) => (prev + 1) % heroSlides.length)
    }, 5500)
    return () => window.clearInterval(timer)
  }, [heroSlides.length])

  useEffect(() => {
    const onKeyDown = (event: KeyboardEvent) => {
      if (event.key === 'Escape') setActiveProject(null)
    }
    window.addEventListener('keydown', onKeyDown)
    return () => window.removeEventListener('keydown', onKeyDown)
  }, [])

  const filteredProjects =
    selectedCategory === 'Todos'
      ? PORTFOLIO_PROJECTS
      : PORTFOLIO_PROJECTS.filter((project) => project.category === selectedCategory)

  const openProjectModal = (project: PortfolioProject) => {
    setActiveProject(project)
    setActiveShotIndex(0)
  }

  return (
    <div className="relative min-h-screen bg-[#07090e] text-[#f4f6fb]">
      {/* Ambient background glow + subtle architectural grid */}
      <div className="pointer-events-none fixed inset-0 bg-grid-pattern opacity-70" />
      <div className="pointer-events-none fixed -top-40 left-1/4 h-[520px] w-[520px] rounded-full bg-rose-600/12 blur-[140px]" />
      <div className="pointer-events-none fixed top-1/3 right-[-120px] h-[520px] w-[520px] rounded-full bg-cyan-500/10 blur-[150px]" />

      {/* Top Navigation */}
      <header className="sticky top-0 z-40 border-b border-white/[0.06] bg-[#07090e]/75 backdrop-blur-xl">
        <div className="mx-auto flex max-w-6xl items-center justify-between px-6 py-4">
          <a href="#topo" className="flex items-center gap-3 group">
            <span className="flex h-9 w-9 items-center justify-center rounded-xl border border-white/15 bg-white/[0.04] font-mono text-sm font-semibold text-cyan-300 transition group-hover:border-cyan-400/50">
              GP
            </span>
            <div>
              <span className="block font-display text-sm font-semibold tracking-tight text-white">
                Gabriel Pedrosa
              </span>
              <span className="block font-mono text-[11px] text-slate-400">
                engenharia · projetos · lab
              </span>
            </div>
          </a>

          <nav className="hidden items-center gap-7 text-sm text-slate-300 md:flex">
            <a href="#projetos" className="transition hover:text-white">
              Projetos
            </a>
            <a href="#diario" className="transition hover:text-white">
              Diário Dev
            </a>
            <a href="#stack" className="transition hover:text-white">
              Stack &amp; Foco
            </a>
          </nav>

          <div className="flex items-center gap-2.5">
            <a
              href="https://github.com/GabrielPedrosa07"
              target="_blank"
              rel="noreferrer"
              className="inline-flex items-center gap-2 rounded-full border border-white/12 bg-white/[0.04] px-4 py-2 text-xs font-medium text-slate-200 transition hover:border-white/25 hover:bg-white/[0.08]"
            >
              <Github className="h-3.5 w-3.5" />
              GitHub
            </a>
          </div>
        </div>
      </header>

      <main id="topo" className="relative z-10 mx-auto max-w-6xl px-6">
        {/* Hero Section */}
        <section className="grid items-center gap-10 pb-14 pt-10 lg:grid-cols-12 lg:pt-14">
          <div className="lg:col-span-6">
            <div className="inline-flex items-center gap-2 rounded-full border border-cyan-400/25 bg-cyan-400/10 px-3.5 py-1.5 font-mono text-xs text-cyan-200">
              <span className="h-2 w-2 rounded-full bg-cyan-400 animate-pulse" />
              Laboratório pessoal de software, design e IA
            </div>

            <h1 className="mt-6 text-4xl font-bold leading-[1.08] tracking-tight text-white sm:text-5xl lg:text-[54px]">
              Construindo produtos web, apps desktop e automações com foco em{' '}
              <span className="bg-gradient-to-r from-cyan-300 via-sky-200 to-rose-300 bg-clip-text text-transparent">
                design e código limpo
              </span>
              .
            </h1>

            <p className="mt-6 max-w-xl text-base leading-relaxed text-slate-300 sm:text-lg">
              Espaço vivo onde documento meus projetos pessoais, experimentos com integrações de APIs,
              micro-agentes de IA e interfaces em dark mode — tudo acompanhado de código real, testes e
              evolução contínua.
            </p>

            <div className="mt-8 flex flex-wrap items-center gap-3.5">
              <a
                href="#projetos"
                className="inline-flex items-center gap-2 rounded-full bg-white px-6 py-3 text-sm font-semibold text-slate-950 transition hover:bg-slate-200"
              >
                Explorar projetos
                <ArrowUpRight className="h-4 w-4" />
              </a>
              <a
                href="#diario"
                className="inline-flex items-center gap-2 rounded-full border border-white/15 bg-white/[0.04] px-6 py-3 text-sm font-medium text-white transition hover:border-white/30 hover:bg-white/[0.08]"
              >
                Ver diário de evolução
              </a>
            </div>

            <div className="mt-8 grid grid-cols-3 gap-4 border-t border-white/[0.08] pt-5">
              <div>
                <div className="font-display text-2xl font-bold text-white">{PORTFOLIO_PROJECTS.length}</div>
                <div className="mt-0.5 text-xs text-slate-400">Frentes documentadas</div>
              </div>
              <div>
                <div className="font-display text-2xl font-bold text-white">{DEVLOG_ENTRIES.length}</div>
                <div className="mt-0.5 text-xs text-slate-400">Entregas no devlog</div>
              </div>
              <div>
                <div className="font-display text-2xl font-bold text-white">100%</div>
                <div className="mt-0.5 text-xs text-slate-400">Telas &amp; testes reais</div>
              </div>
            </div>
          </div>

          {/* Interactive Hero Preview Frame */}
          <div className="lg:col-span-6">
            <div className="glass-panel overflow-hidden rounded-3xl p-3">
              <div className="flex items-center justify-between border-b border-white/[0.07] px-3 pb-3 pt-1">
                <div className="flex items-center gap-1.5">
                  <span className="h-2.5 w-2.5 rounded-full bg-rose-500/80" />
                  <span className="h-2.5 w-2.5 rounded-full bg-amber-400/80" />
                  <span className="h-2.5 w-2.5 rounded-full bg-emerald-400/80" />
                </div>
                <span className="font-mono text-[11px] text-slate-400">
                  {heroSlides[heroShowcaseIndex].label} — {heroSlides[heroShowcaseIndex].subtitle}
                </span>
                <Sparkles className="h-3.5 w-3.5 text-cyan-300" />
              </div>

              <div className="relative mt-3 aspect-[16/9] overflow-hidden rounded-2xl bg-[#05070b]">
                <AnimatePresence mode="wait" initial={false}>
                  <motion.img
                    key={heroSlides[heroShowcaseIndex].image}
                    src={heroSlides[heroShowcaseIndex].image}
                    alt={heroSlides[heroShowcaseIndex].label}
                    initial={{ opacity: 0, scale: 1.02 }}
                    animate={{ opacity: 1, scale: 1 }}
                    exit={{ opacity: 0, scale: 0.99 }}
                    transition={{ duration: 0.35 }}
                    className="h-full w-full object-cover"
                  />
                </AnimatePresence>
                <div className="pointer-events-none absolute inset-x-0 bottom-0 h-14 bg-gradient-to-t from-[#07090e]/70 to-transparent" />
              </div>

              <div className="mt-3 grid grid-cols-3 gap-2">
                {heroSlides.map((slide, index) => {
                  const active = index === heroShowcaseIndex
                  return (
                    <button
                      key={slide.label}
                      type="button"
                      onClick={() => setHeroShowcaseIndex(index)}
                      className={`rounded-xl border px-3 py-2 text-left transition ${
                        active
                          ? 'border-cyan-400/45 bg-cyan-400/10 text-white'
                          : 'border-white/[0.07] bg-white/[0.02] text-slate-400 hover:border-white/15 hover:text-slate-200'
                      }`}
                    >
                      <span className="block truncate text-xs font-semibold">{slide.label}</span>
                      <span className="mt-0.5 block truncate font-mono text-[10px] opacity-75">
                        0{index + 1} · preview
                      </span>
                    </button>
                  )
                })}
              </div>
            </div>
          </div>
        </section>

        {/* Bento Showcase Grid */}
        <section id="projetos" className="py-16">
          <div className="flex flex-col justify-between gap-6 md:flex-row md:items-end">
            <div>
              <span className="font-mono text-xs uppercase tracking-[0.18em] text-cyan-300">
                01 · Vitrine de Projetos
              </span>
              <h2 className="mt-2 text-3xl font-bold tracking-tight text-white sm:text-4xl">
                Projetos, interfaces e laboratórios reais
              </h2>
            </div>

            <div className="flex flex-wrap gap-2">
              {CATEGORIES.map((category) => {
                const active = selectedCategory === category
                return (
                  <button
                    key={category}
                    type="button"
                    onClick={() => setSelectedCategory(category)}
                    className={`rounded-full border px-3.5 py-1.5 text-xs font-medium transition ${
                      active
                        ? 'border-white bg-white text-slate-950'
                        : 'border-white/12 bg-white/[0.03] text-slate-300 hover:border-white/25 hover:text-white'
                    }`}
                  >
                    {category}
                  </button>
                )
              })}
            </div>
          </div>

          <div className="mt-10 grid gap-6 md:grid-cols-2">
            {filteredProjects.map((project) => {
              const accent = ACCENT_STYLES[project.accent]
              return (
                <article
                  key={project.id}
                  onClick={() => openProjectModal(project)}
                  className={`glass-panel group cursor-pointer overflow-hidden rounded-3xl p-5 transition duration-300 hover:-translate-y-1 ${accent.ring}`}
                >
                  <div className="relative aspect-[16/9] overflow-hidden rounded-2xl border border-white/[0.07] bg-[#05070b]">
                    <img
                      src={project.screenshots[0].src}
                      alt={project.title}
                      className="h-full w-full object-cover transition duration-500 group-hover:scale-[1.03]"
                    />
                    <div className="absolute left-3 top-3 flex items-center gap-2">
                      <span
                        className={`inline-flex items-center gap-1.5 rounded-full border px-3 py-1 text-[11px] font-semibold backdrop-blur-md ${accent.badge}`}
                      >
                        <span className={`h-1.5 w-1.5 rounded-full ${accent.dot}`} />
                        {project.category}
                      </span>
                    </div>
                    {project.screenshots.length > 1 && (
                      <span className="absolute bottom-3 right-3 rounded-full border border-white/15 bg-[#07090e]/80 px-2.5 py-1 font-mono text-[11px] text-slate-200 backdrop-blur-md">
                        +{project.screenshots.length} telas
                      </span>
                    )}
                  </div>

                  <div className="mt-5">
                    <div className="flex items-start justify-between gap-4">
                      <div>
                        <h3 className="text-xl font-bold text-white transition group-hover:text-cyan-200">
                          {project.title}
                        </h3>
                        <p className="mt-1.5 text-sm leading-relaxed text-slate-300">{project.tagline}</p>
                      </div>
                      <span className="flex h-9 w-9 shrink-0 items-center justify-center rounded-full border border-white/12 bg-white/[0.04] text-slate-300 transition group-hover:border-cyan-400/50 group-hover:text-white">
                        <ArrowUpRight className="h-4 w-4" />
                      </span>
                    </div>

                    <div className="mt-4 flex flex-wrap gap-1.5">
                      {project.stack.slice(0, 5).map((tech) => (
                        <span
                          key={tech}
                          className="rounded-lg border border-white/[0.08] bg-white/[0.03] px-2.5 py-1 font-mono text-[11px] text-slate-300"
                        >
                          {tech}
                        </span>
                      ))}
                    </div>
                  </div>
                </article>
              )
            })}
          </div>
        </section>

        {/* Auto-Documented Devlog Section */}
        <section id="diario" className="py-16">
          <div className="flex flex-col justify-between gap-4 md:flex-row md:items-end">
            <div>
              <span className="font-mono text-xs uppercase tracking-[0.18em] text-rose-300">
                02 · Diário de Evolução
              </span>
              <h2 className="mt-2 text-3xl font-bold tracking-tight text-white sm:text-4xl">
                Registro vivo de entregas e estudos
              </h2>
            </div>
            <p className="max-w-md text-sm text-slate-400">
              Atualizado continuamente conforme novos recursos, testes, mini-projetos e notas técnicas são
              documentados no GitHub.
            </p>
          </div>

          <div className="mt-10 space-y-4">
            {DEVLOG_ENTRIES.map((entry) => (
              <div
                key={`${entry.date}-${entry.title}`}
                className="glass-panel flex flex-col justify-between gap-4 rounded-2xl p-5 transition hover:-translate-y-0.5 md:flex-row md:items-center"
              >
                <div className="space-y-1.5">
                  <div className="flex flex-wrap items-center gap-2.5 font-mono text-xs">
                    <span className="text-cyan-300">{entry.date}</span>
                    <span className="text-slate-600">•</span>
                    <span className="rounded-md border border-white/10 bg-white/[0.04] px-2 py-0.5 text-slate-200">
                      {entry.project}
                    </span>
                    <span className="text-slate-400">{entry.category}</span>
                  </div>
                  <h3 className="text-lg font-semibold text-white">{entry.title}</h3>
                  <p className="max-w-3xl text-sm leading-relaxed text-slate-300">{entry.summary}</p>
                </div>

                <a
                  href={entry.linkUrl}
                  target="_blank"
                  rel="noreferrer"
                  className="inline-flex shrink-0 items-center gap-1.5 self-start rounded-full border border-white/12 bg-white/[0.04] px-4 py-2 text-xs font-medium text-slate-200 transition hover:border-cyan-400/40 hover:text-white md:self-center"
                >
                  {entry.linkLabel}
                  <ExternalLink className="h-3.5 w-3.5" />
                </a>
              </div>
            ))}
          </div>
        </section>

        {/* Craft Pillars / Stack Section */}
        <section id="stack" className="py-16">
          <div>
            <span className="font-mono text-xs uppercase tracking-[0.18em] text-emerald-300">
              03 · Stack &amp; Foco Técnico
            </span>
            <h2 className="mt-2 text-3xl font-bold tracking-tight text-white sm:text-4xl">
              Áreas que venho explorando e construindo
            </h2>
          </div>

          <div className="mt-10 grid gap-5 sm:grid-cols-2 lg:grid-cols-4">
            {CRAFT_PILLARS.map((pillar, index) => {
              const icons = [Code2, Terminal, Cpu, Layers]
              const Icon = icons[index % icons.length]
              return (
                <div key={pillar.title} className="glass-panel flex flex-col justify-between rounded-3xl p-6">
                  <div>
                    <div className="flex h-11 w-11 items-center justify-center rounded-2xl border border-white/12 bg-white/[0.04] text-cyan-300">
                      <Icon className="h-5 w-5" />
                    </div>
                    <h3 className="mt-5 text-lg font-bold text-white">{pillar.title}</h3>
                    <p className="mt-2 text-sm leading-relaxed text-slate-300">{pillar.desc}</p>
                  </div>
                  <div className="mt-5 flex flex-wrap gap-1.5">
                    {pillar.tags.map((tag) => (
                      <span
                        key={tag}
                        className="rounded-md border border-white/[0.08] bg-white/[0.03] px-2 py-0.5 font-mono text-[11px] text-slate-300"
                      >
                        {tag}
                      </span>
                    ))}
                  </div>
                </div>
              )
            })}
          </div>
        </section>
      </main>

      {/* Footer */}
      <footer className="relative z-10 mt-10 border-t border-white/[0.07] bg-[#06080c]/90">
        <div className="mx-auto flex max-w-6xl flex-col items-center justify-between gap-4 px-6 py-8 text-sm text-slate-400 sm:flex-row">
          <p>
            <span className="font-semibold text-slate-200">Gabriel Pedrosa</span> · Portfólio &amp; Laboratório
            de Engenharia
          </p>
          <div className="flex items-center gap-4">
            <a
              href="https://github.com/GabrielPedrosa07"
              target="_blank"
              rel="noreferrer"
              className="inline-flex items-center gap-1.5 transition hover:text-white"
            >
              <Github className="h-4 w-4" />
              GitHub
            </a>
            <a
              href="https://www.linkedin.com"
              target="_blank"
              rel="noreferrer"
              className="inline-flex items-center gap-1.5 transition hover:text-white"
            >
              <Linkedin className="h-4 w-4" />
              LinkedIn
            </a>
          </div>
        </div>
      </footer>

      {/* Case Study Detail Modal */}
      <AnimatePresence>
        {activeProject && (
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            onClick={() => setActiveProject(null)}
            className="fixed inset-0 z-50 flex items-center justify-center bg-black/80 p-4 backdrop-blur-md"
          >
            <motion.div
              initial={{ opacity: 0, scale: 0.96, y: 12 }}
              animate={{ opacity: 1, scale: 1, y: 0 }}
              exit={{ opacity: 0, scale: 0.96, y: 12 }}
              transition={{ duration: 0.25 }}
              onClick={(e) => e.stopPropagation()}
              className="glass-panel max-h-[90vh] w-full max-w-4xl overflow-y-auto rounded-3xl p-6 sm:p-8"
            >
              <div className="flex items-start justify-between gap-4">
                <div>
                  <span className="font-mono text-xs text-cyan-300">
                    {activeProject.category} · {activeProject.status}
                  </span>
                  <h3 className="mt-1 text-2xl font-bold text-white sm:text-3xl">{activeProject.title}</h3>
                </div>
                <button
                  type="button"
                  onClick={() => setActiveProject(null)}
                  aria-label="Fechar detalhes"
                  className="flex h-10 w-10 items-center justify-center rounded-full border border-white/12 bg-white/[0.05] text-slate-300 transition hover:text-white"
                >
                  <X className="h-5 w-5" />
                </button>
              </div>

              <div className="mt-6 overflow-hidden rounded-2xl border border-white/10 bg-[#05070b]">
                <img
                  src={activeProject.screenshots[activeShotIndex].src}
                  alt={activeProject.screenshots[activeShotIndex].caption}
                  className="aspect-[16/9] w-full object-cover"
                />
                <div className="border-t border-white/[0.07] px-4 py-2.5 text-xs text-slate-300">
                  {activeProject.screenshots[activeShotIndex].caption}
                </div>
              </div>

              {activeProject.screenshots.length > 1 && (
                <div className="mt-3 flex flex-wrap gap-2">
                  {activeProject.screenshots.map((shot, idx) => (
                    <button
                      key={shot.src}
                      type="button"
                      onClick={() => setActiveShotIndex(idx)}
                      className={`rounded-xl border px-3 py-1.5 text-xs transition ${
                        idx === activeShotIndex
                          ? 'border-cyan-400/60 bg-cyan-400/15 text-white'
                          : 'border-white/10 bg-white/[0.03] text-slate-400 hover:text-white'
                      }`}
                    >
                      Tela 0{idx + 1}
                    </button>
                  ))}
                </div>
              )}

              <p className="mt-6 text-sm leading-relaxed text-slate-300 sm:text-base">
                {activeProject.summary}
              </p>

              <div className="mt-6">
                <h4 className="font-mono text-xs uppercase tracking-wider text-slate-400">
                  Destaques técnicos
                </h4>
                <ul className="mt-3 space-y-2 text-sm text-slate-200">
                  {activeProject.highlights.map((item) => (
                    <li key={item} className="flex items-start gap-2.5">
                      <span className="mt-1.5 h-1.5 w-1.5 shrink-0 rounded-full bg-cyan-400" />
                      <span>{item}</span>
                    </li>
                  ))}
                </ul>
              </div>

              <div className="mt-6 flex flex-wrap items-center justify-between gap-4 border-t border-white/[0.08] pt-5">
                <div className="flex flex-wrap gap-1.5">
                  {activeProject.stack.map((tech) => (
                    <span
                      key={tech}
                      className="rounded-lg border border-white/10 bg-white/[0.04] px-2.5 py-1 font-mono text-xs text-slate-200"
                    >
                      {tech}
                    </span>
                  ))}
                </div>
                <a
                  href={activeProject.repoUrl}
                  target="_blank"
                  rel="noreferrer"
                  className="inline-flex items-center gap-2 rounded-full bg-white px-5 py-2.5 text-xs font-semibold text-slate-950 transition hover:bg-slate-200"
                >
                  {activeProject.repoLabel}
                  <ArrowUpRight className="h-4 w-4" />
                </a>
              </div>
            </motion.div>
          </motion.div>
        )}
      </AnimatePresence>
    </div>
  )
}
