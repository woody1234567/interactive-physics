import { describe, expect, it } from 'vitest'
import { CH13_CONCEPT_MAP } from '../data/chapterConcepts/ch13'
import {
  computeChapterConceptProgress,
  getAllChapterFlashcards,
  getAllChapterProblems,
  getAllConceptSectionIds,
  getConceptBySlug
} from '../utils/chapterConcepts'

describe('CH13_CONCEPT_MAP integrity', () => {
  it('has valid metadata, 3 groups, 6 concepts, and unique IDs', () => {
    expect(CH13_CONCEPT_MAP.chapterNumber).toBe(13)
    expect(CH13_CONCEPT_MAP.chapterKey).toBe('ch13')
    expect(CH13_CONCEPT_MAP.groups.length).toBe(3)
    expect(CH13_CONCEPT_MAP.concepts.length).toBe(6)

    const sectionIds = getAllConceptSectionIds(CH13_CONCEPT_MAP)
    expect(sectionIds.length).toBe(13)
    expect(new Set(sectionIds).size).toBe(13)
    expect(CH13_CONCEPT_MAP.reviewQuizQuestions.length).toBe(10)

    const allQuestions = [
      ...CH13_CONCEPT_MAP.concepts.flatMap((c) => c.quizQuestions),
      ...CH13_CONCEPT_MAP.reviewQuizQuestions
    ]
    const qIds = new Set<string>()
    for (const q of allQuestions) {
      expect(qIds.has(q.id)).toBe(false)
      qIds.add(q.id)
      expect(q.options.length).toBe(4)
      expect(q.options.some((o) => o.id === q.correctId)).toBe(true)
    }
    expect(qIds.size).toBe(28)
    expect(getConceptBySlug(CH13_CONCEPT_MAP, 'c1-convection')?.badge).toBe('13-1')
    expect(getAllChapterFlashcards(CH13_CONCEPT_MAP).length).toBeGreaterThanOrEqual(12)
    expect(getAllChapterProblems(CH13_CONCEPT_MAP).length).toBe(6)
    expect(computeChapterConceptProgress(CH13_CONCEPT_MAP, ['ch13-c1-learn']).totalUnits).toBe(13)
  })
})
