import { describe, expect, it } from 'vitest'
import { CH15_CONCEPT_MAP } from '../data/chapterConcepts/ch15'
import {
  computeChapterConceptProgress,
  getAllChapterFlashcards,
  getAllChapterProblems,
  getAllConceptSectionIds,
  getConceptBySlug
} from '../utils/chapterConcepts'

describe('CH15_CONCEPT_MAP integrity', () => {
  it('has valid metadata, 3 groups, 9 concepts, and unique IDs', () => {
    expect(CH15_CONCEPT_MAP.chapterNumber).toBe(15)
    expect(CH15_CONCEPT_MAP.chapterKey).toBe('ch15')
    expect(CH15_CONCEPT_MAP.groups.length).toBe(3)
    expect(CH15_CONCEPT_MAP.concepts.length).toBe(9)

    const sectionIds = getAllConceptSectionIds(CH15_CONCEPT_MAP)
    expect(sectionIds.length).toBe(19)
    expect(new Set(sectionIds).size).toBe(19)
    expect(CH15_CONCEPT_MAP.reviewQuizQuestions.length).toBe(10)

    const allQuestions = [
      ...CH15_CONCEPT_MAP.concepts.flatMap((c) => c.quizQuestions),
      ...CH15_CONCEPT_MAP.reviewQuizQuestions
    ]
    const qIds = new Set<string>()
    for (const q of allQuestions) {
      expect(qIds.has(q.id)).toBe(false)
      qIds.add(q.id)
      expect(q.options.length).toBe(4)
      expect(q.options.some((o) => o.id === q.correctId)).toBe(true)
    }
    expect(qIds.size).toBe(37)
    expect(getConceptBySlug(CH15_CONCEPT_MAP, 'c1-systems-zeroth-first-law')?.badge).toBe('15-1')
    expect(getAllChapterFlashcards(CH15_CONCEPT_MAP).length).toBeGreaterThanOrEqual(18)
    expect(getAllChapterProblems(CH15_CONCEPT_MAP).length).toBe(9)
    expect(computeChapterConceptProgress(CH15_CONCEPT_MAP, ['ch15-c1-learn']).totalUnits).toBe(19)
  })
})
