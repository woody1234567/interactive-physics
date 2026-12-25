import { describe, expect, it } from 'vitest'
import { CHAPTERS } from '../data/chapters'
import { filterChaptersForQuickNav, groupChaptersByPart } from '../utils/chapterQuickNav'

describe('chapterQuickNav', () => {
  it('contains all 32 chapters in order', () => {
    expect(CHAPTERS).toHaveLength(32)
    expect(CHAPTERS[0]?.number).toBe(1)
    expect(CHAPTERS[31]?.number).toBe(32)
    CHAPTERS.forEach((ch, idx) => {
      expect(ch.number).toBe(idx + 1)
    })
  })

  it('filters by scope correctly', () => {
    const mechanics = filterChaptersForQuickNav(CHAPTERS, 'mechanics', '')
    const thermalWaves = filterChaptersForQuickNav(CHAPTERS, 'thermal-waves', '')
    const electromagnetism = filterChaptersForQuickNav(CHAPTERS, 'electromagnetism', '')
    const opticsModern = filterChaptersForQuickNav(CHAPTERS, 'optics-modern', '')

    expect(mechanics.map((c) => c.number)).toEqual([1, 2, 3, 4, 5, 6, 7, 8, 9, 10])
    expect(thermalWaves.map((c) => c.number)).toEqual([11, 12, 13, 14, 15, 16, 17])
    expect(electromagnetism.map((c) => c.number)).toEqual([18, 19, 20, 21, 22, 23])
    expect(opticsModern.map((c) => c.number)).toEqual([24, 25, 26, 27, 28, 29, 30, 31, 32])
  })

  it('filters by chapter number, Chinese title, and English title', () => {
    expect(filterChaptersForQuickNav(CHAPTERS, 'all', 'ch 15').some((c) => c.number === 15)).toBe(true)
    expect(filterChaptersForQuickNav(CHAPTERS, 'all', '熱力學').map((c) => c.number)).toContain(15)
    expect(filterChaptersForQuickNav(CHAPTERS, 'all', 'Relativity').map((c) => c.number)).toContain(28)
  })

  it('groups chapters into 6 parts while preserving order', () => {
    const groups = groupChaptersByPart(CHAPTERS)
    expect(groups).toHaveLength(6)
    expect(groups[0]?.chapters[0]?.number).toBe(1)
    expect(groups[5]?.chapters[groups[5]!.chapters.length - 1]?.number).toBe(32)
  })
})
