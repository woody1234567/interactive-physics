<script setup lang="ts">
import { computeMaxParticleSpeed, computeStringWaveSpeed } from '~/utils/ch16Phys'

const emit = defineEmits<{ (e: 'complete'): void }>()

const tensionN = ref(226)
const linearDensityGm = ref(0.33) // g/m (0.208 g / 0.628 m ≈ 0.331 g/m)
const amplitudeMm = ref(4.0)
const freqHz = ref(165)

const waveSpeed = computed(() => computeStringWaveSpeed(tensionN.value, linearDensityGm.value * 1e-3))
const maxParticleSpeed = computed(() => computeMaxParticleSpeed(amplitudeMm.value * 1e-3, freqHz.value))
const wavelengthM = computed(() => waveSpeed.value / freqHz.value)

function applyGuitarString(label: 'highE' | 'lowE') {
  if (label === 'highE') {
    tensionN.value = 226
    linearDensityGm.value = 0.33
    freqHz.value = 330
  } else {
    tensionN.value = 226
    linearDensityGm.value = 5.29
    freqHz.value = 165
  }
  emit('complete')
}

function resetDefaults() {
  tensionN.value = 226
  linearDensityGm.value = 0.33
  amplitudeMm.value = 4.0
  freqHz.value = 165
}

// Animated string wave preview
const phase = ref(0)
const isPlaying = ref(true)
let rafId: number | null = null
let lastTs = 0

function tick(ts: number) {
  if (!lastTs) lastTs = ts
  const dt = Math.min(0.05, (ts - lastTs) / 1000)
  lastTs = ts
  if (isPlaying.value) {
    // Visual speed proportional to sqrt(v_wave)
    phase.value += dt * (waveSpeed.value / 180) * 3.0
  }
  rafId = requestAnimationFrame(tick)
}

onMounted(() => {
  rafId = requestAnimationFrame(tick)
})
onBeforeUnmount(() => {
  if (rafId !== null) cancelAnimationFrame(rafId)
})

const wavePoints = computed(() => {
  const ampPx = Math.min(34, 8 + amplitudeMm.value * 2.5)
  const k = Math.max(0.015, Math.min(0.08, (2 * Math.PI * 165) / (waveSpeed.value * 3.5)))
  const pts: string[] = []
  for (let i = 0; i <= 100; i++) {
    const x = 35 + i * 3.7
    const y = 100 - ampPx * Math.sin(k * (x - 35) - phase.value)
    pts.push(`${x.toFixed(1)},${y.toFixed(1)}`)
  }
  return pts.join(' ')
})

const markerY = computed(() => {
  const ampPx = Math.min(34, 8 + amplitudeMm.value * 2.5)
  const k = Math.max(0.015, Math.min(0.08, (2 * Math.PI * 165) / (waveSpeed.value * 3.5)))
  return 100 - ampPx * Math.sin(k * (205 - 35) - phase.value)
})

const markerVyRatio = computed(() => {
  const k = Math.max(0.015, Math.min(0.08, (2 * Math.PI * 165) / (waveSpeed.value * 3.5)))
  return Math.cos(k * (205 - 35) - phase.value)
})

// Visual stroke width scaled with linear density
const stringStrokeW = computed(() => Math.min(6, 1.5 + linearDensityGm.value * 0.7))
</script>

