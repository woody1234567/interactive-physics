# Chapter Architecture & Conventions Reference (Quick-Review Multi-Page Layout)

All chapters in this repository use the **quick-review multi-page architecture**:
- Directory (TOC): `<ChapterTocShell>`
- Concept Learn & Practice pages: `<ConceptPageShell>` + modular `<AssessmentQuickCheckQuiz>`, `<AssessmentFlashcardDeck>`, `<AssessmentProblemsAccordion>`
- Comprehensive Review page: `/chapters/<N>/review`

## Directory & Naming Conventions

Replace `<N>` with the unpadded chapter number (e.g., `3` or `18`) and `<NN>` with the zero-padded 2-digit number (e.g., `03` or `18`):

```text
utils/
  ├── chapterConcepts.ts              # Shared pure helpers for concept lookup, aggregation & progress
  ├── chapterQuickNav.ts              # Shared quick-nav filtering & part grouping helpers
  └── ch<NN>Phys.ts                   # Pure TypeScript physics models, constants & SVG helpers
tests/
  ├── chapterConcepts.test.ts         # Tests for shared concept helpers
  ├── chapterQuickNav.test.ts         # Tests for 32-chapter registry & quick-nav filtering
  ├── ch<NN>Phys.test.ts              # Vitest tests verifying physics formulas, limits & examples
  └── ch<NN>Concepts.test.ts          # Vitest tests verifying concept manifest integrity & progress math
data/
  ├── chapters.ts                     # Global 32-chapter registry (status, interactiveCount, totalProgressUnits)
  ├── assessments/
  │   └── types.ts                    # Shared AssessmentFlashcard, AssessmentQuizQuestion, AssessmentProblem types
  └── chapterConcepts/
      ├── types.ts                    # ConceptGroup, ChapterConceptMeta, ChapterConceptMap interfaces
      └── ch<NN>.ts                   # Exports CH<NN>_CONCEPT_MAP (groups, concepts, 3 MCQs/concept, 10 review MCQs)
components/
  ├── ChapterTocShell.vue             # Shared chapter directory shell (banner, progress bar, reset toast, grouped concept cards, review CTA)
  ├── ConceptPageShell.vue            # Shared concept page shell (sticky 2-page stepper, compact header, prev/next concept nav)
  ├── ChapterQuickNav.vue             # Global Ctrl+K 32-chapter quick navigation modal
  ├── ColorModeToggle.vue             # Light / dark mode switcher
  ├── assessment/
  │   ├── QuickCheckQuiz.vue          # Persists quiz answers via useLearningProgress & emits @complete
  │   ├── FlashcardDeck.vue           # Click-to-flip bilingual physics flashcards
  │   └── ProblemsAccordion.vue       # Expandable step-by-step worked solutions
  └── chapters/
      └── ch<NN>/
          └── concepts/
              ├── <Concept1Lab>.vue   # Focused interactive simulator for Concept 1 (emits @complete)
              ├── <Concept2Lab>.vue   # Focused interactive simulator for Concept 2 (emits @complete)
              └── ...
pages/
  ├── index.vue                       # Homepage & 32-chapter roadmap
  └── chapters/
      └── <N>/
          ├── index.vue               # Chapter TOC directory (<ChapterTocShell>)
          ├── [concept]/
          │   ├── index.vue           # Page 1: Interactive Lesson / Simulator (<ConceptPageShell page="learn">)
          │   └── practice.vue        # Page 2: 3 MCQs + Flashcards + Problems (<ConceptPageShell page="practice">)
          └── review.vue              # Comprehensive Review: 10 MCQs + all flashcards + all problems
```

### Canonical Reference Files
- Shared shells: `components/ChapterTocShell.vue`, `components/ConceptPageShell.vue`
- Shared assessment widgets: `components/assessment/QuickCheckQuiz.vue`, `components/assessment/FlashcardDeck.vue`, `components/assessment/ProblemsAccordion.vue`
- Concept types & helpers: `data/chapterConcepts/types.ts`, `utils/chapterConcepts.ts`, `data/assessments/types.ts`
- Theme tokens & SVG variables: `app.config.ts`, `assets/css/main.css`
- Progress composable: `composables/useLearningProgress.ts`
- Chapter registry & prerender config: `data/chapters.ts`, `nuxt.config.ts`

---

