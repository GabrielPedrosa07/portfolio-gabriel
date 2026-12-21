import { motion } from 'framer-motion'
import { Contrast, Moon } from 'lucide-react'

export type PortfolioTheme = 'obsidian' | 'slate'

export const THEME_STORAGE_KEY = 'gp-portfolio-theme'

interface ThemeOption {
  id: PortfolioTheme
  label: string
  description: string
  swatchClass: string
}

const THEME_OPTIONS: ThemeOption[] = [
  {
    id: 'obsidian',
    label: 'Obsidian',
    description: 'Paleta Obsidian Dark padrão',
    swatchClass: 'bg-[#090c14] border-white/25',
  },
  {
    id: 'slate',
    label: 'Slate',
    description: 'Paleta Midnight Slate com maior contraste',
    swatchClass: 'bg-[#172542] border-sky-300/45',
  },
]

interface ThemeSwitcherProps {
  theme: PortfolioTheme
  onChange: (theme: PortfolioTheme) => void
}

/**
 * Subtle segmented theme switcher between Obsidian Dark and Midnight Slate palettes.
 */
export function ThemeSwitcher({ theme, onChange }: ThemeSwitcherProps) {
  return (
    <div
      role="group"
      aria-label="Alternar paleta de tema"
      className="inline-flex items-center rounded-full border border-white/12 bg-white/[0.04] p-0.5 backdrop-blur-md"
    >
      {THEME_OPTIONS.map((option) => {
        const active = theme === option.id
        const Icon = option.id === 'obsidian' ? Moon : Contrast
        return (
          <button
            key={option.id}
            type="button"
            aria-pressed={active}
            aria-label={option.description}
            title={option.description}
            onClick={() => onChange(option.id)}
            className={`relative inline-flex items-center gap-1.5 rounded-full px-2.5 py-1.5 text-[11px] font-medium transition focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-cyan-400/60 sm:px-3 ${
              active ? 'text-white' : 'text-slate-400 hover:text-slate-200'
            }`}
          >
            {active && (
              <motion.span
                layoutId="portfolio-theme-pill"
                transition={{ type: 'spring', stiffness: 420, damping: 32 }}
                className="absolute inset-0 rounded-full border border-white/15 bg-white/[0.1] shadow-sm"
              />
            )}
            <span className="relative z-10 inline-flex items-center gap-1.5">
              <span
                className={`hidden h-2 w-2 rounded-full border sm:inline-block ${option.swatchClass}`}
                aria-hidden="true"
              />
              <Icon className="h-3.5 w-3.5 sm:hidden" aria-hidden="true" />
              <span className="hidden sm:inline">{option.label}</span>
            </span>
          </button>
        )
      })}
    </div>
  )
}
