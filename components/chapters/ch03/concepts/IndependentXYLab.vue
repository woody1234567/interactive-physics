<script setup lang="ts">
import { formatVal, state2DAtTime } from '~/utils/ch03Phys'

const emit = defineEmits<{ (e: 'complete'): void }>()

const v0x = ref(22)
const ax = ref(24)
const v0y = ref(14)
const ay = ref(12)
const t = ref(7)
const engineXOn = ref(true)
const engineYOn = ref(true)

const effAx = computed(() => (engineXOn.value ? ax.value : 0))
const effAy = computed(() => (engineYOn.value ? ay.value : 0))

const state = computed(() => state2DAtTime({ x: v0x.value, y: v0y.value }, { x: effAx.value, y: effAy.value }, t.value))

const maxX = computed(() => Math.max(200, state2DAtTime({ x: v0x.value, y: 0 }, { x: ax.value, y: 0 }, 8).r.x))
const maxY = computed(() => Math.max(200, state2DAtTime({ x: 0, y: v0y.value }, { x: 0, y: ay.value }, 8).r.y))

function px(x: number): number {
  return 44 + (x / maxX.value) * 335
}
function py(y: number): number {
  return 185 - (y / maxY.value) * 145
}

const pathD = computed(() => {
  const pts: string[] = []
  for (let i = 0; i <= 40; i++) {
    const ti = (t.value * i) / 40
    const s = state2DAtTime({ x: v0x.value, y: v0y.value }, { x: effAx.value, y: effAy.value }, ti)
    pts.push(`${i === 0 ? 'M' : 'L'} ${px(s.r.x).toFixed(1)} ${py(s.r.y).toFixed(1)}`)
  }
  return pts.join(' ')
})

function resetDefaults() {
  v0x.value = 22
  ax.value = 24
  v0y.value = 14
  ay.value = 12
  t.value = 7
  engineXOn.value = true
  engineYOn.value = true
}
</script>