## Chapter Concept Manifest (`data/chapterConcepts/ch<NN>.ts`)

Use **relative imports only** (`import type { ChapterConceptMap } from './types'`) so both Vitest and `nuxt.config.ts` resolve the file without Nuxt `~/` aliases:

```ts
import type { ChapterConceptMap } from './types'

export const CH03_CONCEPT_MAP: ChapterConceptMap = {
  chapterNumber: 3,
  chapterKey: 'ch03',
  partLabel: 'Part I · 力學基礎 (Mechanics) · Chapter 3',
  titleZh: '二維運動學',
  subtitleEn: 'Kinematics in Two Dimensions',
  introStory: '用 2–3 句白話說明本章核心日常現象與物理問題（不可含課本頁碼、圖表編號或作者名稱）。',
  groups: [
    {
      id: 'g1-projectile',
      labelZh: '平面向量與拋體運動',
      labelEn: 'Planar Vectors & Projectile Motion',
      descriptionZh: '把二維曲線運動拆解為水平與鉛直兩個獨立的一維運動。',
      color: 'indigo' // 'indigo' | 'amber' | 'emerald'
    }
  ],
  concepts: [
    {
      slug: 'c1-projectile-motion',
      badge: '3-1',
      groupId: 'g1-projectile',
      titleZh: '拋體運動與軌跡分解',
      titleEn: 'Projectile Motion and Trajectory',
      summaryZh: '一句話精要說明本概念的核心與互動模擬目標。',
      estimatedMinutes: 8,
      learnSectionId: 'ch03-c1-learn',
      practiceSectionId: 'ch03-c1-practice',
      flashcards: [/* >= 2 AssessmentFlashcard items */],
      quizQuestions: [/* exactly 3 AssessmentQuizQuestion items: c1-q1, c1-q2, c1-q3 */],
      problems: [/* >= 1 AssessmentProblem item */]
    }
  ],
  reviewSectionId: 'ch03-review',
  reviewQuizQuestions: [/* exactly 10 AssessmentQuizQuestion items: rev-q1 .. rev-q10 */]
}
```

---

## The 4 Chapter Route Templates (`pages/chapters/<N>/`)

### 1. `pages/chapters/<N>/index.vue` (Chapter Directory)

```vue
<script setup lang="ts">
import { CH03_CONCEPT_MAP } from '~/data/chapterConcepts/ch03'

useHead({
  title: 'Chapter 3：二維運動學 | 互動式普通物理'
})
</script>

<template>
  <ChapterTocShell :concept-map="CH03_CONCEPT_MAP" />
</template>
```

### 2. `pages/chapters/<N>/[concept]/index.vue` (Page 1: Interactive Lesson)

```vue
<script setup lang="ts">
import type { Component } from 'vue'
import ProjectileLab from '~/components/chapters/ch03/concepts/ProjectileLab.vue'
import { CH03_CONCEPT_MAP } from '~/data/chapterConcepts/ch03'
import { getConceptBySlug } from '~/utils/chapterConcepts'

const route = useRoute()
const slug = computed(() => String(route.params.concept ?? ''))
const concept = computed(() => getConceptBySlug(CH03_CONCEPT_MAP, slug.value))

if (!concept.value) {
  throw createError({
    statusCode: 404,
    statusMessage: `找不到 Chapter 3 的概念頁面：${slug.value}`
  })
}

const componentMap: Record<string, Component> = {
  'c1-projectile-motion': ProjectileLab
}

const activeComponent = computed(() => (concept.value ? componentMap[concept.value.slug] : null))

const { markSectionComplete, toggleSectionComplete, isSectionComplete } = useLearningProgress(
  CH03_CONCEPT_MAP.chapterKey
)

const isCompleted = computed(() =>
  concept.value ? isSectionComplete(concept.value.learnSectionId) : false
)

useHead(() => ({
  title: concept.value
    ? `${concept.value.badge} ${concept.value.titleZh} · Chapter 3 | 互動式普通物理`
    : 'Chapter 3 | 互動式普通物理'
}))
</script>

<template>
  <ConceptPageShell
    v-if="concept"
    :concept-map="CH03_CONCEPT_MAP"
    :concept="concept"
    page="learn"
  >
    <component
      :is="activeComponent"
      v-if="activeComponent"
      @complete="markSectionComplete(concept.learnSectionId)"
    />

    <!-- Quick Completion Bar -->
    <div class="flex flex-col gap-3 rounded-2xl border border-slate-200 bg-white p-4 shadow-sm sm:flex-row sm:items-center sm:justify-between dark:border-slate-800 dark:bg-slate-900">
      <div class="flex items-center gap-2.5 text-xs sm:text-sm">
        <UIcon
          :name="isCompleted ? 'i-lucide-check-circle-2' : 'i-lucide-sparkles'"
          class="h-5 w-5 shrink-0"
          :class="isCompleted ? 'text-emerald-500' : 'text-indigo-600 dark:text-indigo-400'"
        />
        <span class="font-medium text-slate-700 dark:text-slate-200">
          {{
            isCompleted
              ? '已完成本概念的互動教學！接著可前往概念練習自我檢核。'
              : '操作上方互動模擬室即會自動記錄完成，或可手動標記進度。'
          }}
        </span>
      </div>
      <UButton
        size="xs"
        :color="isCompleted ? 'success' : 'primary'"
        :variant="isCompleted ? 'soft' : 'outline'"
        :icon="isCompleted ? 'i-lucide-check' : 'i-lucide-check-circle-2'"
        class="self-start sm:self-auto shrink-0"
        @click="toggleSectionComplete(concept.learnSectionId)"
      >
        {{ isCompleted ? '已完成互動教學' : '標記教學已完成' }}
      </UButton>
    </div>
  </ConceptPageShell>
</template>
```

