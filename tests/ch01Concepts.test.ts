import { describe, expect, it } from 'vitest'
import { CH01_CONCEPT_MAP } from '../data/chapterConcepts/ch01'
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

describe('CH01_CONCEPT_MAP integrity', () => {
  it('has valid chapter metadata, groups, and unique slugs', () => {
    expect(CH01_CONCEPT_MAP.chapterNumber).toBe(1)
    expect(CH01_CONCEPT_MAP.chapterKey).toBe('ch01')
    expect(CH01_CONCEPT_MAP.groups.length).toBe(3)
    expect(CH01_CONCEPT_MAP.concepts.length).toBe(8)

    const groupIds = new Set(CH01_CONCEPT_MAP.groups.map((g) => g.id))
    const slugs = new Set<string>()
    for (const c of CH01_CONCEPT_MAP.concepts) {
      expect(groupIds.has(c.groupId)).toBe(true)
      expect(slugs.has(c.slug)).toBe(false)
      slugs.add(c.slug)
      expect(c.flashcards.length).toBeGreaterThanOrEqual(2)
      expect(c.problems.length).toBeGreaterThanOrEqual(1)
      expect(c.quizQuestions.length).toBe(3)
    }
  })

  it('has 17 unique section IDs and globally unique quiz question IDs with 4 options each', () => {
    const sectionIds = getAllConceptSectionIds(CH01_CONCEPT_MAP)
    expect(sectionIds.length).toBe(CH01_CONCEPT_MAP.concepts.length * 2 + 1)
    expect(new Set(sectionIds).size).toBe(17)

    expect(CH01_CONCEPT_MAP.reviewQuizQuestions.length).toBe(10)

    const allQuestions = [
      ...CH01_CONCEPT_MAP.concepts.flatMap((c) => c.quizQuestions),
      ...CH01_CONCEPT_MAP.reviewQuizQuestions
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

  it('supports lookup, aggregation, quiz counting, and progress helpers', () => {
    const first = getConceptBySlug(CH01_CONCEPT_MAP, 'c1-units-and-prefixes')
    expect(first?.badge).toBe('1-1')
    expect(getAdjacentConcepts(CH01_CONCEPT_MAP, 'c1-units-and-prefixes').prev).toBeNull()
    expect(getAdjacentConcepts(CH01_CONCEPT_MAP, 'c1-units-and-prefixes').next?.slug).toBe(
      'c2-unit-conversion'
    )

    expect(getAllChapterFlashcards(CH01_CONCEPT_MAP).length).toBeGreaterThanOrEqual(16)
    expect(getAllChapterProblems(CH01_CONCEPT_MAP).length).toBeGreaterThanOrEqual(8)

    const sampleAnswers = { 'c1-q1': 'c', 'c1-q2': 'a' }
    expect(countAnsweredQuizQuestions(first!.quizQuestions, sampleAnswers)).toBe(2)
    expect(countCorrectQuizAnswers(first!.quizQuestions, sampleAnswers)).toBe(1)

    const progress = computeChapterConceptProgress(CH01_CONCEPT_MAP, [
      'ch01-c1-learn',
      'ch01-c1-practice'
    ])
    expect(progress.completedUnits).toBe(2)
    expect(progress.totalUnits).toBe(17)
    expect(progress.completedConcepts).toBe(1)
    expect(progress.reviewCompleted).toBe(false)
  })
})
