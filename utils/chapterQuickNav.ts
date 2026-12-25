import type { ChapterMeta } from '../data/chapters'

export type ChapterScope =
  | 'all'
  | 'mechanics'
  | 'thermal-waves'
  | 'electromagnetism'
  | 'optics-modern'

export interface ChapterPartGroup {
  part: string
  chapters: ChapterMeta[]
}

const THERMAL_WAVES_START = 11
const ELECTROMAGNETISM_START = 18
const OPTICS_MODERN_START = 24

/**
 * Filter chapters by curriculum scope and a free-text search query
 * matching chapter number (e.g. "14", "ch14"), Chinese title, English title, or part name.
 */
export function filterChaptersForQuickNav(
  chapters: ChapterMeta[],
  scope: ChapterScope,
  query: string
): ChapterMeta[] {
  const scoped = chapters.filter((ch) => {
    if (scope === 'mechanics') return ch.number < THERMAL_WAVES_START
    if (scope === 'thermal-waves') {
      return ch.number >= THERMAL_WAVES_START && ch.number < ELECTROMAGNETISM_START
    }
    if (scope === 'electromagnetism') {
      return ch.number >= ELECTROMAGNETISM_START && ch.number < OPTICS_MODERN_START
    }
    if (scope === 'optics-modern') return ch.number >= OPTICS_MODERN_START
    return true
  })

  const normalized = query.trim().toLowerCase()
  if (!normalized) return scoped

  const numericQuery = normalized.replace(/^ch\s*/i, '')

  return scoped.filter((ch) => {
    const chNumStr = String(ch.number)
    const chLabel = `ch${chNumStr}`
    const chLabelSpace = `ch ${chNumStr}`

    if (
      chNumStr === numericQuery ||
      chLabel.includes(normalized) ||
      chLabelSpace.includes(normalized) ||
      (numericQuery.length > 0 && /^\d+$/.test(numericQuery) && chNumStr.includes(numericQuery))
    ) {
      return true
    }

    return (
      ch.titleZh.toLowerCase().includes(normalized) ||
      ch.titleEn.toLowerCase().includes(normalized) ||
      ch.part.toLowerCase().includes(normalized)
    )
  })
}

/**
 * Group chapters by their textbook `part` while preserving chapter order.
 */
export function groupChaptersByPart(chapters: ChapterMeta[]): ChapterPartGroup[] {
  const groups: ChapterPartGroup[] = []
  const byPart = new Map<string, ChapterPartGroup>()

  for (const ch of chapters) {
    let group = byPart.get(ch.part)
    if (!group) {
      group = { part: ch.part, chapters: [] }
      byPart.set(ch.part, group)
      groups.push(group)
    }
    group.chapters.push(ch)
  }

  return groups
}
