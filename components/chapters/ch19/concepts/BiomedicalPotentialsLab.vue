<script setup lang="ts">
import { sampleActionPotentialMv } from '~/utils/ch19Phys'

const emit = defineEmits<{ (e: 'complete'): void }>()

const timeMs = ref(1.5)
const selectedDiag = ref<'ecg' | 'eeg' | 'erg'>('ecg')

const currentMv = computed(() => sampleActionPotentialMv(timeMs.value))
const membraneFieldMvM = computed(() => Math.abs(currentMv.value * 1e-3) / 8e-9 / 1e6) // MV/m

const curvePoints = computed(() => {
  const pts: string[] = []
  for (let i = 0; i <= 120; i++) {
    const t = (i / 120) * 4.5
    const mv = sampleActionPotentialMv(t)
    const px = 48 + (t / 4.5) * 356
    const py = 148 - ((mv + 90) / 135) * 120
    pts.push(`${px.toFixed(1)},${py.toFixed(1)}`)
  }
  return pts.join(' ')
})

const cursorX = computed(() => 48 + (timeMs.value / 4.5) * 356)
const cursorY = computed(() => 148 - ((currentMv.value + 90) / 135) * 120)

const phaseInfo = computed(() => {
  if (timeMs.value < 0.8) return { label: '靜止期（Resting State）', desc: '膜內維持 −70 mV 負電位，Na⁺ 閘門關閉。' }
  if (timeMs.value < 1.5) return { label: '去極化（Na⁺ 湧入）', desc: '刺激開啟 Na⁺ 通道，正離子湧入使電位急升至 +30 mV！' }
  if (timeMs.value < 2.6) return { label: '再極化（Repolarization）', desc: 'Na⁺ 閘門關閉、K⁺ 外流，電位迅速跌回負值。' }
  return { label: '回復靜止電位', desc: '離子幫浦微調濃度差，準備下一次脈衝。' }
})

const diagInfo = {
  ecg: { title: '心電圖（ECG / EKG）', desc: '量測胸口與四肢電極間的數百微伏特（μV）心臟電位波形（含 P、Q、R、S、T 波段），診斷心律不整與心肌異常。' },
  eeg: { title: '腦電圖（EEG）', desc: '將電極貼於頭皮各處，記錄大腦神經同步放電產生的 α 節律等腦波變化，協助診斷癲癇與睡眠異常。' },
  erg: { title: '視網膜電圖（ERG）', desc: '閃光刺激眼睛時，透過隱形眼鏡電極量測視網膜產生的 A 波與 B 波電位反應，評估視覺功能健康。' }
}
</script>

