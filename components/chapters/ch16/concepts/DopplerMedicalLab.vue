<script setup lang="ts">
import { computeDopplerBloodFlowShift, computeDopplerFrequency, computeWavelength } from '~/utils/ch16Phys'

const emit = defineEmits<{ (e: 'complete'): void }>()

const activeTab = ref<'doppler' | 'medical'>('doppler')
const fs = ref(415)
const soundSpeed = ref(343)
const vs = ref(44.7)
const vo = ref(0)
const sourceToward = ref(true)
const observerToward = ref(false)

// Medical ultrasound parameters
const usFreqMhz = ref(5.0)
const bloodSpeedMs = ref(0.1)

const doppler = computed(() =>
  computeDopplerFrequency(fs.value, soundSpeed.value, vs.value, vo.value, sourceToward.value, observerToward.value)
)

const usWavelengthMm = computed(() => computeWavelength(1540, usFreqMhz.value * 1e6) * 1000)
const bloodShiftHz = computed(() => computeDopplerBloodFlowShift(usFreqMhz.value * 1e6, bloodSpeedMs.value, 1540))

// Concentric wavefronts emitted at past times for moving source
const wavefronts = computed(() => {
  const circles: { cx: number; r: number }[] = []
  const beta = Math.min(1.05, vs.value / soundSpeed.value) * (sourceToward.value ? 1 : -1)
  const sourceX = 220
  for (let i = 1; i <= 6; i++) {
    const r = i * 26
    const cx = sourceX - beta * r
    circles.push({ cx, r })
  }
  return circles
})

function setTrainApproach() {
  fs.value = 415
  soundSpeed.value = 343
  vs.value = 44.7
  vo.value = 0
  sourceToward.value = true
  observerToward.value = false
  emit('complete')
}

function setTrainRecede() {
  fs.value = 415
  soundSpeed.value = 343
  vs.value = 44.7
  vo.value = 0
  sourceToward.value = false
  observerToward.value = false
  emit('complete')
}

function resetDefaults() {
  fs.value = 415
  soundSpeed.value = 343
  vs.value = 44.7
  vo.value = 0
  sourceToward.value = true
  observerToward.value = false
  usFreqMhz.value = 5.0
  bloodSpeedMs.value = 0.1
}
</script>

