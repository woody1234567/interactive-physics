<script setup lang="ts">
import { computeBeatMetrics } from '~/utils/ch17Phys'

const emit = defineEmits<{ (e: 'complete'): void }>()

const f1 = ref(10)
const f2 = ref(12)
const isRealScale = ref(false)

const stats = computed(() => computeBeatMetrics(f1.value, f2.value))

// Display window = 1.0 s for visual clarity
const samples = 240
const path1 = computed(() => buildPath(f1.value, 42, 14))
const path2 = computed(() => buildPath(f2.value, 84, 14))
const pathSum = computed(() => {
  const pts: string[] = []
  for (let i = 0; i <= samples; i++) {
    const t = i / samples
    const y = Math.sin(2 * Math.PI * f1.value * t) + Math.sin(2 * Math.PI * f2.value * t)
    const px = 32 + t * 380
    const py = 152 - y * 17
    pts.push(`${px.toFixed(1)},${py.toFixed(1)}`)
  }
  return pts.join(' ')
})
const envelopeTop = computed(() => {
  const pts: string[] = []
  for (let i = 0; i <= 120; i++) {
    const t = i / 120
    const env = 2 * Math.abs(Math.cos(Math.PI * stats.value.beatFreqHz * t))
    pts.push(`${(32 + t * 380).toFixed(1)},${(152 - env * 17).toFixed(1)}`)
  }
  return pts.join(' ')
})
const envelopeBot = computed(() => {
  const pts: string[] = []
  for (let i = 0; i <= 120; i++) {
    const t = i / 120
    const env = 2 * Math.abs(Math.cos(Math.PI * stats.value.beatFreqHz * t))
    pts.push(`${(32 + t * 380).toFixed(1)},${(152 + env * 17).toFixed(1)}`)
  }
  return pts.join(' ')
})

function buildPath(f: number, cy: number, amp: number) {
  const pts: string[] = []
  for (let i = 0; i <= samples; i++) {
    const t = i / samples
    const y = Math.sin(2 * Math.PI * f * t)
    pts.push(`${(32 + t * 380).toFixed(1)},${(cy - y * amp).toFixed(1)}`)
  }
  return pts.join(' ')
}

function resetDefaults() {
  f1.value = 10
  f2.value = 12
  isRealScale.value = false
}
</script>

