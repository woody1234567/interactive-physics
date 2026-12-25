<script setup lang="ts">
import { onKeyStroke } from '@vueuse/core'
import { CHAPTERS } from '~/data/chapters'
import {
  filterChaptersForQuickNav,
  groupChaptersByPart,
  type ChapterScope
} from '~/utils/chapterQuickNav'

const open = ref(false)
const searchQuery = ref('')
const activeScope = ref<ChapterScope>('all')

const route = useRoute()

const currentChapterNumber = computed<number | null>(() => {
  const match = route.path.match(/^\/chapters\/(\d+)(?:\/|$)/)
  if (!match) return null
  const num = Number(match[1])
  return Number.isFinite(num) ? num : null
})

const filteredChapters = computed(() =>
  filterChaptersForQuickNav(CHAPTERS, activeScope.value, searchQuery.value)
)

const groupedParts = computed(() => groupChaptersByPart(filteredChapters.value))

const scopeOptions: { value: ChapterScope; label: string; count: number }[] = [
  { value: 'all', label: '全部章節', count: CHAPTERS.length },
  {
    value: 'mechanics',
    label: '力學與振盪 (Ch 1–10)',
    count: CHAPTERS.filter((c) => c.number < 11).length
  },
  {
    value: 'thermal-waves',
    label: '流體熱學波動 (Ch 11–17)',
    count: CHAPTERS.filter((c) => c.number >= 11 && c.number < 18).length
  },
  {
    value: 'electromagnetism',
    label: '電磁學 (Ch 18–23)',
    count: CHAPTERS.filter((c) => c.number >= 18 && c.number < 24).length
  },
  {
    value: 'optics-modern',
    label: '光學與近代物理 (Ch 24–32)',
    count: CHAPTERS.filter((c) => c.number >= 24).length
  }
]

function resetFilters() {
  searchQuery.value = ''
  activeScope.value = 'all'
}

function handleSelectChapter() {
  open.value = false
}

onKeyStroke('k', (e) => {
  if (e.metaKey || e.ctrlKey) {
    e.preventDefault()
    open.value = !open.value
  }
})
</script>

