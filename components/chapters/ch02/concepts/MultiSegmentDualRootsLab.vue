<script setup lang="ts">
import { formatSigned, solveTwoSegmentByFinalVelocity, solveVelocityAtDisplacement } from '~/utils/ch02Phys'

const emit = defineEmits<{ (e: 'complete'): void }>()

const activeTab = ref('dual')

// Mode 1: Dual roots (spacecraft retrorockets)
const v0Dual = ref(3250)
const aDual = ref(-10)
const targetXKm = ref(215)
const dualSol = computed(() => solveVelocityAtDisplacement(v0Dual.value, aDual.value, targetXKm.value * 1000))

// Mode 2: Two-segment motorcycle
const a1 = ref(2.6)
const x1 = ref(120)
const a2 = ref(-1.5)
const v2 = ref(12)
const segSol = computed(() => solveTwoSegmentByFinalVelocity(0, a1.value, x1.value, a2.value, v2.value))

// SVG for dual root trajectory x(t)
const maxPlotT = computed(() => {
  const turnT = dualSol.value.turningTime ?? 325
  return Math.max(100, turnT * 2)
})
const maxPlotXKm = computed(() => {
  const tp = dualSol.value.turningPointX ?? 528125
  return Math.max(targetXKm.value + 60, tp / 1000 + 60)
})
function dpx(t: number): number {
  return 44 + (t / maxPlotT.value) * 345
}
function dpy(xKm: number): number {
  return 165 - (xKm / maxPlotXKm.value) * 130
}
const dualCurvePath = computed(() => {
  const pts: string[] = []
  for (let i = 0; i <= 50; i++) {
    const t = (maxPlotT.value * i) / 50
    const xKm = (v0Dual.value * t + 0.5 * aDual.value * t * t) / 1000
    if (xKm >= -20) {
      pts.push(`${pts.length === 0 ? 'M' : 'L'} ${dpx(t).toFixed(1)} ${dpy(xKm).toFixed(1)}`)
    }
  }
  return pts.join(' ')
})

function resetDefaults() {
  v0Dual.value = 3250
  aDual.value = -10
  targetXKm.value = 215
  a1.value = 2.6
  x1.value = 120
  a2.value = -1.5
  v2.value = 12
}
</script>