<template>
  <div class="space-y-6">
    <section class="rounded-2xl border border-slate-200 bg-white p-4 sm:p-6 shadow-sm dark:border-slate-800 dark:bg-slate-900 space-y-5">
      <div class="flex flex-col gap-3 sm:flex-row sm:items-center sm:justify-between">
        <div>
          <h2 class="text-lg sm:text-xl font-bold text-slate-900 dark:text-slate-100">
            拍頻疊加與調音模擬室：f_beat = |f₁ − f₂|
          </h2>
          <p class="mt-0.5 text-xs sm:text-sm text-slate-600 dark:text-slate-400">
            微調 f₁ 與 f₂（展示 1 秒視窗），當兩者趨近相等時，包絡線的強弱起伏就會完全消失！
          </p>
        </div>
        <UButton icon="i-lucide-rotate-ccw" variant="soft" color="neutral" size="xs" class="self-start sm:self-auto shrink-0" @click="resetDefaults">
          重設預設值
        </UButton>
      </div>

      <div class="rounded-xl border-l-4 border-amber-400 bg-amber-50/60 dark:bg-amber-950/30 p-4 text-xs sm:text-sm leading-relaxed text-slate-700 dark:text-slate-300">
        <div class="text-xs font-bold uppercase tracking-wider text-amber-800 dark:text-amber-300 mb-1">
          背景故事 · 樂手如何靠耳朵把吉他調到準確？
        </div>
        當 440 Hz 與 438 Hz 兩支音叉同時發聲，兩波會周期性地同相加強、反相抵消，耳朵便會聽見每秒 2 次的「嗡—嗡—」起伏（拍頻 2 Hz）。調音師只要轉動弦鈕讓拍頻越來越慢直到完全消失，兩者頻率就精準重合了！
      </div>

      <div class="grid grid-cols-1 lg:grid-cols-12 gap-4 lg:gap-6">
        <div class="lg:col-span-8 min-w-0 rounded-xl border border-slate-200 dark:border-slate-800 bg-slate-50/50 dark:bg-slate-800/40 p-3 sm:p-4">
          <svg viewBox="0 0 430 205" class="w-full h-auto max-w-full select-none" aria-label="拍頻疊加與包絡線圖">
            <text x="26" y="46" text-anchor="end" class="text-[10px] font-bold fill-sky-600 dark:fill-sky-400">f₁</text>
            <text x="26" y="88" text-anchor="end" class="text-[10px] font-bold fill-amber-600 dark:fill-amber-400">f₂</text>
            <text x="26" y="156" text-anchor="end" class="text-[10px] font-bold fill-rose-600 dark:fill-rose-400">和</text>
            <polyline :points="path1" fill="none" stroke-width="1.6" class="stroke-sky-500 dark:stroke-sky-400" />
            <polyline :points="path2" fill="none" stroke-width="1.6" class="stroke-amber-500 dark:stroke-amber-400" />
            <polyline :points="envelopeTop" fill="none" stroke-width="1.3" stroke-dasharray="4,3" class="stroke-indigo-500/80 dark:stroke-indigo-300/80" />
            <polyline :points="envelopeBot" fill="none" stroke-width="1.3" stroke-dasharray="4,3" class="stroke-indigo-500/80 dark:stroke-indigo-300/80" />
            <polyline :points="pathSum" fill="none" stroke-width="2" class="stroke-rose-500" />
            <text x="222" y="198" text-anchor="middle" class="text-[10px] fill-slate-500 dark:fill-slate-400">時間軸（0 → 1.0 秒，數一數包絡線出現幾次響亮高峰！）</text>
          </svg>
        </div>

        <div class="lg:col-span-4 min-w-0 space-y-4">
          <div class="grid grid-cols-2 gap-3">
            <div class="rounded-xl border border-rose-200 dark:border-rose-800/70 bg-rose-50/70 dark:bg-rose-950/35 p-3">
              <div class="text-[11px] text-rose-700 dark:text-rose-300">拍頻 f_beat</div>
              <div class="text-2xl font-extrabold text-rose-700 dark:text-rose-300">{{ stats.beatFreqHz.toFixed(1) }} Hz</div>
            </div>
            <div class="rounded-xl border border-indigo-200 dark:border-indigo-800/70 bg-indigo-50/70 dark:bg-indigo-950/35 p-3">
              <div class="text-[11px] text-indigo-700 dark:text-indigo-300">拍週期 T_beat</div>
              <div class="text-xl font-extrabold text-indigo-800 dark:text-indigo-200">
                {{ stats.beatFreqHz === 0 ? '∞（已調準）' : `${stats.beatPeriodS.toFixed(2)} s` }}
              </div>
            </div>
          </div>

          <div class="rounded-xl border border-slate-200 dark:border-slate-700 bg-white dark:bg-slate-900 p-4 space-y-3">
            <div>
              <div class="flex justify-between text-xs font-medium text-slate-700 dark:text-slate-300 mb-1">
                <span>波 1 頻率 f₁</span>
                <span class="font-bold text-sky-600 dark:text-sky-400">{{ f1 }} Hz</span>
              </div>
              <USlider v-model="f1" :min="6" :max="20" :step="1" color="info" @update:model-value="emit('complete')" />
            </div>
            <div>
              <div class="flex justify-between text-xs font-medium text-slate-700 dark:text-slate-300 mb-1">
                <span>波 2 頻率 f₂</span>
                <span class="font-bold text-amber-600 dark:text-amber-400">{{ f2 }} Hz</span>
              </div>
              <USlider v-model="f2" :min="6" :max="20" :step="1" color="warning" @update:model-value="emit('complete')" />
            </div>
            <UButton size="xs" block variant="soft" color="success" @click="f2 = f1; emit('complete')">
              將 f₂ 調準至與 f₁ 相同（消拍）
            </UButton>
          </div>
        </div>
      </div>
    </section>
  </div>
</template>
