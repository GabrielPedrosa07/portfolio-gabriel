import { useEffect, useMemo, useRef, useState } from 'react'
import { AnimatePresence, motion } from 'framer-motion'
import {
  ArrowUpRight,
  Check,
  Compass,
  Contrast,
  Copy,
  CornerDownLeft,
  FolderKanban,
  Github,
  Search,
  X,
} from 'lucide-react'
import type { PortfolioProject } from '../data/portfolioData'
import { useDialogFocusTrap } from '../hooks/useDialogFocusTrap'
import type { NavSectionItem } from './NavigationChrome'
import type { PortfolioTheme } from './ThemeSwitcher'

interface CommandItem {
  id: string
  group: 'Projetos & Case Studies' | 'Navegar na página' | 'Ações rápidas'
  title: string
  subtitle: string
  keywords: string
  badge?: string
  icon: 'project' | 'section' | 'copy' | 'github' | 'theme'
  onExecute: () => void
}

interface CommandPaletteTriggerProps {
  onClick: () => void
}

/**
 * Navbar button that opens the Command Palette and displays the keyboard shortcut hint.
 */
export function CommandPaletteTrigger({ onClick }: CommandPaletteTriggerProps) {
  const isMac = typeof navigator !== 'undefined' && /Mac|iPhone|iPad/.test(navigator.platform)
  const shortcutLabel = isMac ? '⌘K' : 'Ctrl K'

  return (
    <button
      type="button"
      onClick={onClick}
      aria-label="Abrir busca rápida e comandos (Ctrl+K)"
      className="inline-flex shrink-0 items-center gap-2 whitespace-nowrap rounded-full border border-white/12 bg-white/[0.04] px-3 py-1.5 text-xs font-medium text-slate-300 backdrop-blur-md transition hover:border-cyan-400/40 hover:bg-white/[0.08] hover:text-white focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-cyan-400/60"
    >
      <Search className="h-3.5 w-3.5 shrink-0 text-cyan-300" aria-hidden="true" />
      <span className="hidden sm:inline">Buscar</span>
      <kbd className="hidden whitespace-nowrap rounded-md border border-white/12 bg-white/[0.05] px-1.5 py-0.5 font-mono text-[10px] text-slate-400 lg:inline-block">
        {shortcutLabel}
      </kbd>
    </button>
  )
}

interface CommandPaletteProps {
  open: boolean
  onClose: () => void
  projects: PortfolioProject[]
  sections: readonly NavSectionItem[]
  theme: PortfolioTheme
  githubUrl: string
  onSelectProject: (project: PortfolioProject) => void
  onNavigateSection: (sectionId: string) => void
  onToggleTheme: () => void
}

const GROUP_ORDER: readonly CommandItem['group'][] = [
  'Projetos & Case Studies',
  'Navegar na página',
  'Ações rápidas',
]

/**
 * Linear/Raycast-inspired Command Palette for quick project search,
 * section jumping, theme switching, and GitHub link copying.
 */
