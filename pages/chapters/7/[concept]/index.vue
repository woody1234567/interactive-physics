<script setup lang="ts">
import type { Component } from 'vue'
import ImpulseMomentumLab from '~/components/chapters/ch07/concepts/ImpulseMomentumLab.vue'
import ReboundImpactLab from '~/components/chapters/ch07/concepts/ReboundImpactLab.vue'
import MomentumConservationLab from '~/components/chapters/ch07/concepts/MomentumConservationLab.vue'
import ElasticCollision1DLab from '~/components/chapters/ch07/concepts/ElasticCollision1DLab.vue'
import InelasticBallisticLab from '~/components/chapters/ch07/concepts/InelasticBallisticLab.vue'
import Collisions2DLab from '~/components/chapters/ch07/concepts/Collisions2DLab.vue'
import CenterOfMassLab from '~/components/chapters/ch07/concepts/CenterOfMassLab.vue'
import { CH07_CONCEPT_MAP } from '~/data/chapterConcepts/ch07'
import { getConceptBySlug } from '~/utils/chapterConcepts'

const route = useRoute()
const slug = computed(() => String(route.params.concept ?? ''))
const concept = computed(() => getConceptBySlug(CH07_CONCEPT_MAP, slug.value))

if (!concept.value) {
  throw createError({
    statusCode: 404,
    statusMessage: `找不到 Chapter 7 的概念頁面：${slug.value}`
  })
}

const componentMap: Record<string, Component> = {
  'c1-impulse-momentum': ImpulseMomentumLab,
  'c2-rebound-and-impact': ReboundImpactLab,
  'c3-momentum-conservation': MomentumConservationLab,
  'c4-elastic-collision-1d': ElasticCollision1DLab,
  'c5-inelastic-and-ballistic': InelasticBallisticLab,
  'c6-collisions-2d': Collisions2DLab,
  'c7-center-of-mass': CenterOfMassLab
}

const activeComponent = computed(() => (concept.value ? componentMap[concept.value.slug] : null))

const { markSectionComplete, toggleSectionComplete, isSectionComplete } = useLearningProgress(
  CH07_CONCEPT_MAP.chapterKey
)

const isCompleted = computed(() =>
  concept.value ? isSectionComplete(concept.value.learnSectionId) : false
)

useHead(() => ({
  title: concept.value
    ? `${concept.value.badge} ${concept.value.titleZh} · Chapter 7 | 互動式普通物理`
    : 'Chapter 7 | 互動式普通物理'
}))
</script>

<template>
  <ConceptPageShell
    v-if="concept"
    :concept-map="CH07_CONCEPT_MAP"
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
