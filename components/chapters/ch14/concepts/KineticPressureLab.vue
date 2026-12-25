<script setup lang="ts">
import { avgTranslationalKE, formatSci, meanSquaredSpeed, squaredMeanSpeed, BOLTZMANN_K as CH14_KB } from '~/utils/ch14Phys'

const kBoltzmannText = CH14_KB.toExponential(2)

const emit = defineEmits<{ (e: 'complete'): void }>()

const tempK = ref(300)
const countN = ref(16)
const running = ref(true)

interface Particle {
  x: number
  y: number
  vx: number
  vy: number
}

const particles = ref<Particle[]>([])

function initParticles() {
  const arr: Particle[] = []
  for (let i = 0; i < 30; i++) {
    const angle = (i * 2.39996) % (Math.PI * 2)
    arr.push({
      x: 70 + ((i * 53) % 260),
      y: 44 + ((i * 37) % 128),
      vx: Math.cos(angle) * (0.7 + (i % 4) * 0.25),
      vy: Math.sin(angle) * (0.7 + (i % 4) * 0.25)
    })
  }
  particles.value = arr
}
initParticles()

let rafId = 0
let lastTs = 0
function tick(ts: number) {
  if (!lastTs) lastTs = ts
  const dt = Math.min(0.05, (ts - lastTs) / 1000)
  lastTs = ts
  if (running.value) {
    const speedScale = Math.sqrt(tempK.value / 300) * 95
    for (const p of particles.value) {
      p.x += p.vx * speedScale * dt
      p.y += p.vy * speedScale * dt
      if (p.x < 56) {
        p.x = 56
        p.vx = Math.abs(p.vx)
      } else if (p.x > 344) {
        p.x = 344
        p.vx = -Math.abs(p.vx)
      }
      if (p.y < 32) {
        p.y = 32
        p.vy = Math.abs(p.vy)
      } else if (p.y > 176) {
        p.y = 176
        p.vy = -Math.abs(p.vy)
      }
    }
  }
  rafId = requestAnimationFrame(tick)
}

onMounted(() => {
  rafId = requestAnimationFrame(tick)
})
onBeforeUnmount(() => {
  if (rafId) cancelAnimationFrame(rafId)
})

const keAvg = computed(() => avgTranslationalKE(tempK.value))
const sampleMs = meanSquaredSpeed([3, 7, 9])
const sampleSm = squaredMeanSpeed([3, 7, 9])

function resetDefaults() {
  tempK.value = 300
  countN.value = 16
  running.value = true
  emit('complete')
}
</script>

<template>
  <section class="rounded-2xl border border-slate-200 bg-white p-4 sm:p-6 shadow-sm dark:border-slate-800 dark:bg-slate-900 space-y-5">
    <div class="flex flex-col gap-3 sm:flex-row sm:items-center sm:justify-between">
      <div>
        <h2 class="text-lg sm:text-xl font-bold text-slate-900 dark:text-slate-100">
          彈性碰撞粒子箱：壓力與溫度的微觀起源
        </h2>
        <p class="mt-0.5 text-xs sm:text-sm text-slate-600 dark:text-slate-400">
          觀察大量分子彈性撞擊壁面產生穩定壓力，驗證 KE_avg = (3/2)kT 與溫度統計本質。
        </p>
      </div>
      <div class="flex flex-wrap gap-2 self-start sm:self-auto shrink-0">
        <UButton size="xs" color="primary" variant="soft" :icon="running ? 'i-lucide-pause' : 'i-lucide-play'" @click="running = !running; emit('complete')">
          {{ running ? '暫停' : '播放' }}
        </UButton>
        <UButton icon="i-lucide-rotate-ccw" variant="soft" color="neutral" size="xs" @click="resetDefaults">
          重設預設值
        </UButton>
      </div>
    </div>

    <div class="rounded-xl border-l-4 border-amber-400 bg-amber-50/60 p-4 text-xs sm:text-sm leading-relaxed text-slate-700 dark:bg-amber-950/30 dark:text-slate-300">
      <div class="mb-1 text-xs font-bold uppercase tracking-wider text-amber-800 dark:text-amber-300">
        背景故事 · 單獨一顆分子有溫度嗎？
      </div>
      沒有！溫度反映的是<strong>大量粒子熱平衡後的平均移動動能</strong>。每當粒子以速度 v 彈性撞上右牆並反彈，壁面就會承受 2mv 的動量衝量；億萬次撞擊匯聚起來，就成為我們量測到的穩定氣體壓力：<strong>PV = (2/3)N(½mv_rms²)</strong>。
    </div>

    <div class="grid grid-cols-1 gap-5 lg:grid-cols-12">
      <div class="min-w-0 lg:col-span-7 rounded-xl border border-slate-200 bg-slate-50/50 p-3 sm:p-4 dark:border-slate-800 dark:bg-slate-800/40">
        <svg viewBox="0 0 400 205" class="h-auto w-full max-w-full select-none" role="img" aria-label="彈性碰撞氣體粒子箱動畫">
          <rect x="48" y="24" width="304" height="160" rx="8" fill="var(--phys-svg-surface)" stroke="var(--phys-svg-axis)" stroke-width="2.5" />
          <circle
            v-for="(p, idx) in particles.slice(0, countN)"
            :key="idx"
            :cx="p.x"
            :cy="p.y"
            r="5"
            fill="var(--phys-svg-indigo-text)"
            opacity="0.88"
          />
          <text x="200" y="199" text-anchor="middle" font-size="11" font-weight="700" fill="var(--phys-svg-amber-text)">
            粒子數 N = {{ countN }} · T = {{ tempK }} K · KE_avg = {{ formatSci(keAvg, 2) }} J
          </text>
        </svg>
      </div>

      <div class="min-w-0 lg:col-span-5 flex flex-col justify-center gap-4">
        <label class="block space-y-1">
          <div class="flex justify-between text-xs sm:text-sm">
            <span class="font-semibold text-amber-700 dark:text-amber-300">溫度 T</span>
            <span class="font-mono">{{ tempK }} K</span>
          </div>
          <USlider v-model="tempK" :min="100" :max="900" :step="20" color="warning" @update:model-value="emit('complete')" />
        </label>
        <label class="block space-y-1">
          <div class="flex justify-between text-xs sm:text-sm">
            <span class="font-semibold text-indigo-700 dark:text-indigo-300">顯示粒子數 N</span>
            <span class="font-mono">{{ countN }} 顆</span>
          </div>
          <USlider v-model="countN" :min="4" :max="30" :step="2" color="primary" @update:model-value="emit('complete')" />
        </label>
        <div class="rounded-xl bg-slate-50 p-3 border border-slate-200 dark:bg-slate-800/60 dark:border-slate-700 text-xs leading-relaxed">
          <div>數學提醒：對於速率 {3, 7, 9} m/s</div>
          <div class="font-mono mt-1">v²̄ = {{ sampleMs.toFixed(1) }} &gt; (v̄)² = {{ sampleSm.toFixed(1) }}</div>
          <div class="text-slate-500 mt-1">k = {{ kBoltzmannText }} J/K</div>
        </div>
      </div>
    </div>
  </section>
</template>