### 3. `pages/chapters/<N>/[concept]/practice.vue` (Page 2: Concept Practice)

```vue
<script setup lang="ts">
import { CH03_CONCEPT_MAP } from '~/data/chapterConcepts/ch03'
import { getConceptBySlug } from '~/utils/chapterConcepts'

const route = useRoute()
const slug = computed(() => String(route.params.concept ?? ''))
const concept = computed(() => getConceptBySlug(CH03_CONCEPT_MAP, slug.value))

if (!concept.value) {
  throw createError({
    statusCode: 404,
    statusMessage: `找不到 Chapter 3 的概念練習頁：${slug.value}`
  })
}

const { markSectionComplete } = useLearningProgress(CH03_CONCEPT_MAP.chapterKey)

useHead(() => ({
  title: concept.value
    ? `${concept.value.badge} ${concept.value.titleZh}（練習） · Chapter 3 | 互動式普通物理`
    : 'Chapter 3 練習 | 互動式普通物理'
}))
</script>

<template>
  <ConceptPageShell
    v-if="concept"
    :concept-map="CH03_CONCEPT_MAP"
    :concept="concept"
    page="practice"
  >
    <AssessmentQuickCheckQuiz
      :chapter-key="CH03_CONCEPT_MAP.chapterKey"
      :questions="concept.quizQuestions"
      title="一、概念檢核測驗（3 題）"
      subtitle="作答紀錄將自動保存；完成全部 3 題即標記本概念練習完成。"
      @complete="markSectionComplete(concept.practiceSectionId)"
    />

    <AssessmentFlashcardDeck
      :flashcards="concept.flashcards"
      title="二、本概念核心字卡（點擊翻面檢視定義與實例）"
    />

    <AssessmentProblemsAccordion
      :problems="concept.problems"
      title="三、計算與推理應用題（展開觀看步驟詳解）"
    />
  </ConceptPageShell>
</template>
```

### 4. `pages/chapters/<N>/review.vue` (Comprehensive Chapter Review)

Structure:
- Top bar with back link to `/chapters/<N>` and chapter progress `<UBadge>` computed via `computeChapterConceptProgress`.
- Gradient banner (`from-indigo-950 via-slate-900 to-sky-950`).
- Quick-Jump Concept Status Strip linking to `/chapters/<N>/<slug>` with completion check icons.
- `<AssessmentQuickCheckQuiz>` bound to `CH<NN>_CONCEPT_MAP.reviewQuizQuestions` (`@complete="markSectionComplete(CH<NN>_CONCEPT_MAP.reviewSectionId)"`).
- `<AssessmentFlashcardDeck>` bound to `getAllChapterFlashcards(CH<NN>_CONCEPT_MAP)`.
- `<AssessmentProblemsAccordion>` bound to `getAllChapterProblems(CH<NN>_CONCEPT_MAP)`.
- Bottom navigation back to `/chapters/<N>` and forward to `/chapters/<N+1>` (if Chapter `<N+1>` is `available`) or `/`.

