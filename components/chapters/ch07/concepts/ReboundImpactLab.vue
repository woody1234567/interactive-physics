<script setup lang="ts">
import { computeStreamImpactForce } from '~/utils/ch07Phys'

const emit = defineEmits<{ (e: 'complete'): void }>()

const massRate = ref(0.06)
const impactSpeed = ref(15)
const reboundRatio = ref(1.0) // 1.0 = full elastic bounce (hail), 0 = stick (rain)

const rain = computed(() => computeStreamImpactForce(massRate.value, -impactSpeed.value, 0))
const hail = computed(() =>
  computeStreamImpactForce(massRate.value, -impactSpeed.value, impactSpeed.value * reboundRatio.value)
)

const maxForce = computed(() => Math.max(0.1, Math.abs(hail.value.forceOnStream), Math.abs(rain.value.forceOnStream)))

function mark() {
  emit('complete')
}

function resetDefaults() {
  massRate.value = 0.06
  impactSpeed.value = 15
  reboundRatio.value = 1.0
}
</script>

<template>
  <div class="space-y-6">
    <section class="rounded-2xl border border-slate-200 bg-white p-4 sm:p-6 shadow-sm dark:border-slate-800 dark:bg-slate-900 space-y-5">
      <div class="flex flex-col gap-3 sm:flex-row sm:items-center sm:justify-between">
        <div>
          <h2 class="text-lg sm:text-xl font-bold text-slate-900 dark:text-slate-100">
            反彈與連續質量流：為什麼冰雹比雨滴更容易砸凹車頂？
          </h2>
          <p class="mt-0.5 text-xs sm:text-sm text-slate-600 dark:text-slate-400">
            調整質量流率與反彈比例，比較「停住」與「彈回」兩種情況下的速度變化 Δv 與衝擊力。
          </p>
        </div>
        <UButton icon="i-lucide-rotate-ccw" variant="soft" color="neutral" size="xs" class="self-start sm:self-auto shrink-0" @click="resetDefaults">
          重設預設值
        </UButton>
      </div>

      <div class="rounded-xl border-l-4 border-amber-400 bg-amber-50/60 p-4 text-xs sm:text-sm leading-relaxed text-slate-700 dark:bg-amber-950/30 dark:text-slate-300">
        <div class="mb-1 text-xs font-bold uppercase tracking-wider text-amber-800 dark:text-amber-300">
          背景故事 · 雨滴 vs. 冰雹的 2 倍威力
        </div>
        同樣是每秒 0.060 kg、以 15 m/s 落下的水滴與冰雹，雨滴打到車頂會攤平停住（v_f = 0）；但堅硬的冰雹卻會向上彈開！速度從 −15 m/s 變成 +15 m/s，速度變化量 Δv 直接翻倍，因此車頂承受的衝擊力也整整變成 <strong>2 倍</strong>！
      </div>

      <div class="grid grid-cols-1 gap-4 lg:grid-cols-12 lg:gap-6">
        <div class="min-w-0 space-y-3 lg:col-span-5 rounded-xl border border-slate-200 p-4 dark:border-slate-800">
          <div class="space-y-1">
            <div class="flex justify-between text-xs font-semibold">
              <span>質量流率 m / Δt</span>
              <span class="font-mono text-indigo-700 dark:text-indigo-300">{{ massRate.toFixed(2) }} kg/s</span>
            </div>
            <input v-model.number="massRate" type="range" min="0.02" max="0.2" step="0.01" class="phys-slider" @input="mark">
          </div>
          <div class="space-y-1">
            <div class="flex justify-between text-xs font-semibold">
              <span>落下速率 |v₀|</span>
              <span class="font-mono">{{ impactSpeed }} m/s</span>
            </div>
            <input v-model.number="impactSpeed" type="range" min="5" max="30" step="1" class="phys-slider" @input="mark">
          </div>
          <div class="space-y-1">
            <div class="flex justify-between text-xs font-semibold">
              <span>冰雹反彈比例 e</span>
              <span class="font-mono text-amber-700 dark:text-amber-300">{{ (reboundRatio * 100).toFixed(0) }}%</span>
            </div>
            <input v-model.number="reboundRatio" type="range" min="0" max="1" step="0.05" class="phys-slider-amber" @input="mark">
          </div>
        </div>

        <div class="min-w-0 lg:col-span-7 space-y-4">
          <div class="grid grid-cols-2 gap-3">
            <div class="rounded-xl border border-sky-200 bg-sky-50/50 p-3 dark:border-sky-900 dark:bg-sky-950/30 space-y-1">
              <div class="text-xs font-bold text-sky-800 dark:text-sky-300">雨滴（攤平停住）</div>
              <div class="font-mono text-xs text-slate-600 dark:text-slate-400">Δv = +{{ rain.deltaV.toFixed(1) }} m/s</div>
              <div class="font-mono text-lg font-extrabold text-sky-900 dark:text-sky-100">|F̄| = {{ Math.abs(rain.forceOnSurface).toFixed(2) }} N</div>
            </div>
            <div class="rounded-xl border border-amber-200 bg-amber-50/50 p-3 dark:border-amber-900 dark:bg-amber-950/30 space-y-1">
              <div class="text-xs font-bold text-amber-800 dark:text-amber-300">冰雹（向上反彈）</div>
              <div class="font-mono text-xs text-slate-600 dark:text-slate-400">Δv = +{{ hail.deltaV.toFixed(1) }} m/s</div>
              <div class="font-mono text-lg font-extrabold text-amber-900 dark:text-amber-100">|F̄| = {{ Math.abs(hail.forceOnSurface).toFixed(2) }} N</div>
            </div>
          </div>

          <div class="rounded-xl border border-slate-200 bg-slate-50/50 p-4 dark:border-slate-800 dark:bg-slate-800/40 space-y-3 text-xs">
            <div>
              <div class="flex justify-between mb-1">
                <span>車頂承受力：雨滴</span>
                <span class="font-mono">{{ Math.abs(rain.forceOnSurface).toFixed(2) }} N（向下）</span>
              </div>
              <div class="h-4 rounded-full bg-slate-200 dark:bg-slate-700 overflow-hidden">
                <div class="h-full bg-sky-500 rounded-full transition-all" :style="{ width: `${(Math.abs(rain.forceOnSurface) / maxForce) * 100}%` }" />
              </div>
            </div>
            <div>
              <div class="flex justify-between mb-1">
                <span>車頂承受力：冰雹（約 {{ (Math.abs(hail.forceOnSurface) / Math.max(0.01, Math.abs(rain.forceOnSurface))).toFixed(2) }}×）</span>
                <span class="font-mono font-bold">{{ Math.abs(hail.forceOnSurface).toFixed(2) }} N（向下）</span>
              </div>
              <div class="h-4 rounded-full bg-slate-200 dark:bg-slate-700 overflow-hidden">
                <div class="h-full bg-amber-500 rounded-full transition-all" :style="{ width: `${(Math.abs(hail.forceOnSurface) / maxForce) * 100}%` }" />
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  </div>
</template>
