import { describe, expect, it } from 'vitest'
import { CH05_CONCEPT_MAP } from '../data/chapterConcepts/ch05'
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

describe('CH05_CONCEPT_MAP integrity', () => {
  it('has valid chapter metadata, groups, and unique slugs', () => {
    expect(CH05_CONCEPT_MAP.chapterNumber).toBe(5)
    expect(CH05_CONCEPT_MAP.chapterKey).toBe('ch05')
    expect(CH05_CONCEPT_MAP.groups.length).toBe(3)
    expect(CH05_CONCEPT_MAP.concepts.length).toBe(7)

    const groupIds = new Set(CH05_CONCEPT_MAP.groups.map((g) => g.id))
    const slugs = new Set<string>()
    for (const c of CH05_CONCEPT_MAP.concepts) {
      expect(groupIds.has(c.groupId)).toBe(true)
      expect(slugs.has(c.slug)).toBe(false)
      slugs.add(c.slug)
      expect(c.flashcards.length).toBeGreaterThanOrEqual(2)
      expect(c.problems.length).toBeGreaterThanOrEqual(1)
      expect(c.quizQuestions.length).toBe(3)
    }
  })

  it('has 15 unique section IDs and globally unique quiz question IDs with 4 options each', () => {
    const sectionIds = getAllConceptSectionIds(CH05_CONCEPT_MAP)
    expect(sectionIds.length).toBe(CH05_CONCEPT_MAP.concepts.length * 2 + 1)
    expect(new Set(sectionIds).size).toBe(15)

    expect(CH05_CONCEPT_MAP.reviewQuizQuestions.length).toBe(10)

    const allQuestions = [
      ...CH05_CONCEPT_MAP.concepts.flatMap((c) => c.quizQuestions),
      ...CH05_CONCEPT_MAP.reviewQuizQuestions
    ]
    const qIds = new Set<string>()
    for (const q of allQuestions) {
      expect(qIds.has(q.id)).toBe(false)
      qIds.add(q.id)
      expect(q.options.length).toBe(4)
      expect(q.options.some((o) => o.id === q.correctId)).toBe(true)
    }
    expect(qIds.size).toBe(31)
  })

  it('supports lookup, aggregation, quiz counting, and progress helpers', () => {
    const first = getConceptBySlug(CH05_CONCEPT_MAP, 'c1-uniform-circular-period')
    expect(first?.badge).toBe('5-1')
    expect(getAdjacentConcepts(CH05_CONCEPT_MAP, 'c1-uniform-circular-period').prev).toBeNull()
    expect(getAdjacentConcepts(CH05_CONCEPT_MAP, 'c1-uniform-circular-period').next?.slug).toBe(
      'c2-centripetal-acceleration'
    )

    expect(getAllChapterFlashcards(CH05_CONCEPT_MAP).length).toBeGreaterThanOrEqual(14)
    expect(getAllChapterProblems(CH05_CONCEPT_MAP).length).toBeGreaterThanOrEqual(7)

    const sampleAnswers = { 'c1-q1': 'b', 'c1-q2': 'a' }
    expect(countAnsweredQuizQuestions(first!.quizQuestions, sampleAnswers)).toBe(2)
    expect(countCorrectQuizAnswers(first!.quizQuestions, sampleAnswers)).toBe(1)

    const progress = computeChapterConceptProgress(CH05_CONCEPT_MAP, [
      'ch05-c1-learn',
      'ch05-c1-practice'
    ])
    expect(progress.completedUnits).toBe(2)
    expect(progress.totalUnits).toBe(15)
    expect(progress.completedConcepts).toBe(1)
    expect(progress.reviewCompleted).toBe(false)
  })
})
