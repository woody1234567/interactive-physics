<script setup lang="ts">
import { superposePulses } from '~/utils/ch17Phys'

const emit = defineEmits<{ (e: 'complete'): void }>()

const mode = ref<'same' | 'opposite' | 'unequal'>('same')
const timeS = ref(0)
const isPlaying = ref(false)

let rafId: number | null = null
let lastTs = 0

function tick(ts: number) {
  if (!lastTs) lastTs = ts
  const dt = Math.min(0.05, (ts - lastTs) / 1000)
  lastTs = ts
  if (isPlaying.value) {
    timeS.value += dt * 1.4
    if (timeS.value >= 6.0) {
      timeS.value = 6.0
      isPlaying.value = false
    }
  }
  rafId = requestAnimationFrame(tick)
}

onMounted(() => {
  rafId = requestAnimationFrame(tick)
})
onBeforeUnmount(() => {
  if (rafId !== null) cancelAnimationFrame(rafId)
})

const p1 = computed(() => ({ x0: 2, halfW: 1.5, amp: 1.5, dir: 1 as const }))
const p2 = computed(() => ({
  x0: 8,
  halfW: 1.5,
  amp: mode.value === 'same' ? 1.5 : mode.value === 'opposite' ? -1.5 : -0.8,
  dir: -1 as const
}))

function toSvgX(x: number) {
  return 30 + (x / 10) * 380
}
function toSvgY(y: number) {
  return 115 - y * 30
}

const curveData = computed(() => {
  const pts1: string[] = []
  const pts2: string[] = []
  const ptsNet: string[] = []
  for (let i = 0; i <= 140; i++) {
    const x = (i / 140) * 10
    const { y1, y2, yNet } = superposePulses(x, timeS.value, 1.0, p1.value, p2.value)
    const sx = toSvgX(x).toFixed(1)
    pts1.push(`${sx},${toSvgY(y1).toFixed(1)}`)
    pts2.push(`${sx},${toSvgY(y2).toFixed(1)}`)
    ptsNet.push(`${sx},${toSvgY(yNet).toFixed(1)}`)
  }
  return {
    p1: pts1.join(' '),
    p2: pts2.join(' '),
    net: ptsNet.join(' ')
  }
})

const centerSample = computed(() => superposePulses(5, timeS.value, 1.0, p1.value, p2.value))

function togglePlay() {
  if (timeS.value >= 5.95) timeS.value = 0
  isPlaying.value = !isPlaying.value
  emit('complete')
}

function resetDefaults() {
  mode.value = 'same'
  timeS.value = 0
  isPlaying.value = false
}
</script>