<template>
  <section class="rounded-2xl border border-slate-200 bg-white p-4 sm:p-6 shadow-sm dark:border-slate-800 dark:bg-slate-900 space-y-5">
    <div class="flex flex-col gap-3 sm:flex-row sm:items-center sm:justify-between">
      <div>
        <h2 class="text-lg sm:text-xl font-bold text-slate-900 dark:text-slate-100">
          雙推進器太空船：x 與 y 運動獨立性
        </h2>
        <p class="mt-0.5 text-xs sm:text-sm text-slate-600 dark:text-slate-400">
          分別開關 x 與 y 推進器，驗證 x 的變化絕不干擾 y 的數值（共用同一個時間 t）。
        </p>
      </div>
      <UButton icon="i-lucide-rotate-ccw" variant="soft" color="neutral" size="xs" class="self-start sm:self-auto shrink-0" @click="resetDefaults">
        重設預設值
      </UButton>
    </div>

    <div class="rounded-xl border-l-4 border-indigo-400 bg-indigo-50/60 p-4 text-xs sm:text-sm leading-relaxed text-slate-700 dark:bg-indigo-950/35 dark:text-slate-300">
      <div class="mb-1 text-xs font-bold uppercase tracking-wider text-indigo-800 dark:text-indigo-300">
        背景故事 · 兩具互相垂直的火箭引擎會打架嗎？
      </div>
      太空船在無重力的深空裝了水平（x）與垂直（y）兩具推進器。就算同時全力點火，x 推進器也只會改變 vₓ 和 x，完全不會幹擾 vᵧ 和 y！試試看關掉其中一具引擎，看看另一軸的位移與速度是不是紋風不動。
    </div>

    <div class="flex flex-wrap gap-2">
      <UButton
        size="xs"
        :color="engineXOn ? 'primary' : 'neutral'"
        :variant="engineXOn ? 'solid' : 'soft'"
        @click="engineXOn = !engineXOn; emit('complete')"
      >
        x 推進器：{{ engineXOn ? '開啟' : '關閉' }}
      </UButton>
      <UButton
        size="xs"
        :color="engineYOn ? 'warning' : 'neutral'"
        :variant="engineYOn ? 'solid' : 'soft'"
        @click="engineYOn = !engineYOn; emit('complete')"
      >
        y 推進器：{{ engineYOn ? '開啟' : '關閉' }}
      </UButton>
    </div>

    <div class="grid grid-cols-1 gap-5 lg:grid-cols-12">
      <div class="min-w-0 lg:col-span-7 rounded-xl border border-slate-200 bg-slate-50/50 p-3 sm:p-4 dark:border-slate-800 dark:bg-slate-800/40">
        <svg viewBox="0 0 420 218" class="h-auto w-full max-w-full select-none" role="img" aria-label="雙推進器太空船二維獨立運動軌跡圖">
          <line x1="44" y1="25" x2="44" y2="185" stroke="var(--phys-svg-axis)" stroke-width="1.5" />
          <line x1="44" y1="185" x2="388" y2="185" stroke="var(--phys-svg-axis)" stroke-width="1.5" />
          <text x="392" y="189" font-size="11" fill="var(--phys-svg-muted)">+x</text>
          <text x="48" y="24" font-size="11" fill="var(--phys-svg-muted)">+y</text>

          <!-- Projection onto x and y axes -->
          <line :x1="px(0)" y1="185" :x2="px(state.r.x)" y2="185" stroke="var(--phys-svg-indigo-text)" stroke-width="4" />
          <line x1="44" :y1="py(0)" x2="44" :y2="py(state.r.y)" stroke="var(--phys-svg-amber-text)" stroke-width="4" />
          <line :x1="px(state.r.x)" :y1="py(state.r.y)" :x2="px(state.r.x)" y2="185" stroke="var(--phys-svg-indigo-text)" stroke-dasharray="4 3" stroke-width="1.4" />
          <line :x1="44" :y1="py(state.r.y)" :x2="px(state.r.x)" :y2="py(state.r.y)" stroke="var(--phys-svg-amber-text)" stroke-dasharray="4 3" stroke-width="1.4" />

          <!-- Trajectory -->
          <path :d="pathD" fill="none" stroke="var(--phys-svg-emerald-text)" stroke-width="3" />
          <circle :cx="px(state.r.x)" :cy="py(state.r.y)" r="6" fill="var(--phys-svg-emerald-text)" stroke="var(--phys-svg-point-stroke)" stroke-width="2" />

          <text :x="px(state.r.x)" y="203" text-anchor="middle" font-size="10" font-weight="700" fill="var(--phys-svg-indigo-text)">x = {{ formatVal(state.r.x, 0) }} m</text>
          <text x="39" :y="py(state.r.y) + 4" text-anchor="end" font-size="10" font-weight="700" fill="var(--phys-svg-amber-text)">{{ formatVal(state.r.y, 0) }}</text>
        </svg>
      </div>

      <div class="min-w-0 lg:col-span-5 space-y-3">
        <label class="block space-y-1">
          <div class="flex justify-between text-xs"><span class="font-semibold text-emerald-700 dark:text-emerald-300">共用時間 t</span><span class="font-mono">{{ t.toFixed(1) }} s</span></div>
          <USlider v-model="t" :min="1" :max="8" :step="0.5" color="success" @update:model-value="emit('complete')" />
        </label>
        <label class="block space-y-1">
          <div class="flex justify-between text-xs"><span class="font-semibold text-indigo-700 dark:text-indigo-300">aₓ (x 軸加速度)</span><span class="font-mono">{{ effAx }} m/s²</span></div>
          <USlider v-model="ax" :min="0" :max="30" :step="2" color="primary" :disabled="!engineXOn" @update:model-value="emit('complete')" />
        </label>
        <label class="block space-y-1">
          <div class="flex justify-between text-xs"><span class="font-semibold text-amber-700 dark:text-amber-300">aᵧ (y 軸加速度)</span><span class="font-mono">{{ effAy }} m/s²</span></div>
          <USlider v-model="ay" :min="0" :max="30" :step="2" color="warning" :disabled="!engineYOn" @update:model-value="emit('complete')" />
        </label>

        <div class="grid grid-cols-2 gap-3 pt-1">
          <div class="rounded-xl border border-indigo-200 bg-indigo-50/70 p-3 dark:border-indigo-900/60 dark:bg-indigo-950/35">
            <div class="text-xs text-indigo-700 dark:text-indigo-300">vₓ（獨立）</div>
            <div class="mt-0.5 font-mono text-base font-bold text-indigo-900 dark:text-indigo-100">{{ formatVal(state.v.x, 1) }} m/s</div>
          </div>
          <div class="rounded-xl border border-amber-200 bg-amber-50/70 p-3 dark:border-amber-900/60 dark:bg-amber-950/30">
            <div class="text-xs text-amber-800 dark:text-amber-300">vᵧ（獨立）</div>
            <div class="mt-0.5 font-mono text-base font-bold text-amber-900 dark:text-amber-100">{{ formatVal(state.v.y, 1) }} m/s</div>
          </div>
          <div class="col-span-2 rounded-xl border border-emerald-200 bg-emerald-50/70 p-3 dark:border-emerald-900/60 dark:bg-emerald-950/30">
            <div class="text-xs text-emerald-700 dark:text-emerald-300">合成末速度 v = √(vₓ² + vᵧ²) 與方向角</div>
            <div class="mt-0.5 font-mono text-lg font-bold text-emerald-900 dark:text-emerald-100">
              {{ formatVal(state.speed, 1) }} m/s ｜ {{ formatVal(state.angleDeg, 1) }}°
            </div>
          </div>
        </div>
      </div>
    </div>
  </section>
</template>
