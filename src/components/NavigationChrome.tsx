import { motion, useReducedMotion, useScroll, useSpring } from 'framer-motion'

export interface NavSectionItem {
  id: string
  label: string
}

/**
 * Smooth top reading progress bar driven by page scroll position.
 */
export function ReadingProgressBar() {
  const prefersReducedMotion = useReducedMotion()
  const { scrollYProgress } = useScroll()
  const scaleX = useSpring(scrollYProgress, {
    stiffness: 280,
    damping: 34,
    restDelta: 0.001,
  })

  return (
    <div
      aria-hidden="true"
      className="pointer-events-none absolute inset-x-0 top-0 h-[2px] overflow-hidden bg-white/[0.04]"
    >
      <motion.div
        style={{ scaleX: prefersReducedMotion ? scrollYProgress : scaleX }}
        className="h-full w-full origin-left bg-gradient-to-r from-cyan-400 via-sky-300 to-rose-400 shadow-[0_0_12px_rgba(34,211,238,0.55)]"
      />
    </div>
  )
}

interface NavbarSectionLinksProps {
  items: readonly NavSectionItem[]
  activeId: string | null
  onSelect: (id: string) => void
}

/**
 * Desktop navbar links with automatic active-section underline animation.
 */
export function NavbarSectionLinks({ items, activeId, onSelect }: NavbarSectionLinksProps) {
  return (
    <nav aria-label="Navegação principal" className="hidden items-center gap-0.5 text-xs lg:flex lg:gap-1.5 lg:text-sm">
      {items.map((item) => {
        const isActive = activeId === item.id
        return (
          <a
            key={item.id}
            href={`#${item.id}`}
            aria-current={isActive ? 'location' : undefined}
            onClick={() => onSelect(item.id)}
            className={`relative whitespace-nowrap rounded-lg px-2 py-1.5 transition-colors focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-cyan-400/60 xl:px-2.5 ${
              isActive ? 'font-medium text-white' : 'text-slate-300 hover:text-white'
            }`}
          >
            <span>{item.label}</span>
            {isActive && (
              <motion.span
                layoutId="navbar-active-underline"
                transition={{ type: 'spring', stiffness: 420, damping: 34 }}
                className="absolute inset-x-3 -bottom-0.5 h-[2px] rounded-full bg-gradient-to-r from-cyan-400 to-rose-400 shadow-[0_0_8px_rgba(34,211,238,0.45)]"
              />
            )}
          </a>
        )
      })}
    </nav>
  )
}