---

## Learning Progress Integration (`useLearningProgress`)

Every chapter uses `composables/useLearningProgress.ts` (backed by `localStorage` key `interactive_phys_progress_v1`) with its zero-padded chapter key (`'ch01'`, …, `'ch32'`):
- Each chapter has `totalProgressUnits = concepts.length * 2 + 1`:
  - `concept.learnSectionId` (`ch<NN>-c<k>-learn`) — marked when the learner interacts with the concept simulator (`@complete`) or clicks the Quick Completion Bar.
  - `concept.practiceSectionId` (`ch<NN>-c<k>-practice`) — marked when all 3 concept MCQs are answered in `<AssessmentQuickCheckQuiz>`.
  - `reviewSectionId` (`ch<NN>-review`) — marked when all 10 comprehensive review MCQs are answered.
- Quiz answers are saved automatically inside `<AssessmentQuickCheckQuiz>` via `saveQuizAnswer(qId, optionId, totalCorrect)`.
- **Do not write directly to `window.localStorage` in components**—keep all persistence inside `useLearningProgress`.

---

## Nuxt UI v3, Styling & SVG Guidelines

### Semantic Color Palette (`app.config.ts`)
This repo runs **Nuxt UI v3 (`@nuxt/ui@^3`)** + **Tailwind CSS v4** with system/light fallback color mode:

| Nuxt UI Color | Tailwind Token | Physics Meaning |
| :--- | :--- | :--- |
| `primary` | `indigo` | Primary accent, main physical parameter / learner action / position or field vector |
| `secondary` / `warning` | `amber` | Energy, work, heat, light rays, potential, voltage, highlight curve |
| `success` | `emerald` | Equilibrium, conservation, resonance, magnetic/stable state, correct quiz answer |
| `error` | `rose` | Opposing force, friction, energy loss, negative charge/error alert, wrong answer |
| `neutral` | `slate` | Page canvas (`bg-slate-50 dark:bg-slate-950`), cards (`bg-white dark:bg-slate-900 border border-slate-200 dark:border-slate-800 rounded-2xl shadow-sm`) |

### Recommended Nuxt UI v3 Component Mapping
- **Buttons & Presets**: `<UButton>` (`color="primary" | "secondary" | "success" | "error" | "neutral"`, `variant="solid" | "soft" | "outline" | "ghost"`). Always include a **"重設預設值"** `<UButton icon="i-lucide-rotate-ccw" variant="soft" color="neutral" size="xs">` in customizable simulators.
- **Status Pills & Section Tags**: `<UBadge>` (`variant="subtle" | "soft" | "solid"`).
- **Sliders / Parameter Controls**: `<USlider v-model="val" :min="..." :max="..." :step="..." color="primary" />` (or `.phys-slider` / `.phys-slider-amber` / `.phys-slider-emerald` from `assets/css/main.css`).
- **View / Scenario Switchers**: `<UTabs>` for switching between reference frames, circuit modes, mirror/lens types, or thermodynamic processes.
- **Expandable Solutions & Insights**: `<UAccordion>` for worked solutions; `<UAlert>` for physical intuition callouts and real-world applications.
- **Term Hints & Feedback**: `<UTooltip>` / `<UPopover>` for inline glossary hints; `useToast()` for reset/completion notifications.
- **Icons**: `<UIcon name="i-lucide-..." />` and Nuxt UI `icon="i-lucide-..."` props (bundled locally via `@iconify-json/lucide`).

### Interactive SVGs & Dark Mode
- Wrap physics SVGs inside `rounded-xl border border-slate-200 dark:border-slate-800 bg-slate-50/50 dark:bg-slate-800/40 p-3 sm:p-4`.
- Use explicit `viewBox` (e.g., `0 0 380 240` or `0 0 440 260`) with `w-full h-auto max-w-full select-none`.
- Label axes with SI units (`m`, `s`, `m/s`, `m/s²`, `N`, `J`, `Pa`, `K`, `V`, `Ω`, `Hz`, `T`, `nm`), include crisp `<marker>` arrowheads for vector diagrams, mark key points/extrema with dashed guide lines, keep SVG text legible on mobile (`>= 10px`, preferably `11px`–`12px`), and drive all coordinates from pure functions in `utils/ch<NN>Phys.ts`.
- Use `var(--phys-svg-*)` CSS variables from `assets/css/main.css` (`--phys-svg-axis`, `--phys-svg-grid`, `--phys-svg-grid-subtle`, `--phys-svg-text`, `--phys-svg-muted`, `--phys-svg-point-stroke`, `--phys-svg-area-indigo`, `--phys-svg-area-sky`, `--phys-svg-area-amber`, `--phys-svg-area-emerald`, `--phys-svg-area-rose`, `--phys-svg-*-text`).

