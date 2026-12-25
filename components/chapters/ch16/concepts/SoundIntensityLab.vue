<script setup lang="ts">
import { computeIntensityLevelDb, computeSphericalIntensity } from '~/utils/ch16Phys'

const emit = defineEmits<{ (e: 'complete'): void }>()

const powerW = ref(120)
const r1 = ref(4)
const r2 = ref(8)

const i1 = computed(() => computeSphericalIntensity(powerW.value, r1.value))
const i2 = computed(() => computeSphericalIntensity(powerW.value, r2.value))
const ratio = computed(() => (i2.value > 0 ? i1.value / i2.value : 0))
const dbDiff = computed(() => computeIntensityLevelDb(i1.value) - computeIntensityLevelDb(i2.value))

// Visual radii mapped to SVG (source at cx=60, cy=105)
const r1Px = computed(() => 24 + r1.value * 9.5)
const r2Px = computed(() => 24 + r2.value * 9.5)

function formatSci(val: number): string {
  if (val >= 0.01 && val < 1000) return val.toFixed(3)
  return val.toExponential(2)
}

function setFireworks() {
  powerW.value = 514700 // gives ~0.10 W/m^2 at 640 m, scaled concept ratio 4:1
  r1.value = 4
  r2.value = 16
  emit('complete')
}

function resetDefaults() {
  powerW.value = 120
  r1.value = 4
  r2.value = 8
}
</script>

