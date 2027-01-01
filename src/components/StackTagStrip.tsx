import { Code2, X } from 'lucide-react'
import { FEATURED_STACK_TAGS } from '../utils/techFilter'

interface StackTagStripProps {
  selectedTech: string | null
  onToggleTech: (tech: string) => void
  onClearTech?: () => void
  tags?: readonly string[]
  label?: string
  ariaLabel?: string
}

/**
 * Shared clickable technology badge bar used to highlight matching projects
 * and synchronize stack filtering with the Devlog section.
 */
export function StackTagStrip({
  selectedTech,
  onToggleTech,
  onClearTech,
  tags = FEATURED_STACK_TAGS,
  label = 'Stack:',
  ariaLabel = 'Filtrar por tecnologia',
}: StackTagStripProps) {
  const visibleTags =
    selectedTech && !tags.some((tag) => tag.toLowerCase() === selectedTech.toLowerCase())
      ? [selectedTech, ...tags]
      : tags

  return (
    <div className="flex flex-wrap items-center gap-2" role="group" aria-label={ariaLabel}>
      <span className="inline-flex items-center gap-1.5 font-mono text-[11px] text-slate-400">
        <Code2 className="h-3.5 w-3.5 text-cyan-300" aria-hidden="true" />
        {label}
      </span>

      {visibleTags.map((tag) => {
        const active = selectedTech?.toLowerCase() === tag.toLowerCase()
        return (
          <button
            key={tag}
            type="button"
            aria-pressed={active}
            onClick={() => onToggleTech(tag)}
            className={`inline-flex items-center gap-1.5 whitespace-nowrap rounded-lg border px-2.5 py-1 font-mono text-[11px] transition focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-cyan-400/70 ${
              active
                ? 'border-cyan-400/75 bg-cyan-400/15 text-cyan-200 shadow-[0_0_16px_rgba(34,211,238,0.14)]'
                : 'border-white/10 bg-white/[0.03] text-slate-300 hover:border-cyan-400/35 hover:bg-white/[0.06] hover:text-white'
            }`}
          >
            <span>{tag}</span>
          </button>
        )
      })}

      {selectedTech && onClearTech && (
        <button
          type="button"
          onClick={onClearTech}
          aria-label={`Remover filtro de tecnologia ${selectedTech}`}
          className="inline-flex items-center gap-1 whitespace-nowrap rounded-lg border border-white/12 bg-white/[0.04] px-2 py-1 font-mono text-[11px] text-slate-300 transition hover:border-white/25 hover:text-white"
        >
          <X className="h-3 w-3" aria-hidden="true" />
          Limpar stack
        </button>
      )}
    </div>
  )
}
