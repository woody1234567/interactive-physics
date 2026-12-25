<script setup lang="ts">
import type { AssessmentFlashcard } from '~/data/assessments/types'

withDefaults(
  defineProps<{
    flashcards: AssessmentFlashcard[]
    title?: string
  }>(),
  {
    title: '核心概念字卡（點擊翻面檢視定義與實例）'
  }
)

const emit = defineEmits<{ (e: 'interact'): void }>()

const flippedIds = ref<string[]>([])

function isCardFlipped(id: string): boolean {
  return flippedIds.value.includes(id)
}

function toggleCard(id: string) {
  if (flippedIds.value.includes(id)) {
    flippedIds.value = flippedIds.value.filter((item) => item !== id)
  } else {
    flippedIds.value = [...flippedIds.value, id]
  }
  emit('interact')
}
</script>

<template>
  <section class="rounded-2xl border border-slate-200 bg-white p-4 shadow-sm sm:p-6 dark:border-slate-800 dark:bg-slate-900 space-y-4">
    <div class="flex flex-wrap items-center justify-between gap-2">
      <h3 class="text-sm font-bold text-slate-900 sm:text-base dark:text-slate-100">
        {{ title }}
      </h3>
      <UBadge color="primary" variant="subtle" size="xs">
        已翻閱 {{ flippedIds.length }} / {{ flashcards.length }} 張
      </UBadge>
    </div>

    <div class="grid grid-cols-1 gap-3 sm:grid-cols-2 sm:gap-4 xl:grid-cols-3">
      <button
        v-for="card in flashcards"
        :key="card.id"
        type="button"
        class="flex min-h-[136px] cursor-pointer flex-col justify-between rounded-xl border p-4 text-left transition-all focus:outline-none focus:ring-2 focus:ring-indigo-500"
        :class="
          isCardFlipped(card.id)
            ? 'border-indigo-300 bg-indigo-50/60 dark:border-indigo-700 dark:bg-indigo-950/35'
            : 'border-slate-200 bg-slate-50/60 hover:border-indigo-300 dark:border-slate-800 dark:bg-slate-800/50 dark:hover:border-indigo-700'
        "
        @click="toggleCard(card.id)"
      >
        <div class="flex items-start justify-between gap-2">
          <div class="min-w-0">
            <div class="text-sm font-bold text-slate-900 dark:text-slate-100">
              {{ card.termZh }}
            </div>
            <div class="text-[11px] font-medium text-indigo-700 dark:text-indigo-400">
              {{ card.termEn }}
            </div>
          </div>
          <UIcon
            :name="isCardFlipped(card.id) ? 'i-lucide-eye-off' : 'i-lucide-repeat-2'"
            class="mt-0.5 h-4 w-4 shrink-0 text-slate-400 dark:text-slate-500"
          />
        </div>

        <div
          v-if="isCardFlipped(card.id)"
          class="mt-3 space-y-1.5 border-t border-indigo-200/70 pt-2.5 text-xs leading-relaxed dark:border-indigo-800/70"
        >
          <p class="text-slate-700 dark:text-slate-200">
            {{ card.definition }}
          </p>
          <p class="font-medium text-indigo-800 dark:text-indigo-300">
            例：{{ card.example }}
          </p>
        </div>
        <div
          v-else
          class="mt-3 flex items-center gap-1 text-[11px] font-medium text-slate-400 dark:text-slate-500"
        >
          <span>點擊卡片查看定義與實例 →</span>
        </div>
      </button>
    </div>
  </section>
</template>
