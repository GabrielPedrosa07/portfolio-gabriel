import type { DevlogEntry, PortfolioProject } from '../data/portfolioData'

export const FEATURED_STACK_TAGS: readonly string[] = [
  'Laravel 13',
  'Python 3.13',
  'Electron 41',
  'Node.js 22',
  'Tailwind CSS v4',
  'Webhooks',
  'WebRTC',
  'W3C Design Tokens',
]

const TECH_KEYWORD_ALIASES: Record<string, string[]> = {
  'laravel 13': ['laravel', 'nerdfluxo', 'artisan', 'eloquent', 'formrequest', 'controller', 'migration'],
  'php 8.5': ['php', 'artisan', 'eloquent', 'formrequest', 'controller'],
  'tailwind css v4': ['tailwind', '@theme', 'vitrine', 'design system', 'dark mode', 'protótipo'],
  'vite 8': ['vite', 'nerdfluxo'],
  webrtc: ['webrtc', 'vértice', 'vertice', 'chamada', 'studytools'],
  'sqlite wal': ['sqlite', 'wal', 'migration', 'sql'],
  'phpunit 12': ['phpunit', 'asserções', 'suíte', 'testes'],
  'electron 41': ['electron', 'asarunpack', 'tray', 'nsis', 'desktop'],
  'node.js': ['node.js', 'express', 'server.js', 'node --test'],
  'node.js 22': ['node.js', 'express', 'server.js', 'node --test'],
  express: ['express', '/api/resolve', 'server.js'],
  'canvas 2d': ['canvas 2d', 'orbe', 'simplex noise'],
  'simplex noise 3d': ['simplex noise', 'orbe'],
  'vosk stt': ['vosk', 'fala', 'kaldirecognizer', 'stt'],
  powershell: ['powershell', '.ps1', 'winrt', 'system.speech', 'spotify'],
  'python 3.13': ['python', '.py', 'unittest', 'vosk'],
  'json schemas': ['json', 'contrato', 'schema', 'payload'],
  webhooks: ['webhook', 'hmac', 'idempotency', 'replaycache'],
  'idempotency & dlq': ['idempotency', 'dlq', 'retryqueue', 'sha-256'],
  'agent guardrails': ['guardrails', 'safety guard', 'hitl', 'worktree', 'pre-commit'],
  'hmac-sha256': ['hmac', 'sha256', 'sha-256', 'replaycache', 'compare_digest'],
  'design systems': ['design system', 'design tokens', 'tokens', 'identidade visual'],
  'w3c design tokens': ['w3c', 'design tokens', 'dtcg', '@theme', 'tokens'],
  'ui & motion': ['ui', 'motion', 'protótipo', 'prototipação', 'seedance'],
  seedance: ['seedance'],
  'claude / chatgpt': ['claude', 'chatgpt', 'ia'],
}

function getTechKeywords(tech: string): string[] {
  const normalized = tech.trim().toLowerCase()
  const aliases = TECH_KEYWORD_ALIASES[normalized] ?? []
  const baseToken = normalized.split(' ')[0]
  return Array.from(new Set([normalized, ...(baseToken.length >= 3 ? [baseToken] : []), ...aliases]))
}

/**
 * Checks whether a portfolio project uses or references the given technology tag.
 */
export function projectMatchesTech(project: PortfolioProject, tech: string | null): boolean {
  if (!tech) return true
  const normalized = tech.trim().toLowerCase()

  if (project.stack.some((item) => item.toLowerCase() === normalized)) {
    return true
  }

  const baseToken = normalized.split(' ')[0]
  if (
    baseToken.length >= 3 &&
    project.stack.some((item) => item.toLowerCase().split(' ')[0] === baseToken)
  ) {
    return true
  }

  const text = `${project.summary} ${project.highlights.join(' ')}`.toLowerCase()
  if (normalized === 'tailwind css v4') {
    return text.includes('tailwind')
  }

  return text.includes(normalized)
}

/**
 * Checks whether a devlog entry relates to the selected technology tag via keyword
 * aliases, falling back to matching project names when no direct keyword hits exist.
 */
export function entryMatchesTech(
  entry: DevlogEntry,
  tech: string | null,
  projects: PortfolioProject[],
): boolean {
  if (!tech) return true

  const keywords = getTechKeywords(tech)
  const haystack = `${entry.project} ${entry.title} ${entry.summary}`.toLowerCase()
  if (keywords.some((keyword) => haystack.includes(keyword))) {
    return true
  }

  const matchingProjectTitles = projects
    .filter((project) => projectMatchesTech(project, tech))
    .map((project) => project.title.toLowerCase())

  return matchingProjectTitles.some((title) =>
    title.includes(entry.project.toLowerCase()) || entry.project.toLowerCase().includes(title),
  )
}
