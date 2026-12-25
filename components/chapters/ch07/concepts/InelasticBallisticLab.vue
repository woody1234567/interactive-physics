<script setup lang="ts">
import { computeBallisticPendulum } from '~/utils/ch07Phys'

const emit = defineEmits<{ (e: 'complete'): void }>()

const bulletG = ref(10)
const blockKg = ref(2.5)
const bulletSpeed = ref(896)

const result = computed(() =>
  computeBallisticPendulum(bulletG.value / 1000, blockKg.value, bulletSpeed.value)
)

const swingAngleDeg = computed(() => {
  // Assume pendulum length L = 2.0 m for visualization
  const L = 2.0
  const cosA = Math.max(-0.5, Math.min(1, 1 - result.value.hMax / L))
  return (Math.acos(cosA) * 180) / Math.PI
})

const bobCoords = computed(() => {
  const rad = (swingAngleDeg.value * Math.PI) / 180
  const pivotX = 180
  const pivotY = 24
  const len = 140
  return {
    x: pivotX + len * Math.sin(rad),
    y: pivotY + len * Math.cos(rad)
  }
})

function mark() {
  emit('complete')
}

function resetDefaults() {
  bulletG.value = 10
  blockKg.value = 2.5
  bulletSpeed.value = 896
}
</script>

