<script setup lang="ts">
import { countFromMoles, formatSci, molesFromMass, particleMassKg } from '~/utils/ch14Phys'

const emit = defineEmits<{ (e: 'complete'): void }>()

const substances = [
  { id: 'c', nameZh: '純碳（鑽石）', formula: 'C', molarMassG: 12.011 },
  { id: 'h2o', nameZh: '純水', formula: 'H₂O', molarMassG: 18.0153 },
  { id: 'o2', nameZh: '氧氣', formula: 'O₂', molarMassG: 32.0 },
  { id: 'al2o3', nameZh: '氧化鋁（紅寶石）', formula: 'Al₂O₃', molarMassG: 101.9612 },
  { id: 'he', nameZh: '氦氣', formula: 'He', molarMassG: 4.0026 },
  { id: 'au', nameZh: '黃金', formula: 'Au', molarMassG: 196.97 }
]

const selectedId = ref('c')
const massG = ref(8.9)

const sub = computed(() => substances.find((s) => s.id === selectedId.value) ?? substances[0])
const moles = computed(() => molesFromMass(massG.value, sub.value.molarMassG))
const count = computed(() => countFromMoles(moles.value))
const oneParticleKg = computed(() => particleMassKg(sub.value.molarMassG))

function applyPreset(id: string, m: number) {
  selectedId.value = id
  massG.value = m
  emit('complete')
}

function resetDefaults() {
  applyPreset('c', 8.9)
}
</script>

<template>
  <section class="rounded-2xl border border-slate-200 bg-white p-4 sm:p-6 shadow-sm dark:border-slate-800 dark:bg-slate-900 space-y-5">
    <div class="flex flex-col gap-3 sm:flex-row sm:items-center sm:justify-between">
      <div>
        <h2 class="text-lg sm:text-xl font-bold text-slate-900 dark:text-slate-100">
          物質粒子計數儀：莫耳與亞佛加厥數
        </h2>
        <p class="mt-0.5 text-xs sm:text-sm text-slate-600 dark:text-slate-400">
          將肉眼可見的克數 m 直接換算為莫耳數 n = m / M 與粒子數 N = n · N_A。
        </p>
      </div>
      <UButton icon="i-lucide-rotate-ccw" variant="soft" color="neutral" size="xs" class="self-start sm:self-auto shrink-0" @click="resetDefaults">
        重設預設值
      </UButton>
    </div>

    <div class="rounded-xl border-l-4 border-indigo-400 bg-indigo-50/60 p-4 text-xs sm:text-sm leading-relaxed text-slate-700 dark:bg-indigo-950/35 dark:text-slate-300">
      <div class="mb-1 text-xs font-bold uppercase tracking-wider text-indigo-800 dark:text-indigo-300">
        背景故事 · 一顆 44.5 克拉的鑽石，裡面到底藏了幾顆碳原子？
      </div>
      原子實在太小了，連 8.9 g 的鑽石都裝著超過 <strong>4.46 × 10²³ 顆</strong>碳原子！物理與化學家改用「莫耳（mol）」作為打包單位——每 1 mol 永遠等於 <strong>N_A = 6.022 × 10²³</strong> 顆粒子，並讓 1 mol 某物質的克數恰好等於它的原子量或分子量數值。
    </div>

    <div class="flex flex-wrap gap-2">
      <UButton size="xs" color="neutral" variant="soft" @click="applyPreset('c', 8.9)">Hope 鑽石 (8.9 g C)</UButton>
      <UButton size="xs" color="neutral" variant="soft" @click="applyPreset('al2o3', 27.6)">紅寶石 (27.6 g Al₂O₃)</UButton>
      <UButton size="xs" color="neutral" variant="soft" @click="applyPreset('h2o', 18.0)">1 mol 純水 (18.0 g)</UButton>
    </div>

    <div class="flex flex-wrap gap-1.5">
      <UButton
        v-for="item in substances"
        :key="item.id"
        size="xs"
        :color="selectedId === item.id ? 'primary' : 'neutral'"
        :variant="selectedId === item.id ? 'solid' : 'outline'"
        @click="selectedId = item.id; emit('complete')"
      >
        {{ item.formula }} · {{ item.nameZh }}
      </UButton>
    </div>

    <div class="grid grid-cols-1 gap-5 lg:grid-cols-12">
      <div class="min-w-0 lg:col-span-6 space-y-4">
        <label class="block space-y-2">
          <div class="flex justify-between text-xs sm:text-sm">
            <span class="font-semibold text-indigo-700 dark:text-indigo-300">樣品質量 m (g)</span>
            <span class="font-mono font-bold">{{ massG.toFixed(1) }} g</span>
          </div>
          <USlider v-model="massG" :min="1" :max="100" :step="0.5" color="primary" @update:model-value="emit('complete')" />
        </label>
        <div class="rounded-xl bg-slate-50 p-4 border border-slate-200 dark:bg-slate-800/60 dark:border-slate-700 text-xs sm:text-sm space-y-1">
          <div>莫耳質量 M：<strong class="font-mono">{{ sub.molarMassG }} g/mol</strong></div>
          <div>單一粒子質量：<strong class="font-mono">{{ formatSci(oneParticleKg, 2) }} kg</strong></div>
        </div>
      </div>

      <div class="min-w-0 lg:col-span-6 grid grid-cols-1 sm:grid-cols-2 gap-3">
        <div class="rounded-xl bg-indigo-50/70 p-4 border border-indigo-200 dark:bg-indigo-950/30 dark:border-indigo-800/50">
          <div class="text-xs text-indigo-700 dark:text-indigo-300">莫耳數 n = m / M</div>
          <div class="mt-1 text-2xl font-extrabold font-mono text-indigo-900 dark:text-indigo-200">{{ moles.toFixed(3) }} mol</div>
        </div>
        <div class="rounded-xl bg-amber-50/70 p-4 border border-amber-200 dark:bg-amber-950/30 dark:border-amber-800/50">
          <div class="text-xs text-amber-800 dark:text-amber-300">粒子總數 N = n · N_A</div>
          <div class="mt-1 text-2xl font-extrabold font-mono text-amber-900 dark:text-amber-200">{{ formatSci(count, 2) }}</div>
        </div>
      </div>
    </div>
  </section>
</template>
