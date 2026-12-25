<script setup lang="ts">
import { computeDownhillSkiing, computeWorkEnergyFinalSpeed } from '~/utils/ch06Phys'

const emit = defineEmits<{ (e: 'complete'): void }>()

const scenario = ref<'ski' | 'ion' | 'orbit'>('ski')
const massKg = ref(58)
const slopeDeg = ref(25)
const v0Ms = ref(3.6)
const frictionN = ref(71)
const distanceM = ref(57)
const orbitAngleDeg = ref(60)

const skiResult = computed(() =>
  computeDownhillSkiing(massKg.value, slopeDeg.value, v0Ms.value, frictionN.value, distanceM.value)
)

const ionResult = computed(() => {
  const work = 0.056 * 2.42e9
  return computeWorkEnergyFinalSpeed(474, 275, work)
})

const maxEnergy = computed(() =>
  Math.max(1, skiResult.value.ke0, skiResult.value.keF, Math.abs(skiResult.value.netWork))
)

const orbitAngleRad = computed(() => (orbitAngleDeg.value * Math.PI) / 180)
const orbitPoint = computed(() => {
  const rx = 140
  const ry = 82
  const cx = 220
  const cy = 115
  return {
    x: cx + rx * Math.cos(orbitAngleRad.value),
    y: cy - ry * Math.sin(orbitAngleRad.value)
  }
})
const orbitStatus = computed(() => {
  const sinA = Math.sin(orbitAngleRad.value)
  if (Math.abs(sinA) < 0.08) return { text: '近／遠地點：θ = 90°，此瞬間做零功', color: 'neutral' as const }
  if (sinA < 0) return { text: '從遠地點飛向近地點：重力做正功，衛星加速！', color: 'success' as const }
  return { text: '從近地點飛向遠地點：重力做負功，衛星減速！', color: 'warning' as const }
})

function mark() {
  emit('complete')
}

function resetDefaults() {
  scenario.value = 'ski'
  massKg.value = 58
  slopeDeg.value = 25
  v0Ms.value = 3.6
  frictionN.value = 71
  distanceM.value = 57
  orbitAngleDeg.value = 60
}
</script>