<template>
  <div class="space-y-6">
    <section class="rounded-2xl border border-slate-200 bg-white p-4 sm:p-6 shadow-sm dark:border-slate-800 dark:bg-slate-900 space-y-5">
      <div class="flex flex-col gap-3 sm:flex-row sm:items-center sm:justify-between">
        <div>
          <h2 class="text-lg sm:text-xl font-bold text-slate-900 dark:text-slate-100">
            神經動作電位與臨床電生理波形室
          </h2>
          <p class="mt-0.5 text-xs sm:text-sm text-slate-600 dark:text-slate-400">
            拖曳時間軸 t 追蹤神經細胞膜從 −70 mV 躍升至 +30 mV 的過程，並比較 ECG／EEG／ERG。
          </p>
        </div>
      </div>

      <div class="rounded-xl border-l-4 border-emerald-400 bg-emerald-50/60 dark:bg-emerald-950/30 p-4 text-xs sm:text-sm leading-relaxed text-slate-700 dark:text-slate-300">
        <div class="text-xs font-bold uppercase tracking-wider text-emerald-800 dark:text-emerald-300 mb-1">
          背景故事 · 思考與心跳都是細胞膜上的「微小電壓」
        </div>
        神經與心肌細胞藉著選擇性開關 <strong>Na⁺、K⁺ 離子通道</strong>，在僅僅 8 nm 厚的細胞膜兩側製造出約 100 mV 的電壓脈衝（動作電位），沿軸突以 50 m/s 飛速傳遞！這些電場延伸到皮膚表面，就成了醫師手中寶貴的心電圖與腦電圖。
      </div>

      <div class="grid grid-cols-1 lg:grid-cols-12 gap-4 lg:gap-6">
        <div class="lg:col-span-7 min-w-0 rounded-xl border border-slate-200 dark:border-slate-800 bg-slate-50/50 dark:bg-slate-800/40 p-3 sm:p-4">
          <svg viewBox="0 0 420 180" class="w-full h-auto max-w-full select-none" aria-label="神經動作電位波形圖">
            <line x1="48" y1="22" x2="48" y2="152" stroke="var(--phys-svg-axis)" stroke-width="1.5" />
            <line x1="48" y1="86" x2="404" y2="86" stroke="var(--phys-svg-grid)" stroke-dasharray="4,4" stroke-width="1.2" />
            <polyline :points="curvePoints" fill="none" stroke-width="3" class="stroke-emerald-600 dark:stroke-emerald-400" />
            <line :x1="cursorX" y1="22" :x2="cursorX" :y2="152" stroke="var(--phys-svg-rose-text)" stroke-width="1.5" stroke-dasharray="3,3" />
            <circle :cx="cursorX" :cy="cursorY" r="5.5" class="fill-rose-500 stroke-white dark:stroke-slate-900" stroke-width="2" />
            <text x="42" y="45" text-anchor="end" class="text-[10px] fill-slate-500 dark:fill-slate-400">+30</text>
            <text x="42" y="90" text-anchor="end" class="text-[10px] fill-slate-500 dark:fill-slate-400">0</text>
            <text x="42" y="136" text-anchor="end" class="text-[10px] fill-slate-500 dark:fill-slate-400">−70</text>
            <text x="226" y="172" text-anchor="middle" class="text-[10px] fill-slate-500 dark:fill-slate-400">時間 t（0 → 4.5 ms）　縱軸：膜電位（mV）</text>
          </svg>
        </div>

        <div class="lg:col-span-5 min-w-0 space-y-3">
          <div class="rounded-xl border border-slate-200 dark:border-slate-700 bg-white dark:bg-slate-900 p-4 space-y-3">
            <div>
              <div class="flex justify-between text-xs font-medium mb-1"><span>時間探針 t</span><span class="font-bold text-rose-600">{{ timeMs.toFixed(2) }} ms</span></div>
              <USlider v-model="timeMs" :min="0" :max="4.5" :step="0.05" color="error" @update:model-value="emit('complete')" />
            </div>
            <div class="grid grid-cols-2 gap-2.5">
              <div class="rounded-lg bg-emerald-50/70 dark:bg-emerald-950/35 p-2.5">
                <div class="text-[11px] text-emerald-800 dark:text-emerald-300">膜電位 V</div>
                <div class="text-lg font-extrabold text-emerald-700 dark:text-emerald-200">{{ currentMv.toFixed(0) }} mV</div>
              </div>
              <div class="rounded-lg bg-indigo-50/70 dark:bg-indigo-950/35 p-2.5">
                <div class="text-[11px] text-indigo-700 dark:text-indigo-300">膜內電場（8 nm）</div>
                <div class="text-lg font-extrabold text-indigo-800 dark:text-indigo-200">{{ membraneFieldMvM.toFixed(1) }} MV/m</div>
              </div>
            </div>
            <div class="text-xs text-slate-700 dark:text-slate-300">
              <strong>{{ phaseInfo.label }}：</strong>{{ phaseInfo.desc }}
            </div>
          </div>
        </div>
      </div>

      <!-- Clinical diagnostics switcher -->
      <div class="rounded-xl border border-slate-200 dark:border-slate-700 bg-slate-50/50 dark:bg-slate-800/30 p-4 space-y-3">
        <div class="flex flex-wrap gap-2">
          <UButton size="xs" :color="selectedDiag === 'ecg' ? 'success' : 'neutral'" :variant="selectedDiag === 'ecg' ? 'solid' : 'outline'" @click="selectedDiag = 'ecg'; emit('complete')">心電圖 ECG</UButton>
          <UButton size="xs" :color="selectedDiag === 'eeg' ? 'success' : 'neutral'" :variant="selectedDiag === 'eeg' ? 'solid' : 'outline'" @click="selectedDiag = 'eeg'; emit('complete')">腦電圖 EEG</UButton>
          <UButton size="xs" :color="selectedDiag === 'erg' ? 'success' : 'neutral'" :variant="selectedDiag === 'erg' ? 'solid' : 'outline'" @click="selectedDiag = 'erg'; emit('complete')">視網膜電圖 ERG</UButton>
        </div>
        <div class="text-xs sm:text-sm text-slate-700 dark:text-slate-300">
          <strong class="text-slate-900 dark:text-slate-100">{{ diagInfo[selectedDiag].title }}：</strong>{{ diagInfo[selectedDiag].desc }}
        </div>
      </div>
    </section>
  </div>
</template>
