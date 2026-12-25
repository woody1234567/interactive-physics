<script setup lang="ts">
import { computeTwoSourceInterference } from '~/utils/ch17Phys'

const emit = defineEmits<{ (e: 'complete'): void }>()

const speakerSep = ref(3.2) // m (A at (0, 3.2), B at (0, 0))
const listenerX = ref(2.4) // m in front of B
const listenerY = ref(0.0) // m along line B->A
const freqHz = ref(214)
const inPhase = ref(true)

const d1 = computed(() => Math.hypot(listenerX.value, listenerY.value - speakerSep.value))
const d2 = computed(() => Math.hypot(listenerX.value, listenerY.value))

const res = computed(() =>
  computeTwoSourceInterference(d1.value, d2.value, freqHz.value, 343, inPhase.value)
)

const statusStyle = computed(() => {
  if (res.value.kind === 'constructive') {
    return { label: '建設性干涉（響亮）', color: 'success' as const, text: 'text-emerald-700 dark:text-emerald-300' }
  }
  if (res.value.kind === 'destructive') {
    return { label: '破壞性干涉（抵消無聲）', color: 'error' as const, text: 'text-rose-700 dark:text-rose-300' }
  }
  return { label: '部分干涉（中等音量）', color: 'warning' as const, text: 'text-amber-700 dark:text-amber-300' }
})

// SVG mapping: x in [0, 5] -> [75, 405], y in [-1, 4.5] -> [195, 25]
function mapX(x: number) { return 75 + (x / 5.0) * 330 }
function mapY(y: number) { return 195 - ((y + 1) / 5.5) * 170 }

function resetDefaults() {
  speakerSep.value = 3.2
  listenerX.value = 2.4
  listenerY.value = 0.0
  freqHz.value = 214
  inPhase.value = true
}
</script>

