<script setup lang="ts">
import type { Component } from 'vue'
import AngularDisplacementLab from '~/components/chapters/ch08/concepts/AngularDisplacementLab.vue'
import AngularVelAccelLab from '~/components/chapters/ch08/concepts/AngularVelAccelLab.vue'
import RotationalKinematicsLab from '~/components/chapters/ch08/concepts/RotationalKinematicsLab.vue'
import TangentialVariablesLab from '~/components/chapters/ch08/concepts/TangentialVariablesLab.vue'
import CentripetalTotalAccelLab from '~/components/chapters/ch08/concepts/CentripetalTotalAccelLab.vue'
import RollingMotionLab from '~/components/chapters/ch08/concepts/RollingMotionLab.vue'
import AngularVectorsRHRLab from '~/components/chapters/ch08/concepts/AngularVectorsRHRLab.vue'
import { CH08_CONCEPT_MAP } from '~/data/chapterConcepts/ch08'
import { getConceptBySlug } from '~/utils/chapterConcepts'

const route = useRoute()
const slug = computed(() => String(route.params.concept ?? ''))
const concept = computed(() => getConceptBySlug(CH08_CONCEPT_MAP, slug.value))

if (!concept.value) {
  throw createError({
    statusCode: 404,
    statusMessage: `找不到 Chapter 8 的概念頁面：${slug.value}`
  })
}

const componentMap: Record<string, Component> = {
  'c1-angular-displacement': AngularDisplacementLab,
  'c2-angular-velocity-acceleration': AngularVelAccelLab,
  'c3-rotational-kinematics-equations': RotationalKinematicsLab,
  'c4-angular-tangential-variables': TangentialVariablesLab,
  'c5-centripetal-total-acceleration': CentripetalTotalAccelLab,
  'c6-rolling-motion': RollingMotionLab,
  'c7-angular-vectors-rhr': AngularVectorsRHRLab
}

const activeComponent = computed(() => (concept.value ? componentMap[concept.value.slug] : null))

const { markSectionComplete, toggleSectionComplete, isSectionComplete } = useLearningProgress(
  CH08_CONCEPT_MAP.chapterKey
)

const isCompleted = computed(() =>
  concept.value ? isSectionComplete(concept.value.learnSectionId) : false
)

useHead(() => ({
  title: concept.value
    ? `${concept.value.badge} ${concept.value.titleZh} · Chapter 8 | 互動式普通物理`
    : 'Chapter 8 | 互動式普通物理'
}))
</script>

<template>
  <ConceptPageShell
    v-if="concept"
    :concept-map="CH08_CONCEPT_MAP"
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
