import { useEffect, useState } from 'react'

/**
 * Tracks which section ID is currently focused in the viewport using IntersectionObserver,
 * with clean handling for top-of-page hero and bottom-of-page scroll states.
 */
export function useActiveSection(sectionIds: readonly string[]): [string | null, (id: string | null) => void] {
  const [activeId, setActiveId] = useState<string | null>(null)

  useEffect(() => {
    if (typeof window === 'undefined' || sectionIds.length === 0) return

    const elements = sectionIds
      .map((id) => document.getElementById(id))
      .filter((el): el is HTMLElement => el !== null)

    if (elements.length === 0) return

    const visibleMap = new Map<string, IntersectionObserverEntry>()

    const resolveActive = () => {
      if (window.scrollY < 140) {
        setActiveId(null)
        return
      }

      const nearBottom =
        window.innerHeight + window.scrollY >= document.documentElement.scrollHeight - 48
      if (nearBottom) {
        setActiveId(sectionIds[sectionIds.length - 1] ?? null)
        return
      }

      let bestId: string | null = null
      let bestScore = -1

      for (const id of sectionIds) {
        const entry = visibleMap.get(id)
        if (!entry || !entry.isIntersecting) continue
        if (entry.intersectionRatio > bestScore) {
          bestScore = entry.intersectionRatio
          bestId = id
        }
      }

      if (bestId !== null) {
        setActiveId(bestId)
      }
    }

    const observer = new IntersectionObserver(
      (entries) => {
        for (const entry of entries) {
          visibleMap.set(entry.target.id, entry)
        }
        resolveActive()
      },
      {
        rootMargin: '-22% 0px -58% 0px',
        threshold: [0, 0.1, 0.25, 0.5, 0.75],
      },
    )

    for (const element of elements) {
      observer.observe(element)
    }

    const handleScroll = () => {
      if (window.scrollY < 140) {
        setActiveId(null)
        return
      }
      const nearBottom =
        window.innerHeight + window.scrollY >= document.documentElement.scrollHeight - 48
      if (nearBottom) {
        setActiveId(sectionIds[sectionIds.length - 1] ?? null)
      }
    }

    window.addEventListener('scroll', handleScroll, { passive: true })
    resolveActive()

    return () => {
      observer.disconnect()
      window.removeEventListener('scroll', handleScroll)
    }
  }, [sectionIds])

  return [activeId, setActiveId]
}
