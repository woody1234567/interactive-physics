<script setup lang="ts">
import { G_EARTH, angledProjectileMetrics, formatVal, projectileStateAtTime } from '~/utils/ch03Phys'

const emit = defineEmits<{ (e: 'complete'): void }>()

const v0 = ref(20)
const angleDeg = ref(35)
const cliffH = ref(30)
const t = ref(0)
const isPlaying = ref(false)
let rafId: number | null = null
let lastTs = 0

const upThrow = computed(() => angledProjectileMetrics(v0.value, angleDeg.value, G_EARTH, cliffH.value))
const downThrow = computed(() => angledProjectileMetrics(v0.value, -angleDeg.value, G_EARTH, cliffH.value))

const pUp = computed(() => projectileStateAtTime(v0.value, angleDeg.value, Math.min(t.value, upThrow.value.flightTime), G_EARTH, cliffH.value))
const pDown = computed(() => projectileStateAtTime(v0.value, -angleDeg.value, Math.min(t.value, downThrow.value.flightTime), G_EARTH, cliffH.value))

const maxX = computed(() => Math.max(40, upThrow.value.range, downThrow.value.range) * 1.1)
const maxY = computed(() => Math.max(45, upThrow.value.maxHeight) * 1.15)
function sx(x: number): number {
  return 54 + (x / maxX.value) * 335
}
function sy(y: number): number {
  return 184 - (Math.max(0, y) / maxY.value) * 150
}

function pathFor(ang: number): string {
  const m = angledProjectileMetrics(v0.value, ang, G_EARTH, cliffH.value)
  const pts: string[] = []
  for (let i = 0; i <= 40; i++) {
    const ti = (m.flightTime * i) / 40
    const p = projectileStateAtTime(v0.value, ang, ti, G_EARTH, cliffH.value)
    pts.push(`${i === 0 ? 'M' : 'L'} ${sx(p.x).toFixed(1)} ${sy(p.y).toFixed(1)}`)
  }
  return pts.join(' ')
}

function stopAnim() {
  isPlaying.value = false
  if (rafId !== null) {
    cancelAnimationFrame(rafId)
    rafId = null
  }
}

function togglePlay() {
  emit('complete')
  if (isPlaying.value) {
    stopAnim()
    return
  }
  if (t.value >= upThrow.value.flightTime) t.value = 0
  isPlaying.value = true
  lastTs = performance.now()
  const step = (ts: number) => {
    const dt = (ts - lastTs) / 1000
    lastTs = ts
    t.value = Math.min(upThrow.value.flightTime, t.value + dt * 1.4)
    if (t.value >= upThrow.value.flightTime) {
      stopAnim()
      return
    }
    rafId = requestAnimationFrame(step)
  }
  rafId = requestAnimationFrame(step)
}

function resetDefaults() {
  stopAnim()
  v0.value = 20
  angleDeg.value = 35
  cliffH.value = 30
  t.value = 0
}

onBeforeUnmount(stopAnim)
</script>

