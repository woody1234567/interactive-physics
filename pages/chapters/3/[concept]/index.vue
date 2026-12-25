<script setup lang="ts">
import type { Component } from 'vue'
import MotionVectors2DLab from '~/components/chapters/ch03/concepts/MotionVectors2DLab.vue'
import IndependentXYLab from '~/components/chapters/ch03/concepts/IndependentXYLab.vue'
import HorizontalProjectileLab from '~/components/chapters/ch03/concepts/HorizontalProjectileLab.vue'
import AngledProjectileLab from '~/components/chapters/ch03/concepts/AngledProjectileLab.vue'
import ProjectileSymmetryLab from '~/components/chapters/ch03/concepts/ProjectileSymmetryLab.vue'
import RelativeVelocityLab from '~/components/chapters/ch03/concepts/RelativeVelocityLab.vue'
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
  'c1-2d-motion-vectors': MotionVectors2DLab,
  'c2-independent-xy-motion': IndependentXYLab,
  'c3-horizontal-projectile': HorizontalProjectileLab,
  'c4-angled-projectile': AngledProjectileLab,
  'c5-projectile-symmetry': ProjectileSymmetryLab,
  'c6-relative-velocity': RelativeVelocityLab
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
