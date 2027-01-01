import { useEffect, useState } from 'react'
import { AnimatePresence, MotionConfig, motion, useReducedMotion } from 'framer-motion'
import {
  ArrowUpRight,
  Code2,
  Cpu,
  Github,
  Layers,
  Linkedin,
  Sparkles,
  Terminal,
} from 'lucide-react'
import { ArchitectureSection } from './components/ArchitectureSection'
import { CategoryPills } from './components/CategoryPills'
import { CommandPalette, CommandPaletteTrigger } from './components/CommandPalette'
import { DevlogSection } from './components/DevlogSection'
import { MetricsSection } from './components/MetricsSection'
import {
  NavbarSectionLinks,
  ReadingProgressBar,
  type NavSectionItem,
} from './components/NavigationChrome'
import { ProjectModal } from './components/ProjectModal'
import { ScrollReveal } from './components/ScrollReveal'
import { StackTagStrip } from './components/StackTagStrip'
import {
  THEME_STORAGE_KEY,
  ThemeSwitcher,
  type PortfolioTheme,
} from './components/ThemeSwitcher'
import { useActiveSection } from './hooks/useActiveSection'
import {
  ARCHITECTURE_LAYERS,
  CRAFT_PILLARS,
  DEVLOG_ENTRIES,
  PORTFOLIO_PROJECTS,
  type PortfolioProject,
  type ProjectCategory,
} from './data/portfolioData'
import { entryMatchesTech, projectMatchesTech } from './utils/techFilter'

const NAV_SECTIONS: readonly NavSectionItem[] = [
  { id: 'projetos', label: 'Projetos' },
  { id: 'diario', label: 'Diário Dev' },
  { id: 'arquitetura', label: 'Arquitetura' },
  { id: 'stack', label: 'Stack & Foco' },
  { id: 'metricas', label: 'Métricas' },
]

