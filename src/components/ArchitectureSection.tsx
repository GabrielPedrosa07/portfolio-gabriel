import { useState, type ComponentType } from 'react'
import { AnimatePresence, motion } from 'framer-motion'
import {
  ArrowUpRight,
  Database,
  Layout,
  Radio,
  Server,
  ShieldCheck,
} from 'lucide-react'
import type {
  ArchitectureLayer,
  ArchitectureLayerKey,
  ArchitectureProjectSpec,
} from '../data/portfolioData'

interface ArchitectureSectionProps {
  layers: ArchitectureLayer[]
  onSelectProject: (projectId: string) => void
}

const LAYER_ICONS: Record<ArchitectureLayerKey, ComponentType<{ className?: string }>> = {
  frontend: Layout,
  backend: Server,
  realtime: Radio,
  database: Database,
  testing: ShieldCheck,
}

interface ComparisonCardProps {
  projectId: string
  projectName: string
  projectSubtitle: string
  accent: 'rose' | 'cyan'
  spec: ArchitectureProjectSpec
  onSelectProject: (projectId: string) => void
}

function ComparisonCard({
  projectId,
  projectName,
  projectSubtitle,
  accent,
  spec,
  onSelectProject,
}: ComparisonCardProps) {
  const isRose = accent === 'rose'

  return (
    <div
      className={`glass-panel relative flex flex-col justify-between overflow-hidden rounded-3xl p-6 transition ${
        isRose ? 'hover:border-rose-500/35' : 'hover:border-cyan-500/35'
      }`}
    >
      <div
        className={`pointer-events-none absolute -right-14 -top-14 h-36 w-36 rounded-full blur-3xl ${
          isRose ? 'bg-rose-500/12' : 'bg-cyan-500/12'
        }`}
      />

      <div>
        <div className="flex flex-wrap items-center justify-between gap-2">
          <div className="flex items-center gap-2.5">
            <span
              className={`h-2.5 w-2.5 rounded-full ${
                isRose
                  ? 'bg-rose-400 shadow-[0_0_12px_rgba(251,113,133,0.75)]'
                  : 'bg-cyan-400 shadow-[0_0_12px_rgba(34,211,238,0.75)]'
              }`}
            />
            <span className="font-display text-base font-bold text-white">{projectName}</span>
          </div>
          <span
            className={`rounded-full border px-2.5 py-0.5 font-mono text-[11px] ${
              isRose
                ? 'border-rose-500/30 bg-rose-500/10 text-rose-200'
                : 'border-cyan-500/30 bg-cyan-500/10 text-cyan-200'
            }`}
          >
            {projectSubtitle}
          </span>
        </div>

        <h3 className="mt-4 text-xl font-bold tracking-tight text-white">{spec.stackTitle}</h3>
        <p className="mt-2 text-sm leading-relaxed text-slate-300">{spec.summary}</p>

        <ul className="mt-4 space-y-2 border-t border-white/[0.07] pt-4 text-sm text-slate-200">
          {spec.highlights.map((item) => (
            <li key={item} className="flex items-start gap-2.5">
              <span
                className={`mt-1.5 h-1.5 w-1.5 shrink-0 rounded-full ${
                  isRose ? 'bg-rose-400' : 'bg-cyan-400'
                }`}
              />
              <span>{item}</span>
            </li>
          ))}
        </ul>
      </div>

      <div className="mt-5 flex flex-wrap items-center justify-between gap-3 border-t border-white/[0.07] pt-4">
        <div className="flex flex-wrap gap-1.5">
          {spec.artifacts.map((artifact) => (
            <span
              key={artifact}
              className="rounded-lg border border-white/[0.08] bg-[var(--bg-input)] px-2.5 py-1 font-mono text-[11px] text-slate-300"
            >
              {artifact}
            </span>
          ))}
        </div>

        <button
          type="button"
          onClick={() => onSelectProject(projectId)}
          className="inline-flex shrink-0 items-center gap-1.5 rounded-full border border-white/12 bg-white/[0.04] px-3.5 py-1.5 text-xs font-medium text-slate-200 transition hover:border-white/30 hover:bg-white/[0.08] hover:text-white focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-cyan-400/60"
        >
          Ver telas
          <ArrowUpRight className="h-3.5 w-3.5" />
        </button>
      </div>
    </div>
  )
}

/**
 * Interactive architecture comparison between NerdFluxo 2.0 and J.A.R.V.I.S Desktop
 * across Frontend, Backend, Realtime/Voice, Database, and Testing/Build layers.
 */