<template>
  <div class="space-y-6">
    <section class="rounded-2xl border border-slate-200 bg-white p-4 sm:p-6 shadow-sm dark:border-slate-800 dark:bg-slate-900 space-y-5">
      <div class="flex flex-col gap-3 sm:flex-row sm:items-center sm:justify-between">
        <div>
          <h2 class="text-lg sm:text-xl font-bold text-slate-900 dark:text-slate-100">
            雙聲源空間干涉室：路徑差 Δr 與正反相接線
          </h2>
          <p class="mt-0.5 text-xs sm:text-sm text-slate-600 dark:text-slate-400">
            移動聽者位置 C、調整頻率與喇叭相位，即時檢驗 Δr / λ 為整數或半整數。
          </p>
        </div>
        <UButton icon="i-lucide-rotate-ccw" variant="soft" color="neutral" size="xs" class="self-start sm:self-auto shrink-0" @click="resetDefaults">
          重設預設值
        </UButton>
      </div>

      <div class="rounded-xl border-l-4 border-indigo-400 bg-indigo-50/60 dark:bg-indigo-950/35 p-4 text-xs sm:text-sm leading-relaxed text-slate-700 dark:text-slate-300">
        <div class="text-xs font-bold uppercase tracking-wider text-indigo-800 dark:text-indigo-300 mb-1">
          背景故事 · 喇叭擺位死角與主動降噪耳機
        </div>
        若音響的兩顆喇叭接線一正一反（反相），坐在客廳正中央反而會因為兩波密疏相抵而覺得「低音消失」！主動降噪耳機正是反過來利用這項原理——先偵測外部噪音，再播放完全反相的聲波，把引擎轟鳴抵消掉。
      </div>

      <div class="flex flex-wrap items-center gap-2">
        <UButton size="xs" :color="inPhase ? 'primary' : 'neutral'" :variant="inPhase ? 'solid' : 'outline'" @click="inPhase = true; emit('complete')">
          同相振動（In Phase）
        </UButton>
        <UButton size="xs" :color="!inPhase ? 'error' : 'neutral'" :variant="!inPhase ? 'solid' : 'outline'" @click="inPhase = false; emit('complete')">
          反相振動（Out of Phase）
        </UButton>
        <UBadge :color="statusStyle.color" variant="subtle" size="sm">
          {{ statusStyle.label }}
        </UBadge>
      </div>

      <div class="grid grid-cols-1 lg:grid-cols-12 gap-4 lg:gap-6">
        <div class="lg:col-span-7 min-w-0 rounded-xl border border-slate-200 dark:border-slate-800 bg-slate-50/50 dark:bg-slate-800/40 p-3 sm:p-4">
          <svg viewBox="0 0 430 220" class="w-full h-auto max-w-full select-none" aria-label="雙聲源空間干涉幾何圖">
            <!-- Wave path lines -->
            <line :x1="mapX(0)" :y1="mapY(speakerSep)" :x2="mapX(listenerX)" :y2="mapY(listenerY)" stroke-width="2" class="stroke-sky-500" stroke-dasharray="5,3" />
            <line :x1="mapX(0)" :y1="mapY(0)" :x2="mapX(listenerX)" :y2="mapY(listenerY)" stroke-width="2" class="stroke-amber-500" stroke-dasharray="5,3" />
            <!-- Speakers -->
            <rect :x="mapX(0) - 22" :y="mapY(speakerSep) - 10" width="22" height="20" rx="4" class="fill-indigo-600 dark:fill-indigo-400" />
            <text :x="mapX(0) - 28" :y="mapY(speakerSep) + 4" text-anchor="end" class="text-[11px] font-bold fill-indigo-700 dark:fill-indigo-300">A</text>
            <rect :x="mapX(0) - 22" :y="mapY(0) - 10" width="22" height="20" rx="4" :class="inPhase ? 'fill-indigo-600 dark:fill-indigo-400' : 'fill-rose-500'" />
            <text :x="mapX(0) - 28" :y="mapY(0) + 4" text-anchor="end" class="text-[11px] font-bold fill-slate-700 dark:fill-slate-200">B</text>
            <!-- Distance labels -->
            <text :x="(mapX(0) + mapX(listenerX)) / 2" :y="(mapY(speakerSep) + mapY(listenerY)) / 2 - 8" text-anchor="middle" class="text-[11px] font-bold fill-sky-700 dark:fill-sky-300">
              d₁ = {{ d1.toFixed(2) }} m
            </text>
            <text :x="(mapX(0) + mapX(listenerX)) / 2" :y="(mapY(0) + mapY(listenerY)) / 2 + 16" text-anchor="middle" class="text-[11px] font-bold fill-amber-700 dark:fill-amber-300">
              d₂ = {{ d2.toFixed(2) }} m
            </text>
            <!-- Listener -->
            <circle
              :cx="mapX(listenerX)"
              :cy="mapY(listenerY)"
              r="9"
              :class="res.kind === 'constructive' ? 'fill-emerald-500' : res.kind === 'destructive' ? 'fill-rose-500' : 'fill-amber-500'"
              class="stroke-white dark:stroke-slate-900"
              stroke-width="2"
            />
            <text :x="mapX(listenerX)" :y="mapY(listenerY) - 14" text-anchor="middle" class="text-[11px] font-bold fill-slate-800 dark:fill-slate-100">聽者 C</text>
          </svg>
        </div>

        <div class="lg:col-span-5 min-w-0 space-y-4">
          <div class="grid grid-cols-2 gap-3">
            <div class="rounded-xl border border-slate-200 dark:border-slate-700 bg-slate-50/70 dark:bg-slate-800/40 p-3">
              <div class="text-[11px] text-slate-500 dark:text-slate-400">路徑差 Δr / λ</div>
              <div class="text-xl font-extrabold" :class="statusStyle.text">{{ res.wavelengthRatio.toFixed(2) }} λ</div>
              <div class="text-[11px] text-slate-500 dark:text-slate-400">Δr = {{ res.pathDiffM.toFixed(2) }} m</div>
            </div>
            <div class="rounded-xl border border-slate-200 dark:border-slate-700 bg-slate-50/70 dark:bg-slate-800/40 p-3">
              <div class="text-[11px] text-slate-500 dark:text-slate-400">合成振幅倍率</div>
              <div class="text-xl font-extrabold text-indigo-600 dark:text-indigo-400">{{ res.relativeAmplitude.toFixed(2) }} A</div>
              <div class="text-[11px] text-slate-500 dark:text-slate-400">λ = {{ res.wavelengthM.toFixed(2) }} m</div>
            </div>
          </div>

          <div class="rounded-xl border border-slate-200 dark:border-slate-700 bg-white dark:bg-slate-900 p-4 space-y-3">
            <div>
              <div class="flex justify-between text-xs font-medium text-slate-700 dark:text-slate-300 mb-1">
                <span>聽者水平距離 x</span>
                <span class="font-bold text-indigo-600 dark:text-indigo-400">{{ listenerX.toFixed(2) }} m</span>
              </div>
              <USlider v-model="listenerX" :min="0.6" :max="4.8" :step="0.05" color="primary" @update:model-value="emit('complete')" />
            </div>
            <div>
              <div class="flex justify-between text-xs font-medium text-slate-700 dark:text-slate-300 mb-1">
                <span>聽者垂直偏移 y</span>
                <span class="font-bold text-amber-600 dark:text-amber-400">{{ listenerY.toFixed(2) }} m</span>
              </div>
              <USlider v-model="listenerY" :min="-0.8" :max="4.0" :step="0.05" color="warning" @update:model-value="emit('complete')" />
            </div>
            <div>
              <div class="flex justify-between text-xs font-medium text-slate-700 dark:text-slate-300 mb-1">
                <span>聲波頻率 f（v = 343 m/s）</span>
                <span class="font-bold text-emerald-600 dark:text-emerald-400">{{ freqHz }} Hz</span>
              </div>
              <USlider v-model="freqHz" :min="100" :max="800" :step="2" color="success" @update:model-value="emit('complete')" />
            </div>
          </div>
        </div>
      </div>
    </section>
  </div>
</template>
