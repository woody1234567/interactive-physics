<script setup lang="ts">
import {
  computePendulumPeriodLargeAngleApprox,
  computeSimplePendulumPeriod,
  computeUniformRodPendulumPeriod
} from '~/utils/ch10Phys'

const emit = defineEmits<{ (e: 'complete'): void }>()

const mode = ref<'simple' | 'physical'>('simple')
const lengthM = ref(0.25)
const gravity = ref(9.8)
const theta0Deg = ref(10)

const tSmall = computed(() =>
  mode.value === 'simple'
    ? computeSimplePendulumPeriod(lengthM.value, gravity.value)
    : computeUniformRodPendulumPeriod(lengthM.value, gravity.value)
)
const tLarge = computed(() =>
  computePendulumPeriodLargeAngleApprox(lengthM.value, theta0Deg.value, gravity.value)
)
const errPct = computed(() => {
  if (tSmall.value <= 0) return 0
  return ((tLarge.value - tSmall.value) / tSmall.value) * 100
})

function mark() {
  emit('complete')
}

function presetMoon() {
  gravity.value = 1.62
  mark()
}

function presetEarth() {
  gravity.value = 9.8
  mark()
}

function resetDefaults() {
  mode.value = 'simple'
  lengthM.value = 0.25
  gravity.value = 9.8
  theta0Deg.value = 10
}
</script>

<template>
  <div class="space-y-6">
    <section class="rounded-2xl border border-slate-200 bg-white p-4 sm:p-6 shadow-sm dark:border-slate-800 dark:bg-slate-900 space-y-5">
      <div class="flex flex-col gap-3 sm:flex-row sm:items-center sm:justify-between">
        <div>
          <h2 class="text-lg sm:text-xl font-bold text-slate-900 dark:text-slate-100">
            單擺與物理擺週期對照器
          </h2>
          <p class="mt-0.5 text-xs sm:text-sm text-slate-600 dark:text-slate-400">
            比較擺長 L、重力 g 與大角度擺幅對週期 T 的影響（注意與擺錘質量無關！）。
          </p>
        </div>
        <UButton icon="i-lucide-rotate-ccw" variant="soft" color="neutral" size="xs" class="self-start sm:self-auto shrink-0" @click="resetDefaults">
          重設預設值
        </UButton>
      </div>

      <div class="rounded-xl border-l-4 border-amber-400 bg-amber-50/60 p-4 text-xs sm:text-sm leading-relaxed text-slate-700 dark:bg-amber-950/30 dark:text-slate-300">
        <div class="mb-1 text-xs font-bold uppercase tracking-wider text-amber-800 dark:text-amber-300">
          背景故事 · 擺鐘與走路的自然節奏
        </div>
        地球上只要擺長 <strong>0.248 m</strong>，小角度單擺的週期剛好就是 1.00 秒；而放鬆散步時，我們長約 0.80 m 的腿就像「均勻細桿物理擺」繞髖關節自然擺動，單步時間正好約 <strong>0.73 秒</strong>！
      </div>

      <div class="flex flex-wrap gap-2">
        <UButton size="xs" :color="mode === 'simple' ? 'primary' : 'neutral'" :variant="mode === 'simple' ? 'solid' : 'outline'" @click="mode = 'simple'; lengthM = 0.25; mark()">
          單擺 T = 2π√(L/g)
        </UButton>
        <UButton size="xs" :color="mode === 'physical' ? 'primary' : 'neutral'" :variant="mode === 'physical' ? 'solid' : 'outline'" @click="mode = 'physical'; lengthM = 0.8; mark()">
          細桿物理擺（腿部擺動）
        </UButton>
        <UButton size="xs" variant="soft" color="neutral" @click="presetEarth">地球 g = 9.80</UButton>
        <UButton size="xs" variant="soft" color="neutral" @click="presetMoon">月球 g = 1.62</UButton>
      </div>

      <div class="grid grid-cols-1 gap-4 lg:grid-cols-2 items-center">
        <div class="min-w-0 space-y-3 rounded-xl border border-slate-200 p-4 dark:border-slate-800">
          <div class="space-y-1">
            <div class="flex justify-between text-xs font-semibold">
              <span>{{ mode === 'simple' ? '擺長 L' : '細桿總長 L_leg' }}</span>
              <span class="font-mono text-indigo-700 dark:text-indigo-300">{{ lengthM.toFixed(2) }} m</span>
            </div>
            <input v-model.number="lengthM" type="range" min="0.1" max="2.0" step="0.02" class="phys-slider" @input="mark">
          </div>
          <div class="space-y-1">
            <div class="flex justify-between text-xs font-semibold">
              <span>重力加速度 g</span>
              <span class="font-mono text-amber-700 dark:text-amber-300">{{ gravity.toFixed(2) }} m/s²</span>
            </div>
            <input v-model.number="gravity" type="range" min="1.5" max="15" step="0.1" class="phys-slider-amber" @input="mark">
          </div>
          <div v-if="mode === 'simple'" class="space-y-1">
            <div class="flex justify-between text-xs font-semibold">
              <span>初始擺角 θ₀</span>
              <span class="font-mono text-emerald-700 dark:text-emerald-300">{{ theta0Deg }}°</span>
            </div>
            <input v-model.number="theta0Deg" type="range" min="2" max="80" step="1" class="phys-slider-emerald" @input="mark">
          </div>
        </div>

        <div class="grid grid-cols-1 sm:grid-cols-2 gap-3">
          <div class="rounded-xl bg-indigo-50/60 border border-indigo-200 p-4 dark:bg-indigo-950/35 dark:border-indigo-900">
            <div class="text-xs text-indigo-700 dark:text-indigo-300">小角度 SHM 週期</div>
            <div class="font-mono text-2xl font-extrabold mt-1">{{ tSmall.toFixed(2) }} s</div>
            <div v-if="mode === 'physical'" class="text-[11px] text-slate-500 mt-1">單步半週期：{{ (tSmall / 2).toFixed(2) }} s</div>
          </div>
          <div v-if="mode === 'simple'" class="rounded-xl bg-amber-50/60 border border-amber-200 p-4 dark:bg-amber-950/30 dark:border-amber-900">
            <div class="text-xs text-amber-700 dark:text-amber-300">大角度修正週期</div>
            <div class="font-mono text-2xl font-extrabold mt-1">{{ tLarge.toFixed(2) }} s</div>
            <div class="text-[11px] text-slate-500 mt-1">與小角度偏差：+{{ errPct.toFixed(2) }}%</div>
          </div>
        </div>
      </div>
    </section>
  </div>
</template>
