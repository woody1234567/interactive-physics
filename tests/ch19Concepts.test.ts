import { describe, expect, it } from 'vitest'
import { CH19_CONCEPT_MAP } from '../data/chapterConcepts/ch19'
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

describe('CH19_CONCEPT_MAP integrity', () => {
  it('has valid metadata, 3 groups, 6 concepts, and unique slugs', () => {
    expect(CH19_CONCEPT_MAP.chapterNumber).toBe(19)
    expect(CH19_CONCEPT_MAP.chapterKey).toBe('ch19')
    expect(CH19_CONCEPT_MAP.groups.length).toBe(3)
    expect(CH19_CONCEPT_MAP.concepts.length).toBe(6)

    const groupIds = new Set(CH19_CONCEPT_MAP.groups.map((g) => g.id))
    const slugs = new Set<string>()
    for (const c of CH19_CONCEPT_MAP.concepts) {
      expect(groupIds.has(c.groupId)).toBe(true)
      expect(slugs.has(c.slug)).toBe(false)
      slugs.add(c.slug)
      expect(c.flashcards.length).toBeGreaterThanOrEqual(2)
      expect(c.problems.length).toBeGreaterThanOrEqual(1)
      expect(c.quizQuestions.length).toBe(3)
    }
  })

  it('has 13 unique section IDs and 28 globally unique quiz questions', () => {
    const sectionIds = getAllConceptSectionIds(CH19_CONCEPT_MAP)
    expect(sectionIds.length).toBe(13)
    expect(new Set(sectionIds).size).toBe(13)
    expect(CH19_CONCEPT_MAP.reviewQuizQuestions.length).toBe(10)

    const allQuestions = [
      ...CH19_CONCEPT_MAP.concepts.flatMap((c) => c.quizQuestions),
      ...CH19_CONCEPT_MAP.reviewQuizQuestions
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

  it('supports lookup, aggregation, and progress helpers', () => {
    const first = getConceptBySlug(CH19_CONCEPT_MAP, 'c1-electric-potential-diff')
    expect(first?.badge).toBe('19-1')
    expect(getAdjacentConcepts(CH19_CONCEPT_MAP, 'c1-electric-potential-diff').prev).toBeNull()
    expect(getAllChapterFlashcards(CH19_CONCEPT_MAP).length).toBeGreaterThanOrEqual(12)
    expect(getAllChapterProblems(CH19_CONCEPT_MAP).length).toBeGreaterThanOrEqual(6)

    const sample = { 'ch19-c1-q1': 'c', 'ch19-c1-q2': 'b' }
    expect(countAnsweredQuizQuestions(first!.quizQuestions, sample)).toBe(2)
    expect(countCorrectQuizAnswers(first!.quizQuestions, sample)).toBe(1)

    const progress = computeChapterConceptProgress(CH19_CONCEPT_MAP, [
      'ch19-c1-learn',
      'ch19-c1-practice'
    ])
    expect(progress.completedUnits).toBe(2)
    expect(progress.totalUnits).toBe(13)
    expect(progress.completedConcepts).toBe(1)
  })
})
