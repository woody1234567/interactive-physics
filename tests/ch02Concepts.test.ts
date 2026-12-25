import { describe, expect, it } from 'vitest'
import { CH02_CONCEPT_MAP } from '../data/chapterConcepts/ch02'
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

describe('CH02_CONCEPT_MAP integrity', () => {
  it('has valid chapter metadata, groups, and unique slugs', () => {
    expect(CH02_CONCEPT_MAP.chapterNumber).toBe(2)
    expect(CH02_CONCEPT_MAP.chapterKey).toBe('ch02')
    expect(CH02_CONCEPT_MAP.groups.length).toBe(3)
    expect(CH02_CONCEPT_MAP.concepts.length).toBe(7)

    const groupIds = new Set(CH02_CONCEPT_MAP.groups.map((g) => g.id))
    const slugs = new Set<string>()
    for (const c of CH02_CONCEPT_MAP.concepts) {
      expect(groupIds.has(c.groupId)).toBe(true)
      expect(slugs.has(c.slug)).toBe(false)
      slugs.add(c.slug)
      expect(c.flashcards.length).toBeGreaterThanOrEqual(2)
      expect(c.problems.length).toBeGreaterThanOrEqual(1)
      expect(c.quizQuestions.length).toBe(3)
    }
  })

  it('has 15 unique section IDs and globally unique quiz question IDs with 4 options each', () => {
    const sectionIds = getAllConceptSectionIds(CH02_CONCEPT_MAP)
    expect(sectionIds.length).toBe(CH02_CONCEPT_MAP.concepts.length * 2 + 1)
    expect(new Set(sectionIds).size).toBe(15)

    expect(CH02_CONCEPT_MAP.reviewQuizQuestions.length).toBe(10)

    const allQuestions = [
      ...CH02_CONCEPT_MAP.concepts.flatMap((c) => c.quizQuestions),
      ...CH02_CONCEPT_MAP.reviewQuizQuestions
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
    const first = getConceptBySlug(CH02_CONCEPT_MAP, 'c1-displacement-vs-distance')
    expect(first?.badge).toBe('2-1')
    expect(getAdjacentConcepts(CH02_CONCEPT_MAP, 'c1-displacement-vs-distance').prev).toBeNull()
    expect(getAdjacentConcepts(CH02_CONCEPT_MAP, 'c1-displacement-vs-distance').next?.slug).toBe(
      'c2-speed-and-velocity'
    )

    expect(getAllChapterFlashcards(CH02_CONCEPT_MAP).length).toBeGreaterThanOrEqual(14)
    expect(getAllChapterProblems(CH02_CONCEPT_MAP).length).toBeGreaterThanOrEqual(7)

    const sampleAnswers = { 'c1-q1': 'c', 'c1-q2': 'a' }
    expect(countAnsweredQuizQuestions(first!.quizQuestions, sampleAnswers)).toBe(2)
    expect(countCorrectQuizAnswers(first!.quizQuestions, sampleAnswers)).toBe(1)

    const progress = computeChapterConceptProgress(CH02_CONCEPT_MAP, [
      'ch02-c1-learn',
      'ch02-c1-practice'
    ])
    expect(progress.completedUnits).toBe(2)
    expect(progress.totalUnits).toBe(15)
    expect(progress.completedConcepts).toBe(1)
    expect(progress.reviewCompleted).toBe(false)
  })
})