<template>
  <div class="space-y-6">
    <section class="rounded-2xl border border-slate-200 bg-white p-4 sm:p-6 shadow-sm dark:border-slate-800 dark:bg-slate-900 space-y-5">
      <div class="flex flex-col gap-3 sm:flex-row sm:items-center sm:justify-between">
        <div>
          <h2 class="text-lg sm:text-xl font-bold text-slate-900 dark:text-slate-100">
            彈道擺模擬器：為什麼 99.6% 的動能消失不見？
          </h2>
          <p class="mt-0.5 text-xs sm:text-sm text-slate-600 dark:text-slate-400">
            拆解「階段一：嵌入動量守恆」與「階段二：上擺力學能守恆」，看清不可忽略的熱能損耗。
          </p>
        </div>
        <UButton icon="i-lucide-rotate-ccw" variant="soft" color="neutral" size="xs" class="self-start sm:self-auto shrink-0" @click="resetDefaults">
          重設預設值
        </UButton>
      </div>

      <div class="rounded-xl border-l-4 border-rose-400 bg-rose-50/60 p-4 text-xs sm:text-sm leading-relaxed text-slate-700 dark:bg-rose-950/30 dark:text-slate-300">
        <div class="mb-1 text-xs font-bold uppercase tracking-wider text-rose-800 dark:text-rose-300">
          背景故事 · 沒有高速攝影機怎麼測子彈速度？
        </div>
        早在高速感測器發明之前，物理學家把子彈射進懸掛的木塊中，只要測量木塊最後擺多高（h_f），就能反推出高達近 <strong>900 m/s</strong> 的子彈初速！關鍵陷阱在於：子彈嵌入瞬間屬於<strong>完全非彈性碰撞</strong>，超過 99% 的初動能會瞬間轉成熱與木屑變形，千萬不能直接寫 ½m₁v₀² = (m₁+m₂)gh_f。
      </div>

      <div class="grid grid-cols-1 gap-4 lg:grid-cols-12 lg:gap-6">
        <div class="min-w-0 space-y-3 lg:col-span-5 rounded-xl border border-slate-200 p-4 dark:border-slate-800">
          <div class="space-y-1">
            <div class="flex justify-between text-xs font-semibold">
              <span>子彈質量 m₁</span>
              <span class="font-mono text-indigo-700 dark:text-indigo-300">{{ bulletG }} g</span>
            </div>
            <input v-model.number="bulletG" type="range" min="5" max="40" step="1" class="phys-slider" @input="mark">
          </div>
          <div class="space-y-1">
            <div class="flex justify-between text-xs font-semibold">
              <span>木塊質量 m₂</span>
              <span class="font-mono text-amber-700 dark:text-amber-300">{{ blockKg.toFixed(1) }} kg</span>
            </div>
            <input v-model.number="blockKg" type="range" min="1" max="5" step="0.1" class="phys-slider-amber" @input="mark">
          </div>
          <div class="space-y-1">
            <div class="flex justify-between text-xs font-semibold">
              <span>子彈初速 v₀₁</span>
              <span class="font-mono text-emerald-700 dark:text-emerald-300">{{ bulletSpeed }} m/s</span>
            </div>
            <input v-model.number="bulletSpeed" type="range" min="200" max="1000" step="10" class="phys-slider-emerald" @input="mark">
          </div>

          <div class="grid grid-cols-2 gap-3 pt-1">
            <div class="rounded-xl bg-slate-50 border border-slate-200 p-3 dark:bg-slate-800/50 dark:border-slate-700">
              <div class="text-[11px] text-slate-500">合體速度 v_f</div>
              <div class="font-mono text-base font-bold text-indigo-700 dark:text-indigo-300">{{ result.vCombined.toFixed(2) }} m/s</div>
            </div>
            <div class="rounded-xl bg-slate-50 border border-slate-200 p-3 dark:bg-slate-800/50 dark:border-slate-700">
              <div class="text-[11px] text-slate-500">最高上升 h_f</div>
              <div class="font-mono text-base font-bold text-emerald-700 dark:text-emerald-300">{{ result.hMax.toFixed(2) }} m</div>
            </div>
          </div>
        </div>

        <div class="min-w-0 lg:col-span-7 space-y-3">
          <div class="rounded-xl border border-slate-200 bg-slate-50/50 p-3 dark:border-slate-800 dark:bg-slate-800/40">
            <svg viewBox="0 0 440 205" class="w-full h-auto max-w-full select-none">
              <!-- Support ceiling -->
              <line x1="120" y1="24" x2="240" y2="24" stroke="var(--phys-svg-axis)" stroke-width="4" />
              <!-- Initial ghost position -->
              <line x1="180" y1="24" x2="180" y2="164" stroke="var(--phys-svg-grid)" stroke-width="2" stroke-dasharray="4 4" />
              <rect x="160" y="148" width="40" height="32" rx="4" fill="none" stroke="var(--phys-svg-muted)" stroke-dasharray="3 3" />
              <!-- Incoming bullet arrow -->
              <line x1="40" y1="164" x2="152" y2="164" stroke="#e11d48" stroke-width="3" />
              <text x="95" y="154" text-anchor="middle" font-size="11" font-weight="700" fill="var(--phys-svg-rose-text)">v₀₁ = {{ bulletSpeed }} m/s →</text>
              <!-- Swung pendulum -->
              <line x1="180" y1="24" :x2="bobCoords.x" :y2="bobCoords.y" stroke="var(--phys-svg-axis)" stroke-width="2.5" />
              <rect :x="bobCoords.x - 20" :y="bobCoords.y - 16" width="40" height="32" rx="4" fill="var(--phys-svg-area-amber)" stroke="#d97706" stroke-width="2" />
              <!-- Height indicator -->
              <line :x1="bobCoords.x + 28" :y1="164" :x2="bobCoords.x + 28" :y2="bobCoords.y" stroke="#059669" stroke-width="2" />
              <text :x="bobCoords.x + 36" :y="(164 + bobCoords.y) / 2 + 4" font-size="11" font-weight="700" fill="var(--phys-svg-emerald-text)">
                h_f = {{ result.hMax.toFixed(2) }} m
              </text>
            </svg>
          </div>

          <div class="rounded-xl border border-rose-200 bg-rose-50/50 p-3 dark:border-rose-900 dark:bg-rose-950/30 space-y-2 text-xs">
            <div class="flex justify-between font-semibold text-rose-800 dark:text-rose-200">
              <span>碰撞瞬間耗散的動能（轉為熱/聲/變形）</span>
              <span class="font-mono">{{ result.kLostPct.toFixed(1) }}%</span>
            </div>
            <div class="h-3 rounded-full bg-slate-200 dark:bg-slate-700 overflow-hidden">
              <div class="h-full bg-emerald-500 transition-all" :style="{ width: `${Math.max(1, 100 - result.kLostPct)}%` }" />
            </div>
            <div class="flex justify-between font-mono text-[11px] text-slate-600 dark:text-slate-400">
              <span>子彈初動能 K₀ = {{ result.kInitial.toFixed(0) }} J</span>
              <span>剩餘擺動能 = {{ result.kAfterCollision.toFixed(1) }} J</span>
            </div>
          </div>
        </div>
      </div>
    </section>
  </div>
</template>