export function ArchitectureSection({ layers, onSelectProject }: ArchitectureSectionProps) {
  const [activeKey, setActiveKey] = useState<ArchitectureLayerKey>(layers[0]?.key ?? 'frontend')

  const activeIndex = Math.max(
    0,
    layers.findIndex((layer) => layer.key === activeKey),
  )
  const activeLayer = layers[activeIndex] ?? layers[0]

  if (!activeLayer) return null

  return (
    <section id="arquitetura" className="scroll-mt-24 py-16">
      <div className="flex flex-col justify-between gap-4 md:flex-row md:items-end">
        <div>
          <span className="font-mono text-xs uppercase tracking-[0.18em] text-cyan-300">
            03 · Arquitetura em Foco
          </span>
          <h2 className="mt-2 text-3xl font-bold tracking-tight text-white sm:text-4xl">
            NerdFluxo vs. J.A.R.V.I.S por camada
          </h2>
        </div>
        <p className="max-w-md text-sm text-slate-400">
          Comparativo técnico entre uma plataforma web full-stack em Laravel e um assistente desktop
          offline-first em Electron.
        </p>
      </div>

      {/* Animated Layer Tabs */}
      <div className="glass-panel mt-8 rounded-3xl p-4 sm:p-5">
        <div
          className="flex flex-wrap items-center gap-2"
          role="tablist"
          aria-label="Camadas de arquitetura"
        >
          {layers.map((layer, index) => {
            const Icon = LAYER_ICONS[layer.key]
            const isActive = layer.key === activeLayer.key
            return (
              <button
                key={layer.key}
                type="button"
                role="tab"
                id={`arch-tab-${layer.key}`}
                aria-selected={isActive}
                aria-controls={`arch-panel-${layer.key}`}
                onClick={() => setActiveKey(layer.key)}
                className={`relative inline-flex items-center gap-2 rounded-2xl px-4 py-2.5 text-xs font-semibold transition focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-cyan-400/60 sm:text-sm ${
                  isActive
                    ? 'text-slate-950'
                    : 'border border-white/[0.08] bg-white/[0.03] text-slate-300 hover:border-white/20 hover:text-white'
                }`}
              >
                {isActive && (
                  <motion.span
                    layoutId="architecture-active-pill"
                    transition={{ type: 'spring', stiffness: 380, damping: 32 }}
                    className="absolute inset-0 rounded-2xl bg-white shadow-sm"
                  />
                )}
                <span className="relative z-10 inline-flex items-center gap-2">
                  <Icon className="h-4 w-4" />
                  <span>{layer.shortLabel}</span>
                  <span
                    className={`hidden font-mono text-[10px] sm:inline ${
                      isActive ? 'text-slate-600' : 'text-slate-500'
                    }`}
                  >
                    0{index + 1}
                  </span>
                </span>
              </button>
            )
          })}
        </div>

        <div className="mt-4 flex flex-wrap items-center justify-between gap-2 border-t border-white/[0.07] pt-3.5 text-xs">
          <span className="text-slate-300">{activeLayer.question}</span>
          <span className="font-mono text-[11px] text-cyan-300">
            Camada 0{activeIndex + 1} / 0{layers.length} · {activeLayer.label}
          </span>
        </div>
      </div>

      {/* Side-by-Side Architecture Comparison Stage */}
      <AnimatePresence mode="wait" initial={false}>
        <motion.div
          key={activeLayer.key}
          role="tabpanel"
          id={`arch-panel-${activeLayer.key}`}
          aria-labelledby={`arch-tab-${activeLayer.key}`}
          initial={{ opacity: 0, y: 10 }}
          animate={{ opacity: 1, y: 0 }}
          exit={{ opacity: 0, y: -8 }}
          transition={{ duration: 0.22, ease: [0.22, 1, 0.36, 1] }}
          className="mt-6 grid gap-6 lg:grid-cols-2"
        >
          <ComparisonCard
            projectId="nerdfluxo"
            projectName="NerdFluxo 2.0 + Hub Vértice"
            projectSubtitle="Full-Stack Web"
            accent="rose"
            spec={activeLayer.nerdfluxo}
            onSelectProject={onSelectProject}
          />
          <ComparisonCard
            projectId="jarvis"
            projectName="J.A.R.V.I.S Desktop"
            projectSubtitle="Desktop & IA"
            accent="cyan"
            spec={activeLayer.jarvis}
            onSelectProject={onSelectProject}
          />
        </motion.div>
      </AnimatePresence>

      {/* Quick 5-Layer Overview Strip */}
      <div className="mt-6 grid gap-3 sm:grid-cols-2 lg:grid-cols-5">
        {layers.map((layer) => {
          const isCurrent = layer.key === activeLayer.key
          return (
            <button
              key={layer.key}
              type="button"
              onClick={() => setActiveKey(layer.key)}
              className={`rounded-2xl border p-3.5 text-left transition focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-cyan-400/60 ${
                isCurrent
                  ? 'border-cyan-400/45 bg-cyan-400/10'
                  : 'border-white/[0.07] bg-white/[0.02] hover:border-white/20 hover:bg-white/[0.04]'
              }`}
            >
              <span className="block font-mono text-[10px] uppercase tracking-wider text-slate-400">
                {layer.shortLabel}
              </span>
              <span className="mt-1.5 block truncate text-xs font-semibold text-rose-200">
                {layer.nerdfluxo.stackTitle}
              </span>
              <span className="mt-0.5 block truncate text-xs font-semibold text-cyan-200">
                {layer.jarvis.stackTitle}
              </span>
            </button>
          )
        })}
      </div>
    </section>
  )
}
