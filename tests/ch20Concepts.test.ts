import { describe, expect, it } from 'vitest'
import { CH20_CONCEPT_MAP } from '../data/chapterConcepts/ch20'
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

describe('CH20_CONCEPT_MAP integrity', () => {
  it('has valid metadata, 3 groups, 10 concepts, and unique slugs', () => {
    expect(CH20_CONCEPT_MAP.chapterNumber).toBe(20)
    expect(CH20_CONCEPT_MAP.chapterKey).toBe('ch20')
    expect(CH20_CONCEPT_MAP.groups.length).toBe(3)
    expect(CH20_CONCEPT_MAP.concepts.length).toBe(10)

    const groupIds = new Set(CH20_CONCEPT_MAP.groups.map((g) => g.id))
    const slugs = new Set<string>()
    for (const c of CH20_CONCEPT_MAP.concepts) {
      expect(groupIds.has(c.groupId)).toBe(true)
      expect(slugs.has(c.slug)).toBe(false)
      slugs.add(c.slug)
      expect(c.flashcards.length).toBeGreaterThanOrEqual(2)
      expect(c.problems.length).toBeGreaterThanOrEqual(1)
      expect(c.quizQuestions.length).toBe(3)
    }
  })

  it('has 21 unique section IDs and 40 globally unique quiz questions', () => {
    const sectionIds = getAllConceptSectionIds(CH20_CONCEPT_MAP)
    expect(sectionIds.length).toBe(21)
    expect(new Set(sectionIds).size).toBe(21)
    expect(CH20_CONCEPT_MAP.reviewQuizQuestions.length).toBe(10)

    const allQuestions = [
      ...CH20_CONCEPT_MAP.concepts.flatMap((c) => c.quizQuestions),
      ...CH20_CONCEPT_MAP.reviewQuizQuestions
    ]
    const qIds = new Set<string>()
    for (const q of allQuestions) {
      expect(qIds.has(q.id)).toBe(false)
      qIds.add(q.id)
      expect(q.options.length).toBe(4)
      expect(q.options.some((o) => o.id === q.correctId)).toBe(true)
    }
    expect(qIds.size).toBe(40)
  })

  it('supports lookup, aggregation, and progress helpers', () => {
    const first = getConceptBySlug(CH20_CONCEPT_MAP, 'c1-emf-current')
    expect(first?.badge).toBe('20-1')
    expect(getAdjacentConcepts(CH20_CONCEPT_MAP, 'c1-emf-current').prev).toBeNull()
    expect(getAllChapterFlashcards(CH20_CONCEPT_MAP).length).toBeGreaterThanOrEqual(15)
    expect(getAllChapterProblems(CH20_CONCEPT_MAP).length).toBeGreaterThanOrEqual(10)

    const sample = { 'ch20-c1-q1': 'b', 'ch20-c1-q2': 'a' }
    expect(countAnsweredQuizQuestions(first!.quizQuestions, sample)).toBe(2)
    expect(countCorrectQuizAnswers(first!.quizQuestions, sample)).toBe(1)

    const progress = computeChapterConceptProgress(CH20_CONCEPT_MAP, [
      'ch20-c1-learn',
      'ch20-c1-practice'
    ])
    expect(progress.completedUnits).toBe(2)
    expect(progress.totalUnits).toBe(21)
    expect(progress.completedConcepts).toBe(1)
  })
})
