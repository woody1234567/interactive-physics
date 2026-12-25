import { describe, expect, it } from 'vitest'
import { CH08_CONCEPT_MAP } from '../data/chapterConcepts/ch08'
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

describe('CH08_CONCEPT_MAP integrity', () => {
  it('has valid metadata, 3 groups, 7 concepts, and unique slugs', () => {
    expect(CH08_CONCEPT_MAP.chapterNumber).toBe(8)
    expect(CH08_CONCEPT_MAP.chapterKey).toBe('ch08')
    expect(CH08_CONCEPT_MAP.groups.length).toBe(3)
    expect(CH08_CONCEPT_MAP.concepts.length).toBe(7)

    const groupIds = new Set(CH08_CONCEPT_MAP.groups.map((g) => g.id))
    const slugs = new Set<string>()
    for (const c of CH08_CONCEPT_MAP.concepts) {
      expect(groupIds.has(c.groupId)).toBe(true)
      expect(slugs.has(c.slug)).toBe(false)
      slugs.add(c.slug)
      expect(c.flashcards.length).toBeGreaterThanOrEqual(1)
      expect(c.problems.length).toBeGreaterThanOrEqual(1)
      expect(c.quizQuestions.length).toBe(3)
    }
  })

  it('has 15 unique section IDs and 31 globally unique quiz questions', () => {
    const sectionIds = getAllConceptSectionIds(CH08_CONCEPT_MAP)
    expect(sectionIds.length).toBe(15)
    expect(new Set(sectionIds).size).toBe(15)
    expect(CH08_CONCEPT_MAP.reviewQuizQuestions.length).toBe(10)

    const allQuestions = [
      ...CH08_CONCEPT_MAP.concepts.flatMap((c) => c.quizQuestions),
      ...CH08_CONCEPT_MAP.reviewQuizQuestions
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

  it('supports lookup, aggregation, and progress helpers', () => {
    const first = getConceptBySlug(CH08_CONCEPT_MAP, 'c1-angular-displacement')
    expect(first?.badge).toBe('8-1')
    expect(getAdjacentConcepts(CH08_CONCEPT_MAP, 'c1-angular-displacement').prev).toBeNull()
    expect(getAllChapterFlashcards(CH08_CONCEPT_MAP).length).toBeGreaterThanOrEqual(12)
    expect(getAllChapterProblems(CH08_CONCEPT_MAP).length).toBeGreaterThanOrEqual(7)

    const sample = { 'ch08-c1-q1': 'a', 'ch08-c1-q2': 'a' }
    expect(countAnsweredQuizQuestions(first!.quizQuestions, sample)).toBe(2)
    expect(countCorrectQuizAnswers(first!.quizQuestions, sample)).toBe(1)

    const progress = computeChapterConceptProgress(CH08_CONCEPT_MAP, [
      'ch08-c1-learn',
      'ch08-c1-practice'
    ])
    expect(progress.completedUnits).toBe(2)
    expect(progress.totalUnits).toBe(15)
    expect(progress.completedConcepts).toBe(1)
  })
})
