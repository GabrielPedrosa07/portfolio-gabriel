import { useMemo } from 'react'
import { motion, useReducedMotion } from 'framer-motion'
import {
  Activity,
  ArrowUpRight,
  CalendarClock,
  Cpu,
  FolderGit2,
  GitCommitHorizontal,
  Layers3,
} from 'lucide-react'
import type { DevlogEntry, PortfolioProject, ProjectCategory } from '../data/portfolioData'
import { CATEGORIES, CATEGORY_ACCENTS } from './CategoryPills'

interface MetricsSectionProps {
  projects: PortfolioProject[]
  entries: DevlogEntry[]
  onSelectProject: (projectId: string) => void
  onJumpToDevlog: () => void
}

interface CategoryStat {
  category: ProjectCategory
  entryCount: number
  projectCount: number
  sharePercent: number
}

interface TechUsageStat {
  tech: string
  projectCount: number
  entryCount: number
  primaryProjectId: string
  accent: PortfolioProject['accent']
}

interface DailyCadencePoint {
  date: string
  shortDate: string
  count: number
  isLatest: boolean
}

const CATEGORY_BAR_COLORS: Record<ProjectCategory, string> = {
  'Full-Stack': 'bg-rose-400',
  'Desktop & IA': 'bg-cyan-400',
  'APIs & Automação': 'bg-emerald-400',
  'Design & Notas': 'bg-violet-400',
}

const TECH_DOT_COLORS: Record<PortfolioProject['accent'], string> = {
  red: 'bg-rose-400',
  cyan: 'bg-cyan-400',
  emerald: 'bg-emerald-400',
  violet: 'bg-violet-400',
}

function formatDateBr(isoDate: string): string {
  const parts = isoDate.split('-')
  if (parts.length !== 3) return isoDate
  return `${parts[2]}/${parts[1]}/${parts[0]}`
}

function formatShortDateBr(isoDate: string): string {
  const parts = isoDate.split('-')
  if (parts.length !== 3) return isoDate
  return `${parts[2]}/${parts[1]}`
}

/**
 * Dynamically derives portfolio KPIs, category distribution, top technologies,
 * daily delivery cadence, and recent activity timeline from portfolioData.ts.
 */
