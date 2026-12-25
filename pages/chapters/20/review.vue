<script setup lang="ts">
import { CH20_CONCEPT_MAP } from '~/data/chapterConcepts/ch20'
import {
  computeChapterConceptProgress,
  getAllChapterFlashcards,
  getAllChapterProblems
} from '~/utils/chapterConcepts'

const { progress, markSectionComplete, isSectionComplete } = useLearningProgress(
  CH20_CONCEPT_MAP.chapterKey
)

const summary = computed(() =>
  computeChapterConceptProgress(CH20_CONCEPT_MAP, progress.value.completedSections)
)

const allFlashcards = computed(() => getAllChapterFlashcards(CH20_CONCEPT_MAP))
const allProblems = computed(() => getAllChapterProblems(CH20_CONCEPT_MAP))

useHead({
  title: 'Chapter 20 綜合複習 · 電路學 | 互動式普通物理'
})
</script>

<template>
  <div class="mx-auto max-w-5xl px-3 py-5 sm:px-6 sm:py-8 space-y-6">
    <div class="flex flex-wrap items-center justify-between gap-2">
      <UButton
        :to="`/chapters/${CH20_CONCEPT_MAP.chapterNumber}`"
        variant="link"
        color="primary"
        size="xs"
        icon="i-lucide-arrow-left"
        class="px-0 font-semibold"
      >
        返回 Chapter 20 概念目錄
      </UButton>
      <UBadge
        :color="summary.percent === 100 ? 'success' : 'primary'"
        variant="subtle"
        size="sm"
      >
        本章總進度：{{ summary.completedUnits }} / {{ summary.totalUnits }}（{{ summary.percent }}%）
      </UBadge>
    </div>

    <section class="rounded-2xl bg-gradient-to-r from-indigo-950 via-slate-900 to-sky-950 p-5 text-white sm:p-7 dark:ring-1 dark:ring-white/10 space-y-3">
      <div class="text-xs font-bold uppercase tracking-widest text-amber-300">
        Comprehensive Review · 全章總複習
      </div>
      <h1 class="text-2xl font-extrabold tracking-tight sm:text-3xl">
        Chapter 20 綜合複習與跨概念測驗
      </h1>
      <p class="max-w-3xl text-xs sm:text-sm leading-relaxed text-slate-200/90">
        一次統整電動勢與電流、歐姆定律與電阻率、電功率與交流 RMS、串並聯網路化簡、電池內電阻與克希荷夫定律、電表與電容串並聯、RC 充放電暫態及接地用電安全。完成下方 10 題綜合測驗即標記本章總複習完成。
      </p>
    </section>

    <section class="rounded-2xl border border-slate-200 bg-white p-4 shadow-sm sm:p-5 dark:border-slate-800 dark:bg-slate-900 space-y-3">
      <div class="text-xs font-bold text-slate-700 dark:text-slate-200">
        快速跳轉概念檢視（{{ summary.completedConcepts }} / {{ summary.totalConcepts }} 概念已完成教學＋練習）
      </div>
      <div class="flex flex-wrap gap-2">
        <UButton
          v-for="c in CH20_CONCEPT_MAP.concepts"
          :key="c.slug"
          :to="`/chapters/${CH20_CONCEPT_MAP.chapterNumber}/${c.slug}`"
          size="xs"
          :color="isSectionComplete(c.learnSectionId) && isSectionComplete(c.practiceSectionId) ? 'success' : 'neutral'"
          :variant="isSectionComplete(c.learnSectionId) && isSectionComplete(c.practiceSectionId) ? 'soft' : 'outline'"
          :icon="isSectionComplete(c.learnSectionId) && isSectionComplete(c.practiceSectionId) ? 'i-lucide-check-circle-2' : 'i-lucide-circle'"
        >
          {{ c.badge }} {{ c.titleZh }}
        </UButton>
      </div>
    </section>

    <AssessmentQuickCheckQuiz
      :chapter-key="CH20_CONCEPT_MAP.chapterKey"
      :questions="CH20_CONCEPT_MAP.reviewQuizQuestions"
      title="一、跨概念綜合檢核測驗（10 題）"
      subtitle="涵蓋本章所有核心概念；完成全部 10 題即自動標記本章總複習完成。"
      @complete="markSectionComplete(CH20_CONCEPT_MAP.reviewSectionId)"
    />

    <AssessmentFlashcardDeck
      :flashcards="allFlashcards"
      title="二、全章核心概念字卡總覽"
    />

    <AssessmentProblemsAccordion
      :problems="allProblems"
      title="三、全章計算與推理應用題彙整"
    />

    <nav class="flex flex-col gap-3 border-t border-slate-200 pt-5 sm:flex-row sm:items-center sm:justify-between dark:border-slate-800">
      <UButton
        :to="`/chapters/${CH20_CONCEPT_MAP.chapterNumber}`"
        variant="outline"
        color="neutral"
        size="sm"
        icon="i-lucide-layout-grid"
      >
        返回 Chapter 20 目錄
      </UButton>
      <UButton
        to="/"
        color="primary"
        variant="solid"
        size="sm"
        trailing-icon="i-lucide-home"
      >
        返回 32 章課程總覽
      </UButton>
    </nav>
  </div>
</template>
