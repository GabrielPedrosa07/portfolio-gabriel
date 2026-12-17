import type { ProjectCategory } from '../data/portfolioData'

export const CATEGORIES: Array<'Todos' | ProjectCategory> = [
  'Todos',
  'Full-Stack',
  'Desktop & IA',
  'APIs & Automação',
  'Design & Notas',
]

export const CATEGORY_ACCENTS: Record<ProjectCategory, { dot: string; text: string }> = {
  'Full-Stack': { dot: 'bg-rose-400', text: 'text-rose-300' },
  'Desktop & IA': { dot: 'bg-cyan-400', text: 'text-cyan-300' },
  'APIs & Automação': { dot: 'bg-emerald-400', text: 'text-emerald-300' },
  'Design & Notas': { dot: 'bg-violet-400', text: 'text-violet-300' },
}

interface CategoryPillsProps {
  selected: 'Todos' | ProjectCategory
  onSelect: (category: 'Todos' | ProjectCategory) => void
  counts?: Partial<Record<'Todos' | ProjectCategory, number>>
  ariaLabel?: string
}

/**
 * Shared category filter pill bar for projects and devlog sections.
 */
export function CategoryPills({
  selected,
  onSelect,
  counts,
  ariaLabel = 'Filtrar por categoria',
}: CategoryPillsProps) {
  return (
    <div className="flex flex-wrap gap-2" role="group" aria-label={ariaLabel}>
      {CATEGORIES.map((category) => {
        const active = selected === category
        const count = counts?.[category]
        return (
          <button
            key={category}
            type="button"
            aria-pressed={active}
            onClick={() => onSelect(category)}
            className={`inline-flex items-center gap-1.5 whitespace-nowrap rounded-full border px-3 py-1.5 text-xs font-medium transition ${
              active
                ? 'border-white bg-white text-slate-950 shadow-sm'
                : 'border-white/12 bg-white/[0.03] text-slate-300 hover:border-white/25 hover:text-white'
            }`}
          >
            {category !== 'Todos' && (
              <span
                className={`h-1.5 w-1.5 rounded-full ${
                  active ? 'bg-slate-950' : CATEGORY_ACCENTS[category].dot
                }`}
              />
            )}
            <span>{category}</span>
            {typeof count === 'number' && (
              <span
                className={`font-mono text-[10px] tabular-nums ${
                  active ? 'text-slate-700' : 'text-slate-400'
                }`}
              >
                {count}
              </span>
            )}
          </button>
        )
      })}
    </div>
  )
}
