<script setup lang="ts">
import { computeInelasticCollision2D } from '~/utils/ch07Phys'

const emit = defineEmits<{ (e: 'complete'): void }>()

const m1 = ref(17)
const vx1 = ref(8)
const m2 = ref(29)
const vy2 = ref(5)

const res = computed(() => computeInelasticCollision2D(m1.value, vx1.value, 0, m2.value, 0, vy2.value))

const scale = 0.65
const ox = 150
const oy = 175

function mark() {
  emit('complete')
}

function resetDefaults() {
  m1.value = 17
  vx1.value = 8
  m2.value = 29
  vy2.value = 5
}
</script>

<template>
  <div class="space-y-6">
    <section class="rounded-2xl border border-slate-200 bg-white p-4 sm:p-6 shadow-sm dark:border-slate-800 dark:bg-slate-900 space-y-5">
      <div class="flex flex-col gap-3 sm:flex-row sm:items-center sm:justify-between">
        <div>
          <h2 class="text-lg sm:text-xl font-bold text-slate-900 dark:text-slate-100">
            二維平面碰撞分量板：x 與 y 動量各自獨立守恆
          </h2>
          <p class="mt-0.5 text-xs sm:text-sm text-slate-600 dark:text-slate-400">
            調整兩台推車質量與初速，觀察東向 (x) 與北向 (y) 動量如何向量合成出撞後合體方向。
          </p>
        </div>
        <UButton icon="i-lucide-rotate-ccw" variant="soft" color="neutral" size="xs" class="self-start sm:self-auto shrink-0" @click="resetDefaults">
          重設預設值
        </UButton>
      </div>

      <div class="rounded-xl border-l-4 border-indigo-400 bg-indigo-50/60 p-4 text-xs sm:text-sm leading-relaxed text-slate-700 dark:bg-indigo-950/35 dark:text-slate-300">
        <div class="mb-1 text-xs font-bold uppercase tracking-wider text-indigo-800 dark:text-indigo-300">
          背景故事 · 十字路口的動量向量
        </div>
        兩台車在沒有外力干擾的路口分別從正西與正南垂直撞在一起並卡住。物理學告訴我們不必怕二維幾何——只要把動量拆成<strong>東向（x）</strong>與<strong>北向（y）</strong>，兩個方向的總動量各自維持不變，再用畢氏定理就能精準推算撞後往哪個角度滑出。
      </div>

      <div class="grid grid-cols-1 gap-4 lg:grid-cols-12 lg:gap-6">
        <div class="min-w-0 space-y-3 lg:col-span-5 rounded-xl border border-slate-200 p-4 dark:border-slate-800">
          <div class="space-y-1">
            <div class="flex justify-between text-xs font-semibold">
              <span>車 1（東向）質量 m₁</span>
              <span class="font-mono text-indigo-700 dark:text-indigo-300">{{ m1 }} kg</span>
            </div>
            <input v-model.number="m1" type="range" min="10" max="40" step="1" class="phys-slider" @input="mark">
          </div>
          <div class="space-y-1">
            <div class="flex justify-between text-xs font-semibold">
              <span>車 1 初速 v₀₁x</span>
              <span class="font-mono">{{ vx1 }} m/s</span>
            </div>
            <input v-model.number="vx1" type="range" min="2" max="12" step="1" class="phys-slider" @input="mark">
          </div>
          <div class="space-y-1">
            <div class="flex justify-between text-xs font-semibold">
              <span>車 2（北向）質量 m₂</span>
              <span class="font-mono text-amber-700 dark:text-amber-300">{{ m2 }} kg</span>
            </div>
            <input v-model.number="m2" type="range" min="10" max="40" step="1" class="phys-slider-amber" @input="mark">
          </div>
          <div class="space-y-1">
            <div class="flex justify-between text-xs font-semibold">
              <span>車 2 初速 v₀₂y</span>
              <span class="font-mono">{{ vy2 }} m/s</span>
            </div>
            <input v-model.number="vy2" type="range" min="2" max="12" step="1" class="phys-slider-amber" @input="mark">
          </div>

          <div class="grid grid-cols-2 gap-3 pt-1">
            <div class="rounded-xl bg-slate-50 border border-slate-200 p-3 dark:bg-slate-800/50 dark:border-slate-700">
              <div class="text-[11px] text-slate-500">合體速率 v_f</div>
              <div class="font-mono text-base font-bold text-emerald-700 dark:text-emerald-300">{{ res.speedF.toFixed(2) }} m/s</div>
            </div>
            <div class="rounded-xl bg-slate-50 border border-slate-200 p-3 dark:bg-slate-800/50 dark:border-slate-700">
              <div class="text-[11px] text-slate-500">東偏北夾角 θ</div>
              <div class="font-mono text-base font-bold text-indigo-700 dark:text-indigo-300">{{ res.angleDeg.toFixed(1) }}°</div>
            </div>
          </div>
        </div>

        <div class="min-w-0 lg:col-span-7 rounded-xl border border-slate-200 bg-slate-50/50 p-3 dark:border-slate-800 dark:bg-slate-800/40">
          <svg viewBox="0 0 440 230" class="w-full h-auto max-w-full select-none">
            <defs>
              <marker id="ch07-2d-indigo" viewBox="0 0 10 10" refX="8" refY="5" markerWidth="6" markerHeight="6" orient="auto-start-reverse">
                <path d="M 0 1 L 10 5 L 0 9 z" fill="#4f46e5" />
              </marker>
              <marker id="ch07-2d-amber" viewBox="0 0 10 10" refX="8" refY="5" markerWidth="6" markerHeight="6" orient="auto-start-reverse">
                <path d="M 0 1 L 10 5 L 0 9 z" fill="#d97706" />
              </marker>
              <marker id="ch07-2d-emerald" viewBox="0 0 10 10" refX="8" refY="5" markerWidth="6" markerHeight="6" orient="auto-start-reverse">
                <path d="M 0 1 L 10 5 L 0 9 z" fill="#059669" />
              </marker>
            </defs>
            <!-- Axes -->
            <line x1="40" :y1="oy" x2="415" :y2="oy" stroke="var(--phys-svg-grid)" stroke-width="2" />
            <line :x1="ox" y1="20" :x2="ox" y2="210" stroke="var(--phys-svg-grid)" stroke-width="2" />

            <!-- Momentum x -->
            <line :x1="ox" :y1="oy" :x2="ox + Math.min(230, res.px * scale)" :y2="oy" stroke="#4f46e5" stroke-width="3" marker-end="url(#ch07-2d-indigo)" />
            <!-- Momentum y -->
            <line :x1="ox" :y1="oy" :x2="ox" :y2="oy - Math.min(145, res.py * scale)" stroke="#d97706" stroke-width="3" marker-end="url(#ch07-2d-amber)" />
            <!-- Resultant -->
            <line
              :x1="ox"
              :y1="oy"
              :x2="ox + Math.min(230, res.px * scale)"
              :y2="oy - Math.min(145, res.py * scale)"
              stroke="#059669"
              stroke-width="3.5"
              marker-end="url(#ch07-2d-emerald)"
            />
            <line :x1="ox + Math.min(230, res.px * scale)" :y1="oy" :x2="ox + Math.min(230, res.px * scale)" :y2="oy - Math.min(145, res.py * scale)" stroke="var(--phys-svg-muted)" stroke-dasharray="4 3" />
            <line :x1="ox" :y1="oy - Math.min(145, res.py * scale)" :x2="ox + Math.min(230, res.px * scale)" :y2="oy - Math.min(145, res.py * scale)" stroke="var(--phys-svg-muted)" stroke-dasharray="4 3" />

            <text :x="ox + Math.min(230, res.px * scale) / 2" :y="oy + 18" text-anchor="middle" font-size="11" font-weight="700" fill="var(--phys-svg-indigo-text)">
              P_x = {{ res.px.toFixed(0) }} kg·m/s
            </text>
            <text :x="ox - 10" :y="oy - Math.min(145, res.py * scale) / 2" text-anchor="end" font-size="11" font-weight="700" fill="var(--phys-svg-amber-text)">
              P_y = {{ res.py.toFixed(0) }}
            </text>
            <text :x="ox + Math.min(230, res.px * scale) + 6" :y="oy - Math.min(145, res.py * scale) - 6" font-size="11" font-weight="700" fill="var(--phys-svg-emerald-text)">
              |P| = {{ res.pMag.toFixed(0) }}
            </text>
          </svg>
        </div>
      </div>
    </section>
  </div>
</template>