<template>
  <div class="space-y-6">
    <section class="rounded-2xl border border-slate-200 bg-white p-4 sm:p-6 shadow-sm dark:border-slate-800 dark:bg-slate-900 space-y-5">
      <div class="flex flex-col gap-3 sm:flex-row sm:items-center sm:justify-between">
        <div>
          <h2 class="text-lg sm:text-xl font-bold text-slate-900 dark:text-slate-100">
            線性疊加脈衝室：波交會時會相加，分離後仍保持原形
          </h2>
          <p class="mt-0.5 text-xs sm:text-sm text-slate-600 dark:text-slate-400">
            拖曳時間軸 t 或播放動畫，觀察兩道脈衝重疊瞬間如何構成合成波形 y_net = y₁ + y₂。
          </p>
        </div>
        <div class="flex flex-wrap gap-2 self-start sm:self-auto shrink-0">
          <UButton size="xs" color="primary" variant="soft" :icon="isPlaying ? 'i-lucide-pause' : 'i-lucide-play'" @click="togglePlay">
            {{ isPlaying ? '暫停' : '播放會合' }}
          </UButton>
          <UButton icon="i-lucide-rotate-ccw" variant="soft" color="neutral" size="xs" @click="resetDefaults">
            重設預設值
          </UButton>
        </div>
      </div>

      <div class="rounded-xl border-l-4 border-indigo-400 bg-indigo-50/60 dark:bg-indigo-950/35 p-4 text-xs sm:text-sm leading-relaxed text-slate-700 dark:text-slate-300">
        <div class="text-xs font-bold uppercase tracking-wider text-indigo-800 dark:text-indigo-300 mb-1">
          背景故事 · 派對裡同時傳播的無數聲音
        </div>
        在熱鬧的派對中，每個人的聲音同時穿過同一片空氣，為何我們依然能聽清朋友說的每一個字？秘密在於<strong>線性疊加原理</strong>：多道波相遇時，合成位移只是各道波的代數和；交會過後，它們就像沒有發生碰撞一樣各自保留原本形狀繼續前行！
      </div>

      <div class="flex flex-wrap gap-2">
        <UButton size="xs" :color="mode === 'same' ? 'primary' : 'neutral'" :variant="mode === 'same' ? 'solid' : 'outline'" @click="mode = 'same'; timeS = 3.0; isPlaying = false; emit('complete')">
          同向脈衝（高度加倍）
        </UButton>
        <UButton size="xs" :color="mode === 'opposite' ? 'error' : 'neutral'" :variant="mode === 'opposite' ? 'solid' : 'outline'" @click="mode = 'opposite'; timeS = 3.0; isPlaying = false; emit('complete')">
          等高反向（完全抵消）
        </UButton>
        <UButton size="xs" :color="mode === 'unequal' ? 'warning' : 'neutral'" :variant="mode === 'unequal' ? 'solid' : 'outline'" @click="mode = 'unequal'; timeS = 3.0; isPlaying = false; emit('complete')">
          不等高反向（部分抵消）
        </UButton>
      </div>

      <div class="rounded-xl border border-slate-200 dark:border-slate-800 bg-slate-50/50 dark:bg-slate-800/40 p-3 sm:p-4">
        <svg viewBox="0 0 440 215" class="w-full h-auto max-w-full select-none" aria-label="兩道脈衝線性疊加示意圖">
          <line x1="30" y1="115" x2="410" y2="115" stroke="var(--phys-svg-axis)" stroke-width="1.2" stroke-dasharray="4,4" />
          <line :x1="toSvgX(5)" y1="22" :x2="toSvgX(5)" y2="185" stroke="var(--phys-svg-grid)" stroke-width="1" stroke-dasharray="3,3" />
          <!-- Individual pulses dashed -->
          <polyline :points="curveData.p1" fill="none" stroke-width="2" stroke-dasharray="5,3" class="stroke-sky-500/80 dark:stroke-sky-400/80" />
          <polyline :points="curveData.p2" fill="none" stroke-width="2" stroke-dasharray="5,3" class="stroke-amber-500/80 dark:stroke-amber-400/80" />
          <!-- Net resultant -->
          <polyline :points="curveData.net" fill="none" stroke-width="3.2" class="stroke-indigo-600 dark:stroke-indigo-300" />
          <circle :cx="toSvgX(5)" :cy="toSvgY(centerSample.yNet)" r="5" class="fill-rose-500 stroke-white dark:stroke-slate-900" stroke-width="1.8" />
          <text :x="toSvgX(5)" y="18" text-anchor="middle" class="text-[11px] font-semibold fill-slate-600 dark:fill-slate-300">
            中點 x = 5.0 m（完全重疊時刻 t = 3.0 s）
          </text>
          <text x="220" y="202" text-anchor="middle" class="text-[10px] fill-slate-500 dark:fill-slate-400">
            虛線藍：波 1（右行）　虛線橘：波 2（左行）　實線紫：合成波形 y₁ + y₂
          </text>
        </svg>
      </div>

      <div class="grid grid-cols-1 lg:grid-cols-12 gap-4 items-center">
        <div class="lg:col-span-6 rounded-xl border border-slate-200 dark:border-slate-700 bg-white dark:bg-slate-900 p-4">
          <div class="flex justify-between text-xs font-medium text-slate-700 dark:text-slate-300 mb-1.5">
            <span>時間進度 t</span>
            <span class="font-bold text-indigo-600 dark:text-indigo-400">{{ timeS.toFixed(2) }} s</span>
          </div>
          <USlider v-model="timeS" :min="0" :max="6" :step="0.05" color="primary" @update:model-value="isPlaying = false; emit('complete')" />
        </div>
        <div class="lg:col-span-6 grid grid-cols-1 sm:grid-cols-3 gap-2">
          <div class="rounded-xl border border-sky-200 dark:border-sky-800/70 bg-sky-50/70 dark:bg-sky-950/35 p-2.5 text-center">
            <div class="text-[11px] text-sky-700 dark:text-sky-300">中點 y₁</div>
            <div class="text-base font-extrabold text-sky-800 dark:text-sky-200">{{ centerSample.y1.toFixed(2) }}</div>
          </div>
          <div class="rounded-xl border border-amber-200 dark:border-amber-800/70 bg-amber-50/70 dark:bg-amber-950/35 p-2.5 text-center">
            <div class="text-[11px] text-amber-800 dark:text-amber-300">中點 y₂</div>
            <div class="text-base font-extrabold text-amber-700 dark:text-amber-200">{{ centerSample.y2.toFixed(2) }}</div>
          </div>
          <div class="rounded-xl border border-indigo-200 dark:border-indigo-800/70 bg-indigo-50/70 dark:bg-indigo-950/35 p-2.5 text-center">
            <div class="text-[11px] text-indigo-700 dark:text-indigo-300">合成 y_net</div>
            <div class="text-base font-extrabold text-indigo-800 dark:text-indigo-200">{{ centerSample.yNet.toFixed(2) }}</div>
          </div>
        </div>
      </div>
    </section>
  </div>
</template>