<template>
  <div class="space-y-6">
    <section class="rounded-2xl border border-slate-200 bg-white p-4 sm:p-6 shadow-sm dark:border-slate-800 dark:bg-slate-900 space-y-5">
      <div class="flex flex-col gap-3 sm:flex-row sm:items-center sm:justify-between">
        <div>
          <h2 class="text-lg sm:text-xl font-bold text-slate-900 dark:text-slate-100">
            聲強擴散室：球面面積 4πr² 與距離平方反比律
          </h2>
          <p class="mt-0.5 text-xs sm:text-sm text-slate-600 dark:text-slate-400">
            拖曳兩位聽者的距離 r₁ 與 r₂，比較相同聲功率分散在不同球面上的能量密度。
          </p>
        </div>
        <div class="flex flex-wrap gap-2 self-start sm:self-auto shrink-0">
          <UButton size="xs" variant="outline" color="warning" @click="setFireworks">
            煙火 4 倍距離比（16×）
          </UButton>
          <UButton icon="i-lucide-rotate-ccw" variant="soft" color="neutral" size="xs" @click="resetDefaults">
            重設預設值
          </UButton>
        </div>
      </div>

      <div class="rounded-xl border-l-4 border-amber-400 bg-amber-50/60 dark:bg-amber-950/30 p-4 text-xs sm:text-sm leading-relaxed text-slate-700 dark:text-slate-300">
        <div class="text-xs font-bold uppercase tracking-wider text-amber-800 dark:text-amber-300 mb-1">
          背景故事 · 距離變兩倍，聲音強度卻只剩四分之一？
        </div>
        高空綻放的煙火若沒有牆壁反射，聲能會均勻向四周擴散成一顆越變越大的球殼。球殼表面積為 <strong>A = 4πr²</strong>，因此單位面積上的聲功率（聲強 <strong>I = P / 4πr²</strong>）與距離平方成反比——距離拉遠 2 倍，強度降為 1/4；距離拉遠 4 倍，強度就驟降為 1/16！
      </div>

      <div class="grid grid-cols-1 lg:grid-cols-12 gap-4 lg:gap-6">
        <div class="lg:col-span-7 min-w-0 rounded-xl border border-slate-200 dark:border-slate-800 bg-slate-50/50 dark:bg-slate-800/40 p-3 sm:p-4">
          <svg viewBox="0 0 440 210" class="w-full h-auto max-w-full select-none" aria-label="球面聲波擴散示意圖">
            <!-- Cone rays -->
            <line x1="56" y1="105" x2="415" y2="32" stroke="var(--phys-svg-grid)" stroke-dasharray="4,4" stroke-width="1.2" />
            <line x1="56" y1="105" x2="415" y2="178" stroke="var(--phys-svg-grid)" stroke-dasharray="4,4" stroke-width="1.2" />
            <!-- Arc r2 -->
            <path
              :d="`M ${(56 + r2Px * Math.cos(-0.22)).toFixed(1)} ${(105 + r2Px * Math.sin(-0.22)).toFixed(1)} A ${r2Px} ${r2Px} 0 0 1 ${(56 + r2Px * Math.cos(0.22)).toFixed(1)} ${(105 + r2Px * Math.sin(0.22)).toFixed(1)}`"
              fill="none"
              stroke-width="6"
              stroke-linecap="round"
              class="stroke-indigo-500/80 dark:stroke-indigo-400/80"
            />
            <!-- Arc r1 -->
            <path
              :d="`M ${(56 + r1Px * Math.cos(-0.22)).toFixed(1)} ${(105 + r1Px * Math.sin(-0.22)).toFixed(1)} A ${r1Px} ${r1Px} 0 0 1 ${(56 + r1Px * Math.cos(0.22)).toFixed(1)} ${(105 + r1Px * Math.sin(0.22)).toFixed(1)}`"
              fill="none"
              stroke-width="6"
              stroke-linecap="round"
              class="stroke-amber-500 dark:stroke-amber-400"
            />
            <!-- Full faint circles -->
            <circle cx="56" cy="105" :r="r1Px" fill="none" stroke="var(--phys-svg-amber-text)" stroke-width="1" stroke-dasharray="3,4" opacity="0.4" />
            <circle cx="56" cy="105" :r="r2Px" fill="none" stroke="var(--phys-svg-indigo-text)" stroke-width="1" stroke-dasharray="3,4" opacity="0.4" />
            <!-- Source -->
            <circle cx="56" cy="105" r="10" class="fill-rose-500" />
            <text x="56" y="130" text-anchor="middle" class="text-[11px] font-semibold fill-slate-700 dark:fill-slate-200">聲源 P</text>
            <!-- Labels -->
            <text :x="56 + r1Px" y="56" text-anchor="middle" class="text-[11px] font-bold fill-amber-700 dark:fill-amber-300">r₁ = {{ r1 }} m</text>
            <text :x="56 + r2Px" y="168" text-anchor="middle" class="text-[11px] font-bold fill-indigo-700 dark:fill-indigo-300">r₂ = {{ r2 }} m</text>
            <text x="220" y="198" text-anchor="middle" class="text-[10px] fill-slate-500 dark:fill-slate-400">
              相同的聲波功率通過兩塊弧面，距離越遠面積越大（∝ r²）
            </text>
          </svg>
        </div>

        <div class="lg:col-span-5 min-w-0 space-y-4">
          <div class="rounded-xl border border-slate-200 dark:border-slate-700 bg-white dark:bg-slate-900 p-4 space-y-3">
            <div>
              <div class="flex justify-between text-xs font-medium text-slate-700 dark:text-slate-300 mb-1">
                <span>聽者 1 距離 r₁</span>
                <span class="font-bold text-amber-600 dark:text-amber-400">{{ r1 }} m</span>
              </div>
              <USlider v-model="r1" :min="2" :max="24" :step="1" color="warning" @update:model-value="emit('complete')" />
            </div>
            <div>
              <div class="flex justify-between text-xs font-medium text-slate-700 dark:text-slate-300 mb-1">
                <span>聽者 2 距離 r₂</span>
                <span class="font-bold text-indigo-600 dark:text-indigo-400">{{ r2 }} m</span>
              </div>
              <USlider v-model="r2" :min="2" :max="32" :step="1" color="primary" @update:model-value="emit('complete')" />
            </div>
            <div>
              <div class="flex justify-between text-xs font-medium text-slate-700 dark:text-slate-300 mb-1">
                <span>總聲功率 P</span>
                <span class="font-bold text-rose-600 dark:text-rose-400">{{ powerW >= 1000 ? `${(powerW / 1000).toFixed(0)} kW` : `${powerW} W` }}</span>
              </div>
              <USlider v-model="powerW" :min="10" :max="1000" :step="10" color="error" @update:model-value="emit('complete')" />
            </div>
          </div>

          <div class="grid grid-cols-2 gap-3">
            <div class="rounded-xl border border-amber-200 dark:border-amber-800/70 bg-amber-50/70 dark:bg-amber-950/35 p-3">
              <div class="text-[11px] text-amber-800 dark:text-amber-300">I₁（r₁ = {{ r1 }} m）</div>
              <div class="text-base font-extrabold text-amber-700 dark:text-amber-200">{{ formatSci(i1) }} W/m²</div>
            </div>
            <div class="rounded-xl border border-indigo-200 dark:border-indigo-800/70 bg-indigo-50/70 dark:bg-indigo-950/35 p-3">
              <div class="text-[11px] text-indigo-800 dark:text-indigo-300">I₂（r₂ = {{ r2 }} m）</div>
              <div class="text-base font-extrabold text-indigo-700 dark:text-indigo-200">{{ formatSci(i2) }} W/m²</div>
            </div>
          </div>

          <div class="rounded-xl border border-emerald-200 dark:border-emerald-800/70 bg-emerald-50/70 dark:bg-emerald-950/35 p-3 text-xs sm:text-sm text-emerald-900 dark:text-emerald-200">
            聲強比 <strong>I₁ / I₂ = (r₂ / r₁)² = {{ ratio.toFixed(2) }} 倍</strong>
            （相差 <strong>{{ dbDiff >= 0 ? '+' : '' }}{{ dbDiff.toFixed(1) }} dB</strong>）
          </div>
        </div>
      </div>
    </section>
  </div>
</template>
