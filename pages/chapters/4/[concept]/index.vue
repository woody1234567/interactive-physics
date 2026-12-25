<script setup lang="ts">
import type { Component } from 'vue'
import InertiaFirstLawLab from '~/components/chapters/ch04/concepts/InertiaFirstLawLab.vue'
import SecondLaw1DLab from '~/components/chapters/ch04/concepts/SecondLaw1DLab.vue'
import SecondLaw2DLab from '~/components/chapters/ch04/concepts/SecondLaw2DLab.vue'
import ThirdLawLab from '~/components/chapters/ch04/concepts/ThirdLawLab.vue'
import UniversalGravitationLab from '~/components/chapters/ch04/concepts/UniversalGravitationLab.vue'
import NormalApparentWeightLab from '~/components/chapters/ch04/concepts/NormalApparentWeightLab.vue'
import StaticKineticFrictionLab from '~/components/chapters/ch04/concepts/StaticKineticFrictionLab.vue'
import TensionPulleysLab from '~/components/chapters/ch04/concepts/TensionPulleysLab.vue'
import StaticEquilibriumLab from '~/components/chapters/ch04/concepts/StaticEquilibriumLab.vue'
import NonequilibriumSystemsLab from '~/components/chapters/ch04/concepts/NonequilibriumSystemsLab.vue'
import { CH04_CONCEPT_MAP } from '~/data/chapterConcepts/ch04'
import { getConceptBySlug } from '~/utils/chapterConcepts'

const route = useRoute()
const slug = computed(() => String(route.params.concept ?? ''))
const concept = computed(() => getConceptBySlug(CH04_CONCEPT_MAP, slug.value))

if (!concept.value) {
  throw createError({
    statusCode: 404,
    statusMessage: `找不到 Chapter 4 的概念頁面：${slug.value}`
  })
}

const componentMap: Record<string, Component> = {
  'c1-inertia-first-law': InertiaFirstLawLab,
  'c2-second-law-1d': SecondLaw1DLab,
  'c3-second-law-2d': SecondLaw2DLab,
  'c4-third-law': ThirdLawLab,
  'c5-universal-gravitation': UniversalGravitationLab,
  'c6-normal-apparent-weight': NormalApparentWeightLab,
  'c7-static-kinetic-friction': StaticKineticFrictionLab,
  'c8-tension-and-pulleys': TensionPulleysLab,
  'c9-static-equilibrium': StaticEquilibriumLab,
  'c10-nonequilibrium-systems': NonequilibriumSystemsLab
}

const activeComponent = computed(() => (concept.value ? componentMap[concept.value.slug] : null))

const { markSectionComplete, toggleSectionComplete, isSectionComplete } = useLearningProgress(
  CH04_CONCEPT_MAP.chapterKey
)

const isCompleted = computed(() =>
  concept.value ? isSectionComplete(concept.value.learnSectionId) : false
)

useHead(() => ({
  title: concept.value
    ? `${concept.value.badge} ${concept.value.titleZh} · Chapter 4 | 互動式普通物理`
    : 'Chapter 4 | 互動式普通物理'
}))
</script>

<template>
  <ConceptPageShell
    v-if="concept"
    :concept-map="CH04_CONCEPT_MAP"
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
