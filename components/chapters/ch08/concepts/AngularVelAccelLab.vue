<script setup lang="ts">
import { classifyAngularMotion } from '~/utils/ch08Phys'

const emit = defineEmits<{ (e: 'complete'): void }>()

const omega0 = ref(-110)
const alpha = ref(-15.7)
const isPlaying = ref(false)
const angleDeg = ref(0)
const curOmega = ref(-110)
let rafId: number | null = null
let lastTs = 0

const motionState = computed(() => classifyAngularMotion(curOmega.value, alpha.value))
const stateBadge = computed(() => {
  if (motionState.value === 'speeding-up') return { text: '同號：轉速加快中', color: 'success' as const }
  if (motionState.value === 'slowing-down') return { text: '異號：轉速減慢中', color: 'warning' as const }
  if (motionState.value === 'constant') return { text: 'α = 0：等角速度轉動', color: 'primary' as const }
  return { text: '靜止不動', color: 'neutral' as const }
})

function mark() {
  emit('complete')
}

function tick(ts: number) {
  if (!isPlaying.value) return
  if (!lastTs) lastTs = ts
  const dt = Math.min(0.05, (ts - lastTs) / 1000)
  lastTs = ts
  curOmega.value = Math.max(-350, Math.min(350, curOmega.value + alpha.value * dt))
  // Scale down rotation speed visually so blades are readable
  angleDeg.value = (angleDeg.value - (curOmega.value * 0.4) * dt * (180 / Math.PI)) % 360
  rafId = requestAnimationFrame(tick)
}

function togglePlay() {
  if (isPlaying.value) {
    isPlaying.value = false
    if (rafId !== null) cancelAnimationFrame(rafId)
    rafId = null
  } else {
    isPlaying.value = true
    lastTs = 0
    rafId = requestAnimationFrame(tick)
    mark()
  }
}

function preset(w: number, a: number) {
  omega0.value = w
  curOmega.value = w
  alpha.value = a
  mark()
}

function resetDefaults() {
  isPlaying.value = false
  if (rafId !== null) cancelAnimationFrame(rafId)
  rafId = null
  omega0.value = -110
  curOmega.value = -110
  alpha.value = -15.7
  angleDeg.value = 0
}

onBeforeUnmount(() => {
  if (rafId !== null) cancelAnimationFrame(rafId)
})
</script>

<template>
  <div class="space-y-6">
    <section class="rounded-2xl border border-slate-200 bg-white p-4 sm:p-6 shadow-sm dark:border-slate-800 dark:bg-slate-900 space-y-5">
      <div class="flex flex-col gap-3 sm:flex-row sm:items-center sm:justify-between">
        <div>
          <h2 class="text-lg sm:text-xl font-bold text-slate-900 dark:text-slate-100">
            渦輪風扇旋轉室：ω 與 α 同號加速、異號減速
          </h2>
          <p class="mt-0.5 text-xs sm:text-sm text-slate-600 dark:text-slate-400">
            調整角速度與角加速度的正負號（逆時針 CCW 為正、順時針 CW 為負），破解 α &lt; 0 必減速的迷思。
          </p>
        </div>
        <div class="flex flex-wrap gap-2 self-start sm:self-auto">
          <UButton :icon="isPlaying ? 'i-lucide-pause' : 'i-lucide-play'" color="primary" size="xs" @click="togglePlay">
            {{ isPlaying ? '暫停' : '播放轉動' }}
          </UButton>
          <UButton icon="i-lucide-rotate-ccw" variant="soft" color="neutral" size="xs" @click="resetDefaults">
            重設
          </UButton>
        </div>
      </div>

      <div class="rounded-xl border-l-4 border-amber-400 bg-amber-50/60 p-4 text-xs sm:text-sm leading-relaxed text-slate-700 dark:bg-amber-950/30 dark:text-slate-300">
        <div class="mb-1 text-xs font-bold uppercase tracking-wider text-amber-800 dark:text-amber-300">
          背景故事 · 負角加速度卻越轉越快？
        </div>
        客機起飛前，正面觀察順時針旋轉的渦輪風扇從 −110 rad/s 飆升至 −330 rad/s，此時角加速度是 <strong>−15.7 rad/s²</strong>。因為 ω 與 α 都是負的（同號），所以風扇其實正在猛烈加速！相反地，順時針走動的時鐘秒針沒電停下時，角加速度反而是正的。
      </div>

      <div class="flex flex-wrap gap-2">
        <UButton size="xs" variant="soft" color="neutral" @click="preset(-110, -15.7)">噴射機順時針加速</UButton>
        <UButton size="xs" variant="soft" color="neutral" @click="preset(-80, 20)">時鐘秒針順時針煞停</UButton>
        <UButton size="xs" variant="soft" color="neutral" @click="preset(80, 25)">果汁機逆時針加速</UButton>
        <UButton size="xs" variant="soft" color="neutral" @click="preset(100, 0)">等速旋轉 (α = 0)</UButton>
      </div>

      <div class="grid grid-cols-1 gap-4 lg:grid-cols-12 lg:gap-6 items-center">
        <div class="min-w-0 space-y-3 lg:col-span-5 rounded-xl border border-slate-200 p-4 dark:border-slate-800">
          <div class="space-y-1">
            <div class="flex justify-between text-xs font-semibold">
              <span>目前角速度 ω</span>
              <span class="font-mono text-indigo-700 dark:text-indigo-300">{{ curOmega.toFixed(1) }} rad/s</span>
            </div>
            <input v-model.number="curOmega" type="range" min="-330" max="330" step="5" class="phys-slider" @input="mark">
          </div>
          <div class="space-y-1">
            <div class="flex justify-between text-xs font-semibold">
              <span>角加速度 α</span>
              <span class="font-mono text-amber-700 dark:text-amber-300">{{ alpha.toFixed(1) }} rad/s²</span>
            </div>
            <input v-model.number="alpha" type="range" min="-50" max="50" step="0.5" class="phys-slider-amber" @input="mark">
          </div>
          <UBadge :color="stateBadge.color" variant="subtle" size="md">
            {{ stateBadge.text }}
          </UBadge>
        </div>

        <div class="min-w-0 lg:col-span-7 rounded-xl border border-slate-200 bg-slate-50/50 p-3 dark:border-slate-800 dark:bg-slate-800/40 flex justify-center">
          <svg viewBox="0 0 260 220" class="w-full h-auto max-w-[260px] select-none">
            <circle cx="130" cy="110" r="82" fill="var(--phys-svg-surface)" stroke="var(--phys-svg-axis)" stroke-width="3" />
            <g :transform="`rotate(${angleDeg} 130 110)`">
              <path v-for="i in 6" :key="i" :transform="`rotate(${(i - 1) * 60} 130 110)`" d="M 130 110 L 118 38 L 142 38 Z" fill="var(--phys-svg-area-indigo)" stroke="#4f46e5" stroke-width="1.5" />
            </g>
            <circle cx="130" cy="110" r="14" fill="var(--phys-svg-axis)" />
            <text x="130" y="210" text-anchor="middle" font-size="11" font-weight="600" fill="var(--phys-svg-text)">
              {{ curOmega > 0 ? '逆時針旋轉 (CCW +)' : curOmega < 0 ? '順時針旋轉 (CW −)' : 'ω = 0（瞬時靜止）' }}
            </text>
          </svg>
        </div>
      </div>
    </section>
  </div>
</template>
