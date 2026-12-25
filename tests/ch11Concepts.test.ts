import { describe, expect, it } from 'vitest'
import { CH11_CONCEPT_MAP } from '../data/chapterConcepts/ch11'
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

describe('CH11_CONCEPT_MAP integrity', () => {
  it('has valid chapter metadata, groups, and unique slugs', () => {
    expect(CH11_CONCEPT_MAP.chapterNumber).toBe(11)
    expect(CH11_CONCEPT_MAP.chapterKey).toBe('ch11')
    expect(CH11_CONCEPT_MAP.groups.length).toBe(3)
    expect(CH11_CONCEPT_MAP.concepts.length).toBe(9)

    const groupIds = new Set(CH11_CONCEPT_MAP.groups.map((g) => g.id))
    const slugs = new Set<string>()
    for (const c of CH11_CONCEPT_MAP.concepts) {
      expect(groupIds.has(c.groupId)).toBe(true)
      expect(slugs.has(c.slug)).toBe(false)
      slugs.add(c.slug)
      expect(c.flashcards.length).toBeGreaterThanOrEqual(2)
      expect(c.problems.length).toBeGreaterThanOrEqual(1)
      expect(c.quizQuestions.length).toBe(3)
    }
  })

  it('has 19 unique section IDs and 37 globally unique quiz questions', () => {
    const sectionIds = getAllConceptSectionIds(CH11_CONCEPT_MAP)
    expect(sectionIds.length).toBe(CH11_CONCEPT_MAP.concepts.length * 2 + 1)
    expect(new Set(sectionIds).size).toBe(19)
    expect(CH11_CONCEPT_MAP.reviewQuizQuestions.length).toBe(10)

    const allQuestions = [
      ...CH11_CONCEPT_MAP.concepts.flatMap((c) => c.quizQuestions),
      ...CH11_CONCEPT_MAP.reviewQuizQuestions
    ]
    const qIds = new Set<string>()
    for (const q of allQuestions) {
      expect(qIds.has(q.id)).toBe(false)
      qIds.add(q.id)
      expect(q.options.length).toBe(4)
      expect(q.options.some((o) => o.id === q.correctId)).toBe(true)
    }
    expect(qIds.size).toBe(37)
  })

  it('supports lookup, aggregation, and progress math', () => {
    const first = getConceptBySlug(CH11_CONCEPT_MAP, 'c1-density-and-pressure')
    expect(first?.badge).toBe('11-1')
    expect(getAdjacentConcepts(CH11_CONCEPT_MAP, 'c1-density-and-pressure').prev).toBeNull()
    expect(getAdjacentConcepts(CH11_CONCEPT_MAP, 'c1-density-and-pressure').next?.slug).toBe(
      'c2-pressure-and-depth'
    )

    expect(getAllChapterFlashcards(CH11_CONCEPT_MAP).length).toBeGreaterThanOrEqual(18)
    expect(getAllChapterProblems(CH11_CONCEPT_MAP).length).toBe(9)

    const sampleAnswers = { 'c1-q1': 'c', 'c1-q2': 'a' }
    expect(countAnsweredQuizQuestions(first!.quizQuestions, sampleAnswers)).toBe(2)
    expect(countCorrectQuizAnswers(first!.quizQuestions, sampleAnswers)).toBe(1)

    const progress = computeChapterConceptProgress(CH11_CONCEPT_MAP, [
      'ch11-c1-learn',
      'ch11-c1-practice'
    ])
    expect(progress.completedUnits).toBe(2)
    expect(progress.totalUnits).toBe(19)
    expect(progress.completedConcepts).toBe(1)
    expect(progress.reviewCompleted).toBe(false)
  })
})