### Responsive Design Standards (Mobile-First)
- **Section Cards & Headers**:
  - Outer padding `p-4 sm:p-6` or `p-4 sm:p-6 lg:p-8` (never bare `p-6 sm:p-8`); responsive headings (`text-lg sm:text-xl`).
  - Stack section headers + reset buttons via `flex flex-col sm:flex-row sm:items-center sm:justify-between gap-3`.
- **Adaptive Grids & Split Simulators**:
  - Control panel + SVG chart splits: `grid grid-cols-1 lg:grid-cols-12 gap-4 lg:gap-6` (or `grid-cols-1 lg:grid-cols-2`).
  - KPI / metric cards: `grid grid-cols-1 sm:grid-cols-2 xl:grid-cols-3 gap-3 sm:gap-4`.
  - Never use unprefixed `grid-cols-3` or higher (`grid-cols-1 sm:grid-cols-3` instead). Reserve bare `grid-cols-2` strictly for compact numeric KPI pairs.
  - Always include `min-w-0` on grid/flex children containing SVGs, tables, or long text.
- **Tables & Overflow Prevention**:
  - Wrap every `<table>` or `<UTable>` in `<div class="w-full overflow-x-auto">`.
  - Avoid hardcoded pixel widths (`w-[520px]`, `min-w-[240px]` without `sm:`).
  - Wrap preset `<UButton>` groups with `flex flex-wrap gap-2`.
  - Constrain stacked secondary SVGs with `max-w-[240px] mx-auto md:max-w-none`.

### Self-Contained Narrative Story Box Pattern
Every concept simulator should open with a concise **背景故事 / 情境故事** block before controls:

```html
<div class="mt-3 rounded-xl border-l-4 border-amber-400 bg-amber-50/60 dark:bg-amber-950/30 p-4 text-xs sm:text-sm leading-relaxed text-slate-700 dark:text-slate-300">
  <div class="text-xs font-bold uppercase tracking-wider text-amber-800 dark:text-amber-300 mb-1">
    背景故事 · 具體情境標題
  </div>
  用 2–4 句白話交代日常生活現象、工程情境與核心疑問，再引出下方的物理原理與互動模擬。
</div>
```

- Use `border-amber-400 bg-amber-50/60` (or `indigo` / `emerald` / `rose` equivalents with matching `dark:` variants).
- **No Textbook Mapping in UI**: Never include textbook page numbers, figure/table numbers (`Figure 4.1`, `Table 12.1`), textbook sub-section codes (`4.2`), or textbook/author citations anywhere on the page.

---

## Registration Checklist

### 1. `data/chapters.ts`
Update the chapter entry in `CHAPTERS`:

```ts
{
  number: 3,
  part: 'Part I: 力學基礎 (Mechanics)',
  titleZh: '二維運動學',
  titleEn: 'Kinematics in Two Dimensions',
  description: '...',
  status: 'available',
  estimatedMinutes: 55,
  interactiveCount: 6,    // CH03_CONCEPT_MAP.concepts.length
  totalProgressUnits: 13  // CH03_CONCEPT_MAP.concepts.length * 2 + 1
}
```

### 2. `nuxt.config.ts`
Import `CH<NN>_CONCEPT_MAP` (relative path) and add it to `refactoredConceptMaps`:

```ts
import { CH03_CONCEPT_MAP } from './data/chapterConcepts/ch03'

const refactoredConceptMaps = [
  // ...existing chapters...
  CH03_CONCEPT_MAP
]
```

`refactoredPrerenderRoutes` automatically expands each entry into `/chapters/<N>`, all `/chapters/<N>/<slug>`, `/chapters/<N>/<slug>/practice`, and `/chapters/<N>/review`.