<template>
  <section class="rounded-2xl border border-slate-200 bg-white p-4 sm:p-6 shadow-sm dark:border-slate-800 dark:bg-slate-900 space-y-5">
    <div class="flex flex-col gap-3 sm:flex-row sm:items-center sm:justify-between">
      <div>
        <h2 class="text-lg sm:text-xl font-bold text-slate-900 dark:text-slate-100">
          懸崖斜上拋 vs. 斜下拋：速率對稱性驗證
        </h2>
        <p class="mt-0.5 text-xs sm:text-sm text-slate-600 dark:text-slate-400">
          兩顆石頭用相同初速率與對稱角度 (±θ) 拋出，比對它們落水瞬間的速率與滯空時間。
        </p>
      </div>
      <UButton icon="i-lucide-rotate-ccw" variant="soft" color="neutral" size="xs" class="self-start sm:self-auto shrink-0" @click="resetDefaults">
        重設預設值
      </UButton>
    </div>

    <div class="rounded-xl border-l-4 border-amber-400 bg-amber-50/60 p-4 text-xs sm:text-sm leading-relaxed text-slate-700 dark:bg-amber-950/30 dark:text-slate-300">
      <div class="mb-1 text-xs font-bold uppercase tracking-wider text-amber-800 dark:text-amber-300">
        背景故事 · 往上丟飛得更高，落水時會不會比較快？
      </div>
      很多人直覺猜「斜上拋爬得高，砸水面一定更痛」或「斜下拋一開始就往下，應該更快」。其實，斜上拋那顆升上去再落回懸崖高度時，速度剛好就等於斜下拋的初速度（速率 v₀、斜向下 θ）！因此忽略阻力時，兩顆石頭<strong>落水速率完全一樣</strong>。
    </div>

    <div class="grid grid-cols-1 gap-5 lg:grid-cols-12">
      <div class="min-w-0 lg:col-span-7 space-y-3">
        <div class="rounded-xl border border-slate-200 bg-slate-50/50 p-3 sm:p-4 dark:border-slate-800 dark:bg-slate-800/40">
          <svg viewBox="0 0 420 212" class="h-auto w-full max-w-full select-none" role="img" aria-label="懸崖斜上拋與斜下拋對稱性對照圖">
            <!-- Cliff -->
            <rect x="20" :y="sy(cliffH)" width="34" :height="184 - sy(cliffH)" fill="var(--phys-svg-grid)" />
            <!-- Water level -->
            <line x1="20" y1="184" x2="400" y2="184" stroke="var(--phys-svg-sky-text)" stroke-width="2.5" />
            <!-- Reference cliff height dashed -->
            <line x1="54" :y1="sy(cliffH)" x2="380" :y2="sy(cliffH)" stroke="var(--phys-svg-grid)" stroke-dasharray="4 3" stroke-width="1.2" />

            <!-- Paths -->
            <path :d="pathFor(angleDeg)" fill="none" stroke="var(--phys-svg-indigo-text)" stroke-width="2.5" />
            <path :d="pathFor(-angleDeg)" fill="none" stroke="var(--phys-svg-rose-text)" stroke-width="2.5" stroke-dasharray="5 3" />

            <!-- Stones -->
            <circle :cx="sx(pUp.x)" :cy="sy(pUp.y)" r="6" fill="var(--phys-svg-indigo-text)" stroke="var(--phys-svg-point-stroke)" stroke-width="1.8" />
            <circle :cx="sx(pDown.x)" :cy="sy(pDown.y)" r="6" fill="var(--phys-svg-rose-text)" stroke="var(--phys-svg-point-stroke)" stroke-width="1.8" />

            <text x="210" y="203" text-anchor="middle" font-size="10" fill="var(--phys-svg-muted)">
              藍：斜上拋 (+{{ angleDeg }}°) ｜ 紅虛線：斜下拋 (−{{ angleDeg }}°) ｜ t = {{ t.toFixed(2) }} s
            </text>
          </svg>
        </div>
        <div class="flex flex-wrap gap-2">
          <UButton size="sm" color="primary" :icon="isPlaying ? 'i-lucide-pause' : 'i-lucide-play'" @click="togglePlay">
            {{ isPlaying ? '暫停' : '同時拋出比較' }}
          </UButton>
          <UButton size="sm" variant="soft" color="neutral" @click="stopAnim(); t = 0">重來</UButton>
        </div>
      </div>

      <div class="min-w-0 lg:col-span-5 space-y-4">
        <label class="block space-y-1">
          <div class="flex justify-between text-xs sm:text-sm"><span class="font-semibold text-indigo-700 dark:text-indigo-300">初速率 v₀</span><span class="font-mono">{{ v0 }} m/s</span></div>
          <USlider v-model="v0" :min="10" :max="30" :step="1" color="primary" @update:model-value="stopAnim(); t = 0; emit('complete')" />
        </label>
        <label class="block space-y-1">
          <div class="flex justify-between text-xs sm:text-sm"><span class="font-semibold text-amber-700 dark:text-amber-300">仰／俯角 |θ|</span><span class="font-mono">{{ angleDeg }}°</span></div>
          <USlider v-model="angleDeg" :min="10" :max="60" :step="1" color="warning" @update:model-value="stopAnim(); t = 0; emit('complete')" />
        </label>
        <label class="block space-y-1">
          <div class="flex justify-between text-xs sm:text-sm"><span class="font-semibold text-slate-700 dark:text-slate-200">懸崖高度 H</span><span class="font-mono">{{ cliffH }} m</span></div>
          <USlider v-model="cliffH" :min="10" :max="60" :step="5" color="primary" @update:model-value="stopAnim(); t = 0; emit('complete')" />
        </label>

        <div class="grid grid-cols-2 gap-3">
          <div class="rounded-xl border border-indigo-200 bg-indigo-50/70 p-3 dark:border-indigo-900/60 dark:bg-indigo-950/35">
            <div class="text-xs text-indigo-700 dark:text-indigo-300">斜上拋落水速率</div>
            <div class="mt-1 font-mono text-base font-bold text-indigo-900 dark:text-indigo-100">{{ formatVal(upThrow.impactSpeed, 2) }} m/s</div>
            <div class="text-xs text-slate-500 dark:text-slate-400">滯空 {{ formatVal(upThrow.flightTime, 2) }} s</div>
          </div>
          <div class="rounded-xl border border-rose-200 bg-rose-50/70 p-3 dark:border-rose-900/60 dark:bg-rose-950/30">
            <div class="text-xs text-rose-700 dark:text-rose-300">斜下拋落水速率</div>
            <div class="mt-1 font-mono text-base font-bold text-rose-900 dark:text-rose-100">{{ formatVal(downThrow.impactSpeed, 2) }} m/s</div>
            <div class="text-xs text-slate-500 dark:text-slate-400">滯空 {{ formatVal(downThrow.flightTime, 2) }} s</div>
          </div>
        </div>
      </div>
    </div>
  </section>
</template>