<template>
  <section class="rounded-2xl border border-slate-200 bg-white p-4 sm:p-6 shadow-sm dark:border-slate-800 dark:bg-slate-900 space-y-5">
    <div class="flex flex-col gap-3 sm:flex-row sm:items-center sm:justify-between">
      <div>
        <h2 class="text-lg sm:text-xl font-bold text-slate-900 dark:text-slate-100">
          分段運動銜接與正負雙解現象
        </h2>
        <p class="mt-0.5 text-xs sm:text-sm text-slate-600 dark:text-slate-400">
          切換兩種經典情境：太空船反推折返的「雙速度解」，以及機車先加速後減速的兩段銜接。
        </p>
      </div>
      <UButton
        icon="i-lucide-rotate-ccw"
        variant="soft"
        color="neutral"
        size="xs"
        class="self-start sm:self-auto shrink-0"
        @click="resetDefaults"
      >
        重設預設值
      </UButton>
    </div>

    <div class="rounded-xl border-l-4 border-indigo-400 bg-indigo-50/60 p-4 text-xs sm:text-sm leading-relaxed text-slate-700 dark:bg-indigo-950/35 dark:text-slate-300">
      <div class="mb-1 text-xs font-bold uppercase tracking-wider text-indigo-800 dark:text-indigo-300">
        背景故事 · 為什麼同一個位置會有兩個不同的速度？
      </div>
      太空船高速前進時點燃反向減速火箭，如果火箭持續噴射不停，它會先減速滑行到最遠處、瞬間煞停，再倒退加速回來！因此像 +215 km 這樣的位置，太空船會在「去程」與「返程」各經過一次，速度剛好一正一負、大小相同。
    </div>

    <div class="flex flex-wrap gap-2">
      <UButton
        size="sm"
        :color="activeTab === 'dual' ? 'primary' : 'neutral'"
        :variant="activeTab === 'dual' ? 'solid' : 'soft'"
        @click="activeTab = 'dual'; emit('complete')"
      >
        情境一：太空船雙解 (±v)
      </UButton>
      <UButton
        size="sm"
        :color="activeTab === 'segment' ? 'primary' : 'neutral'"
        :variant="activeTab === 'segment' ? 'solid' : 'soft'"
        @click="activeTab = 'segment'; emit('complete')"
      >
        情境二：兩段式加速→減速
      </UButton>
    </div>

    <!-- Mode 1: Dual Roots -->
    <div v-if="activeTab === 'dual'" class="grid grid-cols-1 gap-5 lg:grid-cols-12">
      <div class="min-w-0 lg:col-span-7 rounded-xl border border-slate-200 bg-slate-50/50 p-3 sm:p-4 dark:border-slate-800 dark:bg-slate-800/40">
        <svg viewBox="0 0 420 205" class="h-auto w-full max-w-full select-none" role="img" aria-label="太空船反向火箭位置時間雙解圖">
          <line x1="44" y1="22" x2="44" y2="170" stroke="var(--phys-svg-axis)" stroke-width="1.5" />
          <line x1="44" y1="165" x2="395" y2="165" stroke="var(--phys-svg-axis)" stroke-width="1.5" />
          <text x="398" y="169" font-size="10" fill="var(--phys-svg-muted)">t (s)</text>
          <text x="48" y="19" font-size="10" fill="var(--phys-svg-muted)">x (km)</text>

          <!-- Target x horizontal line -->
          <line
            x1="44"
            :y1="dpy(targetXKm)"
            x2="390"
            :y2="dpy(targetXKm)"
            stroke="var(--phys-svg-amber-text)"
            stroke-width="1.8"
            stroke-dasharray="5 4"
          />
          <text x="50" :y="dpy(targetXKm) - 6" font-size="10" font-weight="700" fill="var(--phys-svg-amber-text)">
            目標位移 x = +{{ targetXKm }} km
          </text>

          <!-- Trajectory -->
          <path :d="dualCurvePath" fill="none" stroke="var(--phys-svg-indigo-text)" stroke-width="3" />

          <!-- Intersection dots -->
          <g v-for="(tVal, idx) in dualSol.times" :key="idx">
            <circle
              :cx="dpx(tVal)"
              :cy="dpy(targetXKm)"
              r="5.5"
              :fill="idx === 0 ? 'var(--phys-svg-emerald-text)' : 'var(--phys-svg-rose-text)'"
              stroke="var(--phys-svg-point-stroke)"
              stroke-width="2"
            />
            <text
              :x="dpx(tVal)"
              :y="dpy(targetXKm) + 18"
              text-anchor="middle"
              font-size="10"
              font-weight="700"
              :fill="idx === 0 ? 'var(--phys-svg-emerald-text)' : 'var(--phys-svg-rose-text)'"
            >
              t={{ tVal.toFixed(0) }}s
            </text>
          </g>

          <!-- Turning point -->
          <circle
            v-if="dualSol.turningPointX !== null && dualSol.turningTime !== null"
            :cx="dpx(dualSol.turningTime)"
            :cy="dpy(dualSol.turningPointX / 1000)"
            r="4"
            fill="var(--phys-svg-amber-text)"
          />
          <text
            v-if="dualSol.turningPointX !== null && dualSol.turningTime !== null"
            :x="dpx(dualSol.turningTime)"
            :y="Math.max(18, dpy(dualSol.turningPointX / 1000) - 8)"
            text-anchor="middle"
            font-size="10"
            fill="var(--phys-svg-text)"
          >
            折返點 {{ (dualSol.turningPointX / 1000).toFixed(0) }} km
          </text>
        </svg>
      </div>

      <div class="min-w-0 lg:col-span-5 space-y-4">
        <label class="block space-y-1.5">
          <div class="flex items-center justify-between text-xs sm:text-sm">
            <span class="font-semibold text-indigo-700 dark:text-indigo-300">初速度 v₀</span>
            <span class="font-mono">+{{ v0Dual }} m/s</span>
          </div>
          <USlider v-model="v0Dual" :min="1500" :max="4000" :step="50" color="primary" @update:model-value="emit('complete')" />
        </label>

        <label class="block space-y-1.5">
          <div class="flex items-center justify-between text-xs sm:text-sm">
            <span class="font-semibold text-rose-700 dark:text-rose-300">反推加速度 a</span>
            <span class="font-mono">{{ formatSigned(aDual, 1) }} m/s²</span>
          </div>
          <USlider v-model="aDual" :min="-15" :max="-4" :step="0.5" color="error" @update:model-value="emit('complete')" />
        </label>

        <label class="block space-y-1.5">
          <div class="flex items-center justify-between text-xs sm:text-sm">
            <span class="font-semibold text-amber-700 dark:text-amber-300">目標位移 x</span>
            <span class="font-mono">+{{ targetXKm }} km</span>
          </div>
          <USlider v-model="targetXKm" :min="50" :max="700" :step="5" color="warning" @update:model-value="emit('complete')" />
        </label>

        <UAlert
          v-if="dualSol.reachable && dualSol.roots.length === 2"
          color="success"
          variant="subtle"
          icon="i-lucide-git-branch"
          :title="`找到正負雙解：v = ±${Math.abs(dualSol.roots[0]!).toFixed(0)} m/s`"
          :description="`去程於 t = ${dualSol.times[0]!.toFixed(1)} s 通過（+${Math.abs(dualSol.roots[0]!).toFixed(0)} m/s）；折返後於 t = ${dualSol.times[1]!.toFixed(1)} s 再次通過（−${Math.abs(dualSol.roots[1]!).toFixed(0)} m/s）。`"
        />
        <UAlert
          v-else-if="!dualSol.reachable"
          color="error"
          variant="subtle"
          icon="i-lucide-alert-circle"
          title="飛不到這個位置！"
          :description="`因為 v₀² + 2ax = ${dualSol.vSquared.toFixed(0)} < 0，太空船最遠只會到達 +${((dualSol.turningPointX ?? 0) / 1000).toFixed(1)} km 就折返。`"
        />
      </div>
    </div>

    <!-- Mode 2: Two Segments -->
    <div v-else class="grid grid-cols-1 gap-5 lg:grid-cols-12">
      <div class="min-w-0 lg:col-span-7 grid grid-cols-1 sm:grid-cols-2 gap-3 content-start">
        <div class="rounded-xl border border-emerald-200 bg-emerald-50/70 p-4 dark:border-emerald-900/60 dark:bg-emerald-950/30 space-y-2">
          <div class="text-xs font-bold uppercase tracking-wider text-emerald-700 dark:text-emerald-300">第 1 段 · 加速</div>
          <div class="text-xs text-slate-600 dark:text-slate-300">初速 v₀₁ = 0 m/s</div>
          <label class="block space-y-1">
            <div class="flex justify-between text-xs"><span>a₁</span><span class="font-mono">+{{ a1.toFixed(1) }} m/s²</span></div>
            <USlider v-model="a1" :min="0.5" :max="5" :step="0.1" color="success" @update:model-value="emit('complete')" />
          </label>
          <label class="block space-y-1">
            <div class="flex justify-between text-xs"><span>x₁</span><span class="font-mono">+{{ x1 }} m</span></div>
            <USlider v-model="x1" :min="40" :max="240" :step="10" color="success" @update:model-value="emit('complete')" />
          </label>
          <div class="pt-1 font-mono text-sm font-bold text-emerald-900 dark:text-emerald-100">
            銜接速度 v₁ = {{ segSol.v1?.toFixed(1) ?? '—' }} m/s
          </div>
        </div>

        <div class="rounded-xl border border-rose-200 bg-rose-50/70 p-4 dark:border-rose-900/60 dark:bg-rose-950/30 space-y-2">
          <div class="text-xs font-bold uppercase tracking-wider text-rose-700 dark:text-rose-300">第 2 段 · 減速</div>
          <div class="text-xs text-slate-600 dark:text-slate-300">初速 v₀₂ = v₁ = {{ segSol.v1?.toFixed(1) ?? '—' }} m/s</div>
          <label class="block space-y-1">
            <div class="flex justify-between text-xs"><span>a₂</span><span class="font-mono">{{ formatSigned(a2, 1) }} m/s²</span></div>
            <USlider v-model="a2" :min="-5" :max="-0.5" :step="0.1" color="error" @update:model-value="emit('complete')" />
          </label>
          <label class="block space-y-1">
            <div class="flex justify-between text-xs"><span>目標末速 v₂</span><span class="font-mono">+{{ v2 }} m/s</span></div>
            <USlider v-model="v2" :min="0" :max="25" :step="1" color="error" @update:model-value="emit('complete')" />
          </label>
          <div class="pt-1 font-mono text-sm font-bold text-rose-900 dark:text-rose-100">
            第 2 段位移 x₂ = {{ segSol.x2 !== null ? formatSigned(segSol.x2, 1) : '—' }} m
          </div>
        </div>
      </div>

      <div class="min-w-0 lg:col-span-5 space-y-3">
        <div class="rounded-xl border border-indigo-200 bg-indigo-50/70 p-4 dark:border-indigo-900/60 dark:bg-indigo-950/35 space-y-2">
          <div class="text-xs font-semibold text-indigo-700 dark:text-indigo-300">兩段總位移 x₁ + x₂</div>
          <div class="font-mono text-2xl font-bold text-indigo-900 dark:text-indigo-100">
            {{ segSol.totalDisplacement !== null ? formatSigned(segSol.totalDisplacement, 1) : '—' }} m
          </div>
          <div class="text-xs text-slate-600 dark:text-slate-300">
            第 1 段耗時：{{ segSol.t1?.toFixed(2) ?? '—' }} s ｜ 第 2 段耗時：{{ segSol.t2 !== null && segSol.t2 >= 0 ? segSol.t2.toFixed(2) : '無法減速至目標' }} s
          </div>
        </div>
        <UAlert
          color="primary"
          variant="subtle"
          icon="i-lucide-link"
          title="解題關鍵：v₁ = v₀₂"
          description="因為兩段加速度不同，絕不能把全程當成一條等加速公式！一定要先算接點速度 v₁，再代入第 2 段求 x₂。"
        />
      </div>
    </div>
  </section>
</template>
