<script setup lang="ts">
import { angleToRad, computeTangentialVariables } from '~/utils/ch08Phys'

const emit = defineEmits<{ (e: 'complete'): void }>()

const omegaRevS = ref(6.5)
const alphaRevS2 = ref(1.3)
const r1 = ref(3.0)
const r2 = ref(6.7)

const omegaRadS = computed(() => angleToRad(omegaRevS.value, 'rev'))
const alphaRadS2 = computed(() => angleToRad(alphaRevS2.value, 'rev'))
const p1 = computed(() => computeTangentialVariables(r1.value, omegaRadS.value, alphaRadS2.value))
const p2 = computed(() => computeTangentialVariables(r2.value, omegaRadS.value, alphaRadS2.value))

function rToPx(r: number): number {
  return (r / 7.5) * 165
}

function mark() {
  emit('complete')
}

function resetDefaults() {
  omegaRevS.value = 6.5
  alphaRevS2.value = 1.3
  r1.value = 3.0
  r2.value = 6.7
}
</script>

<template>
  <div class="space-y-6">
    <section class="rounded-2xl border border-slate-200 bg-white p-4 sm:p-6 shadow-sm dark:border-slate-800 dark:bg-slate-900 space-y-5">
      <div class="flex flex-col gap-3 sm:flex-row sm:items-center sm:justify-between">
        <div>
          <h2 class="text-lg sm:text-xl font-bold text-slate-900 dark:text-slate-100">
            直升機旋翼對照台：相同 ω 下，越外側越接近音速！
          </h2>
          <p class="mt-0.5 text-xs sm:text-sm text-slate-600 dark:text-slate-400">
            調整兩個追蹤點的半徑 r₁, r₂，觀察 v_T = rω 與 a_T = rα 如何隨半徑線性放大。
          </p>
        </div>
        <UButton icon="i-lucide-rotate-ccw" variant="soft" color="neutral" size="xs" class="self-start sm:self-auto shrink-0" @click="resetDefaults">
          重設預設值
        </UButton>
      </div>

      <div class="rounded-xl border-l-4 border-amber-400 bg-amber-50/60 p-4 text-xs sm:text-sm leading-relaxed text-slate-700 dark:bg-amber-950/30 dark:text-slate-300">
        <div class="mb-1 text-xs font-bold uppercase tracking-wider text-amber-800 dark:text-amber-300">
          背景故事 · 溜冰甩鞭與旋翼葉尖
        </div>
        溜冰隊伍排成一排轉圈「甩鞭」，最外側的隊員與中心隊員共用相同的角速度 ω，但因為離軸最遠（r 最大），必須以驚人線速度狂奔才跟得上！同樣道理，直升機葉片長達 6.7 m 時，葉尖速率已高達 <strong>274 m/s</strong>（超過時速 980 公里）。
      </div>

      <div class="grid grid-cols-1 gap-4 lg:grid-cols-12 lg:gap-6">
        <div class="min-w-0 space-y-3 lg:col-span-5 rounded-xl border border-slate-200 p-4 dark:border-slate-800">
          <div class="space-y-1">
            <div class="flex justify-between text-xs font-semibold">
              <span>角速度 ω</span>
              <span class="font-mono text-indigo-700 dark:text-indigo-300">{{ omegaRevS.toFixed(1) }} rev/s ({{ omegaRadS.toFixed(1) }} rad/s)</span>
            </div>
            <input v-model.number="omegaRevS" type="range" min="1" max="8" step="0.5" class="phys-slider" @input="mark">
          </div>
          <div class="space-y-1">
            <div class="flex justify-between text-xs font-semibold">
              <span>內側點 r₁</span>
              <span class="font-mono text-emerald-700 dark:text-emerald-300">{{ r1.toFixed(1) }} m</span>
            </div>
            <input v-model.number="r1" type="range" min="0.5" max="7" step="0.1" class="phys-slider-emerald" @input="mark">
          </div>
          <div class="space-y-1">
            <div class="flex justify-between text-xs font-semibold">
              <span>外側點 r₂</span>
              <span class="font-mono text-amber-700 dark:text-amber-300">{{ r2.toFixed(1) }} m</span>
            </div>
            <input v-model.number="r2" type="range" min="0.5" max="7" step="0.1" class="phys-slider-amber" @input="mark">
          </div>

          <div class="grid grid-cols-2 gap-3 pt-1">
            <div class="rounded-xl bg-emerald-50/60 border border-emerald-200 p-3 dark:bg-emerald-950/30 dark:border-emerald-900">
              <div class="text-[11px] text-emerald-700 dark:text-emerald-300">點 1：v_T / a_T</div>
              <div class="font-mono text-sm font-bold">{{ p1.vT.toFixed(0) }} m/s</div>
              <div class="font-mono text-xs text-slate-500">{{ p1.aT.toFixed(1) }} m/s²</div>
            </div>
            <div class="rounded-xl bg-amber-50/60 border border-amber-200 p-3 dark:bg-amber-950/30 dark:border-amber-900">
              <div class="text-[11px] text-amber-700 dark:text-amber-300">點 2：v_T / a_T</div>
              <div class="font-mono text-sm font-bold">{{ p2.vT.toFixed(0) }} m/s</div>
              <div class="font-mono text-xs text-slate-500">{{ p2.aT.toFixed(1) }} m/s²</div>
            </div>
          </div>
        </div>

        <div class="min-w-0 lg:col-span-7 rounded-xl border border-slate-200 bg-slate-50/50 p-3 dark:border-slate-800 dark:bg-slate-800/40 flex items-center">
          <svg viewBox="0 0 440 200" class="w-full h-auto max-w-full select-none">
            <defs>
              <marker id="ch08-tan-em" viewBox="0 0 10 10" refX="8" refY="5" markerWidth="6" markerHeight="6" orient="auto-start-reverse">
                <path d="M 0 1 L 10 5 L 0 9 z" fill="#059669" />
              </marker>
              <marker id="ch08-tan-am" viewBox="0 0 10 10" refX="8" refY="5" markerWidth="6" markerHeight="6" orient="auto-start-reverse">
                <path d="M 0 1 L 10 5 L 0 9 z" fill="#d97706" />
              </marker>
            </defs>
            <!-- Blade -->
            <rect x="60" y="132" width="330" height="16" rx="8" fill="var(--phys-svg-area-indigo)" stroke="#4f46e5" stroke-width="2" />
            <circle cx="60" cy="140" r="9" fill="var(--phys-svg-axis)" />
            <text x="60" y="172" text-anchor="middle" font-size="10" font-weight="700" fill="var(--phys-svg-text)">轉軸 r=0</text>
            <!-- Point 1 -->
            <line :x1="60 + rToPx(r1)" y1="140" :x2="60 + rToPx(r1)" :y2="140 - Math.min(115, p1.vT * 0.36)" stroke="#059669" stroke-width="3" marker-end="url(#ch08-tan-em)" />
            <circle :cx="60 + rToPx(r1)" cy="140" r="6" fill="#059669" />
            <text :x="60 + rToPx(r1)" :y="130 - Math.min(115, p1.vT * 0.36)" text-anchor="middle" font-size="10" font-weight="700" fill="var(--phys-svg-emerald-text)">v_T1</text>
            <!-- Point 2 -->
            <line :x1="60 + rToPx(r2)" y1="140" :x2="60 + rToPx(r2)" :y2="140 - Math.min(115, p2.vT * 0.36)" stroke="#d97706" stroke-width="3" marker-end="url(#ch08-tan-am)" />
            <circle :cx="60 + rToPx(r2)" cy="140" r="6" fill="#d97706" />
            <text :x="60 + rToPx(r2)" :y="130 - Math.min(115, p2.vT * 0.36)" text-anchor="middle" font-size="10" font-weight="700" fill="var(--phys-svg-amber-text)">v_T2</text>
            <text x="220" y="192" text-anchor="middle" font-size="11" fill="var(--phys-svg-muted)">
              切向速度與半徑呈正比（必須以 rad/s 計算）
            </text>
          </svg>
        </div>
      </div>
    </section>
  </div>
</template>