export function MetricsSection({
  projects,
  entries,
  onSelectProject,
  onJumpToDevlog,
}: MetricsSectionProps) {
  const prefersReducedMotion = useReducedMotion()
  const {
    totalScreenshots,
    activeDaysCount,
    latestEntry,
    categoryStats,
    topTechnologies,
    dailyCadence,
    maxDailyCount,
    recentEntries,
  } = useMemo(() => {
    const screenshotsTotal = projects.reduce((sum, project) => sum + project.screenshots.length, 0)
    const uniqueDates = Array.from(new Set(entries.map((entry) => entry.date))).sort()
    const totalEntries = Math.max(entries.length, 1)

    const categories: CategoryStat[] = CATEGORIES.filter(
      (cat): cat is ProjectCategory => cat !== 'Todos',
    ).map((category) => {
      const entryCount = entries.filter((entry) => entry.category === category).length
      const projectCount = projects.filter((project) => project.category === category).length
      return {
        category,
        entryCount,
        projectCount,
        sharePercent: Math.round((entryCount / totalEntries) * 100),
      }
    })

    const techMap = new Map<
      string,
      {
        projectIds: Set<string>
        categories: Set<ProjectCategory>
        primaryProjectId: string
        accent: PortfolioProject['accent']
      }
    >()

    for (const project of projects) {
      for (const tech of project.stack) {
        const existing = techMap.get(tech)
        if (existing) {
          existing.projectIds.add(project.id)
          existing.categories.add(project.category)
        } else {
          techMap.set(tech, {
            projectIds: new Set([project.id]),
            categories: new Set([project.category]),
            primaryProjectId: project.id,
            accent: project.accent,
          })
        }
      }
    }

    const techStats: TechUsageStat[] = Array.from(techMap.entries())
      .map(([tech, info]) => {
        const keyword = tech.split(' ')[0].toLowerCase()
        const entryCount = entries.filter((entry) => {
          const inCategory = info.categories.has(entry.category)
          const text = `${entry.title} ${entry.summary}`.toLowerCase()
          const mentionsKeyword = keyword.length >= 3 && text.includes(keyword)
          return inCategory || mentionsKeyword
        }).length

        return {
          tech,
          projectCount: info.projectIds.size,
          entryCount,
          primaryProjectId: info.primaryProjectId,
          accent: info.accent,
        }
      })
      .sort((a, b) => b.entryCount - a.entryCount || b.projectCount - a.projectCount)
      .slice(0, 8)

    const latestDate = entries[0]?.date ?? ''
    const cadenceMap = new Map<string, number>()
    for (const entry of entries) {
      cadenceMap.set(entry.date, (cadenceMap.get(entry.date) ?? 0) + 1)
    }

    const cadencePoints: DailyCadencePoint[] = uniqueDates.map((date) => ({
      date,
      shortDate: formatShortDateBr(date),
      count: cadenceMap.get(date) ?? 0,
      isLatest: date === latestDate,
    }))

    const peakDaily = Math.max(1, ...cadencePoints.map((point) => point.count))

    return {
      totalScreenshots: screenshotsTotal,
      activeDaysCount: uniqueDates.length,
      latestEntry: entries[0] ?? null,
      categoryStats: categories,
      topTechnologies: techStats,
      dailyCadence: cadencePoints,
      maxDailyCount: peakDaily,
      recentEntries: entries.slice(0, 5),
    }
  }, [projects, entries])

  const maxTechEntries = Math.max(1, ...topTechnologies.map((item) => item.entryCount))

  return (
    <section id="metricas" className="scroll-mt-24 py-16">
      <div className="flex flex-col justify-between gap-4 md:flex-row md:items-end">
        <div>
          <span className="font-mono text-xs uppercase tracking-[0.18em] text-cyan-300">
            05 · Métricas &amp; Atividade
          </span>
          <h2 className="mt-2 text-3xl font-bold tracking-tight text-white sm:text-4xl">
            Pulso do laboratório e linha do tempo
          </h2>
        </div>
        <p className="max-w-md text-sm text-slate-400">
          Indicadores calculados automaticamente a partir dos projetos, capturas e registros do diário
          técnico.
        </p>
      </div>

      {/* Top KPI Bento Strip */}
      <div className="mt-8 grid gap-4 sm:grid-cols-2 lg:grid-cols-4">
        <div className="glass-panel rounded-2xl p-5">
          <div className="flex items-center justify-between text-slate-400">
            <span className="font-mono text-[11px] uppercase tracking-wider">Projetos Ativos</span>
            <FolderGit2 className="h-4 w-4 text-rose-300" />
          </div>
          <div className="mt-3 font-display text-3xl font-bold text-white tabular-nums">
            {projects.length}
          </div>
          <p className="mt-1 text-xs text-slate-400">
            {totalScreenshots} telas documentadas em vitrine
          </p>
        </div>

        <div className="glass-panel rounded-2xl p-5">
          <div className="flex items-center justify-between text-slate-400">
            <span className="font-mono text-[11px] uppercase tracking-wider">Entregas Totais</span>
            <GitCommitHorizontal className="h-4 w-4 text-cyan-300" />
          </div>
          <div className="mt-3 font-display text-3xl font-bold text-white tabular-nums">
            {entries.length}
          </div>
          <p className="mt-1 text-xs text-slate-400">
            Distribuídas em {activeDaysCount} dias de registro
          </p>
        </div>

        <div className="glass-panel rounded-2xl p-5">
          <div className="flex items-center justify-between text-slate-400">
            <span className="font-mono text-[11px] uppercase tracking-wider">Frentes Estudadas</span>
            <Layers3 className="h-4 w-4 text-emerald-300" />
          </div>
          <div className="mt-3 font-display text-3xl font-bold text-white tabular-nums">
            {categoryStats.length}
          </div>
          <p className="mt-1 text-xs text-slate-400">
            Web, Desktop/IA, APIs e Design Lab
          </p>
        </div>

        <div className="glass-panel rounded-2xl p-5">
          <div className="flex items-center justify-between text-slate-400">
            <span className="font-mono text-[11px] uppercase tracking-wider">Última Atualização</span>
            <CalendarClock className="h-4 w-4 text-violet-300" />
          </div>
          <div className="mt-3 font-display text-2xl font-bold text-white tabular-nums sm:text-3xl">
            {latestEntry ? formatDateBr(latestEntry.date) : '—'}
          </div>
          <p className="mt-1 truncate text-xs text-slate-400">
            {latestEntry ? latestEntry.project : 'Sem registros'}
          </p>
        </div>
      </div>

      {/* Main Bento Grid */}
      <div className="mt-6 grid gap-6 lg:grid-cols-12">
        {/* Left Column: Category Distribution + Top Technologies */}
        <div className="flex flex-col gap-6 lg:col-span-5">
          <div className="glass-panel rounded-3xl p-6">
            <div className="flex items-center justify-between">
              <h3 className="text-lg font-bold text-white">Categorias estudadas</h3>
              <span className="font-mono text-[11px] text-slate-400">por entregas</span>
            </div>

            <div className="mt-5 space-y-4">
              {categoryStats.map((stat) => {
                const accent = CATEGORY_ACCENTS[stat.category]
                return (
                  <div key={stat.category}>
                    <div className="flex items-center justify-between text-xs">
                      <span className="inline-flex items-center gap-2 font-medium text-slate-200">
                        <span className={`h-2 w-2 rounded-full ${accent.dot}`} />
                        {stat.category}
                      </span>
                      <span className="font-mono text-slate-400 tabular-nums">
                        <span className="font-semibold text-white">{stat.entryCount}</span>{' '}
                        {stat.entryCount === 1 ? 'entrega' : 'entregas'} · {stat.sharePercent}%
                      </span>
                    </div>
                    <div className="mt-2 h-2 overflow-hidden rounded-full bg-white/[0.06]">
                      <motion.div
                        initial={prefersReducedMotion ? false : { width: 0 }}
                        whileInView={{ width: `${Math.max(stat.sharePercent, 6)}%` }}
                        viewport={{ once: true, amount: 0.4 }}
                        transition={{ duration: 0.45, ease: [0.22, 1, 0.36, 1] }}
                        className={`h-full rounded-full ${CATEGORY_BAR_COLORS[stat.category]}`}
                      />
                    </div>
                  </div>
                )
              })}
            </div>
          </div>

          <div className="glass-panel flex-1 rounded-3xl p-6">
            <div className="flex items-center justify-between">
              <div className="flex items-center gap-2">
                <Cpu className="h-4 w-4 text-cyan-300" />
                <h3 className="text-lg font-bold text-white">Tecnologias mais presentes</h3>
              </div>
              <span className="font-mono text-[11px] text-slate-400">top {topTechnologies.length}</span>
            </div>
            <p className="mt-1 text-xs text-slate-400">
              Clique em uma tecnologia para abrir o estudo de caso relacionado.
            </p>

            <div className="mt-4 grid grid-cols-1 gap-2.5 sm:grid-cols-2">
              {topTechnologies.map((item) => {
                const barWidth = Math.round((item.entryCount / maxTechEntries) * 100)
                return (
                  <button
                    key={item.tech}
                    type="button"
                    onClick={() => onSelectProject(item.primaryProjectId)}
                    className="group relative overflow-hidden rounded-2xl border border-white/[0.08] bg-[var(--bg-input)] p-3 text-left transition hover:border-cyan-400/40 hover:bg-white/[0.05] focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-cyan-400/60"
                  >
                    <div className="flex items-center justify-between gap-2">
                      <span className="inline-flex items-center gap-2 truncate font-mono text-xs font-semibold text-white">
                        <span className={`h-1.5 w-1.5 shrink-0 rounded-full ${TECH_DOT_COLORS[item.accent]}`} />
                        <span className="truncate">{item.tech}</span>
                      </span>
                      <span className="shrink-0 font-mono text-[10px] text-slate-400 tabular-nums">
                        {item.entryCount}x
                      </span>
                    </div>
                    <div className="mt-2 h-1 overflow-hidden rounded-full bg-white/[0.06]">
                      <div
                        style={{ width: `${Math.max(barWidth, 14)}%` }}
                        className={`h-full rounded-full opacity-80 transition-opacity group-hover:opacity-100 ${TECH_DOT_COLORS[item.accent]}`}
                      />
                    </div>
                  </button>
                )
              })}
            </div>
          </div>
        </div>

        {/* Right Column: Cadence Chart + Recent Timeline */}
        <div className="glass-panel flex flex-col justify-between rounded-3xl p-6 lg:col-span-7">
          <div>
            <div className="flex flex-wrap items-center justify-between gap-2">
              <div className="flex items-center gap-2">
                <Activity className="h-4 w-4 text-emerald-300" />
                <h3 className="text-lg font-bold text-white">Linha do tempo recente</h3>
              </div>
              <span className="rounded-full border border-emerald-400/25 bg-emerald-400/10 px-2.5 py-0.5 font-mono text-[11px] text-emerald-200">
                {activeDaysCount} dias com entregas
              </span>
            </div>

            {/* Mini Daily Activity Cadence Strip */}
            <div className="mt-4 rounded-2xl border border-white/[0.07] bg-[var(--bg-input)] p-4">
              <div className="flex items-center justify-between text-[11px] font-mono text-slate-400">
                <span>Cadência por data</span>
                <span className="tabular-nums">pico: {maxDailyCount} entregas/dia</span>
              </div>
              <div
                className="mt-3 grid items-end gap-2"
                style={{ gridTemplateColumns: `repeat(${Math.max(dailyCadence.length, 1)}, minmax(0, 1fr))` }}
              >
                {dailyCadence.map((point) => {
                  const heightPercent = Math.round((point.count / maxDailyCount) * 100)
                  return (
                    <div
                      key={point.date}
                      className="flex flex-col items-center gap-1.5"
                      title={`${formatDateBr(point.date)}: ${point.count} ${
                        point.count === 1 ? 'entrega' : 'entregas'
                      }`}
                    >
                      <span className="font-mono text-[10px] text-slate-400 tabular-nums">
                        {point.count}
                      </span>
                      <div className="flex h-12 w-full items-end rounded-lg bg-white/[0.03] p-0.5">
                        <div
                          style={{ height: `${Math.max(heightPercent, 22)}%` }}
                          className={`w-full rounded-md transition-all ${
                            point.isLatest
                              ? 'bg-gradient-to-t from-cyan-500 to-sky-300 shadow-[0_0_12px_rgba(34,211,238,0.4)]'
                              : 'bg-white/25 hover:bg-cyan-400/70'
                          }`}
                        />
                      </div>
                      <span
                        className={`font-mono text-[10px] tabular-nums ${
                          point.isLatest ? 'font-semibold text-cyan-300' : 'text-slate-400'
                        }`}
                      >
                        {point.shortDate}
                      </span>
                    </div>
                  )
                })}
              </div>
            </div>

            {/* Vertical Activity Timeline */}
            <ol className="relative mt-6 space-y-4 border-l border-white/10 pl-5">
              {recentEntries.map((entry, idx) => {
                const accent = CATEGORY_ACCENTS[entry.category]
                return (
                  <li key={`${entry.date}-${entry.title}`} className="relative">
                    <span
                      className={`absolute -left-[25px] top-1.5 h-2.5 w-2.5 rounded-full ring-4 ring-[var(--bg-base)] ${
                        idx === 0 ? 'bg-cyan-400 shadow-[0_0_10px_rgba(34,211,238,0.75)]' : accent.dot
                      }`}
                    />
                    <div className="flex flex-col justify-between gap-2 rounded-2xl border border-white/[0.07] bg-white/[0.02] p-3.5 transition hover:border-white/15 hover:bg-white/[0.04] sm:flex-row sm:items-center">
                      <div className="min-w-0">
                        <div className="flex flex-wrap items-center gap-2 font-mono text-[11px]">
                          <span className="text-cyan-300 tabular-nums">{formatDateBr(entry.date)}</span>
                          <span className="text-slate-500" aria-hidden="true">•</span>
                          <span className="text-slate-300">{entry.project}</span>
                          <span className={`hidden sm:inline ${accent.text}`}>· {entry.category}</span>
                        </div>
                        <p className="mt-1 truncate text-sm font-semibold text-white">{entry.title}</p>
                      </div>
                      <a
                        href={entry.linkUrl}
                        target="_blank"
                        rel="noreferrer"
                        className="inline-flex shrink-0 items-center gap-1 self-start rounded-full border border-white/12 bg-white/[0.04] px-3 py-1.5 text-[11px] font-medium text-slate-200 transition hover:border-cyan-400/45 hover:text-white sm:self-center"
                      >
                        {entry.linkLabel}
                        <ArrowUpRight className="h-3 w-3" />
                      </a>
                    </div>
                  </li>
                )
              })}
            </ol>
          </div>

          <div className="mt-5 flex flex-wrap items-center justify-between gap-3 border-t border-white/[0.07] pt-4 text-xs">
            <span className="font-mono text-slate-400">
              Exibindo as {recentEntries.length} atualizações mais recentes
            </span>
            <button
              type="button"
              onClick={onJumpToDevlog}
              className="inline-flex items-center gap-1.5 font-medium text-cyan-300 transition hover:text-cyan-200 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-cyan-400/60"
            >
              Explorar todas no Diário Dev
              <ArrowUpRight className="h-3.5 w-3.5" />
            </button>
          </div>
        </div>
      </div>
    </section>
  )
}
