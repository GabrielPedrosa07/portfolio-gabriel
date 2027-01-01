import { useCallback, useEffect, useRef, useState } from 'react'
import { AnimatePresence, motion } from 'framer-motion'
import { ArrowUpRight, ChevronLeft, ChevronRight, X } from 'lucide-react'
import type { PortfolioProject } from '../data/portfolioData'
import { useDialogFocusTrap } from '../hooks/useDialogFocusTrap'

interface ProjectModalProps {
  project: PortfolioProject | null
  selectedTech?: string | null
  onSelectTech?: (tech: string) => void
  onClose: () => void
}

const IMAGE_TRANSITION = {
  duration: 0.22,
  ease: [0.22, 1, 0.36, 1] as const,
}

/**
 * Case study modal with an interactive lightbox gallery, keyboard arrow navigation,
 * and clickable thumbnail strip.
 */
export function ProjectModal({
  project,
  selectedTech,
  onSelectTech,
  onClose,
}: ProjectModalProps) {
  const [activeShotIndex, setActiveShotIndex] = useState(0)
  const [direction, setDirection] = useState<1 | -1>(1)
  const dialogRef = useRef<HTMLDivElement>(null)
  const closeButtonRef = useRef<HTMLButtonElement>(null)

  const isOpen = Boolean(project)
  const totalShots = project?.screenshots.length ?? 0

  useDialogFocusTrap(isOpen, dialogRef, closeButtonRef)

  useEffect(() => {
    setActiveShotIndex(0)
    setDirection(1)
  }, [project?.id])

  const goToShot = useCallback(
    (nextIndex: number) => {
      if (totalShots <= 1) return
      const wrapped = ((nextIndex % totalShots) + totalShots) % totalShots
      setDirection(nextIndex >= activeShotIndex ? 1 : -1)
      setActiveShotIndex(wrapped)
    },
    [activeShotIndex, totalShots],
  )

  const handlePrev = useCallback(() => {
    if (totalShots <= 1) return
    setDirection(-1)
    setActiveShotIndex((prev) => (prev - 1 + totalShots) % totalShots)
  }, [totalShots])

  const handleNext = useCallback(() => {
    if (totalShots <= 1) return
    setDirection(1)
    setActiveShotIndex((prev) => (prev + 1) % totalShots)
  }, [totalShots])

  useEffect(() => {
    if (!project) return

    const previousOverflow = document.body.style.overflow
    document.body.style.overflow = 'hidden'

    const onKeyDown = (event: KeyboardEvent) => {
      if (event.key === 'Escape') {
        onClose()
      } else if (event.key === 'ArrowLeft') {
        event.preventDefault()
        handlePrev()
      } else if (event.key === 'ArrowRight') {
        event.preventDefault()
        handleNext()
      }
    }

    window.addEventListener('keydown', onKeyDown)
    return () => {
      document.body.style.overflow = previousOverflow
      window.removeEventListener('keydown', onKeyDown)
    }
  }, [project, onClose, handlePrev, handleNext])

  const safeIndex = totalShots > 0 ? Math.min(activeShotIndex, totalShots - 1) : 0
  const activeShot = project?.screenshots[safeIndex]

  return (
    <AnimatePresence>
      {project && activeShot && (
        <motion.div
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          exit={{ opacity: 0 }}
          onClick={onClose}
          className="fixed inset-0 z-50 flex items-center justify-center bg-black/80 p-4 backdrop-blur-md"
        >
          <motion.div
            ref={dialogRef}
            tabIndex={-1}
            role="dialog"
            aria-modal="true"
            aria-labelledby="project-modal-title"
            aria-describedby="project-modal-summary"
            initial={{ opacity: 0, scale: 0.96, y: 12 }}
            animate={{ opacity: 1, scale: 1, y: 0 }}
            exit={{ opacity: 0, scale: 0.96, y: 12 }}
            transition={{ duration: 0.25 }}
            onClick={(e) => e.stopPropagation()}
            className="glass-panel max-h-[90vh] w-full max-w-4xl overflow-y-auto rounded-3xl p-6 focus:outline-none sm:p-8"
          >
            <div className="flex items-start justify-between gap-4">
              <div>
                <span className="font-mono text-xs text-cyan-300">
                  {project.category} · {project.status}
                </span>
                <h3 id="project-modal-title" className="mt-1 text-2xl font-bold text-white sm:text-3xl">
                  {project.title}
                </h3>
              </div>
              <button
                ref={closeButtonRef}
                type="button"
                onClick={onClose}
                aria-label="Fechar detalhes do projeto"
                className="flex h-10 w-10 shrink-0 items-center justify-center rounded-full border border-white/12 bg-white/[0.05] text-slate-200 transition hover:border-white/25 hover:text-white focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-cyan-400/75"
              >
                <X className="h-5 w-5" aria-hidden="true" />
              </button>
            </div>

            {/* Lightbox Stage */}
            <div className="mt-6 overflow-hidden rounded-2xl border border-white/10 bg-[var(--bg-stage)]">
              <div className="relative aspect-[16/9] w-full overflow-hidden bg-[var(--bg-stage)]">
                <AnimatePresence mode="wait" initial={false} custom={direction}>
                  <motion.img
                    key={activeShot.src}
                    src={activeShot.src}
                    alt={activeShot.caption}
                    custom={direction}
                    initial={{ opacity: 0, x: direction * 18, scale: 0.995 }}
                    animate={{ opacity: 1, x: 0, scale: 1 }}
                    exit={{ opacity: 0, x: direction * -18, scale: 0.995 }}
                    transition={IMAGE_TRANSITION}
                    className="h-full w-full object-cover"
                  />
                </AnimatePresence>

                {totalShots > 1 && (
                  <>
                    <button
                      type="button"
                      onClick={handlePrev}
                      aria-label="Print anterior"
                      className="absolute left-3 top-1/2 flex h-10 w-10 -translate-y-1/2 items-center justify-center rounded-full border border-white/15 bg-[var(--bg-header)] text-slate-200 backdrop-blur-md transition hover:scale-105 hover:border-cyan-400/50 hover:text-white focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-cyan-400/70"
                    >
                      <ChevronLeft className="h-5 w-5" />
                    </button>
                    <button
                      type="button"
                      onClick={handleNext}
                      aria-label="Próximo print"
                      className="absolute right-3 top-1/2 flex h-10 w-10 -translate-y-1/2 items-center justify-center rounded-full border border-white/15 bg-[var(--bg-header)] text-slate-200 backdrop-blur-md transition hover:scale-105 hover:border-cyan-400/50 hover:text-white focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-cyan-400/70"
                    >
                      <ChevronRight className="h-5 w-5" />
                    </button>
                  </>
                )}
              </div>

              <div
                aria-live="polite"
                className="flex flex-wrap items-center justify-between gap-3 border-t border-white/[0.07] bg-[var(--bg-input)] px-4 py-2.5 text-xs"
              >
                <span className="text-slate-200">{activeShot.caption}</span>
                {totalShots > 1 && (
                  <div className="flex items-center gap-2.5 font-mono text-[11px] text-slate-300">
                    <span className="hidden text-slate-400 sm:inline">← / → para navegar</span>
                    <span className="rounded-md border border-white/10 bg-white/[0.04] px-2 py-0.5 text-cyan-300 tabular-nums">
                      {String(safeIndex + 1).padStart(2, '0')} / {String(totalShots).padStart(2, '0')}
                    </span>
                  </div>
                )}
              </div>
            </div>

            {/* Clickable Thumbnail Strip */}
            {totalShots > 1 && (
              <div
                className="mt-3 flex gap-2.5 overflow-x-auto pb-1"
                role="tablist"
                aria-label="Miniaturas das telas do projeto"
              >
                {project.screenshots.map((shot, idx) => {
                  const isActive = idx === safeIndex
                  return (
                    <button
                      key={shot.src}
                      type="button"
                      role="tab"
                      aria-selected={isActive}
                      aria-label={`Ver tela ${idx + 1}: ${shot.caption}`}
                      onClick={() => goToShot(idx)}
                      className={`group relative w-28 shrink-0 overflow-hidden rounded-xl border bg-[var(--bg-stage)] text-left transition sm:w-32 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-cyan-400/70 ${
                        isActive
                          ? 'border-cyan-400/80 ring-2 ring-cyan-400/25 opacity-100'
                          : 'border-white/10 opacity-60 hover:border-white/25 hover:opacity-95'
                      }`}
                    >
                      <img
                        src={shot.src}
                        alt=""
                        className="aspect-[16/9] w-full object-cover transition duration-300 group-hover:scale-105"
                      />
                      <span
                        className={`absolute bottom-1.5 right-1.5 rounded-md px-1.5 py-0.5 font-mono text-[10px] font-semibold backdrop-blur-md ${
                          isActive
                            ? 'bg-cyan-400/90 text-slate-950'
                            : 'border border-white/15 bg-[var(--bg-header)] text-slate-200'
                        }`}
                      >
                        {String(idx + 1).padStart(2, '0')}
                      </span>
                    </button>
                  )
                })}
              </div>
            )}

            <p id="project-modal-summary" className="mt-6 text-sm leading-relaxed text-slate-200 sm:text-base">
              {project.summary}
            </p>

            <div className="mt-6">
              <h4 className="font-mono text-xs uppercase tracking-wider text-slate-400">
                Destaques técnicos
              </h4>
              <ul className="mt-3 space-y-2 text-sm text-slate-200">
                {project.highlights.map((item) => (
                  <li key={item} className="flex items-start gap-2.5">
                    <span className="mt-1.5 h-1.5 w-1.5 shrink-0 rounded-full bg-cyan-400" />
                    <span>{item}</span>
                  </li>
                ))}
              </ul>
            </div>

            <div className="mt-6 flex flex-wrap items-center justify-between gap-4 border-t border-white/[0.08] pt-5">
              <div className="flex flex-wrap gap-1.5">
                {project.stack.map((tech) => {
                  const isActiveTech = selectedTech?.toLowerCase() === tech.toLowerCase()
                  return onSelectTech ? (
                    <button
                      key={tech}
                      type="button"
                      aria-pressed={isActiveTech}
                      title="Filtrar projetos e diário por esta tecnologia"
                      onClick={() => {
                        onSelectTech(tech)
                        onClose()
                      }}
                      className={`rounded-lg border px-2.5 py-1 font-mono text-xs transition focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-cyan-400/70 ${
                        isActiveTech
                          ? 'border-cyan-400/75 bg-cyan-400/15 text-cyan-200'
                          : 'border-white/10 bg-white/[0.04] text-slate-200 hover:border-cyan-400/45 hover:text-white'
                      }`}
                    >
                      {tech}
                    </button>
                  ) : (
                    <span
                      key={tech}
                      className="rounded-lg border border-white/10 bg-white/[0.04] px-2.5 py-1 font-mono text-xs text-slate-200"
                    >
                      {tech}
                    </span>
                  )
                })}
              </div>
              <a
                href={project.repoUrl}
                target="_blank"
                rel="noreferrer"
                className="inline-flex items-center gap-2 rounded-full bg-white px-5 py-2.5 text-xs font-semibold text-slate-950 transition hover:bg-slate-200 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-cyan-400/75"
              >
                {project.repoLabel}
                <ArrowUpRight className="h-4 w-4" aria-hidden="true" />
              </a>
            </div>
          </motion.div>
        </motion.div>
      )}
    </AnimatePresence>
  )
}