<template>
  <UModal
    v-model:open="open"
    title="全書 32 章快速導引"
    description="依循普通物理 6 大領域架構，搜尋或點選任一章節立即前往"
    :ui="{
      content: 'sm:max-w-5xl max-h-[88vh] flex flex-col',
      body: 'overflow-y-auto p-4 sm:p-6'
    }"
  >
    <UButton
      color="primary"
      variant="solid"
      size="sm"
      icon="i-lucide-compass"
      aria-label="開啟 32 章快速導引"
      class="cursor-pointer font-semibold shadow-sm"
      @click="open = true"
    >
      <span>快速導引</span>
      <span
        class="hidden sm:inline-flex items-center rounded-full bg-white/20 px-1.5 py-0.5 text-[11px] font-bold leading-none tabular-nums"
      >
        32章
      </span>
    </UButton>

    <template #body>
      <!-- Search and Scope Filters -->
      <div
        class="sticky -top-4 sm:-top-6 z-10 -mx-4 sm:-mx-6 mb-5 border-b border-slate-200 bg-white/95 dark:border-slate-800 dark:bg-slate-900/95 px-4 py-3 sm:px-6 backdrop-blur"
      >
        <div class="flex flex-col gap-3 sm:flex-row sm:items-center sm:justify-between">
          <UInput
            v-model="searchQuery"
            icon="i-lucide-search"
            placeholder="搜尋章節編號（如 14）、中文或英文標題..."
            size="md"
            class="w-full sm:max-w-sm"
            autofocus
          >
            <template v-if="searchQuery.length > 0" #trailing>
              <UButton
                color="neutral"
                variant="ghost"
                size="xs"
                icon="i-lucide-x"
                aria-label="清除搜尋"
                @click="searchQuery = ''"
              />
            </template>
          </UInput>

          <div class="flex flex-wrap items-center gap-1.5">
            <UButton
              v-for="opt in scopeOptions"
              :key="opt.value"
              :color="activeScope === opt.value ? 'primary' : 'neutral'"
              :variant="activeScope === opt.value ? 'soft' : 'ghost'"
              size="xs"
              class="cursor-pointer rounded-full font-medium"
              @click="activeScope = opt.value"
            >
              {{ opt.label }} ({{ opt.count }})
            </UButton>
          </div>
        </div>
      </div>

      <!-- Empty State -->
      <div
        v-if="groupedParts.length === 0"
        class="flex flex-col items-center justify-center rounded-2xl border border-dashed border-slate-300 bg-slate-50 dark:border-slate-700 dark:bg-slate-900/60 py-12 text-center"
      >
        <UIcon name="i-lucide-search-x" class="h-10 w-10 text-slate-400 dark:text-slate-500" />
        <p class="mt-3 text-sm font-semibold text-slate-700 dark:text-slate-200">
          找不到符合「{{ searchQuery }}」的章節
        </p>
        <p class="mt-1 text-xs text-slate-500 dark:text-slate-400">
          可嘗試輸入章節數字（1–32）或關鍵字（例如：運動學、熱力學、電磁感應、相對論）
        </p>
        <UButton
          color="primary"
          variant="soft"
          size="sm"
          class="mt-4 cursor-pointer"
          @click="resetFilters"
        >
          重設篩選條件
        </UButton>
      </div>

      <!-- 32 Chapters Grouped by Part -->
      <div v-else class="space-y-6">
        <section
          v-for="group in groupedParts"
          :key="group.part"
          class="space-y-2.5"
        >
          <div class="flex items-center justify-between gap-2 border-b border-slate-100 dark:border-slate-800 pb-1.5">
            <h3 class="text-xs font-bold uppercase tracking-wide text-indigo-700 dark:text-indigo-400">
              {{ group.part }}
            </h3>
            <span class="text-[11px] font-medium text-slate-400 dark:text-slate-500 tabular-nums">
              {{ group.chapters.length }} 章
            </span>
          </div>

          <div class="grid grid-cols-1 gap-2 sm:grid-cols-2 lg:grid-cols-3">
            <template v-for="ch in group.chapters" :key="ch.number">
              <NuxtLink
                v-if="ch.status === 'available'"
                :to="`/chapters/${ch.number}`"
                class="group flex items-start gap-2.5 rounded-xl border p-2.5 transition-all"
                :class="
                  currentChapterNumber === ch.number
                    ? 'border-indigo-500 bg-indigo-50/90 ring-1 ring-indigo-500 dark:bg-indigo-950/60 dark:border-indigo-400'
                    : 'border-slate-200 bg-white hover:border-indigo-300 hover:bg-indigo-50/40 hover:shadow-sm dark:border-slate-800 dark:bg-slate-900 dark:hover:border-indigo-700 dark:hover:bg-indigo-950/40'
                "
                @click="handleSelectChapter"
              >
                <span
                  class="mt-0.5 inline-flex h-6 min-w-10 shrink-0 items-center justify-center rounded-md px-1.5 text-xs font-bold tabular-nums transition-colors"
                  :class="
                    currentChapterNumber === ch.number
                      ? 'bg-indigo-600 text-white'
                      : 'bg-indigo-50 text-indigo-700 group-hover:bg-indigo-600 group-hover:text-white dark:bg-indigo-950/70 dark:text-indigo-300'
                  "
                >
                  Ch {{ ch.number }}
                </span>
                <div class="min-w-0 flex-1">
                  <div class="truncate text-sm font-semibold text-slate-900 dark:text-slate-100">
                    {{ ch.titleZh }}
                  </div>
                  <div class="truncate text-[11px] text-slate-500 dark:text-slate-400">
                    {{ ch.titleEn }}
                  </div>
                </div>
                <UIcon
                  name="i-lucide-chevron-right"
                  class="mt-1 h-4 w-4 shrink-0 text-slate-300 dark:text-slate-600 transition-transform group-hover:translate-x-0.5 group-hover:text-indigo-500 dark:group-hover:text-indigo-400"
                />
              </NuxtLink>

              <div
                v-else
                class="flex items-start gap-2.5 rounded-xl border border-slate-200/80 bg-slate-50/70 p-2.5 opacity-75 dark:border-slate-800 dark:bg-slate-900/40"
              >
                <span
                  class="mt-0.5 inline-flex h-6 min-w-10 shrink-0 items-center justify-center rounded-md bg-slate-200/80 px-1.5 text-xs font-bold tabular-nums text-slate-600 dark:bg-slate-800 dark:text-slate-400"
                >
                  Ch {{ ch.number }}
                </span>
                <div class="min-w-0 flex-1">
                  <div class="truncate text-sm font-semibold text-slate-700 dark:text-slate-300">
                    {{ ch.titleZh }}
                  </div>
                  <div class="truncate text-[11px] text-slate-500 dark:text-slate-400">
                    {{ ch.titleEn }}
                  </div>
                </div>
                <UBadge color="neutral" variant="soft" size="xs" class="shrink-0 mt-0.5">
                  待建置
                </UBadge>
              </div>
            </template>
          </div>
        </section>
      </div>
    </template>

    <template #footer>
      <div class="flex w-full items-center justify-between text-xs text-slate-500 dark:text-slate-400">
        <span>
          顯示 <strong class="text-slate-800 dark:text-slate-200 tabular-nums">{{ filteredChapters.length }}</strong> / {{ CHAPTERS.length }} 章
        </span>
        <span class="hidden sm:inline-flex items-center gap-1">
          快捷鍵：
          <kbd class="rounded border border-slate-300 bg-slate-100 dark:border-slate-700 dark:bg-slate-800 dark:text-slate-300 px-1.5 py-0.5 font-mono text-[10px] text-slate-700">Ctrl</kbd>
          +
          <kbd class="rounded border border-slate-300 bg-slate-100 dark:border-slate-700 dark:bg-slate-800 dark:text-slate-300 px-1.5 py-0.5 font-mono text-[10px] text-slate-700">K</kbd>
        </span>
      </div>
    </template>
  </UModal>
</template>
