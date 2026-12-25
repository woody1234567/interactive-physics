import { describe, expect, it } from 'vitest'
import type { ChapterConceptMap } from '../data/chapterConcepts/types'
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

const sampleMap: ChapterConceptMap = {
  chapterNumber: 1,
  chapterKey: 'ch01',
  partLabel: 'Part I · Test',
  titleZh: '測試章節',
  subtitleEn: 'Sample Chapter',
  introStory: 'Sample intro story.',
  groups: [
    {
      id: 'g1',
      labelZh: '基礎群組',
      labelEn: 'Basics',
      descriptionZh: 'Test group',
      color: 'indigo'
    }
  ],
  concepts: [
    {
      slug: 'c1-units',
      badge: '1-1',
      groupId: 'g1',
      titleZh: '單位換算',
      titleEn: 'Unit Conversions',
      summaryZh: 'Summary 1',
      estimatedMinutes: 5,
      learnSectionId: 'ch01-c1-learn',
      practiceSectionId: 'ch01-c1-practice',
      flashcards: [
        { id: 'fc1', termZh: '公尺', termEn: 'Meter', definition: 'SI 長度單位', example: '1 m = 100 cm' }
      ],
      quizQuestions: [
        {
          id: 'c1-q1',
          question: 'Q1?',
          options: [
            { id: 'a', text: 'A' },
            { id: 'b', text: 'B' },
            { id: 'c', text: 'C' },
            { id: 'd', text: 'D' }
          ],
          correctId: 'a',
          explanation: 'Because A.'
        }
      ],
      problems: [
        { id: 'p1', label: 'P1', question: 'Solve?', solution: ['Step 1'] }
      ]
    },
    {
      slug: 'c2-vectors',
      badge: '1-2',
      groupId: 'g1',
      titleZh: '向量分解',
      titleEn: 'Vector Components',
      summaryZh: 'Summary 2',
      estimatedMinutes: 6,
      learnSectionId: 'ch01-c2-learn',
      practiceSectionId: 'ch01-c2-practice',
      flashcards: [
        { id: 'fc2', termZh: '向量', termEn: 'Vector', definition: '兼具大小與方向', example: '速度 v' }
      ],
      quizQuestions: [
        {
          id: 'c2-q1',
          question: 'Q2?',
          options: [
            { id: 'a', text: 'A' },
            { id: 'b', text: 'B' },
            { id: 'c', text: 'C' },
            { id: 'd', text: 'D' }
          ],
          correctId: 'b',
          explanation: 'Because B.'
        }
      ],
      problems: [
        { id: 'p2', label: 'P2', question: 'Solve 2?', solution: ['Step 1'] }
      ]
    }
  ],
  reviewSectionId: 'ch01-review',
  reviewQuizQuestions: []
}

describe('chapterConcepts helper utilities', () => {
  it('resolves concept by slug and computes adjacent concepts accurately', () => {
    expect(getConceptBySlug(sampleMap, 'c1-units')?.badge).toBe('1-1')
    expect(getConceptBySlug(sampleMap, 'non-existent')).toBeUndefined()

    expect(getAdjacentConcepts(sampleMap, 'c1-units')).toMatchObject({
      index: 0,
      prev: null
    })
    expect(getAdjacentConcepts(sampleMap, 'c1-units').next?.slug).toBe('c2-vectors')

    expect(getAdjacentConcepts(sampleMap, 'c2-vectors').prev?.slug).toBe('c1-units')
    expect(getAdjacentConcepts(sampleMap, 'c2-vectors').next).toBeNull()

    expect(getAdjacentConcepts(sampleMap, 'missing')).toEqual({ prev: null, next: null, index: -1 })
  })

  it('aggregates all chapter flashcards and problems', () => {
    expect(getAllChapterFlashcards(sampleMap).map((f) => f.id)).toEqual(['fc1', 'fc2'])
    expect(getAllChapterProblems(sampleMap).map((p) => p.id)).toEqual(['p1', 'p2'])
  })

  it('counts answered and correct quiz questions', () => {
    const questions = sampleMap.concepts.flatMap((c) => c.quizQuestions)
    expect(countAnsweredQuizQuestions(questions, { 'c1-q1': 'a', 'c2-q1': 'c' })).toBe(2)
    expect(countCorrectQuizAnswers(questions, { 'c1-q1': 'a', 'c2-q1': 'c' })).toBe(1)
  })

  it('computes chapter concept progress summary', () => {
    expect(computeChapterConceptProgress(sampleMap, [])).toEqual({
      completedUnits: 0,
      totalUnits: 5,
      percent: 0,
      completedConcepts: 0,
      totalConcepts: 2,
      reviewCompleted: false
    })

    expect(
      computeChapterConceptProgress(sampleMap, ['ch01-c1-learn', 'ch01-c1-practice', 'ch01-review'])
    ).toEqual({
      completedUnits: 3,
      totalUnits: 5,
      percent: 60,
      completedConcepts: 1,
      totalConcepts: 2,
      reviewCompleted: true
    })

    expect(computeChapterConceptProgress(sampleMap, getAllConceptSectionIds(sampleMap)).percent).toBe(100)
  })
})
