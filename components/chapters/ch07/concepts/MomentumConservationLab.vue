<script setup lang="ts">
import { computeCompletelyInelastic, computeRecoilVelocity } from '~/utils/ch07Phys'

const emit = defineEmits<{ (e: 'complete'): void }>()

const mode = ref<'recoil' | 'couple'>('recoil')
const showBoundary = ref<'system' | 'single'>('system')
const m1 = ref(54)
const m2 = ref(88)
const v1Recoil = ref(2.5)
const v01Couple = ref(0.8)
const v02Couple = ref(1.3)

const v2Recoil = computed(() => computeRecoilVelocity(m1.value, v1Recoil.value, m2.value))
const coupleResult = computed(() =>
  computeCompletelyInelastic(m1.value * 1000, v01Couple.value, m2.value * 1000, v02Couple.value)
)

function mark() {
  emit('complete')
}

function resetDefaults() {
  mode.value = 'recoil'
  showBoundary.value = 'system'
  m1.value = 54
  m2.value = 88
  v1Recoil.value = 2.5
  v01Couple.value = 0.8
  v02Couple.value = 1.3
}
</script>

<template>
  <div class="space-y-6">
    <section class="rounded-2xl border border-slate-200 bg-white p-4 sm:p-6 shadow-sm dark:border-slate-800 dark:bg-slate-900 space-y-5">
      <div class="flex flex-col gap-3 sm:flex-row sm:items-center sm:justify-between">
        <div>
          <h2 class="text-lg sm:text-xl font-bold text-slate-900 dark:text-slate-100">
            線動量守恆與系統邊界：內力抵銷的祕密
          </h2>
          <p class="mt-0.5 text-xs sm:text-sm text-slate-600 dark:text-slate-400">
            切換「雙人互推」與「列車掛勾」，並比較圈選雙物體與單物體系統時總動量是否守恆。
          </p>
        </div>
        <UButton icon="i-lucide-rotate-ccw" variant="soft" color="neutral" size="xs" class="self-start sm:self-auto shrink-0" @click="resetDefaults">
          重設預設值
        </UButton>
      </div>

      <div class="rounded-xl border-l-4 border-indigo-400 bg-indigo-50/60 p-4 text-xs sm:text-sm leading-relaxed text-slate-700 dark:bg-indigo-950/35 dark:text-slate-300">
        <div class="mb-1 text-xs font-bold uppercase tracking-wider text-indigo-800 dark:text-indigo-300">
          背景故事 · 冰上互推時，重的人為什麼滑得慢？
        </div>
        兩位滑冰者靜止站在光滑冰面上互推分開：彼此手上的推力等大反向（牛頓第三定律），只要把<strong>兩個人都圈進同一個系統</strong>，這些力就是互相抵銷的內力，總動量始終保持 <strong>0</strong>！因此較輕的一方速率較快，較重的一方則反方向慢速滑開。
      </div>

      <div class="flex flex-wrap gap-2">
        <UButton size="xs" :color="mode === 'recoil' ? 'primary' : 'neutral'" :variant="mode === 'recoil' ? 'solid' : 'outline'" @click="mode = 'recoil'; mark()">
          溜冰者互推反衝
        </UButton>
        <UButton size="xs" :color="mode === 'couple' ? 'primary' : 'neutral'" :variant="mode === 'couple' ? 'solid' : 'outline'" @click="mode = 'couple'; m1 = 65; m2 = 92; mark()">
          貨運列車掛勾合併
        </UButton>
        <UButton size="xs" :color="showBoundary === 'system' ? 'success' : 'error'" variant="soft" @click="showBoundary = showBoundary === 'system' ? 'single' : 'system'; mark()">
          {{ showBoundary === 'system' ? '系統邊界：雙體（孤立，守恆）' : '系統邊界：僅單體（受外力，不守恆）' }}
        </UButton>
      </div>

      <div class="grid grid-cols-1 gap-4 lg:grid-cols-12 lg:gap-6">
        <div class="min-w-0 space-y-3 lg:col-span-5 rounded-xl border border-slate-200 p-4 dark:border-slate-800">
          <div class="space-y-1">
            <div class="flex justify-between text-xs font-semibold">
              <span>m₁ 質量</span>
              <span class="font-mono text-indigo-700 dark:text-indigo-300">{{ m1 }} {{ mode === 'couple' ? '公噸' : 'kg' }}</span>
            </div>
            <input v-model.number="m1" type="range" min="30" max="120" step="1" class="phys-slider" @input="mark">
          </div>
          <div class="space-y-1">
            <div class="flex justify-between text-xs font-semibold">
              <span>m₂ 質量</span>
              <span class="font-mono text-amber-700 dark:text-amber-300">{{ m2 }} {{ mode === 'couple' ? '公噸' : 'kg' }}</span>
            </div>
            <input v-model.number="m2" type="range" min="30" max="120" step="1" class="phys-slider-amber" @input="mark">
          </div>
          <div v-if="mode === 'recoil'" class="space-y-1">
            <div class="flex justify-between text-xs font-semibold">
              <span>m₁ 滑出速度 v_f1</span>
              <span class="font-mono text-emerald-700 dark:text-emerald-300">+{{ v1Recoil.toFixed(1) }} m/s</span>
            </div>
            <input v-model.number="v1Recoil" type="range" min="0.5" max="5" step="0.1" class="phys-slider-emerald" @input="mark">
          </div>
          <template v-else>
            <div class="space-y-1">
              <div class="flex justify-between text-xs font-semibold">
                <span>前車初速 v₀₁</span>
                <span class="font-mono">{{ v01Couple.toFixed(2) }} m/s</span>
              </div>
              <input v-model.number="v01Couple" type="range" min="0" max="3" step="0.1" class="phys-slider" @input="mark">
            </div>
            <div class="space-y-1">
              <div class="flex justify-between text-xs font-semibold">
                <span>後車初速 v₀₂</span>
                <span class="font-mono">{{ v02Couple.toFixed(2) }} m/s</span>
              </div>
              <input v-model.number="v02Couple" type="range" min="0.5" max="4" step="0.1" class="phys-slider-amber" @input="mark">
            </div>
          </template>
        </div>

        <div class="min-w-0 lg:col-span-7 space-y-3">
          <div class="rounded-xl border border-slate-200 bg-slate-50/50 p-3 dark:border-slate-800 dark:bg-slate-800/40">
            <svg viewBox="0 0 440 165" class="w-full h-auto max-w-full select-none">
              <line x1="20" y1="125" x2="420" y2="125" stroke="var(--phys-svg-axis)" stroke-width="2" />
              <!-- System Boundary dashed box -->
              <rect
                :x="showBoundary === 'system' ? 45 : 70"
                y="24"
                :width="showBoundary === 'system' ? 350 : 120"
                height="112"
                rx="12"
                fill="none"
                :stroke="showBoundary === 'system' ? '#059669' : '#e11d48'"
                stroke-width="2"
                stroke-dasharray="7 4"
              />
              <text
                :x="showBoundary === 'system' ? 220 : 130"
                y="40"
                text-anchor="middle"
                font-size="11"
                font-weight="700"
                :fill="showBoundary === 'system' ? 'var(--phys-svg-emerald-text)' : 'var(--phys-svg-rose-text)'"
              >
                {{ showBoundary === 'system' ? '孤立系統：內力抵銷，P 守恆' : '單體系統：另一物體施力＝外力！' }}
              </text>

              <!-- Object 1 -->
              <rect x="95" y="75" width="70" height="50" rx="8" fill="var(--phys-svg-area-indigo)" stroke="#4f46e5" stroke-width="2" />
              <text x="130" y="104" text-anchor="middle" font-size="11" font-weight="700" fill="var(--phys-svg-indigo-text)">m₁={{ m1 }}</text>

              <!-- Object 2 -->
              <rect x="275" y="65" width="84" height="60" rx="8" fill="var(--phys-svg-area-amber)" stroke="#d97706" stroke-width="2" />
              <text x="317" y="99" text-anchor="middle" font-size="11" font-weight="700" fill="var(--phys-svg-amber-text)">m₂={{ m2 }}</text>

              <text x="220" y="152" text-anchor="middle" font-size="11" font-weight="600" fill="var(--phys-svg-text)">
                <template v-if="mode === 'recoil'">
                  v_f1 = +{{ v1Recoil.toFixed(1) }} m/s　｜　v_f2 = {{ v2Recoil.toFixed(2) }} m/s　｜　總動量 = 0
                </template>
                <template v-else>
                  掛勾後共同速度 v_f = +{{ coupleResult.vf1.toFixed(2) }} m/s（動能損耗 {{ coupleResult.kLostPct.toFixed(1) }}%）
                </template>
              </text>
            </svg>
          </div>
          <div class="grid grid-cols-2 gap-3">
            <div class="rounded-xl bg-slate-50 border border-slate-200 p-3 dark:bg-slate-800/50 dark:border-slate-700 text-xs">
              <div class="text-slate-500">m₁ 動量變化</div>
              <div class="font-mono text-sm font-bold text-indigo-700 dark:text-indigo-300">
                {{ mode === 'recoil' ? `+${(m1 * v1Recoil).toFixed(1)} kg·m/s` : `${((m1 * 1000 * (coupleResult.vf1 - v01Couple)) / 1000).toFixed(1)} t·m/s` }}
              </div>
            </div>
            <div class="rounded-xl bg-slate-50 border border-slate-200 p-3 dark:bg-slate-800/50 dark:border-slate-700 text-xs">
              <div class="text-slate-500">m₂ 動量變化</div>
              <div class="font-mono text-sm font-bold text-amber-700 dark:text-amber-300">
                {{ mode === 'recoil' ? `${(m2 * v2Recoil).toFixed(1)} kg·m/s` : `${((m2 * 1000 * (coupleResult.vf2 - v02Couple)) / 1000).toFixed(1)} t·m/s` }}
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  </div>
</template>
