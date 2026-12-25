import { describe, expect, it } from 'vitest'
import { CH12_CONCEPT_MAP } from '../data/chapterConcepts/ch12'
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

describe('CH12_CONCEPT_MAP integrity', () => {
  it('has valid metadata, 3 groups, 9 concepts, and unique slugs', () => {
    expect(CH12_CONCEPT_MAP.chapterNumber).toBe(12)
    expect(CH12_CONCEPT_MAP.chapterKey).toBe('ch12')
    expect(CH12_CONCEPT_MAP.groups.length).toBe(3)
    expect(CH12_CONCEPT_MAP.concepts.length).toBe(9)

    const groupIds = new Set(CH12_CONCEPT_MAP.groups.map((g) => g.id))
    const slugs = new Set<string>()
    for (const c of CH12_CONCEPT_MAP.concepts) {
      expect(groupIds.has(c.groupId)).toBe(true)
      expect(slugs.has(c.slug)).toBe(false)
      slugs.add(c.slug)
      expect(c.flashcards.length).toBeGreaterThanOrEqual(2)
      expect(c.problems.length).toBeGreaterThanOrEqual(1)
      expect(c.quizQuestions.length).toBe(3)
    }
  })

  it('has 19 unique section IDs and 37 globally unique quiz questions', () => {
    const sectionIds = getAllConceptSectionIds(CH12_CONCEPT_MAP)
    expect(sectionIds.length).toBe(19)
    expect(new Set(sectionIds).size).toBe(19)
    expect(CH12_CONCEPT_MAP.reviewQuizQuestions.length).toBe(10)

    const allQuestions = [
      ...CH12_CONCEPT_MAP.concepts.flatMap((c) => c.quizQuestions),
      ...CH12_CONCEPT_MAP.reviewQuizQuestions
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
    const first = getConceptBySlug(CH12_CONCEPT_MAP, 'c1-temperature-scales')
    expect(first?.badge).toBe('12-1')
    expect(getAdjacentConcepts(CH12_CONCEPT_MAP, 'c1-temperature-scales').next?.slug).toBe(
      'c2-thermometers-and-thermography'
    )
    expect(getAllChapterFlashcards(CH12_CONCEPT_MAP).length).toBeGreaterThanOrEqual(18)
    expect(getAllChapterProblems(CH12_CONCEPT_MAP).length).toBe(9)
    expect(countAnsweredQuizQuestions(first!.quizQuestions, { 'c1-q1': 'b' })).toBe(1)
    expect(countCorrectQuizAnswers(first!.quizQuestions, { 'c1-q1': 'b' })).toBe(1)
    const prog = computeChapterConceptProgress(CH12_CONCEPT_MAP, ['ch12-c1-learn'])
    expect(prog.totalUnits).toBe(19)
    expect(prog.completedUnits).toBe(1)
  })
})
