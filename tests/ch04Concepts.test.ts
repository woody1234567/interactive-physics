import { describe, expect, it } from 'vitest'
import { CH04_CONCEPT_MAP } from '../data/chapterConcepts/ch04'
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

describe('CH04_CONCEPT_MAP integrity', () => {
  it('has valid chapter metadata, groups, and unique slugs', () => {
    expect(CH04_CONCEPT_MAP.chapterNumber).toBe(4)
    expect(CH04_CONCEPT_MAP.chapterKey).toBe('ch04')
    expect(CH04_CONCEPT_MAP.groups.length).toBe(3)
    expect(CH04_CONCEPT_MAP.concepts.length).toBe(10)

    const groupIds = new Set(CH04_CONCEPT_MAP.groups.map((g) => g.id))
    const slugs = new Set<string>()
    for (const c of CH04_CONCEPT_MAP.concepts) {
      expect(groupIds.has(c.groupId)).toBe(true)
      expect(slugs.has(c.slug)).toBe(false)
      slugs.add(c.slug)
      expect(c.flashcards.length).toBeGreaterThanOrEqual(2)
      expect(c.problems.length).toBeGreaterThanOrEqual(1)
      expect(c.quizQuestions.length).toBe(3)
    }
  })

  it('has 21 unique section IDs and globally unique quiz question IDs with 4 options each', () => {
    const sectionIds = getAllConceptSectionIds(CH04_CONCEPT_MAP)
    expect(sectionIds.length).toBe(CH04_CONCEPT_MAP.concepts.length * 2 + 1)
    expect(new Set(sectionIds).size).toBe(21)

    expect(CH04_CONCEPT_MAP.reviewQuizQuestions.length).toBe(10)

    const allQuestions = [
      ...CH04_CONCEPT_MAP.concepts.flatMap((c) => c.quizQuestions),
      ...CH04_CONCEPT_MAP.reviewQuizQuestions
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

  it('supports lookup, aggregation, quiz counting, and progress helpers', () => {
    const first = getConceptBySlug(CH04_CONCEPT_MAP, 'c1-inertia-first-law')
    expect(first?.badge).toBe('4-1')
    expect(getAdjacentConcepts(CH04_CONCEPT_MAP, 'c1-inertia-first-law').prev).toBeNull()
    expect(getAdjacentConcepts(CH04_CONCEPT_MAP, 'c1-inertia-first-law').next?.slug).toBe(
      'c2-second-law-1d'
    )

    expect(getAllChapterFlashcards(CH04_CONCEPT_MAP).length).toBeGreaterThanOrEqual(20)
    expect(getAllChapterProblems(CH04_CONCEPT_MAP).length).toBeGreaterThanOrEqual(10)

    const sampleAnswers = { 'c1-q1': 'a', 'c1-q2': 'c' }
    expect(countAnsweredQuizQuestions(first!.quizQuestions, sampleAnswers)).toBe(2)
    expect(countCorrectQuizAnswers(first!.quizQuestions, sampleAnswers)).toBe(1)

    const progress = computeChapterConceptProgress(CH04_CONCEPT_MAP, [
      'ch04-c1-learn',
      'ch04-c1-practice'
    ])
    expect(progress.completedUnits).toBe(2)
    expect(progress.totalUnits).toBe(21)
    expect(progress.completedConcepts).toBe(1)
    expect(progress.reviewCompleted).toBe(false)
  })
})
