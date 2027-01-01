import { useMemo, useState } from 'react'
import { AnimatePresence, motion } from 'framer-motion'
import { ExternalLink, RotateCcw, Search, X } from 'lucide-react'
import type { DevlogEntry, PortfolioProject, ProjectCategory } from '../data/portfolioData'
import { entryMatchesTech } from '../utils/techFilter'
import { CATEGORIES, CATEGORY_ACCENTS, CategoryPills } from './CategoryPills'
import { StackTagStrip } from './StackTagStrip'

interface DevlogSectionProps {
  entries: DevlogEntry[]
  projects: PortfolioProject[]
  selectedTech: string | null
  onToggleTech: (tech: string) => void
  onClearTech: () => void
}

/**
 * Interactive development log with instant search, category filter pills,
 * synchronized stack tag filter, and dynamic counter.
 */
export function DevlogSection({
  entries,
  projects,
  selectedTech,
  onToggleTech,
  onClearTech,
}: DevlogSectionProps) {
  const [query, setQuery] = useState('')
  const [selectedCategory, setSelectedCategory] = useState<'Todos' | ProjectCategory>('Todos')

  const normalizedQuery = query.trim().toLowerCase()

  const searchMatchedEntries = useMemo(() => {
    return entries.filter((entry) => {
      if (!entryMatchesTech(entry, selectedTech, projects)) return false
      if (!normalizedQuery) return true
      const haystack = `${entry.date} ${entry.project} ${entry.category} ${entry.title} ${entry.summary}`.toLowerCase()
      return haystack.includes(normalizedQuery)
    })
  }, [entries, projects, selectedTech, normalizedQuery])

  const categoryCounts = useMemo(() => {
    const counts: Partial<Record<'Todos' | ProjectCategory, number>> = {
      Todos: searchMatchedEntries.length,
    }
    for (const category of CATEGORIES) {
      if (category === 'Todos') continue
      counts[category] = searchMatchedEntries.filter((entry) => entry.category === category).length
    }
    return counts
  }, [searchMatchedEntries])

  const filteredEntries = useMemo(() => {
    if (selectedCategory === 'Todos') return searchMatchedEntries
    return searchMatchedEntries.filter((entry) => entry.category === selectedCategory)
  }, [searchMatchedEntries, selectedCategory])

  const hasActiveFilter =
    normalizedQuery.length > 0 || selectedCategory !== 'Todos' || selectedTech !== null

  const resetFilters = () => {
    setQuery('')
    setSelectedCategory('Todos')
    onClearTech()
  }

  return (
    <section id="diario" className="scroll-mt-24 py-16">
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

      {/* Instant Search + Category Filter Bar */}
      <div className="glass-panel mt-8 rounded-2xl p-4 sm:p-5">
        <div className="flex flex-col gap-4 lg:flex-row lg:items-center lg:justify-between">
          <div className="relative flex-1 lg:max-w-md">
            <Search className="pointer-events-none absolute left-3.5 top-1/2 h-4 w-4 -translate-y-1/2 text-slate-400" />
            <input
              type="text"
              inputMode="search"
              value={query}
              onChange={(event) => setQuery(event.target.value)}
              placeholder="Buscar por projeto, tema, data ou stack..."
              aria-label="Buscar registros no diário de evolução"
              className="w-full rounded-xl border border-white/12 bg-[var(--bg-input)] py-2.5 pl-10 pr-10 text-sm text-white placeholder:text-slate-400 transition focus:border-cyan-400/50 focus:outline-none focus:ring-2 focus:ring-cyan-400/20"
            />
            {query && (
              <button
                type="button"
                onClick={() => setQuery('')}
                aria-label="Limpar busca"
                className="absolute right-2.5 top-1/2 flex h-6 w-6 -translate-y-1/2 items-center justify-center rounded-full text-slate-400 transition hover:bg-white/10 hover:text-white"
              >
                <X className="h-3.5 w-3.5" />
              </button>
            )}
          </div>

          <div className="flex flex-wrap items-center justify-between gap-3">
            <CategoryPills
              selected={selectedCategory}
              onSelect={setSelectedCategory}
              counts={categoryCounts}
              ariaLabel="Filtrar diário por categoria"
            />
          </div>
        </div>

        <div className="mt-3.5 border-t border-white/[0.06] pt-3">
          <StackTagStrip
            selectedTech={selectedTech}
            onToggleTech={onToggleTech}
            ariaLabel="Filtrar diário por tecnologia"
          />
        </div>

        <div className="mt-3.5 flex flex-wrap items-center justify-between gap-2 border-t border-white/[0.06] pt-3 text-xs">
          <span className="font-mono text-slate-400 tabular-nums" aria-live="polite">
            Exibindo <span className="font-semibold text-white">{filteredEntries.length}</span> de{' '}
            <span className="text-slate-300">{entries.length}</span> registros
            {selectedCategory !== 'Todos' ? ` em ${selectedCategory}` : ''}
            {selectedTech ? ` com ${selectedTech}` : ''}
            {normalizedQuery ? ` para "${query.trim()}"` : ''}
          </span>

          {hasActiveFilter && (
            <button
              type="button"
              onClick={resetFilters}
              className="inline-flex items-center gap-1.5 font-mono text-xs text-cyan-300 transition hover:text-cyan-200"
            >
              <RotateCcw className="h-3 w-3" />
              Limpar filtros
            </button>
          )}
        </div>
      </div>

      {/* Devlog Entries List */}
      <div className="mt-6 space-y-4">
        <AnimatePresence mode="popLayout" initial={false}>
          {filteredEntries.length > 0 ? (
            filteredEntries.map((entry) => {
              const accent = CATEGORY_ACCENTS[entry.category]
              return (
                <motion.article
                  key={`${entry.date}-${entry.title}`}
                  layout
                  initial={{ opacity: 0, y: 8 }}
                  animate={{ opacity: 1, y: 0 }}
                  exit={{ opacity: 0, y: -6 }}
                  transition={{ duration: 0.2 }}
                  className="glass-panel flex flex-col justify-between gap-4 rounded-2xl p-5 transition hover:-translate-y-0.5 md:flex-row md:items-center"
                >
                  <div className="space-y-1.5">
                    <div className="flex flex-wrap items-center gap-2.5 font-mono text-xs">
                      <span className="text-cyan-300">{entry.date}</span>
                      <span className="text-slate-500" aria-hidden="true">•</span>
                      <span className="rounded-md border border-white/10 bg-white/[0.04] px-2 py-0.5 text-slate-200">
                        {entry.project}
                      </span>
                      <span className={`inline-flex items-center gap-1.5 ${accent.text}`}>
                        <span className={`h-1.5 w-1.5 rounded-full ${accent.dot}`} aria-hidden="true" />
                        {entry.category}
                      </span>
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
                </motion.article>
              )
            })
          ) : (
            <motion.div
              key="devlog-empty"
              initial={{ opacity: 0, y: 8 }}
              animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0 }}
              transition={{ duration: 0.2 }}
              className="glass-panel flex flex-col items-center justify-center rounded-3xl px-6 py-12 text-center"
            >
              <div className="flex h-12 w-12 items-center justify-center rounded-2xl border border-white/12 bg-white/[0.04] text-slate-300">
                <Search className="h-5 w-5" />
              </div>
              <h3 className="mt-4 text-lg font-semibold text-white">
                Nenhum registro encontrado
              </h3>
              <p className="mt-1.5 max-w-md text-sm text-slate-400">
                Não encontramos entregas para{' '}
                {normalizedQuery ? (
                  <span className="font-mono text-slate-200">"{query.trim()}"</span>
                ) : (
                  'essa combinação'
                )}
                {selectedCategory !== 'Todos' ? ` na categoria ${selectedCategory}` : ''}
                {selectedTech ? ` com tecnologia ${selectedTech}` : ''}.
              </p>
              <button
                type="button"
                onClick={resetFilters}
                className="mt-5 inline-flex items-center gap-2 rounded-full border border-white/15 bg-white/[0.05] px-5 py-2 text-xs font-medium text-white transition hover:border-cyan-400/45 hover:bg-white/[0.09]"
              >
                <RotateCcw className="h-3.5 w-3.5" />
                Restaurar todos os registros
              </button>
            </motion.div>
          )}
        </AnimatePresence>
      </div>
    </section>
  )
}
