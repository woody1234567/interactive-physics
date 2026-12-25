<script setup lang="ts">
import { CHAPTERS } from '~/data/chapters'
import { groupChaptersByPart } from '~/utils/chapterQuickNav'

const availableChapters = computed(() =>
  CHAPTERS.filter((ch) => ch.status === 'available')
)

const firstAvailableChapter = computed(() => availableChapters.value[0] ?? null)

const selectedPart = ref<string>('all')

const partGroups = computed(() => groupChaptersByPart(CHAPTERS))

const visibleChapters = computed(() => {
  if (selectedPart.value === 'all') return CHAPTERS
  return CHAPTERS.filter((ch) => ch.part === selectedPart.value)
})

const shortPartLabel = (part: string) => {
  const match = part.match(/^Part [IVX]+:\s*([^(\s]+)/)
  return match ? match[1] : part
}

// Track local progress for each available chapter
const progressMap: Record<number, ReturnType<typeof useLearningProgress>> = {}
for (const ch of CHAPTERS) {
  if (ch.status === 'available') {
    const key = `ch${String(ch.number).padStart(2, '0')}`
    progressMap[ch.number] = useLearningProgress(key)
  }
}

function getCompletionRate(chNumber: number, totalSections = 6) {
  const entry = progressMap[chNumber]
  if (!entry) return 0
  return Math.min(
    100,
    Math.round(
      (entry.progress.value.completedSections.length / totalSections) * 100
    )
  )
}
</script>

<template>
  <div>
    <!-- Hero Section -->
    <section
      class="relative overflow-hidden border-b border-slate-200 dark:border-slate-800 bg-gradient-to-br from-indigo-950 via-slate-900 to-sky-950 text-white"
    >
      <!-- Subtle Physics Wave & Orbit Decorative SVG -->
      <svg
        viewBox="0 0 800 320"
        class="pointer-events-none absolute -right-10 top-0 h-full w-auto opacity-15 hidden md:block"
        aria-hidden="true"
      >
        <g fill="none" stroke="currentColor" stroke-width="1.2" class="text-sky-300">
          <ellipse cx="560" cy="160" rx="220" ry="70" transform="rotate(-18 560 160)" />
          <ellipse cx="560" cy="160" rx="180" ry="52" transform="rotate(24 560 160)" />
          <ellipse cx="560" cy="160" rx="130" ry="38" transform="rotate(-55 560 160)" />
          <path d="M 180 160 Q 250 70 320 160 T 460 160 T 600 160 T 740 160" stroke-width="1.8" class="text-amber-300" />
          <path d="M 180 160 Q 250 250 320 160 T 460 160 T 600 160 T 740 160" stroke-dasharray="5 6" class="text-indigo-300" />
        </g>
        <circle cx="560" cy="160" r="8" class="fill-amber-400" />
        <circle cx="385" cy="112" r="4.5" class="fill-sky-300" />
        <circle cx="715" cy="198" r="4.5" class="fill-indigo-300" />
      </svg>

      <div class="relative mx-auto max-w-7xl px-4 py-10 sm:px-6 sm:py-16 lg:px-8 lg:py-20">
        <div class="max-w-3xl">
          <UBadge
            color="primary"
            variant="subtle"
            size="md"
            icon="i-lucide-sparkles"
            class="rounded-full bg-indigo-500/20 text-indigo-200 ring-1 ring-indigo-400/30"
          >
            普通物理互動式學習平台
          </UBadge>
          <h1 class="mt-4 sm:mt-5 text-2xl font-extrabold tracking-tight sm:text-5xl leading-tight">
            把靜態物理課本，<br class="hidden sm:inline" />
            變成可親手操縱的動態模擬室
          </h1>
          <p
            class="mt-3 sm:mt-4 text-sm leading-relaxed text-slate-200/90 sm:text-lg"
          >
            不再只是死背公式與向量分解。透過互動式拋體軌跡、受力分析圖、電磁場線、波的干涉與相對論時空模擬器，親眼看見自然定律如何運作。
          </p>

          <div class="mt-6 flex flex-wrap gap-3 text-xs sm:text-sm text-indigo-100/90">
            <span class="inline-flex items-center gap-1.5 rounded-full bg-white/10 px-3 py-1 ring-1 ring-white/15">
              <UIcon name="i-lucide-book-open" class="h-3.5 w-3.5 text-amber-300" />
              32 章完整課程藍圖
            </span>
            <span class="inline-flex items-center gap-1.5 rounded-full bg-white/10 px-3 py-1 ring-1 ring-white/15">
              <UIcon name="i-lucide-sliders-horizontal" class="h-3.5 w-3.5 text-sky-300" />
              參數即時互動 SVG 模擬
            </span>
            <span class="inline-flex items-center gap-1.5 rounded-full bg-white/10 px-3 py-1 ring-1 ring-white/15">
              <UIcon name="i-lucide-clipboard-check" class="h-3.5 w-3.5 text-emerald-300" />
              概念測驗、字卡與進度追蹤
            </span>
          </div>

          <div class="mt-7 sm:mt-8 flex flex-col sm:flex-row sm:flex-wrap items-stretch sm:items-center gap-3 sm:gap-4">
            <UButton
              v-if="firstAvailableChapter"
              :to="`/chapters/${firstAvailableChapter.number}`"
              color="secondary"
              size="lg"
              trailing-icon="i-lucide-arrow-right"
              class="justify-center rounded-xl font-bold text-slate-950 shadow-lg shadow-amber-500/20"
            >
              從 Chapter {{ firstAvailableChapter.number }} 開始學習
            </UButton>
            <UButton
              to="#chapter-roadmap"
              :color="firstAvailableChapter ? 'neutral' : 'secondary'"
              :variant="firstAvailableChapter ? 'subtle' : 'solid'"
              size="lg"
              trailing-icon="i-lucide-arrow-down"
              :class="
                firstAvailableChapter
                  ? 'justify-center rounded-xl bg-white/10 text-white ring-1 ring-white/20 hover:bg-white/20'
                  : 'justify-center rounded-xl font-bold text-slate-950 shadow-lg shadow-amber-500/20'
              "
            >
              瀏覽 32 章學習藍圖
            </UButton>
            <UButton
              to="#how-it-works"
              variant="subtle"
              color="neutral"
              size="lg"
              class="justify-center rounded-xl bg-white/10 text-white ring-1 ring-white/20 hover:bg-white/20"
            >
              了解學習架構
            </UButton>
          </div>
        </div>
      </div>
    </section>

    <!-- Architecture Highlights -->
    <section
      id="how-it-works"
      class="border-b border-slate-200 bg-white dark:border-slate-800 dark:bg-slate-900/50"
    >
      <div class="mx-auto max-w-7xl px-4 py-8 sm:px-6 sm:py-10 lg:px-8">
        <div class="grid grid-cols-1 gap-4 md:grid-cols-3">
          <div class="rounded-2xl border border-slate-200 bg-slate-50/70 p-4 sm:p-5 dark:border-slate-800 dark:bg-slate-900">
            <div class="flex h-9 w-9 items-center justify-center rounded-xl bg-indigo-100 text-indigo-700 dark:bg-indigo-950/70 dark:text-indigo-300">
              <UIcon name="i-lucide-orbit" class="h-5 w-5" />
            </div>
            <h2 class="mt-3 text-sm sm:text-base font-bold text-slate-900 dark:text-slate-100">
              獨立概念雙頁式學習
            </h2>
            <p class="mt-1 text-xs sm:text-sm leading-relaxed text-slate-600 dark:text-slate-400">
              每個核心概念拆分為「互動模擬室」與「概念練習頁」，先建立生活直覺與圖解體驗，再透過 3 題選擇題、雙語字卡與分步詳解檢核理解。
            </p>
          </div>

          <div class="rounded-2xl border border-slate-200 bg-slate-50/70 p-4 sm:p-5 dark:border-slate-800 dark:bg-slate-900">
            <div class="flex h-9 w-9 items-center justify-center rounded-xl bg-amber-100 text-amber-700 dark:bg-amber-950/70 dark:text-amber-300">
              <UIcon name="i-lucide-sigma" class="h-5 w-5" />
            </div>
            <h2 class="mt-3 text-sm sm:text-base font-bold text-slate-900 dark:text-slate-100">
              純函式物理引擎與單元測試
            </h2>
            <p class="mt-1 text-xs sm:text-sm leading-relaxed text-slate-600 dark:text-slate-400">
              所有運動方程式、向量計算、波動疊加、電路解析與相對論公式都抽離至獨立 TypeScript 模組，搭配 Vitest 驗證數值精度與邊界條件。
            </p>
          </div>

          <div class="rounded-2xl border border-slate-200 bg-slate-50/70 p-4 sm:p-5 dark:border-slate-800 dark:bg-slate-900">
            <div class="flex h-9 w-9 items-center justify-center rounded-xl bg-emerald-100 text-emerald-700 dark:bg-emerald-950/70 dark:text-emerald-300">
              <UIcon name="i-lucide-award" class="h-5 w-5" />
            </div>
            <h2 class="mt-3 text-sm sm:text-base font-bold text-slate-900 dark:text-slate-100">
              全章綜合複習與本機進度
            </h2>
            <p class="mt-1 text-xs sm:text-sm leading-relaxed text-slate-600 dark:text-slate-400">
              每章皆配置綜合複習頁（10 題跨概念混合測驗＋全章字卡與習題），學習進度自動儲存在瀏覽器本機，隨時可中斷續讀。
            </p>
          </div>
        </div>
      </div>
    </section>

    <!-- Chapter Roadmap -->
    <section
      id="chapter-roadmap"
      class="mx-auto max-w-7xl px-4 py-10 sm:px-6 sm:py-14 lg:px-8"
    >
      <div class="flex flex-col items-start justify-between gap-3 sm:flex-row sm:items-end sm:gap-4">
        <div>
          <h2 class="text-xl sm:text-2xl font-bold tracking-tight text-slate-900 dark:text-slate-100">
            章節互動地圖
          </h2>
          <p class="mt-1 text-xs sm:text-sm text-slate-600 dark:text-slate-400">
            依據 <code class="font-mono text-[11px] sm:text-xs">By chapters/</code> 教材架構規劃 6 大物理領域，逐步建置全 32 章互動教學網站。
          </p>
        </div>
        <UBadge color="primary" variant="soft" size="md" class="shrink-0">
          目前開放：{{ availableChapters.length }} / {{ CHAPTERS.length }} 章
        </UBadge>
      </div>

      <!-- Part Filter Chips -->
      <div class="mt-5 flex flex-wrap gap-2">
        <UButton
          size="xs"
          :color="selectedPart === 'all' ? 'primary' : 'neutral'"
          :variant="selectedPart === 'all' ? 'solid' : 'soft'"
          class="cursor-pointer rounded-full"
          @click="selectedPart = 'all'"
        >
          全部領域 ({{ CHAPTERS.length }})
        </UButton>
        <UButton
          v-for="group in partGroups"
          :key="group.part"
          size="xs"
          :color="selectedPart === group.part ? 'primary' : 'neutral'"
          :variant="selectedPart === group.part ? 'solid' : 'soft'"
          class="cursor-pointer rounded-full"
          @click="selectedPart = group.part"
        >
          {{ shortPartLabel(group.part) }} ({{ group.chapters.length }})
        </UButton>
      </div>

      <div class="mt-6 sm:mt-8 grid gap-4 sm:gap-6 md:grid-cols-2 lg:grid-cols-3">
        <div
          v-for="ch in visibleChapters"
          :key="ch.number"
          class="relative flex flex-col justify-between rounded-2xl border p-4 sm:p-6 transition-all"
          :class="
            ch.status === 'available'
              ? 'border-indigo-200 bg-white shadow-md shadow-indigo-900/5 hover:border-indigo-400 hover:shadow-lg dark:border-indigo-900/60 dark:bg-slate-900 dark:shadow-none dark:hover:border-indigo-500'
              : 'border-slate-200 bg-slate-100/60 dark:border-slate-800 dark:bg-slate-900/40 opacity-85'
          "
        >
          <div>
            <div class="flex items-center justify-between gap-2">
              <UBadge
                :color="ch.status === 'available' ? 'primary' : 'neutral'"
                :variant="ch.status === 'available' ? 'solid' : 'soft'"
                size="sm"
                class="font-bold"
              >
                Chapter {{ ch.number }}
              </UBadge>
              <UBadge
                v-if="ch.status === 'available'"
                color="success"
                variant="subtle"
                size="xs"
                icon="i-lucide-check-circle-2"
              >
                已開放
              </UBadge>
              <UBadge
                v-else
                color="neutral"
                variant="soft"
                size="xs"
                icon="i-lucide-clock"
              >
                規劃建置中
              </UBadge>
            </div>

            <div class="mt-3 text-[11px] font-semibold uppercase tracking-wider text-slate-400 dark:text-slate-500">
              {{ ch.part }}
            </div>
            <h3 class="mt-1 text-lg font-bold text-slate-900 dark:text-slate-100">
              {{ ch.titleZh }}
            </h3>
            <div class="text-xs font-medium text-slate-500 dark:text-slate-400">
              {{ ch.titleEn }}
            </div>
            <p class="mt-3 text-xs sm:text-sm leading-relaxed text-slate-600 dark:text-slate-400">
              {{ ch.description }}
            </p>
          </div>

          <div class="mt-5 pt-4 border-t border-slate-100 dark:border-slate-800">
            <template v-if="ch.status === 'available'">
              <div class="flex items-center justify-between text-xs text-slate-500 dark:text-slate-400 mb-2">
                <span>
                  {{ ch.interactiveCount ?? 6 }} 個互動模擬 · 約 {{ ch.estimatedMinutes ?? 40 }} 分鐘
                </span>
                <span class="font-mono font-semibold text-indigo-700 dark:text-indigo-300">
                  {{ getCompletionRate(ch.number, ch.totalProgressUnits ?? ch.interactiveCount ?? 6) }}%
                </span>
              </div>
              <UProgress
                :model-value="getCompletionRate(ch.number, ch.totalProgressUnits ?? ch.interactiveCount ?? 6)"
                color="primary"
                size="xs"
                class="mb-3"
              />
              <UButton
                :to="`/chapters/${ch.number}`"
                color="primary"
                variant="solid"
                block
                size="sm"
                trailing-icon="i-lucide-arrow-right"
              >
                進入章節模擬室
              </UButton>
            </template>
            <template v-else>
              <div class="text-xs text-slate-500 dark:text-slate-400 flex items-center gap-1.5">
                <UIcon name="i-lucide-orbit" class="h-3.5 w-3.5 shrink-0 text-indigo-500 dark:text-indigo-400" />
                <span>可使用 <code class="font-mono text-[11px]">interactive-physics-chapter-builder</code> 建置本章</span>
              </div>
            </template>
          </div>
        </div>
      </div>
    </section>
  </div>
</template>
