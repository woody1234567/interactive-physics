import { describe, expect, it } from 'vitest'
import { CH03_CONCEPT_MAP } from '../data/chapterConcepts/ch03'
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

describe('CH03_CONCEPT_MAP integrity', () => {
  it('has valid chapter metadata, groups, and unique slugs', () => {
    expect(CH03_CONCEPT_MAP.chapterNumber).toBe(3)
    expect(CH03_CONCEPT_MAP.chapterKey).toBe('ch03')
    expect(CH03_CONCEPT_MAP.groups.length).toBe(3)
    expect(CH03_CONCEPT_MAP.concepts.length).toBe(6)

    const groupIds = new Set(CH03_CONCEPT_MAP.groups.map((g) => g.id))
    const slugs = new Set<string>()
    for (const c of CH03_CONCEPT_MAP.concepts) {
      expect(groupIds.has(c.groupId)).toBe(true)
      expect(slugs.has(c.slug)).toBe(false)
      slugs.add(c.slug)
      expect(c.flashcards.length).toBeGreaterThanOrEqual(2)
      expect(c.problems.length).toBeGreaterThanOrEqual(1)
      expect(c.quizQuestions.length).toBe(3)
    }
  })

  it('has 13 unique section IDs and globally unique quiz question IDs with 4 options each', () => {
    const sectionIds = getAllConceptSectionIds(CH03_CONCEPT_MAP)
    expect(sectionIds.length).toBe(CH03_CONCEPT_MAP.concepts.length * 2 + 1)
    expect(new Set(sectionIds).size).toBe(13)

    expect(CH03_CONCEPT_MAP.reviewQuizQuestions.length).toBe(10)

    const allQuestions = [
      ...CH03_CONCEPT_MAP.concepts.flatMap((c) => c.quizQuestions),
      ...CH03_CONCEPT_MAP.reviewQuizQuestions
    ]
    const qIds = new Set<string>()
    for (const q of allQuestions) {
      expect(qIds.has(q.id)).toBe(false)
      qIds.add(q.id)
      expect(q.options.length).toBe(4)
      expect(q.options.some((o) => o.id === q.correctId)).toBe(true)
    }
    expect(qIds.size).toBe(28)
  })

  it('supports lookup, aggregation, quiz counting, and progress helpers', () => {
    const first = getConceptBySlug(CH03_CONCEPT_MAP, 'c1-2d-motion-vectors')
    expect(first?.badge).toBe('3-1')
    expect(getAdjacentConcepts(CH03_CONCEPT_MAP, 'c1-2d-motion-vectors').prev).toBeNull()
    expect(getAdjacentConcepts(CH03_CONCEPT_MAP, 'c1-2d-motion-vectors').next?.slug).toBe(
      'c2-independent-xy-motion'
    )

    expect(getAllChapterFlashcards(CH03_CONCEPT_MAP).length).toBeGreaterThanOrEqual(12)
    expect(getAllChapterProblems(CH03_CONCEPT_MAP).length).toBeGreaterThanOrEqual(6)

    const sampleAnswers = { 'c1-q1': 'b', 'c1-q2': 'a' }
    expect(countAnsweredQuizQuestions(first!.quizQuestions, sampleAnswers)).toBe(2)
    expect(countCorrectQuizAnswers(first!.quizQuestions, sampleAnswers)).toBe(1)

    const progress = computeChapterConceptProgress(CH03_CONCEPT_MAP, [
      'ch03-c1-learn',
      'ch03-c1-practice'
    ])
    expect(progress.completedUnits).toBe(2)
    expect(progress.totalUnits).toBe(13)
    expect(progress.completedConcepts).toBe(1)
    expect(progress.reviewCompleted).toBe(false)
  })
})