<template>
  <div class="space-y-6">
    <section class="rounded-2xl border border-slate-200 bg-white p-4 sm:p-6 shadow-sm dark:border-slate-800 dark:bg-slate-900 space-y-5">
      <div class="flex flex-col gap-3 sm:flex-row sm:items-center sm:justify-between">
        <div>
          <h2 class="text-lg sm:text-xl font-bold text-slate-900 dark:text-slate-100">
            功—能定理工作台：淨功如何改變動能？
          </h2>
          <p class="mt-0.5 text-xs sm:text-sm text-slate-600 dark:text-slate-400">
            不必計算加速度與時間，只要算出淨外力之功 W_net，就能直接求出物體末速。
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
          背景故事 · 微弱的離子引擎為什麼也能飆到 805 m/s？
        </div>
        深空探測器的離子推進器推力只有 0.056 N（大約跟一張紙片放在手上的重量一樣輕！），但在幾乎沒有阻力的太空中連續推動數億公尺，累積的淨功卻高達 1.36 × 10⁸ J，讓探測器速度幾乎暴增三倍。這正是功—能定理 <strong>W_net = ½mv_f² − ½mv₀²</strong> 的威力。
      </div>

      <div class="flex flex-wrap gap-2">
        <UButton size="xs" :color="scenario === 'ski' ? 'primary' : 'neutral'" :variant="scenario === 'ski' ? 'solid' : 'outline'" @click="scenario = 'ski'; mark()">
          下坡滑雪（含摩擦）
        </UButton>
        <UButton size="xs" :color="scenario === 'ion' ? 'primary' : 'neutral'" :variant="scenario === 'ion' ? 'solid' : 'outline'" @click="scenario = 'ion'; mark()">
          深空離子推進器
        </UButton>
        <UButton size="xs" :color="scenario === 'orbit' ? 'primary' : 'neutral'" :variant="scenario === 'orbit' ? 'solid' : 'outline'" @click="scenario = 'orbit'; mark()">
          衛星圓軌道 vs 橢圓軌道
        </UButton>
      </div>

      <!-- Ski Scenario -->
      <div v-if="scenario === 'ski'" class="grid grid-cols-1 gap-4 lg:grid-cols-12 lg:gap-6">
        <div class="min-w-0 space-y-3 lg:col-span-5 rounded-xl border border-slate-200 p-4 dark:border-slate-800">
          <div class="space-y-1">
            <div class="flex justify-between text-xs font-semibold">
              <span>質量 m</span>
              <span class="font-mono text-indigo-600 dark:text-indigo-300">{{ massKg }} kg</span>
            </div>
            <input v-model.number="massKg" type="range" min="30" max="100" step="1" class="phys-slider" @input="mark">
          </div>
          <div class="space-y-1">
            <div class="flex justify-between text-xs font-semibold">
              <span>坡角 θ</span>
              <span class="font-mono text-amber-600 dark:text-amber-300">{{ slopeDeg }}°</span>
            </div>
            <input v-model.number="slopeDeg" type="range" min="5" max="45" step="1" class="phys-slider-amber" @input="mark">
          </div>
          <div class="space-y-1">
            <div class="flex justify-between text-xs font-semibold">
              <span>初速 v₀</span>
              <span class="font-mono text-indigo-600 dark:text-indigo-300">{{ v0Ms.toFixed(1) }} m/s</span>
            </div>
            <input v-model.number="v0Ms" type="range" min="0" max="12" step="0.2" class="phys-slider" @input="mark">
          </div>
          <div class="space-y-1">
            <div class="flex justify-between text-xs font-semibold">
              <span>動摩擦力 fₖ</span>
              <span class="font-mono text-rose-600 dark:text-rose-300">{{ frictionN }} N</span>
            </div>
            <input v-model.number="frictionN" type="range" min="0" max="300" step="1" class="phys-slider" @input="mark">
          </div>
          <div class="space-y-1">
            <div class="flex justify-between text-xs font-semibold">
              <span>滑行距離 s</span>
              <span class="font-mono text-emerald-600 dark:text-emerald-300">{{ distanceM }} m</span>
            </div>
            <input v-model.number="distanceM" type="range" min="10" max="100" step="1" class="phys-slider-emerald" @input="mark">
          </div>
        </div>

        <div class="min-w-0 lg:col-span-7 space-y-4">
          <div class="grid grid-cols-2 gap-3">
            <div class="rounded-xl border border-slate-200 bg-slate-50/70 p-3 dark:border-slate-800 dark:bg-slate-800/50">
              <div class="text-[11px] text-slate-500 dark:text-slate-400">淨外力 F_net</div>
              <div class="font-mono text-lg font-bold text-slate-900 dark:text-slate-100">{{ skiResult.netForce.toFixed(1) }} N</div>
            </div>
            <div class="rounded-xl border border-slate-200 bg-slate-50/70 p-3 dark:border-slate-800 dark:bg-slate-800/50">
              <div class="text-[11px] text-slate-500 dark:text-slate-400">末速 v_f</div>
              <div class="font-mono text-lg font-bold text-indigo-700 dark:text-indigo-300">
                {{ skiResult.valid ? `${skiResult.vf.toFixed(1)} m/s` : '已煞停' }}
              </div>
            </div>
          </div>

          <!-- Energy Bar Chart -->
          <div class="rounded-xl border border-slate-200 bg-slate-50/50 p-4 dark:border-slate-800 dark:bg-slate-800/40 space-y-3">
            <div class="text-xs font-bold text-slate-700 dark:text-slate-200">
              動能帳本：KE₀ + W_net = KE_f
            </div>
            <div class="space-y-2.5 text-xs">
              <div>
                <div class="flex justify-between mb-1">
                  <span>初始動能 KE₀</span>
                  <span class="font-mono">{{ skiResult.ke0.toFixed(0) }} J</span>
                </div>
                <div class="h-4 w-full rounded-full bg-slate-200 dark:bg-slate-700 overflow-hidden">
                  <div class="h-full rounded-full bg-indigo-500 transition-all" :style="{ width: `${(skiResult.ke0 / maxEnergy) * 100}%` }" />
                </div>
              </div>
              <div>
                <div class="flex justify-between mb-1">
                  <span>淨外力之功 W_net</span>
                  <span class="font-mono" :class="skiResult.netWork >= 0 ? 'text-emerald-600 dark:text-emerald-400' : 'text-rose-600 dark:text-rose-400'">
                    {{ skiResult.netWork >= 0 ? `+${skiResult.netWork.toFixed(0)}` : skiResult.netWork.toFixed(0) }} J
                  </span>
                </div>
                <div class="h-4 w-full rounded-full bg-slate-200 dark:bg-slate-700 overflow-hidden">
                  <div
                    class="h-full rounded-full transition-all"
                    :class="skiResult.netWork >= 0 ? 'bg-emerald-500' : 'bg-rose-500'"
                    :style="{ width: `${Math.min(100, (Math.abs(skiResult.netWork) / maxEnergy) * 100)}%` }"
                  />
                </div>
              </div>
              <div>
                <div class="flex justify-between mb-1">
                  <span>最終動能 KE_f</span>
                  <span class="font-mono font-bold">{{ skiResult.keF.toFixed(0) }} J</span>
                </div>
                <div class="h-4 w-full rounded-full bg-slate-200 dark:bg-slate-700 overflow-hidden">
                  <div class="h-full rounded-full bg-amber-500 transition-all" :style="{ width: `${(skiResult.keF / maxEnergy) * 100}%` }" />
                </div>
              </div>
            </div>
            <p v-if="!skiResult.valid" class="text-xs text-rose-600 dark:text-rose-400 font-medium">
              阻力過大（fₖ &gt; mg sin θ），滑雪者在此距離內動能已耗盡而停下。
            </p>
          </div>
        </div>
      </div>

      <!-- Ion Drive Scenario -->
      <div v-else-if="scenario === 'ion'" class="rounded-xl border border-slate-200 bg-slate-50/50 p-4 sm:p-5 dark:border-slate-800 dark:bg-slate-800/40 space-y-4">
        <div class="grid grid-cols-1 gap-3 sm:grid-cols-3">
          <div class="rounded-xl bg-white p-3 border border-slate-200 dark:bg-slate-900 dark:border-slate-700">
            <div class="text-[11px] text-slate-500">探測器質量 / 推力</div>
            <div class="font-mono text-sm font-bold mt-0.5">474 kg / 0.056 N</div>
          </div>
          <div class="rounded-xl bg-white p-3 border border-slate-200 dark:bg-slate-900 dark:border-slate-700">
            <div class="text-[11px] text-slate-500">連續加速距離 s</div>
            <div class="font-mono text-sm font-bold mt-0.5">2.42 × 10⁹ m</div>
          </div>
          <div class="rounded-xl bg-white p-3 border border-slate-200 dark:bg-slate-900 dark:border-slate-700">
            <div class="text-[11px] text-slate-500">末速 v_f（初速 275 m/s）</div>
            <div class="font-mono text-sm font-bold text-indigo-700 dark:text-indigo-300 mt-0.5">{{ ionResult.vf.toFixed(1) }} m/s</div>
          </div>
        </div>
        <div class="text-xs sm:text-sm text-slate-700 dark:text-slate-300 leading-relaxed">
          微弱推力做功 W = 0.056 × 2.42×10⁹ = <strong>1.36 × 10⁸ J</strong>，讓動能從 <strong>1.79 × 10⁷ J</strong> 暴增至 <strong>1.53 × 10⁸ J</strong>（約 8.6 倍），末速達到 <strong>{{ ionResult.vf.toFixed(0) }} m/s</strong>。
        </div>
      </div>

      <!-- Orbit Scenario -->
      <div v-else class="grid grid-cols-1 gap-4 lg:grid-cols-12 lg:gap-6 items-center">
        <div class="min-w-0 lg:col-span-5 space-y-3">
          <div class="space-y-1.5">
            <div class="flex justify-between text-xs font-semibold">
              <span>衛星位置角 φ（橢圓軌道）</span>
              <span class="font-mono">{{ orbitAngleDeg }}°</span>
            </div>
            <input v-model.number="orbitAngleDeg" type="range" min="0" max="360" step="5" class="phys-slider" @input="mark">
          </div>
          <UBadge :color="orbitStatus.color" variant="subtle" size="sm">
            {{ orbitStatus.text }}
          </UBadge>
          <p class="text-xs sm:text-sm text-slate-600 dark:text-slate-400 leading-relaxed">
            對比圓形軌道（重力處處垂直速度、永遠做零功、速率恆定），橢圓軌道因重力與速度不再處處垂直，衛星在靠近地球時被重力「拉快」，遠離時被「拉慢」。
          </p>
        </div>
        <div class="min-w-0 lg:col-span-7 rounded-xl border border-slate-200 bg-slate-50/50 p-3 dark:border-slate-800 dark:bg-slate-800/40">
          <svg viewBox="0 0 440 230" class="w-full h-auto max-w-full select-none">
            <ellipse cx="220" cy="115" rx="140" ry="82" fill="none" stroke="var(--phys-svg-axis)" stroke-width="2" stroke-dasharray="6 4" />
            <circle cx="315" cy="115" r="22" fill="var(--phys-svg-area-sky)" stroke="#0284c7" stroke-width="2" />
            <text x="315" y="119" text-anchor="middle" font-size="11" font-weight="700" fill="var(--phys-svg-sky-text)">地球</text>
            <line :x1="orbitPoint.x" :y1="orbitPoint.y" x2="315" y2="115" stroke="#e11d48" stroke-width="2" />
            <circle :cx="orbitPoint.x" :cy="orbitPoint.y" r="8" fill="#4f46e5" stroke="var(--phys-svg-point-stroke)" stroke-width="2" />
            <text x="220" y="218" text-anchor="middle" font-size="11" fill="var(--phys-svg-muted)">
              紅線代表重力方向（指向地心焦點），藍點為衛星
            </text>
          </svg>
        </div>
      </div>
    </section>
  </div>
</template>
