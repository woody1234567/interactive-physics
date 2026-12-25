import { describe, expect, it } from 'vitest'
import { CH14_CONCEPT_MAP } from '../data/chapterConcepts/ch14'
import {
  computeChapterConceptProgress,
  getAllChapterFlashcards,
  getAllChapterProblems,
  getAllConceptSectionIds,
  getConceptBySlug
} from '../utils/chapterConcepts'

describe('CH14_CONCEPT_MAP integrity', () => {
  it('has valid metadata, 3 groups, 7 concepts, and unique IDs', () => {
    expect(CH14_CONCEPT_MAP.chapterNumber).toBe(14)
    expect(CH14_CONCEPT_MAP.chapterKey).toBe('ch14')
    expect(CH14_CONCEPT_MAP.groups.length).toBe(3)
    expect(CH14_CONCEPT_MAP.concepts.length).toBe(7)

    const sectionIds = getAllConceptSectionIds(CH14_CONCEPT_MAP)
    expect(sectionIds.length).toBe(15)
    expect(new Set(sectionIds).size).toBe(15)
    expect(CH14_CONCEPT_MAP.reviewQuizQuestions.length).toBe(10)

    const allQuestions = [
      ...CH14_CONCEPT_MAP.concepts.flatMap((c) => c.quizQuestions),
      ...CH14_CONCEPT_MAP.reviewQuizQuestions
    ]
    const qIds = new Set<string>()
    for (const q of allQuestions) {
      expect(qIds.has(q.id)).toBe(false)
      qIds.add(q.id)
      expect(q.options.length).toBe(4)
      expect(q.options.some((o) => o.id === q.correctId)).toBe(true)
    }
    expect(qIds.size).toBe(31)
    expect(getConceptBySlug(CH14_CONCEPT_MAP, 'c1-mole-avogadro')?.badge).toBe('14-1')
    expect(getAllChapterFlashcards(CH14_CONCEPT_MAP).length).toBeGreaterThanOrEqual(14)
    expect(getAllChapterProblems(CH14_CONCEPT_MAP).length).toBe(7)
    expect(computeChapterConceptProgress(CH14_CONCEPT_MAP, ['ch14-c1-learn']).totalUnits).toBe(15)
  })
})