export function CommandPalette({
  open,
  onClose,
  projects,
  sections,
  theme,
  githubUrl,
  onSelectProject,
  onNavigateSection,
  onToggleTheme,
}: CommandPaletteProps) {
  const [query, setQuery] = useState('')
  const [activeIndex, setActiveIndex] = useState(0)
  const [copiedGithub, setCopiedGithub] = useState(false)

  const dialogRef = useRef<HTMLDivElement>(null)
  const inputRef = useRef<HTMLInputElement>(null)
  const optionRefs = useRef<Array<HTMLButtonElement | null>>([])
  const copyTimerRef = useRef<number | null>(null)

  useDialogFocusTrap(open, dialogRef, inputRef)

  useEffect(() => {
    return () => {
      if (copyTimerRef.current !== null) {
        window.clearTimeout(copyTimerRef.current)
      }
    }
  }, [])

  useEffect(() => {
    if (!open) {
      setQuery('')
      setActiveIndex(0)
      return
    }

    const previousOverflow = document.body.style.overflow
    document.body.style.overflow = 'hidden'

    return () => {
      document.body.style.overflow = previousOverflow
    }
  }, [open])

  const allItems = useMemo<CommandItem[]>(() => {
    const projectItems: CommandItem[] = projects.map((project) => ({
      id: `project-${project.id}`,
      group: 'Projetos & Case Studies',
      title: project.title,
      subtitle: project.tagline,
      keywords: `${project.title} ${project.category} ${project.stack.join(' ')} ${project.tagline}`,
      badge: project.category,
      icon: 'project',
      onExecute: () => {
        onClose()
        onSelectProject(project)
      },
    }))

    const sectionItems: CommandItem[] = [
      ...sections.map((section) => ({
        id: `section-${section.id}`,
        group: 'Navegar na página' as const,
        title: section.label,
        subtitle: `Ir para a seção #${section.id}`,
        keywords: `secao ir pular ${section.label} ${section.id}`,
        badge: `#${section.id}`,
        icon: 'section' as const,
        onExecute: () => {
          onClose()
          onNavigateSection(section.id)
        },
      })),
      {
        id: 'section-topo',
        group: 'Navegar na página',
        title: 'Início da página',
        subtitle: 'Voltar para o topo do portfólio',
        keywords: 'topo inicio hero voltar',
        badge: '#topo',
        icon: 'section',
        onExecute: () => {
          onClose()
          onNavigateSection('topo')
        },
      },
    ]

    const quickActionItems: CommandItem[] = [
      {
        id: 'action-copy-github',
        group: 'Ações rápidas',
        title: copiedGithub ? 'Link do GitHub copiado!' : 'Copiar link do GitHub',
        subtitle: githubUrl.replace('https://', ''),
        keywords: 'copiar link github perfil url clipboard',
        badge: copiedGithub ? 'Copiado' : 'Clipboard',
        icon: 'copy',
        onExecute: () => {
          const handleCopyFeedback = () => {
            setCopiedGithub(true)
            if (copyTimerRef.current !== null) {
              window.clearTimeout(copyTimerRef.current)
            }
            copyTimerRef.current = window.setTimeout(() => {
              setCopiedGithub(false)
            }, 1800)
          }

          if (navigator.clipboard?.writeText) {
            navigator.clipboard.writeText(githubUrl).then(handleCopyFeedback).catch(handleCopyFeedback)
          } else {
            handleCopyFeedback()
          }
        },
      },
      {
        id: 'action-open-github',
        group: 'Ações rápidas',
        title: 'Abrir perfil no GitHub',
        subtitle: 'Explorar repositórios públicos em nova aba',
        keywords: 'abrir github repositorios perfil externo',
        badge: 'Externo',
        icon: 'github',
        onExecute: () => {
          window.open(githubUrl, '_blank', 'noopener,noreferrer')
          onClose()
        },
      },
      {
        id: 'action-toggle-theme',
        group: 'Ações rápidas',
        title:
          theme === 'obsidian'
            ? 'Mudar para paleta Midnight Slate'
            : 'Mudar para paleta Obsidian Dark',
        subtitle: `Tema atual: ${theme === 'obsidian' ? 'Obsidian Dark' : 'Midnight Slate'}`,
        keywords: 'tema paleta cor obsidian slate dark contraste',
        badge: theme === 'obsidian' ? 'Slate' : 'Obsidian',
        icon: 'theme',
        onExecute: () => {
          onToggleTheme()
          onClose()
        },
      },
    ]

    return [...projectItems, ...sectionItems, ...quickActionItems]
  }, [projects, sections, theme, githubUrl, copiedGithub, onClose, onSelectProject, onNavigateSection, onToggleTheme])

  const filteredItems = useMemo(() => {
    const normalized = query.trim().toLowerCase()
    if (!normalized) return allItems
    return allItems.filter(
      (item) =>
        item.title.toLowerCase().includes(normalized) ||
        item.subtitle.toLowerCase().includes(normalized) ||
        item.keywords.toLowerCase().includes(normalized),
    )
  }, [allItems, query])

  useEffect(() => {
    setActiveIndex(0)
  }, [query, open])

  useEffect(() => {
    if (!open) return

    const onKeyDown = (event: KeyboardEvent) => {
      if (event.key === 'Escape') {
        event.preventDefault()
        onClose()
        return
      }

      if (filteredItems.length === 0) return

      if (event.key === 'ArrowDown') {
        event.preventDefault()
        setActiveIndex((prev) => (prev + 1) % filteredItems.length)
      } else if (event.key === 'ArrowUp') {
        event.preventDefault()
        setActiveIndex((prev) => (prev - 1 + filteredItems.length) % filteredItems.length)
      } else if (event.key === 'Enter') {
        event.preventDefault()
        const target = filteredItems[activeIndex]
        if (target) {
          target.onExecute()
        }
      }
    }

    window.addEventListener('keydown', onKeyDown)
    return () => window.removeEventListener('keydown', onKeyDown)
  }, [open, filteredItems, activeIndex, onClose])

  useEffect(() => {
    const activeButton = optionRefs.current[activeIndex]
    if (activeButton) {
      activeButton.scrollIntoView({ block: 'nearest' })
    }
  }, [activeIndex])

  const groupedItems = useMemo(() => {
    return GROUP_ORDER.map((groupName) => ({
      group: groupName,
      items: filteredItems.filter((item) => item.group === groupName),
    })).filter((entry) => entry.items.length > 0)
  }, [filteredItems])

  let flatIndexCounter = -1

  const renderIcon = (icon: CommandItem['icon']) => {
    switch (icon) {
      case 'project':
        return <FolderKanban className="h-4 w-4 text-cyan-300" />
      case 'section':
        return <Compass className="h-4 w-4 text-sky-300" />
      case 'copy':
        return copiedGithub ? (
          <Check className="h-4 w-4 text-emerald-300" />
        ) : (
          <Copy className="h-4 w-4 text-emerald-300" />
        )
      case 'github':
        return <Github className="h-4 w-4 text-slate-200" />
      case 'theme':
        return <Contrast className="h-4 w-4 text-violet-300" />
    }
  }

  return (
    <AnimatePresence>
      {open && (
        <motion.div
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          exit={{ opacity: 0 }}
          transition={{ duration: 0.16 }}
          onClick={onClose}
          className="fixed inset-0 z-50 flex items-start justify-center bg-black/75 px-4 pt-20 backdrop-blur-md sm:pt-24"
        >
          <motion.div
            ref={dialogRef}
            tabIndex={-1}
            role="dialog"
            aria-modal="true"
            aria-label="Paleta de comandos e busca rápida"
            initial={{ opacity: 0, scale: 0.97, y: -10 }}
            animate={{ opacity: 1, scale: 1, y: 0 }}
            exit={{ opacity: 0, scale: 0.97, y: -8 }}
            transition={{ duration: 0.18, ease: [0.22, 1, 0.36, 1] }}
            onClick={(event) => event.stopPropagation()}
            className="glass-panel w-full max-w-2xl overflow-hidden rounded-3xl border border-white/15 focus:outline-none"
          >
            {/* Search Header */}
            <div className="flex items-center gap-3 border-b border-white/[0.08] bg-[var(--bg-input)] px-5 py-4">
              <Search className="h-4.5 w-4.5 shrink-0 text-cyan-300" aria-hidden="true" />
              <input
                ref={inputRef}
                type="text"
                role="combobox"
                aria-expanded={open}
                aria-controls="command-palette-listbox"
                aria-activedescendant={
                  filteredItems.length > 0 ? `cmd-option-${activeIndex}` : undefined
                }
                value={query}
                onChange={(event) => setQuery(event.target.value)}
                placeholder="Buscar projeto, seção, stack ou ação rápida..."
                aria-label="Buscar comandos e projetos"
                className="w-full bg-transparent text-sm text-white placeholder:text-slate-400 focus:outline-none"
              />
              {query && (
                <button
                  type="button"
                  onClick={() => setQuery('')}
                  aria-label="Limpar busca"
                  className="rounded-lg border border-white/10 bg-white/[0.04] px-2 py-1 text-[11px] text-slate-200 transition hover:border-white/25 hover:text-white focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-cyan-400/70"
                >
                  Limpar
                </button>
              )}
              <button
                type="button"
                onClick={onClose}
                aria-label="Fechar paleta de comandos"
                className="flex h-8 w-8 shrink-0 items-center justify-center rounded-full border border-white/10 bg-white/[0.04] text-slate-200 transition hover:border-white/25 hover:text-white focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-cyan-400/70"
              >
                <X className="h-4 w-4" aria-hidden="true" />
              </button>
            </div>

            {/* Results List */}
            <div
              id="command-palette-listbox"
              role="listbox"
              aria-label="Resultados de comandos"
              className="max-h-[58vh] overflow-y-auto p-3"
            >
              {groupedItems.length === 0 ? (
                <div className="px-4 py-10 text-center">
                  <p className="text-sm font-medium text-slate-200">
                    Nenhum resultado encontrado para &ldquo;{query}&rdquo;
                  </p>
                  <p className="mt-1.5 text-xs text-slate-400">
                    Tente buscar por NerdFluxo, JARVIS, Webhooks, Arquitetura ou GitHub.
                  </p>
                </div>
              ) : (
                groupedItems.map((group) => (
                  <div key={group.group} className="mb-3 last:mb-0">
                    <div className="px-3 py-1.5 font-mono text-[10px] uppercase tracking-[0.16em] text-slate-400">
                      {group.group}
                    </div>
                    <div className="space-y-1">
                      {group.items.map((item) => {
                        flatIndexCounter += 1
                        const currentIndex = flatIndexCounter
                        const isActive = currentIndex === activeIndex

                        return (
                          <button
                            key={item.id}
                            id={`cmd-option-${currentIndex}`}
                            ref={(el) => {
                              optionRefs.current[currentIndex] = el
                            }}
                            type="button"
                            role="option"
                            aria-selected={isActive}
                            onMouseEnter={() => setActiveIndex(currentIndex)}
                            onClick={item.onExecute}
                            className={`flex w-full items-center justify-between gap-3 rounded-2xl border px-3.5 py-2.5 text-left transition ${
                              isActive
                                ? 'border-cyan-400/40 bg-cyan-400/10 text-white'
                                : 'border-transparent bg-transparent text-slate-300 hover:bg-white/[0.04]'
                            }`}
                          >
                            <div className="flex min-w-0 items-center gap-3">
                              <span
                                className={`flex h-9 w-9 shrink-0 items-center justify-center rounded-xl border ${
                                  isActive
                                    ? 'border-cyan-400/35 bg-cyan-400/10'
                                    : 'border-white/10 bg-white/[0.04]'
                                }`}
                              >
                                {renderIcon(item.icon)}
                              </span>
                              <div className="min-w-0">
                                <span className="block truncate text-sm font-medium text-white">
                                  {item.title}
                                </span>
                                <span className="block truncate text-xs text-slate-400">
                                  {item.subtitle}
                                </span>
                              </div>
                            </div>

                            <div className="flex shrink-0 items-center gap-2">
                              {item.badge && (
                                <span
                                  className={`hidden rounded-full border px-2.5 py-0.5 font-mono text-[10px] sm:inline-block ${
                                    item.id === 'action-copy-github' && copiedGithub
                                      ? 'border-emerald-400/40 bg-emerald-500/15 text-emerald-200'
                                      : 'border-white/10 bg-white/[0.04] text-slate-300'
                                  }`}
                                >
                                  {item.badge}
                                </span>
                              )}
                              {item.icon === 'github' ? (
                                <ArrowUpRight className="h-3.5 w-3.5 text-slate-400" />
                              ) : (
                                isActive && <CornerDownLeft className="h-3.5 w-3.5 text-cyan-300" />
                              )}
                            </div>
                          </button>
                        )
                      })}
                    </div>
                  </div>
                ))
              )}
            </div>

            {/* Keyboard Footer */}
            <div className="flex flex-wrap items-center justify-between gap-2 border-t border-white/[0.08] bg-[var(--bg-input)] px-5 py-2.5 font-mono text-[11px] text-slate-400">
              <div className="flex items-center gap-4">
                <span>↑↓ navegar</span>
                <span>↵ selecionar</span>
                <span>esc fechar</span>
              </div>
              <span className="text-slate-400 tabular-nums">
                {filteredItems.length} {filteredItems.length === 1 ? 'comando' : 'comandos'}
              </span>
            </div>
          </motion.div>
        </motion.div>
      )}
    </AnimatePresence>
  )
}
