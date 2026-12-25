<script setup lang="ts">
import { computeGravitationalPE, computeGravityWork } from '~/utils/ch06Phys'

const emit = defineEmits<{ (e: 'complete'): void }>()

const massKg = ref(5)
const h0 = ref(8)
const hf = ref(2)
const hRef = ref(0)

const pe0 = computed(() => computeGravitationalPE(massKg.value, h0.value, hRef.value))
const peF = computed(() => computeGravitationalPE(massKg.value, hf.value, hRef.value))
const deltaPE = computed(() => peF.value - pe0.value)
const wGrav = computed(() => computeGravityWork(massKg.value, h0.value, hf.value))

// Map height [0, 10] m to SVG y [210, 30]
function hToY(h: number): number {
  return 210 - (h / 10) * 180
}

function mark() {
  emit('complete')
}

function resetDefaults() {
  massKg.value = 5
  h0.value = 8
  hf.value = 2
  hRef.value = 0
}
</script>

<template>
  <div class="space-y-6">
    <section class="rounded-2xl border border-slate-200 bg-white p-4 sm:p-6 shadow-sm dark:border-slate-800 dark:bg-slate-900 space-y-5">
      <div class="flex flex-col gap-3 sm:flex-row sm:items-center sm:justify-between">
        <div>
          <h2 class="text-lg sm:text-xl font-bold text-slate-900 dark:text-slate-100">
            重力位能與零位面實驗室：零點可以隨便選嗎？
          </h2>
          <p class="mt-0.5 text-xs sm:text-sm text-slate-600 dark:text-slate-400">
            上下拖動「零位面 h = 0」，驗證 PE 數值雖會改變，但 ΔPE 與重力功永遠保持不變。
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

      <div class="rounded-xl border-l-4 border-amber-400 bg-amber-50/60 p-4 text-xs sm:text-sm leading-relaxed text-slate-700 dark:bg-amber-950/30 dark:text-slate-300">
        <div class="mb-1 text-xs font-bold uppercase tracking-wider text-amber-800 dark:text-amber-300">
          背景故事 · 一樓書本放在陽台上算有位能嗎？
        </div>
        假設你在三樓的桌面放了一本書：相對桌面它高度為 0、位能為 0；但相對一樓地面它高了 8 公尺、位能卻是正的；相對屋頂它甚至低了 4 公尺、位能是負的！物理上真正驅動運動變化的是<strong>高度差（ΔPE）</strong>，所以零位面完全可以依解題方便自由選定。
      </div>

      <div class="grid grid-cols-1 gap-4 lg:grid-cols-12 lg:gap-6">
        <div class="min-w-0 space-y-4 lg:col-span-5">
          <div class="space-y-3 rounded-xl border border-slate-200 p-4 dark:border-slate-800">
            <div class="space-y-1">
              <div class="flex justify-between text-xs font-semibold">
                <span>物體質量 m</span>
                <span class="font-mono text-indigo-700 dark:text-indigo-300">{{ massKg }} kg</span>
              </div>
              <input v-model.number="massKg" type="range" min="1" max="20" step="1" class="phys-slider" @input="mark">
            </div>
            <div class="space-y-1">
              <div class="flex justify-between text-xs font-semibold">
                <span>起點高度 h₀</span>
                <span class="font-mono text-indigo-700 dark:text-indigo-300">{{ h0.toFixed(1) }} m</span>
              </div>
              <input v-model.number="h0" type="range" min="0" max="10" step="0.5" class="phys-slider" @input="mark">
            </div>
            <div class="space-y-1">
              <div class="flex justify-between text-xs font-semibold">
                <span>終點高度 h_f</span>
                <span class="font-mono text-emerald-700 dark:text-emerald-300">{{ hf.toFixed(1) }} m</span>
              </div>
              <input v-model.number="hf" type="range" min="0" max="10" step="0.5" class="phys-slider-emerald" @input="mark">
            </div>
            <div class="space-y-1">
              <div class="flex justify-between text-xs font-semibold">
                <span>自訂零位面 h_ref</span>
                <span class="font-mono text-amber-700 dark:text-amber-300">{{ hRef.toFixed(1) }} m</span>
              </div>
              <input v-model.number="hRef" type="range" min="0" max="10" step="0.5" class="phys-slider-amber" @input="mark">
            </div>
          </div>

          <div class="grid grid-cols-2 gap-3">
            <div class="rounded-xl border border-slate-200 bg-slate-50/70 p-3 dark:border-slate-800 dark:bg-slate-800/50">
              <div class="text-[11px] text-slate-500">起點 PE₀（隨參考面變）</div>
              <div class="font-mono text-base font-bold text-indigo-700 dark:text-indigo-300">{{ pe0.toFixed(1) }} J</div>
            </div>
            <div class="rounded-xl border border-slate-200 bg-slate-50/70 p-3 dark:border-slate-800 dark:bg-slate-800/50">
              <div class="text-[11px] text-slate-500">終點 PE_f（隨參考面變）</div>
              <div class="font-mono text-base font-bold text-emerald-700 dark:text-emerald-300">{{ peF.toFixed(1) }} J</div>
            </div>
            <div class="rounded-xl border border-emerald-200 bg-emerald-50/60 p-3 dark:border-emerald-900 dark:bg-emerald-950/35">
              <div class="text-[11px] text-emerald-800 dark:text-emerald-300">位能變化 ΔPE（不變！）</div>
              <div class="font-mono text-base font-bold text-emerald-900 dark:text-emerald-100">{{ deltaPE.toFixed(1) }} J</div>
            </div>
            <div class="rounded-xl border border-amber-200 bg-amber-50/60 p-3 dark:border-amber-900 dark:bg-amber-950/30">
              <div class="text-[11px] text-amber-800 dark:text-amber-300">重力功 W_g = −ΔPE</div>
              <div class="font-mono text-base font-bold text-amber-900 dark:text-amber-100">{{ wGrav.toFixed(1) }} J</div>
            </div>
          </div>
        </div>

        <div class="min-w-0 lg:col-span-7 rounded-xl border border-slate-200 bg-slate-50/50 p-3 sm:p-4 dark:border-slate-800 dark:bg-slate-800/40">
          <svg viewBox="0 0 440 240" class="w-full h-auto max-w-full select-none" role="img" aria-label="重力位能零位面與不同路徑比較圖">
            <!-- Height Ruler -->
            <line x1="50" y1="30" x2="50" y2="210" stroke="var(--phys-svg-axis)" stroke-width="2" />
            <g v-for="t in [0, 2, 4, 6, 8, 10]" :key="t">
              <line x1="44" :y1="hToY(t)" x2="50" :y2="hToY(t)" stroke="var(--phys-svg-axis)" stroke-width="1.5" />
              <text x="38" :y="hToY(t) + 4" text-anchor="end" font-size="10" fill="var(--phys-svg-muted)">{{ t }}m</text>
            </g>

            <!-- Reference Zero Line -->
            <line x1="50" :y1="hToY(hRef)" x2="420" :y2="hToY(hRef)" stroke="#d97706" stroke-width="2.5" stroke-dasharray="8 4" />
            <text x="415" :y="hToY(hRef) - 6" text-anchor="end" font-size="11" font-weight="700" fill="var(--phys-svg-amber-text)">
              自訂零位面 (PE = 0, h = {{ hRef.toFixed(1) }} m)
            </text>

            <!-- Path 1: Vertical drop -->
            <line x1="130" :y1="hToY(h0)" x2="130" :y2="hToY(hf)" stroke="var(--phys-svg-muted)" stroke-width="1.8" stroke-dasharray="4 3" />
            <!-- Path 2: Curved path -->
            <path
              :d="`M 130 ${hToY(h0)} Q 290 ${(hToY(h0) + hToY(hf)) / 2 - 35} 300 ${hToY(hf)}`"
              fill="none"
              stroke="var(--phys-svg-muted)"
              stroke-width="1.8"
              stroke-dasharray="4 3"
            />
            <text x="245" :y="(hToY(h0) + hToY(hf)) / 2 - 18" text-anchor="middle" font-size="10" fill="var(--phys-svg-muted)">
              任意路徑 W_g 相同
            </text>

            <!-- Initial Ball -->
            <circle cx="130" :cy="hToY(h0)" r="12" fill="var(--phys-svg-area-indigo)" stroke="#4f46e5" stroke-width="2.5" />
            <text x="130" :y="hToY(h0) + 4" text-anchor="middle" font-size="10" font-weight="700" fill="var(--phys-svg-indigo-text)">起</text>

            <!-- Final Ball -->
            <circle cx="300" :cy="hToY(hf)" r="12" fill="var(--phys-svg-area-emerald)" stroke="#059669" stroke-width="2.5" />
            <text x="300" :y="hToY(hf) + 4" text-anchor="middle" font-size="10" font-weight="700" fill="var(--phys-svg-emerald-text)">終</text>

            <text x="220" y="232" text-anchor="middle" font-size="11" font-weight="600" fill="var(--phys-svg-text)">
              垂直高度差 Δh = {{ (hf - h0).toFixed(1) }} m　⇒　W_g = {{ wGrav.toFixed(1) }} J
            </text>
          </svg>
        </div>
      </div>
    </section>
  </div>
</template>
