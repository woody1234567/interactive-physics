<script setup lang="ts">
import type { Component } from 'vue'
import TemperatureScalesLab from '~/components/chapters/ch12/concepts/TemperatureScalesLab.vue'
import ThermometersLab from '~/components/chapters/ch12/concepts/ThermometersLab.vue'
import LinearExpansionLab from '~/components/chapters/ch12/concepts/LinearExpansionLab.vue'
import ThermalStressLab from '~/components/chapters/ch12/concepts/ThermalStressLab.vue'
import VolumeExpansionWaterLab from '~/components/chapters/ch12/concepts/VolumeExpansionWaterLab.vue'
import CalorimetryLab from '~/components/chapters/ch12/concepts/CalorimetryLab.vue'
import LatentHeatCurveLab from '~/components/chapters/ch12/concepts/LatentHeatCurveLab.vue'
import PhaseEquilibriumLab from '~/components/chapters/ch12/concepts/PhaseEquilibriumLab.vue'
import HumidityDewPointLab from '~/components/chapters/ch12/concepts/HumidityDewPointLab.vue'
import { CH12_CONCEPT_MAP } from '~/data/chapterConcepts/ch12'
import { getConceptBySlug } from '~/utils/chapterConcepts'

const route = useRoute()
const slug = computed(() => String(route.params.concept ?? ''))
const concept = computed(() => getConceptBySlug(CH12_CONCEPT_MAP, slug.value))

if (!concept.value) {
  throw createError({
    statusCode: 404,
    statusMessage: `找不到 Chapter 12 的概念頁面：${slug.value}`
  })
}

const componentMap: Record<string, Component> = {
  'c1-temperature-scales': TemperatureScalesLab,
  'c2-thermometers-and-thermography': ThermometersLab,
  'c3-linear-thermal-expansion': LinearExpansionLab,
  'c4-thermal-stress': ThermalStressLab,
  'c5-volume-expansion-and-water': VolumeExpansionWaterLab,
  'c6-specific-heat-and-calorimetry': CalorimetryLab,
  'c7-latent-heat-and-phase-change': LatentHeatCurveLab,
  'c8-phase-equilibrium': PhaseEquilibriumLab,
  'c9-humidity-and-dew-point': HumidityDewPointLab
}

const activeComponent = computed(() => (concept.value ? componentMap[concept.value.slug] : null))

const { markSectionComplete, toggleSectionComplete, isSectionComplete } = useLearningProgress(
  CH12_CONCEPT_MAP.chapterKey
)

const isCompleted = computed(() =>
  concept.value ? isSectionComplete(concept.value.learnSectionId) : false
)

useHead(() => ({
  title: concept.value
    ? `${concept.value.badge} ${concept.value.titleZh} · Chapter 12 | 互動式普通物理`
    : 'Chapter 12 | 互動式普通物理'
}))
</script>

<template>
  <ConceptPageShell
    v-if="concept"
    :concept-map="CH12_CONCEPT_MAP"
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