<template>
  <div class="space-y-6">
    <section class="rounded-2xl border border-slate-200 bg-white p-4 sm:p-6 shadow-sm dark:border-slate-800 dark:bg-slate-900 space-y-5">
      <div class="flex flex-col gap-3 sm:flex-row sm:items-center sm:justify-between">
        <div>
          <h2 class="text-lg sm:text-xl font-bold text-slate-900 dark:text-slate-100">
            弦波波速室：張力、粗細與「波速 ≠ 質點速度」
          </h2>
          <p class="mt-0.5 text-xs sm:text-sm text-slate-600 dark:text-slate-400">
            調整張力 F 與線密度 μ，觀察橫波傳播快慢如何與弦上紅點的簡諧振動速率脫鉤。
          </p>
        </div>
        <div class="flex flex-wrap gap-2 self-start sm:self-auto shrink-0">
          <UButton size="xs" variant="soft" color="primary" :icon="isPlaying ? 'i-lucide-pause' : 'i-lucide-play'" @click="isPlaying = !isPlaying; emit('complete')">
            {{ isPlaying ? '暫停' : '播放' }}
          </UButton>
          <UButton icon="i-lucide-rotate-ccw" variant="soft" color="neutral" size="xs" @click="resetDefaults">
            重設預設值
          </UButton>
        </div>
      </div>

      <div class="rounded-xl border-l-4 border-amber-400 bg-amber-50/60 dark:bg-amber-950/30 p-4 text-xs sm:text-sm leading-relaxed text-slate-700 dark:text-slate-300">
        <div class="text-xs font-bold uppercase tracking-wider text-amber-800 dark:text-amber-300 mb-1">
          背景故事 · 電吉他高低音 E 弦的秘密
        </div>
        同樣承受 226 N 的強大張力，電吉他最細的高音 E 弦波速可高達 826 m/s（將近音速的 2.4 倍！），而最粗的低音 E 弦卻只有 207 m/s。原因很直覺：<strong>張力 F</strong> 越大，鄰居拉起下一段弦的力越強；<strong>線密度 μ = m/L</strong> 越小，慣性越小、加速越快。因此波速由介質決定：<strong>v_wave = √(F/μ)</strong>！
      </div>

      <div class="flex flex-wrap gap-2">
        <UButton size="xs" variant="outline" color="primary" @click="applyGuitarString('highE')">
          電吉他高音 E 弦（細：0.33 g/m）
        </UButton>
        <UButton size="xs" variant="outline" color="warning" @click="applyGuitarString('lowE')">
          電吉他低音 E 弦（粗：5.29 g/m）
        </UButton>
      </div>

      <div class="grid grid-cols-1 lg:grid-cols-12 gap-4 lg:gap-6">
        <div class="lg:col-span-7 min-w-0 rounded-xl border border-slate-200 dark:border-slate-800 bg-slate-50/50 dark:bg-slate-800/40 p-3 sm:p-4">
          <svg viewBox="0 0 440 190" class="w-full h-auto max-w-full select-none" aria-label="弦波波速與質點速度模擬圖">
            <defs>
              <marker id="ch16-vwave" viewBox="0 0 10 10" refX="8" refY="5" markerWidth="6" markerHeight="6" orient="auto-start-reverse">
                <path d="M 0 1 L 10 5 L 0 9 z" class="fill-indigo-600 dark:fill-indigo-400" />
              </marker>
              <marker id="ch16-vpart" viewBox="0 0 10 10" refX="8" refY="5" markerWidth="6" markerHeight="6" orient="auto-start-reverse">
                <path d="M 0 1 L 10 5 L 0 9 z" class="fill-rose-500" />
              </marker>
            </defs>
            <line x1="30" y1="100" x2="412" y2="100" stroke="var(--phys-svg-grid)" stroke-dasharray="4,4" stroke-width="1.5" />
            <line x1="150" y1="26" x2="290" y2="26" stroke-width="2" class="stroke-indigo-600 dark:stroke-indigo-400" marker-end="url(#ch16-vwave)" />
            <text x="220" y="18" text-anchor="middle" class="text-[11px] font-semibold fill-indigo-700 dark:fill-indigo-300">
              波速 v_wave = {{ waveSpeed.toFixed(0) }} m/s（定值，由 F 與 μ 決定）
            </text>
            <polyline :points="wavePoints" fill="none" :stroke-width="stringStrokeW" class="stroke-indigo-600 dark:stroke-indigo-400" stroke-linecap="round" />
            <!-- Particle velocity arrow -->
            <line
              x1="205"
              :y1="markerY"
              x2="205"
              :y2="markerY - markerVyRatio * 34"
              stroke-width="2.5"
              class="stroke-rose-500"
              marker-end="url(#ch16-vpart)"
            />
            <circle cx="205" :cy="markerY" r="6" class="fill-rose-500 stroke-white dark:stroke-slate-900" stroke-width="2" />
            <text x="220" y="170" text-anchor="middle" class="text-[11px] font-semibold fill-rose-600 dark:fill-rose-400">
              質點瞬時速度 v_particle 隨時間做簡諧變化（最大 {{ maxParticleSpeed.toFixed(2) }} m/s）
            </text>
          </svg>
        </div>

        <div class="lg:col-span-5 min-w-0 space-y-3">
          <div class="grid grid-cols-2 gap-3">
            <div class="rounded-xl border border-indigo-200 dark:border-indigo-800/70 bg-indigo-50/70 dark:bg-indigo-950/35 p-3">
              <div class="text-[11px] text-indigo-700 dark:text-indigo-300">波速 v_wave</div>
              <div class="text-xl font-extrabold text-indigo-800 dark:text-indigo-200">{{ waveSpeed.toFixed(0) }} m/s</div>
            </div>
            <div class="rounded-xl border border-rose-200 dark:border-rose-800/70 bg-rose-50/70 dark:bg-rose-950/35 p-3">
              <div class="text-[11px] text-rose-700 dark:text-rose-300">質點最大速率 v_max</div>
              <div class="text-xl font-extrabold text-rose-700 dark:text-rose-300">{{ maxParticleSpeed.toFixed(2) }} m/s</div>
            </div>
          </div>

          <div class="rounded-xl border border-slate-200 dark:border-slate-700 bg-white dark:bg-slate-900 p-4 space-y-3">
            <div>
              <div class="flex justify-between text-xs font-medium text-slate-700 dark:text-slate-300 mb-1">
                <span>弦張力 F</span>
                <span class="font-bold text-indigo-600 dark:text-indigo-400">{{ tensionN }} N</span>
              </div>
              <USlider v-model="tensionN" :min="50" :max="400" :step="2" color="primary" @update:model-value="emit('complete')" />
            </div>
            <div>
              <div class="flex justify-between text-xs font-medium text-slate-700 dark:text-slate-300 mb-1">
                <span>線密度 μ（m/L）</span>
                <span class="font-bold text-amber-600 dark:text-amber-400">{{ linearDensityGm.toFixed(2) }} g/m</span>
              </div>
              <USlider v-model="linearDensityGm" :min="0.2" :max="6.0" :step="0.05" color="warning" @update:model-value="emit('complete')" />
            </div>
            <div>
              <div class="flex justify-between text-xs font-medium text-slate-700 dark:text-slate-300 mb-1">
                <span>振源振幅 A（只影響質點速率）</span>
                <span class="font-bold text-rose-600 dark:text-rose-400">{{ amplitudeMm.toFixed(1) }} mm</span>
              </div>
              <USlider v-model="amplitudeMm" :min="1.0" :max="12.0" :step="0.5" color="error" @update:model-value="emit('complete')" />
            </div>
            <div>
              <div class="flex justify-between text-xs font-medium text-slate-700 dark:text-slate-300 mb-1">
                <span>振源頻率 f（決定波長 λ = {{ wavelengthM.toFixed(2) }} m）</span>
                <span class="font-bold text-emerald-600 dark:text-emerald-400">{{ freqHz }} Hz</span>
              </div>
              <USlider v-model="freqHz" :min="60" :max="440" :step="5" color="success" @update:model-value="emit('complete')" />
            </div>
          </div>
        </div>
      </div>
    </section>
  </div>
</template>
