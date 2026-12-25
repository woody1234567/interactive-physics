<script setup lang="ts">
import { computeTotalAcceleration } from '~/utils/ch08Phys'

const emit = defineEmits<{ (e: 'complete'): void }>()

const radiusM = ref(0.81)
const omega = ref(15.0)
const alpha = ref(55.6)

const res = computed(() => computeTotalAcceleration(radiusM.value, omega.value, alpha.value))

// Visual vector scaling
const scale = computed(() => 110 / Math.max(200, res.value.aTotal))
const cx = 190
const cy = 120
const px = 275
const py = 120

const acLen = computed(() => Math.min(125, res.value.aC * scale.value))
const atLen = computed(() => Math.min(95, res.value.aT * scale.value))

function mark() {
  emit('complete')
}

function presetUniform() {
  omega.value = 15
  alpha.value = 0
  mark()
}

function presetDiscus() {
  radiusM.value = 0.81
  omega.value = 15
  alpha.value = 55.6
  mark()
}

function resetDefaults() {
  presetDiscus()
}
</script>

<template>
  <div class="space-y-6">
    <section class="rounded-2xl border border-slate-200 bg-white p-4 sm:p-6 shadow-sm dark:border-slate-800 dark:bg-slate-900 space-y-5">
      <div class="flex flex-col gap-3 sm:flex-row sm:items-center sm:justify-between">
        <div>
          <h2 class="text-lg sm:text-xl font-bold text-slate-900 dark:text-slate-100">
            非等速圓周總加速度合成室
          </h2>
          <p class="mt-0.5 text-xs sm:text-sm text-slate-600 dark:text-slate-400">
            觀察垂直正交的向心加速度 a⃗_c 與切向加速度 a⃗_T 如何合成為總加速度 a⃗。
          </p>
        </div>
        <UButton icon="i-lucide-rotate-ccw" variant="soft" color="neutral" size="xs" class="self-start sm:self-auto shrink-0" @click="resetDefaults">
          重設預設值
        </UButton>
      </div>

      <div class="rounded-xl border-l-4 border-indigo-400 bg-indigo-50/60 p-4 text-xs sm:text-sm leading-relaxed text-slate-700 dark:bg-indigo-950/35 dark:text-slate-300">
        <div class="mb-1 text-xs font-bold uppercase tracking-wider text-indigo-800 dark:text-indigo-300">
          背景故事 · 擲鐵餅出手前的加速度
        </div>
        擲鐵餅選手加速旋轉蓄力時，鐵餅同時感受到兩種互相垂直的加速度：負責把軌跡「拉成圓形」的<strong>向心加速度 a_c = rω²</strong>，以及讓轉速越來越快的<strong>切向加速度 a_T = rα</strong>。出手瞬間的總加速度甚至高達 <strong>188 m/s²</strong>（超過 19g！）。
      </div>

      <div class="flex flex-wrap gap-2">
        <UButton size="xs" variant="soft" color="neutral" @click="presetDiscus">擲鐵餅（非等速）</UButton>
        <UButton size="xs" variant="soft" color="neutral" @click="presetUniform">等速圓周（a_T = 0）</UButton>
      </div>

      <div class="grid grid-cols-1 gap-4 lg:grid-cols-12 lg:gap-6">
        <div class="min-w-0 space-y-3 lg:col-span-5 rounded-xl border border-slate-200 p-4 dark:border-slate-800">
          <div class="space-y-1">
            <div class="flex justify-between text-xs font-semibold">
              <span>角速度 ω</span>
              <span class="font-mono text-indigo-700 dark:text-indigo-300">{{ omega.toFixed(1) }} rad/s</span>
            </div>
            <input v-model.number="omega" type="range" min="0" max="20" step="0.5" class="phys-slider" @input="mark">
          </div>
          <div class="space-y-1">
            <div class="flex justify-between text-xs font-semibold">
              <span>角加速度 α</span>
              <span class="font-mono text-amber-700 dark:text-amber-300">{{ alpha.toFixed(1) }} rad/s²</span>
            </div>
            <input v-model.number="alpha" type="range" min="0" max="100" step="1" class="phys-slider-amber" @input="mark">
          </div>

          <div class="grid grid-cols-2 gap-3 pt-1">
            <div class="rounded-xl bg-indigo-50/60 border border-indigo-200 p-3 dark:bg-indigo-950/35 dark:border-indigo-900">
              <div class="text-[11px] text-indigo-700 dark:text-indigo-300">a_c = rω²</div>
              <div class="font-mono text-sm font-bold">{{ res.aC.toFixed(1) }} m/s²</div>
            </div>
            <div class="rounded-xl bg-amber-50/60 border border-amber-200 p-3 dark:bg-amber-950/30 dark:border-amber-900">
              <div class="text-[11px] text-amber-700 dark:text-amber-300">a_T = rα</div>
              <div class="font-mono text-sm font-bold">{{ res.aT.toFixed(1) }} m/s²</div>
            </div>
          </div>
          <div class="rounded-xl bg-emerald-50/60 border border-emerald-200 p-3 dark:bg-emerald-950/30 dark:border-emerald-900">
            <div class="text-[11px] text-emerald-700 dark:text-emerald-300">總加速度 |a⃗| 與夾角 φ</div>
            <div class="font-mono text-base font-extrabold">{{ res.aTotal.toFixed(1) }} m/s²（φ = {{ res.phiDeg.toFixed(1) }}°）</div>
          </div>
        </div>

        <div class="min-w-0 lg:col-span-7 rounded-xl border border-slate-200 bg-slate-50/50 p-3 dark:border-slate-800 dark:bg-slate-800/40">
          <svg viewBox="0 0 400 240" class="w-full h-auto max-w-full select-none">
            <defs>
              <marker id="ch08-ac" viewBox="0 0 10 10" refX="8" refY="5" markerWidth="6" markerHeight="6" orient="auto-start-reverse"><path d="M 0 1 L 10 5 L 0 9 z" fill="#4f46e5" /></marker>
              <marker id="ch08-at" viewBox="0 0 10 10" refX="8" refY="5" markerWidth="6" markerHeight="6" orient="auto-start-reverse"><path d="M 0 1 L 10 5 L 0 9 z" fill="#d97706" /></marker>
              <marker id="ch08-atot" viewBox="0 0 10 10" refX="8" refY="5" markerWidth="6" markerHeight="6" orient="auto-start-reverse"><path d="M 0 1 L 10 5 L 0 9 z" fill="#059669" /></marker>
            </defs>
            <circle :cx="cx" :cy="cy" r="85" fill="none" stroke="var(--phys-svg-grid)" stroke-width="2" stroke-dasharray="5 4" />
            <circle :cx="cx" :cy="cy" r="4" fill="var(--phys-svg-axis)" />
            <!-- a_c -->
            <line v-if="acLen > 2" :x1="px" :y1="py" :x2="px - acLen" :y2="py" stroke="#4f46e5" stroke-width="3" marker-end="url(#ch08-ac)" />
            <!-- a_T -->
            <line v-if="atLen > 2" :x1="px" :y1="py" :x2="px" :y2="py - atLen" stroke="#d97706" stroke-width="3" marker-end="url(#ch08-at)" />
            <!-- Total -->
            <line v-if="acLen > 2 || atLen > 2" :x1="px" :y1="py" :x2="px - acLen" :y2="py - atLen" stroke="#059669" stroke-width="3.5" marker-end="url(#ch08-atot)" />
            <circle :cx="px" :cy="py" r="8" fill="#059669" stroke="var(--phys-svg-point-stroke)" stroke-width="2" />
            <text :x="px - acLen - 6" :y="py - atLen - 6" text-anchor="end" font-size="11" font-weight="700" fill="var(--phys-svg-emerald-text)">a⃗</text>
            <text x="200" y="226" text-anchor="middle" font-size="11" fill="var(--phys-svg-muted)">a⃗_c 指向圓心、a⃗_T 沿切線，永遠互相垂直</text>
          </svg>
        </div>
      </div>
    </section>
  </div>
</template>
