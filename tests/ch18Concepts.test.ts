import { describe, expect, it } from 'vitest'
import { CH18_CONCEPT_MAP } from '../data/chapterConcepts/ch18'
import {
  computeChapterConceptProgress,
  countAnsweredQuizQuestions,
  countCorrectQuizAnswers,
  getAdjacentConcepts,
  getAllChapterFlashcards,
  getAllChapterProblems,
  getAllConceptSectionIds,
  getConceptBySlug
} from '../utils/chapterConcepts'

describe('CH18_CONCEPT_MAP integrity', () => {
  it('has valid metadata, 3 groups, 8 concepts, and unique slugs', () => {
    expect(CH18_CONCEPT_MAP.chapterNumber).toBe(18)
    expect(CH18_CONCEPT_MAP.chapterKey).toBe('ch18')
    expect(CH18_CONCEPT_MAP.groups.length).toBe(3)
    expect(CH18_CONCEPT_MAP.concepts.length).toBe(8)

    const groupIds = new Set(CH18_CONCEPT_MAP.groups.map((g) => g.id))
    const slugs = new Set<string>()
    for (const c of CH18_CONCEPT_MAP.concepts) {
      expect(groupIds.has(c.groupId)).toBe(true)
      expect(slugs.has(c.slug)).toBe(false)
      slugs.add(c.slug)
      expect(c.flashcards.length).toBeGreaterThanOrEqual(2)
      expect(c.problems.length).toBeGreaterThanOrEqual(1)
      expect(c.quizQuestions.length).toBe(3)
    }
  })

  it('has 17 unique section IDs and 34 globally unique quiz questions', () => {
    const sectionIds = getAllConceptSectionIds(CH18_CONCEPT_MAP)
    expect(sectionIds.length).toBe(17)
    expect(new Set(sectionIds).size).toBe(17)
    expect(CH18_CONCEPT_MAP.reviewQuizQuestions.length).toBe(10)

    const allQuestions = [
      ...CH18_CONCEPT_MAP.concepts.flatMap((c) => c.quizQuestions),
      ...CH18_CONCEPT_MAP.reviewQuizQuestions
    ]
    const qIds = new Set<string>()
    for (const q of allQuestions) {
      expect(qIds.has(q.id)).toBe(false)
      qIds.add(q.id)
      expect(q.options.length).toBe(4)
      expect(q.options.some((o) => o.id === q.correctId)).toBe(true)
    }
    expect(qIds.size).toBe(34)
  })

  it('supports lookup, aggregation, and progress helpers', () => {
    const first = getConceptBySlug(CH18_CONCEPT_MAP, 'c1-charge-quantization')
    expect(first?.badge).toBe('18-1')
    expect(getAdjacentConcepts(CH18_CONCEPT_MAP, 'c1-charge-quantization').prev).toBeNull()
    expect(getAllChapterFlashcards(CH18_CONCEPT_MAP).length).toBeGreaterThanOrEqual(13)
    expect(getAllChapterProblems(CH18_CONCEPT_MAP).length).toBeGreaterThanOrEqual(8)

    const sample = { 'ch18-c1-q1': 'b', 'ch18-c1-q2': 'c' }
    expect(countAnsweredQuizQuestions(first!.quizQuestions, sample)).toBe(2)
    expect(countCorrectQuizAnswers(first!.quizQuestions, sample)).toBe(1)

    const progress = computeChapterConceptProgress(CH18_CONCEPT_MAP, [
      'ch18-c1-learn',
      'ch18-c1-practice'
    ])
    expect(progress.completedUnits).toBe(2)
    expect(progress.totalUnits).toBe(17)
    expect(progress.completedConcepts).toBe(1)
  })
})