<template>
  <div class="space-y-6">
    <section class="rounded-2xl border border-slate-200 bg-white p-4 sm:p-6 shadow-sm dark:border-slate-800 dark:bg-slate-900 space-y-5">
      <div class="flex flex-col gap-3 sm:flex-row sm:items-center sm:justify-between">
        <div>
          <h2 class="text-lg sm:text-xl font-bold text-slate-900 dark:text-slate-100">
            都卜勒效應波前模擬與醫用超音波實驗室
          </h2>
          <p class="mt-0.5 text-xs sm:text-sm text-slate-600 dark:text-slate-400">
            調整波源與觀察者速率及相對方向，觀察前方波前壓縮、頻率偏移與血液流速偵測原理。
          </p>
        </div>
        <UButton icon="i-lucide-rotate-ccw" variant="soft" color="neutral" size="xs" class="self-start sm:self-auto shrink-0" @click="resetDefaults">
          重設預設值
        </UButton>
      </div>

      <div class="rounded-xl border-l-4 border-emerald-400 bg-emerald-50/60 dark:bg-emerald-950/30 p-4 text-xs sm:text-sm leading-relaxed text-slate-700 dark:text-slate-300">
        <div class="text-xs font-bold uppercase tracking-wider text-emerald-800 dark:text-emerald-300 mb-1">
          背景故事 · 消防車的「咿—喲」聲與醫師的血流偵測器
        </div>
        消防車鳴笛衝過來時，前方空氣的壓縮波面被車身「擠短」了，所以每秒抵達耳膜的波數變多、音高變尖；擦身而過後波面被拉長，音高驟降！同一套原理也用於氣象雷達（NEXRAD 偵測龍捲風）與醫院的<strong>都卜勒血流儀</strong>（從紅血球反射的超音波頻移推算出血流速率）。
      </div>

      <div class="flex flex-wrap gap-2">
        <UButton size="xs" :color="activeTab === 'doppler' ? 'primary' : 'neutral'" :variant="activeTab === 'doppler' ? 'solid' : 'outline'" @click="activeTab = 'doppler'; emit('complete')">
          都卜勒效應模擬
        </UButton>
        <UButton size="xs" :color="activeTab === 'medical' ? 'success' : 'neutral'" :variant="activeTab === 'medical' ? 'solid' : 'outline'" @click="activeTab = 'medical'; emit('complete')">
          醫用超音波與血流儀
        </UButton>
        <template v-if="activeTab === 'doppler'">
          <span class="mx-1 text-xs text-slate-400">|</span>
          <UButton size="xs" variant="soft" color="warning" @click="setTrainApproach">火車接近（477 Hz）</UButton>
          <UButton size="xs" variant="soft" color="neutral" @click="setTrainRecede">火車駛離（367 Hz）</UButton>
        </template>
      </div>

      <!-- Doppler simulator -->
      <div v-if="activeTab === 'doppler'" class="grid grid-cols-1 lg:grid-cols-12 gap-4 lg:gap-6">
        <div class="lg:col-span-7 min-w-0 rounded-xl border border-slate-200 dark:border-slate-800 bg-slate-50/50 dark:bg-slate-800/40 p-3 sm:p-4">
          <svg viewBox="0 0 440 215" class="w-full h-auto max-w-full select-none" aria-label="都卜勒波前壓縮模擬圖">
            <defs>
              <clipPath id="ch16-doppler-clip">
                <rect x="10" y="10" width="420" height="190" rx="10" />
              </clipPath>
            </defs>
            <rect x="10" y="10" width="420" height="190" rx="10" fill="none" stroke="var(--phys-svg-grid)" stroke-width="1" />
            <g clip-path="url(#ch16-doppler-clip)">
              <circle
                v-for="(c, idx) in wavefronts"
                :key="idx"
                :cx="c.cx"
                cy="105"
                :r="c.r"
                fill="none"
                stroke-width="2"
                class="stroke-indigo-500/70 dark:stroke-indigo-400/70"
              />
            </g>
            <!-- Moving source at center -->
            <circle cx="220" cy="105" r="10" class="fill-rose-500 stroke-white dark:stroke-slate-900" stroke-width="2" />
            <text x="220" y="130" text-anchor="middle" class="text-[11px] font-bold fill-rose-600 dark:fill-rose-400">
              波源 {{ sourceToward ? '→' : '←' }}
            </text>
            <!-- Observer on right -->
            <circle cx="385" cy="105" r="9" class="fill-emerald-500 stroke-white dark:stroke-slate-900" stroke-width="2" />
            <text x="385" y="130" text-anchor="middle" class="text-[11px] font-bold fill-emerald-700 dark:fill-emerald-400">
              聽者 {{ vo > 0 ? (observerToward ? '←' : '→') : '' }}
            </text>
            <text x="220" y="192" text-anchor="middle" class="text-[10px] fill-slate-600 dark:fill-slate-400">
              {{ doppler.isSonicBoom ? '已達音速！波前疊加形成音爆錐面（Sonic Boom）' : `前方觀察波長 λ′ = ${doppler.observedWavelengthM.toFixed(3)} m（靜止波長 ${doppler.sourceWavelengthM.toFixed(3)} m）` }}
            </text>
          </svg>
        </div>

        <div class="lg:col-span-5 min-w-0 space-y-4">
          <div class="grid grid-cols-2 gap-3">
            <div class="rounded-xl border border-indigo-200 dark:border-indigo-800/70 bg-indigo-50/70 dark:bg-indigo-950/35 p-3">
              <div class="text-[11px] text-indigo-700 dark:text-indigo-300">聽到的頻率 f_o</div>
              <div class="text-2xl font-extrabold text-indigo-800 dark:text-indigo-200">
                {{ doppler.isSonicBoom ? '∞（音爆）' : `${doppler.observedFreqHz.toFixed(0)} Hz` }}
              </div>
            </div>
            <div class="rounded-xl border border-amber-200 dark:border-amber-800/70 bg-amber-50/70 dark:bg-amber-950/35 p-3">
              <div class="text-[11px] text-amber-800 dark:text-amber-300">頻率偏移 Δf</div>
              <div class="text-2xl font-extrabold text-amber-700 dark:text-amber-200">
                {{ doppler.isSonicBoom ? '—' : `${doppler.shiftHz >= 0 ? '+' : ''}${doppler.shiftHz.toFixed(0)} Hz` }}
              </div>
            </div>
          </div>

          <div class="rounded-xl border border-slate-200 dark:border-slate-700 bg-white dark:bg-slate-900 p-4 space-y-3">
            <div>
              <div class="flex justify-between text-xs font-medium text-slate-700 dark:text-slate-300 mb-1">
                <span>波源速率 v_s（分母 {{ sourceToward ? '−' : '+' }}）</span>
                <span class="font-bold text-rose-600 dark:text-rose-400">{{ vs.toFixed(1) }} m/s</span>
              </div>
              <USlider v-model="vs" :min="0" :max="350" :step="1" color="error" @update:model-value="emit('complete')" />
              <div class="mt-1.5 flex gap-2">
                <UButton size="xs" :color="sourceToward ? 'error' : 'neutral'" :variant="sourceToward ? 'solid' : 'outline'" @click="sourceToward = true; emit('complete')">朝聽者接近</UButton>
                <UButton size="xs" :color="!sourceToward ? 'error' : 'neutral'" :variant="!sourceToward ? 'solid' : 'outline'" @click="sourceToward = false; emit('complete')">遠離聽者</UButton>
              </div>
            </div>
            <div>
              <div class="flex justify-between text-xs font-medium text-slate-700 dark:text-slate-300 mb-1">
                <span>觀察者速率 v_o（分子 {{ observerToward ? '+' : '−' }}）</span>
                <span class="font-bold text-emerald-600 dark:text-emerald-400">{{ vo.toFixed(1) }} m/s</span>
              </div>
              <USlider v-model="vo" :min="0" :max="120" :step="1" color="success" @update:model-value="emit('complete')" />
              <div class="mt-1.5 flex gap-2">
                <UButton size="xs" :color="observerToward ? 'success' : 'neutral'" :variant="observerToward ? 'solid' : 'outline'" @click="observerToward = true; emit('complete')">朝波源接近</UButton>
                <UButton size="xs" :color="!observerToward ? 'success' : 'neutral'" :variant="!observerToward ? 'solid' : 'outline'" @click="observerToward = false; emit('complete')">遠離波源</UButton>
              </div>
            </div>
          </div>
        </div>
      </div>

      <!-- Medical Ultrasound panel -->
      <div v-else class="grid grid-cols-1 lg:grid-cols-2 gap-4">
        <div class="rounded-xl border border-slate-200 dark:border-slate-700 bg-white dark:bg-slate-900 p-4 space-y-4">
          <div class="font-bold text-sm text-slate-900 dark:text-slate-100">
            超音波解析度與都卜勒血流試算器
          </div>
          <div>
            <div class="flex justify-between text-xs font-medium text-slate-700 dark:text-slate-300 mb-1">
              <span>探頭頻率 f₀（軟組織 v = 1540 m/s）</span>
              <span class="font-bold text-indigo-600 dark:text-indigo-400">{{ usFreqMhz.toFixed(1) }} MHz</span>
            </div>
            <USlider v-model="usFreqMhz" :min="1.0" :max="15.0" :step="0.5" color="primary" @update:model-value="emit('complete')" />
          </div>
          <div>
            <div class="flex justify-between text-xs font-medium text-slate-700 dark:text-slate-300 mb-1">
              <span>紅血球流速 v_blood</span>
              <span class="font-bold text-rose-600 dark:text-rose-400">{{ bloodSpeedMs.toFixed(2) }} m/s</span>
            </div>
            <USlider v-model="bloodSpeedMs" :min="0.02" :max="1.0" :step="0.02" color="error" @update:model-value="emit('complete')" />
          </div>
          <div class="grid grid-cols-2 gap-3">
            <div class="rounded-xl border border-indigo-200 dark:border-indigo-800/70 bg-indigo-50/70 dark:bg-indigo-950/35 p-3">
              <div class="text-[11px] text-indigo-700 dark:text-indigo-300">最小可辨結構 λ</div>
              <div class="text-xl font-extrabold text-indigo-800 dark:text-indigo-200">{{ usWavelengthMm.toFixed(2) }} mm</div>
            </div>
            <div class="rounded-xl border border-rose-200 dark:border-rose-800/70 bg-rose-50/70 dark:bg-rose-950/35 p-3">
              <div class="text-[11px] text-rose-700 dark:text-rose-300">血流反射頻移 Δf</div>
              <div class="text-xl font-extrabold text-rose-700 dark:text-rose-300">{{ bloodShiftHz.toFixed(0) }} Hz</div>
            </div>
          </div>
        </div>

        <div class="rounded-xl border border-emerald-200 dark:border-emerald-800/70 bg-emerald-50/50 dark:bg-emerald-950/25 p-4 space-y-2.5 text-xs sm:text-sm text-slate-700 dark:text-slate-300">
          <div class="font-bold text-emerald-900 dark:text-emerald-200">四大臨床超音波應用</div>
          <p><strong>1. 超音波成像（Sonography）：</strong>利用不同密度組織界面的反射回波建構影像，常用 1–15 MHz，波長越小解析度越高。</p>
          <p><strong>2. 超音波外科吸引器（CUSA）：</strong>探針尖端以約 23 kHz 振動，精準震碎並沖洗腦腫瘤，減少傷害周邊健康組織。</p>
          <p><strong>3. 高強度聚焦超音波（HIFU）：</strong>像放大鏡聚焦陽光般把聲能集中於體內病灶加熱至約 56°C，達成無創燒灼異常細胞。</p>
          <p><strong>4. 都卜勒血流儀：</strong>向血管發射約 5 MHz 超音波並偵測紅血球反射頻移，可判斷血管狹窄位置並於懷孕 8–10 週偵測胎兒心跳。</p>
        </div>
      </div>
    </section>
  </div>
</template>
