<script setup lang="ts">
import { solveOmegaFromTheta, solveOmegaFromTime } from '~/utils/ch08Phys'

const emit = defineEmits<{ (e: 'complete'): void }>()

const mode = ref<'by-time' | 'by-theta'>('by-time')
const omega0 = ref(-110)
const alpha = ref(-15.7)
const timeS = ref(14)
const thetaRad = ref(44)

const timeRes = computed(() => solveOmegaFromTime(omega0.value, alpha.value, timeS.value))
const thetaRes = computed(() => solveOmegaFromTheta(omega0.value, alpha.value, thetaRad.value, omega0.value >= 0 ? 1 : -1))

function mark() {
  emit('complete')
}

function presetJet() {
  mode.value = 'by-time'
  omega0.value = -110
  alpha.value = -15.7
  timeS.value = 14
  mark()
}

function presetBlender() {
  mode.value = 'by-theta'
  omega0.value = 375
  alpha.value = 1740
  thetaRad.value = 44
  mark()
}

function resetDefaults() {
  presetJet()
}
</script>

<template>
  <div class="space-y-6">
    <section class="rounded-2xl border border-slate-200 bg-white p-4 sm:p-6 shadow-sm dark:border-slate-800 dark:bg-slate-900 space-y-5">
      <div class="flex flex-col gap-3 sm:flex-row sm:items-center sm:justify-between">
        <div>
          <h2 class="text-lg sm:text-xl font-bold text-slate-900 dark:text-slate-100">
            轉動 ↔ 直線運動學對照求解器
          </h2>
          <p class="mt-0.5 text-xs sm:text-sm text-slate-600 dark:text-slate-400">
            只要把 x, v, a 換成 θ, ω, α，四大等角加速度公式與直線運動完全對稱。
          </p>
        </div>
        <UButton icon="i-lucide-rotate-ccw" variant="soft" color="neutral" size="xs" class="self-start sm:self-auto shrink-0" @click="resetDefaults">
          重設預設值
        </UButton>
      </div>

      <div class="rounded-xl border-l-4 border-indigo-400 bg-indigo-50/60 p-4 text-xs sm:text-sm leading-relaxed text-slate-700 dark:bg-indigo-950/35 dark:text-slate-300">
        <div class="mb-1 text-xs font-bold uppercase tracking-wider text-indigo-800 dark:text-indigo-300">
          背景故事 · 果汁機按下「HIGH」瞬間發生了什麼？
        </div>
        果汁機刀片原本以 375 rad/s 轉動，切換高速後以 1740 rad/s² 加速轉了 44 rad（約 7 圈），末角速度瞬間飆升到 <strong>542 rad/s</strong>！只要確認 α 為常數且所有變數單位一致，就能直接套用四大方程式求解。
      </div>

      <div class="flex flex-wrap gap-2">
        <UButton size="xs" :color="mode === 'by-time' ? 'primary' : 'neutral'" :variant="mode === 'by-time' ? 'solid' : 'outline'" @click="presetJet">
          噴射機範例（已知 t）
        </UButton>
        <UButton size="xs" :color="mode === 'by-theta' ? 'primary' : 'neutral'" :variant="mode === 'by-theta' ? 'solid' : 'outline'" @click="presetBlender">
          果汁機範例（已知 θ）
        </UButton>
      </div>

      <div class="grid grid-cols-1 gap-4 lg:grid-cols-2">
        <div class="min-w-0 space-y-3 rounded-xl border border-slate-200 p-4 dark:border-slate-800">
          <div class="space-y-1">
            <div class="flex justify-between text-xs font-semibold">
              <span>初角速度 ω₀</span>
              <span class="font-mono text-indigo-700 dark:text-indigo-300">{{ omega0 }} rad/s</span>
            </div>
            <input v-model.number="omega0" type="range" min="-200" max="400" step="5" class="phys-slider" @input="mark">
          </div>
          <div class="space-y-1">
            <div class="flex justify-between text-xs font-semibold">
              <span>等角加速度 α</span>
              <span class="font-mono text-amber-700 dark:text-amber-300">{{ alpha }} rad/s²</span>
            </div>
            <input v-model.number="alpha" type="range" min="-50" max="2000" step="5" class="phys-slider-amber" @input="mark">
          </div>
          <div v-if="mode === 'by-time'" class="space-y-1">
            <div class="flex justify-between text-xs font-semibold">
              <span>加速時間 t</span>
              <span class="font-mono text-emerald-700 dark:text-emerald-300">{{ timeS }} s</span>
            </div>
            <input v-model.number="timeS" type="range" min="1" max="30" step="1" class="phys-slider-emerald" @input="mark">
          </div>
          <div v-else class="space-y-1">
            <div class="flex justify-between text-xs font-semibold">
              <span>轉過角度 θ</span>
              <span class="font-mono text-emerald-700 dark:text-emerald-300">{{ thetaRad }} rad</span>
            </div>
            <input v-model.number="thetaRad" type="range" min="1" max="100" step="1" class="phys-slider-emerald" @input="mark">
          </div>

          <div class="grid grid-cols-2 gap-3 pt-2">
            <div class="rounded-xl bg-indigo-50/60 border border-indigo-200 p-3 dark:bg-indigo-950/35 dark:border-indigo-900">
              <div class="text-[11px] text-indigo-700 dark:text-indigo-300">末角速度 ω</div>
              <div class="font-mono text-lg font-bold">
                {{ mode === 'by-time' ? timeRes.omega.toFixed(1) : (thetaRes.valid ? thetaRes.omega.toFixed(1) : '無實解') }} rad/s
              </div>
            </div>
            <div class="rounded-xl bg-emerald-50/60 border border-emerald-200 p-3 dark:bg-emerald-950/30 dark:border-emerald-900">
              <div class="text-[11px] text-emerald-700 dark:text-emerald-300">{{ mode === 'by-time' ? '總角位移 θ' : '折合圈數' }}</div>
              <div class="font-mono text-lg font-bold">
                {{ mode === 'by-time' ? `${timeRes.theta.toFixed(0)} rad` : `${(thetaRad / (2 * Math.PI)).toFixed(1)} rev` }}
              </div>
            </div>
          </div>
        </div>

        <div class="min-w-0 w-full overflow-x-auto rounded-xl border border-slate-200 dark:border-slate-800">
          <table class="w-full text-left text-xs sm:text-sm">
            <thead class="bg-slate-50 dark:bg-slate-800/70">
              <tr>
                <th class="px-3 py-2 font-semibold">直線等加速</th>
                <th class="px-3 py-2 font-semibold">轉動等角加速</th>
              </tr>
            </thead>
            <tbody class="divide-y divide-slate-200 dark:divide-slate-800 font-mono text-xs">
              <tr><td class="px-3 py-2.5">v = v₀ + at</td><td class="px-3 py-2.5 text-indigo-700 dark:text-indigo-300 font-semibold">ω = ω₀ + αt</td></tr>
              <tr><td class="px-3 py-2.5">x = ½(v₀ + v)t</td><td class="px-3 py-2.5 text-indigo-700 dark:text-indigo-300 font-semibold">θ = ½(ω₀ + ω)t</td></tr>
              <tr><td class="px-3 py-2.5">x = v₀t + ½at²</td><td class="px-3 py-2.5 text-indigo-700 dark:text-indigo-300 font-semibold">θ = ω₀t + ½αt²</td></tr>
              <tr><td class="px-3 py-2.5">v² = v₀² + 2ax</td><td class="px-3 py-2.5 text-indigo-700 dark:text-indigo-300 font-semibold">ω² = ω₀² + 2αθ</td></tr>
            </tbody>
          </table>
        </div>
      </div>
    </section>
  </div>
</template>