const NAV_SECTION_IDS: readonly string[] = NAV_SECTIONS.map((section) => section.id)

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
  const prefersReducedMotion = useReducedMotion()
  const [selectedCategory, setSelectedCategory] = useState<'Todos' | ProjectCategory>('Todos')
  const [selectedTech, setSelectedTech] = useState<string | null>(null)
  const [heroShowcaseIndex, setHeroShowcaseIndex] = useState(0)
  const [isHeroPaused, setIsHeroPaused] = useState(false)
  const [activeProject, setActiveProject] = useState<PortfolioProject | null>(null)
  const [isCommandPaletteOpen, setIsCommandPaletteOpen] = useState(false)
  const [activeSection, setActiveSection] = useActiveSection(NAV_SECTION_IDS)
  const [theme, setTheme] = useState<PortfolioTheme>(() => {
    if (typeof window === 'undefined') return 'obsidian'
    try {
      const saved = window.localStorage.getItem(THEME_STORAGE_KEY)
      return saved === 'slate' ? 'slate' : 'obsidian'
    } catch {
      return 'obsidian'
    }
  })

  useEffect(() => {
    document.documentElement.setAttribute('data-theme', theme)
    try {
      window.localStorage.setItem(THEME_STORAGE_KEY, theme)
    } catch {
      // Ignore storage quota / privacy mode errors
    }
  }, [theme])

  useEffect(() => {
    const onGlobalKeyDown = (event: KeyboardEvent) => {
      if ((event.ctrlKey || event.metaKey) && event.key.toLowerCase() === 'k') {
        event.preventDefault()
        setActiveProject(null)
        setIsCommandPaletteOpen((prev) => !prev)
      }
    }

    window.addEventListener('keydown', onGlobalKeyDown)
    return () => window.removeEventListener('keydown', onGlobalKeyDown)
  }, [])

  const openCommandPalette = () => {
    setActiveProject(null)
    setIsCommandPaletteOpen(true)
  }

  const navigateToSection = (sectionId: string) => {
    setActiveSection(sectionId === 'topo' ? null : sectionId)
    const target = document.getElementById(sectionId)
    if (target) {
      const reduceMotion =
        prefersReducedMotion || window.matchMedia('(prefers-reduced-motion: reduce)').matches
      target.scrollIntoView({ behavior: reduceMotion ? 'auto' : 'smooth', block: 'start' })
    }
  }

  const toggleTheme = () => {
    setTheme((prev) => (prev === 'obsidian' ? 'slate' : 'obsidian'))
  }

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
    if (prefersReducedMotion || isHeroPaused) return
    const timer = window.setInterval(() => {
      setHeroShowcaseIndex((prev) => (prev + 1) % heroSlides.length)
    }, 5500)
    return () => window.clearInterval(timer)
  }, [heroSlides.length, prefersReducedMotion, isHeroPaused])

  const filteredProjects =
    selectedCategory === 'Todos'
      ? PORTFOLIO_PROJECTS
      : PORTFOLIO_PROJECTS.filter((project) => project.category === selectedCategory)

  const toggleTech = (tech: string) => {
    setSelectedTech((prev) => (prev?.toLowerCase() === tech.toLowerCase() ? null : tech))
  }

  const clearTech = () => setSelectedTech(null)

  const matchingTechProjectsCount = selectedTech
    ? filteredProjects.filter((project) => projectMatchesTech(project, selectedTech)).length
    : filteredProjects.length

  const matchingTechEntriesCount = selectedTech
    ? DEVLOG_ENTRIES.filter((entry) => entryMatchesTech(entry, selectedTech, PORTFOLIO_PROJECTS)).length
    : DEVLOG_ENTRIES.length

  const openProjectModal = (project: PortfolioProject) => {
    setActiveProject(project)
  }

  const openProjectById = (projectId: string) => {
    const found = PORTFOLIO_PROJECTS.find((project) => project.id === projectId)
    if (found) {
      setActiveProject(found)
    }
  }

  return (
    <MotionConfig reducedMotion="user">
      <div className="relative min-h-screen bg-[var(--bg-base)] text-[#f4f6fb] transition-colors duration-200">
      <a
        href="#topo"
        className="sr-only focus:not-sr-only focus:fixed focus:left-4 focus:top-4 focus:z-50 focus:rounded-full focus:border focus:border-cyan-400/60 focus:bg-[var(--bg-base)] focus:px-4 focus:py-2 focus:text-xs focus:font-semibold focus:text-white focus:shadow-lg focus:outline-none focus:ring-2 focus:ring-cyan-400/70"
      >
        Pular para o conteúdo principal
      </a>

      {/* Ambient background glow + subtle architectural grid */}
      <div className="pointer-events-none fixed inset-0 bg-grid-pattern opacity-70" />
      <div
        className="pointer-events-none fixed -top-40 left-1/4 h-[520px] w-[520px] rounded-full blur-[140px] transition-colors duration-300"
        style={{ backgroundColor: 'var(--glow-primary)' }}
      />
      <div
        className="pointer-events-none fixed top-1/3 right-[-120px] h-[520px] w-[520px] rounded-full blur-[150px] transition-colors duration-300"
        style={{ backgroundColor: 'var(--glow-secondary)' }}
      />

      {/* Top Navigation */}
      <header className="sticky top-0 z-40 border-b border-white/[0.06] bg-[var(--bg-header)] backdrop-blur-xl transition-colors duration-200">
        <ReadingProgressBar />
        <div className="mx-auto flex max-w-6xl items-center justify-between px-6 py-4">
          <a
            href="#topo"
            onClick={() => setActiveSection(null)}
            className="group flex shrink-0 items-center gap-3 whitespace-nowrap"
          >
            <span className="flex h-9 w-9 shrink-0 items-center justify-center rounded-xl border border-white/15 bg-white/[0.04] font-mono text-sm font-semibold text-cyan-300 transition group-hover:border-cyan-400/50">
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

          <NavbarSectionLinks
            items={NAV_SECTIONS}
            activeId={activeSection}
            onSelect={setActiveSection}
          />

          <div className="flex shrink-0 items-center gap-2">
            <CommandPaletteTrigger onClick={openCommandPalette} />
            <ThemeSwitcher theme={theme} onChange={setTheme} />
            <a
              href="https://github.com/GabrielPedrosa07"
              target="_blank"
              rel="noreferrer"
              className="inline-flex shrink-0 items-center gap-2 whitespace-nowrap rounded-full border border-white/12 bg-white/[0.04] px-3.5 py-2 text-xs font-medium text-slate-200 transition hover:border-white/25 hover:bg-white/[0.08]"
            >
              <Github className="h-3.5 w-3.5" />
              GitHub
            </a>
          </div>
        </div>
      </header>

      <main id="topo" tabIndex={-1} className="relative z-10 mx-auto max-w-6xl px-6 focus:outline-none">
        {/* Hero Section */}
        <section className="grid items-center gap-10 pb-14 pt-10 lg:grid-cols-12 lg:pt-14">
          <div className="lg:col-span-6">
            <div className="inline-flex items-center gap-2 rounded-full border border-cyan-400/25 bg-cyan-400/10 px-3.5 py-1.5 font-mono text-xs text-cyan-200">
              <span className="h-2 w-2 rounded-full bg-cyan-400 motion-safe:animate-pulse" />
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
            <div
              onMouseEnter={() => setIsHeroPaused(true)}
              onMouseLeave={() => setIsHeroPaused(false)}
              onFocusCapture={() => setIsHeroPaused(true)}
              onBlurCapture={() => setIsHeroPaused(false)}
              className="glass-panel overflow-hidden rounded-3xl p-3"
            >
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

              <div className="relative mt-3 aspect-[16/9] overflow-hidden rounded-2xl bg-[var(--bg-stage)]">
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
                <div
                  className="pointer-events-none absolute inset-x-0 bottom-0 h-14"
                  style={{ background: 'linear-gradient(to top, var(--bg-base), transparent)' }}
                />
              </div>

              <div className="mt-3 grid grid-cols-3 gap-2">
                {heroSlides.map((slide, index) => {
                  const active = index === heroShowcaseIndex
                  return (
                    <button
                      key={slide.label}
                      type="button"
                      aria-pressed={active}
                      onClick={() => setHeroShowcaseIndex(index)}
                      className={`rounded-xl border px-3 py-2 text-left transition focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-cyan-400/70 ${
                        active
                          ? 'border-cyan-400/45 bg-cyan-400/10 text-white'
                          : 'border-white/[0.07] bg-white/[0.02] text-slate-300 hover:border-white/15 hover:text-white'
                      }`}
                    >
                      <span className="block truncate text-xs font-semibold">{slide.label}</span>
                      <span className="mt-0.5 block truncate font-mono text-[10px] text-slate-400">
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
        <ScrollReveal>
          <section id="projetos" className="scroll-mt-24 py-16">
          <div className="flex flex-col justify-between gap-6 lg:flex-row lg:items-end">
            <div className="max-w-lg">
              <span className="font-mono text-xs uppercase tracking-[0.18em] text-cyan-300">
                01 · Vitrine de Projetos
              </span>
              <h2 className="mt-2 text-3xl font-bold tracking-tight text-white sm:text-4xl">
                Projetos, interfaces e laboratórios reais
              </h2>
            </div>

            <CategoryPills
              selected={selectedCategory}
              onSelect={setSelectedCategory}
              ariaLabel="Filtrar projetos por categoria"
            />
          </div>

          <div className="mt-6 flex flex-col gap-3 rounded-2xl border border-white/[0.07] bg-[var(--bg-input)] px-4 py-3 sm:flex-row sm:items-center sm:justify-between">
            <StackTagStrip
              selectedTech={selectedTech}
              onToggleTech={toggleTech}
              onClearTech={clearTech}
              ariaLabel="Destacar projetos e entregas por tecnologia"
            />
            {selectedTech && (
              <div className="flex shrink-0 items-center gap-3 font-mono text-[11px] text-cyan-200">
                <span className="tabular-nums">
                  {matchingTechProjectsCount}{' '}
                  {matchingTechProjectsCount === 1 ? 'projeto' : 'projetos'} · {matchingTechEntriesCount}{' '}
                  {matchingTechEntriesCount === 1 ? 'registro' : 'registros'}
                </span>
                <button
                  type="button"
                  onClick={() => navigateToSection('diario')}
                  className="inline-flex items-center gap-1 rounded-full border border-cyan-400/35 bg-cyan-400/10 px-2.5 py-1 text-cyan-200 transition hover:border-cyan-300/60 hover:text-white"
                >
                  Ver no Diário
                  <ArrowUpRight className="h-3 w-3" aria-hidden="true" />
                </button>
              </div>
            )}
          </div>

          <div className="mt-8 grid gap-6 md:grid-cols-2">
            {filteredProjects.map((project) => {
              const accent = ACCENT_STYLES[project.accent]
              const isTechMatch = projectMatchesTech(project, selectedTech)
              const hasTechFilter = selectedTech !== null
              return (
                <article
                  key={project.id}
                  role="button"
                  tabIndex={0}
                  aria-label={`Abrir detalhes de ${project.title}`}
                  onClick={() => openProjectModal(project)}
                  onKeyDown={(event) => {
                    if (
                      (event.key === 'Enter' || event.key === ' ') &&
                      event.target === event.currentTarget
                    ) {
                      event.preventDefault()
                      openProjectModal(project)
                    }
                  }}
                  className={`glass-panel group cursor-pointer overflow-hidden rounded-3xl p-5 transition duration-300 hover:-translate-y-1 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-cyan-400/60 ${accent.ring} ${
                    hasTechFilter
                      ? isTechMatch
                        ? 'border-cyan-400/50 ring-1 ring-cyan-400/30 shadow-[0_0_32px_rgba(34,211,238,0.12)]'
                        : 'opacity-45 hover:opacity-85'
                      : ''
                  }`}
                >
                  <div className="relative aspect-[16/9] overflow-hidden rounded-2xl border border-white/[0.07] bg-[var(--bg-stage)]">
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
                      <span className="absolute bottom-3 right-3 rounded-full border border-white/15 bg-[var(--bg-header)] px-2.5 py-1 font-mono text-[11px] text-slate-200 backdrop-blur-md">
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
                      {project.stack.slice(0, 5).map((tech) => {
                        const isSelectedTech = selectedTech?.toLowerCase() === tech.toLowerCase()
                        return (
                          <button
                            key={tech}
                            type="button"
                            aria-pressed={isSelectedTech}
                            title={`Filtrar projetos e diário por ${tech}`}
                            onClick={(event) => {
                              event.stopPropagation()
                              toggleTech(tech)
                            }}
                            className={`rounded-lg border px-2.5 py-1 font-mono text-[11px] transition focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-cyan-400/70 ${
                              isSelectedTech
                                ? 'border-cyan-400/75 bg-cyan-400/15 text-cyan-200'
                                : 'border-white/[0.08] bg-white/[0.03] text-slate-300 hover:border-cyan-400/40 hover:bg-white/[0.07] hover:text-white'
                            }`}
                          >
                            {tech}
                          </button>
                        )
                      })}
                    </div>
                  </div>
                </article>
              )
            })}
          </div>
        </section>
        </ScrollReveal>

        {/* Auto-Documented Devlog Section */}
        <ScrollReveal>
          <DevlogSection
            entries={DEVLOG_ENTRIES}
            projects={PORTFOLIO_PROJECTS}
            selectedTech={selectedTech}
            onToggleTech={toggleTech}
            onClearTech={clearTech}
          />
        </ScrollReveal>

        {/* Interactive Architecture Comparison */}
        <ScrollReveal>
          <ArchitectureSection layers={ARCHITECTURE_LAYERS} onSelectProject={openProjectById} />
        </ScrollReveal>

        {/* Craft Pillars / Stack Section */}
        <ScrollReveal>
          <section id="stack" className="scroll-mt-24 py-16">
          <div>
            <span className="font-mono text-xs uppercase tracking-[0.18em] text-emerald-300">
              04 · Stack &amp; Foco Técnico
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
        </ScrollReveal>

        {/* Dynamic Metrics & Activity Timeline */}
        <ScrollReveal>
          <MetricsSection
            projects={PORTFOLIO_PROJECTS}
            entries={DEVLOG_ENTRIES}
            onSelectProject={openProjectById}
            onJumpToDevlog={() => navigateToSection('diario')}
          />
        </ScrollReveal>
      </main>

      {/* Footer */}
      <footer className="relative z-10 mt-10 border-t border-white/[0.07] bg-[var(--bg-footer)] transition-colors duration-200">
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
      <ProjectModal
        project={activeProject}
        selectedTech={selectedTech}
        onSelectTech={(tech) => setSelectedTech(tech)}
        onClose={() => setActiveProject(null)}
      />

      {/* Quick Command Palette (Ctrl+K) */}
      <CommandPalette
        open={isCommandPaletteOpen}
        onClose={() => setIsCommandPaletteOpen(false)}
        projects={PORTFOLIO_PROJECTS}
        sections={NAV_SECTIONS}
        theme={theme}
        githubUrl="https://github.com/GabrielPedrosa07"
        onSelectProject={openProjectModal}
        onNavigateSection={navigateToSection}
        onToggleTheme={toggleTheme}
      />
    </div>
    </MotionConfig>
  )
}
