<script setup lang="ts">
import { centripetalAcceleration, fmtCirc } from '~/utils/ch05Phys'

const emit = defineEmits<{ (e: 'complete'): void }>()

const speed = ref(34)
const radius = ref(24)
const released = ref(false)
const angle = ref(-Math.PI / 2)
const pos = ref({ x: 190, y: 46 })
let rafId: number | null = null
let lastTs = 0
let vxRel = 1
let vyRel = 0

const acInfo = computed(() => centripetalAcceleration(speed.value, radius.value))

const cx = 190
const cy = 112
const rSvg = 68

function stopLoop() {
  if (rafId !== null) {
    cancelAnimationFrame(rafId)
    rafId = null
  }
}

function startLoop() {
  stopLoop()
  lastTs = performance.now()
  const step = (ts: number) => {
    const dt = (ts - lastTs) / 1000
    lastTs = ts
    if (!released.value) {
      angle.value += 1.6 * dt
      pos.value = { x: cx + rSvg * Math.cos(angle.value), y: cy + rSvg * Math.sin(angle.value) }
    } else {
      pos.value = { x: pos.value.x + vxRel * 110 * dt, y: pos.value.y + vyRel * 110 * dt }
      if (pos.value.x < 10 || pos.value.x > 370 || pos.value.y < 10 || pos.value.y > 210) {
        cutAndReset(false)
      }
    }
    rafId = requestAnimationFrame(step)
  }
  rafId = requestAnimationFrame(step)
}

function cutLine() {
  emit('complete')
  vxRel = -Math.sin(angle.value)
  vyRel = Math.cos(angle.value)
  released.value = true
}

function cutAndReset(emitFlag = true) {
  released.value = false
  angle.value = -Math.PI / 2
  pos.value = { x: cx, y: cy - rSvg }
  if (emitFlag) emit('complete')
}

function resetDefaults() {
  speed.value = 34
  radius.value = 24
  cutAndReset(false)
}

onMounted(startLoop)
onBeforeUnmount(stopLoop)
</script>

<template>
  <section class="rounded-2xl border border-slate-200 bg-white p-4 sm:p-6 shadow-sm dark:border-slate-800 dark:bg-slate-900 space-y-5">
    <div class="flex flex-col gap-3 sm:flex-row sm:items-center sm:justify-between">
      <div>
        <h2 class="text-lg sm:text-xl font-bold text-slate-900 dark:text-slate-100">
          向心加速度 a_c = v²/r 與「剪斷牽線」飛出模擬
        </h2>
        <p class="mt-0.5 text-xs sm:text-sm text-slate-600 dark:text-slate-400">
          點擊「剪斷牽線」驗證物體會沿著切線飛出，並調整半徑 r 比較急彎與緩彎的 g 值衝擊。
        </p>
      </div>
      <UButton icon="i-lucide-rotate-ccw" variant="soft" color="neutral" size="xs" class="self-start sm:self-auto shrink-0" @click="resetDefaults">
        重設預設值
      </UButton>
    </div>

    <div class="rounded-xl border-l-4 border-indigo-400 bg-indigo-50/60 p-4 text-xs sm:text-sm leading-relaxed text-slate-700 dark:bg-indigo-950/35 dark:text-slate-300">
      <div class="mb-1 text-xs font-bold uppercase tracking-wider text-indigo-800 dark:text-indigo-300">
        背景故事 · 牽線一斷，模型飛機會往外飛還是沿切線直飛？
      </div>
      維持圓周運動全靠指向圓心的<strong>向心加速度 a_c = v²/r</strong>。一旦牽線突然剪斷，向心力消失，物體既不會繼續轉彎也不會垂直往外飛，而是忠實遵循牛頓第一定律，沿著<strong>切線方向筆直飛出</strong>！
    </div>

    <div class="grid grid-cols-1 gap-5 lg:grid-cols-12">
      <div class="min-w-0 lg:col-span-7 space-y-3">
        <div class="rounded-xl border border-slate-200 bg-slate-50/50 p-3 sm:p-4 dark:border-slate-800 dark:bg-slate-800/40">
          <svg viewBox="0 0 380 220" class="h-auto w-full max-w-full select-none" role="img" aria-label="向心加速度與剪斷牽線飛出模擬">
            <defs>
              <marker id="ch05-c2-ac" viewBox="0 0 10 10" refX="8" refY="5" markerWidth="6" markerHeight="6" orient="auto">
                <path d="M 0 1 L 10 5 L 0 9 z" fill="var(--phys-svg-rose-text)" />
              </marker>
            </defs>
            <circle :cx="cx" :cy="cy" :r="rSvg" fill="none" stroke="var(--phys-svg-grid)" stroke-width="2" stroke-dasharray="5 4" />
            <circle :cx="cx" :cy="cy" r="4" fill="var(--phys-svg-axis)" />
            <line v-if="!released" :x1="pos.x" :y1="pos.y" :x2="cx" :y2="cy" stroke="var(--phys-svg-rose-text)" stroke-width="2.5" marker-end="url(#ch05-c2-ac)" />
            <circle :cx="pos.x" :cy="pos.y" r="7.5" :fill="released ? 'var(--phys-svg-amber-text)' : 'var(--phys-svg-indigo-text)'" stroke="var(--phys-svg-point-stroke)" stroke-width="2" />
            <text x="190" y="208" text-anchor="middle" font-size="11" font-weight="700" :fill="released ? 'var(--phys-svg-amber-text)' : 'var(--phys-svg-rose-text)'">
              {{ released ? '牽線已斷：沿切線等速直線飛出！' : '紅箭頭：向心加速度 a⃗_c 永遠指向圓心' }}
            </text>
          </svg>
        </div>
        <div class="flex flex-wrap gap-2">
          <UButton size="sm" color="error" icon="i-lucide-scissors" :disabled="released" @click="cutLine">剪斷牽線！</UButton>
          <UButton size="sm" variant="soft" color="neutral" @click="cutAndReset()">重新綁回軌道</UButton>
        </div>
      </div>

      <div class="min-w-0 lg:col-span-5 space-y-4">
        <label class="block space-y-1">
          <div class="flex justify-between text-xs"><span class="font-semibold text-indigo-700 dark:text-indigo-300">過彎速率 v</span><span class="font-mono">{{ speed }} m/s</span></div>
          <USlider v-model="speed" :min="10" :max="50" :step="1" color="primary" @update:model-value="emit('complete')" />
        </label>
        <label class="block space-y-1">
          <div class="flex justify-between text-xs"><span class="font-semibold text-rose-700 dark:text-rose-300">彎道半徑 r</span><span class="font-mono">{{ radius }} m</span></div>
          <USlider v-model="radius" :min="12" :max="80" :step="1" color="error" @update:model-value="emit('complete')" />
        </label>
        <div class="grid grid-cols-2 gap-3">
          <div class="rounded-xl border border-rose-200 bg-rose-50/70 p-3 dark:border-rose-900/60 dark:bg-rose-950/30">
            <div class="text-xs text-rose-700 dark:text-rose-300">向心加速度 a_c</div>
            <div class="mt-0.5 font-mono text-base font-bold text-rose-900 dark:text-rose-100">{{ fmtCirc(acInfo.ac, 1) }} m/s²</div>
          </div>
          <div class="rounded-xl border border-amber-200 bg-amber-50/70 p-3 dark:border-amber-900/60 dark:bg-amber-950/30">
            <div class="text-xs text-amber-800 dark:text-amber-300">相當於幾倍 g</div>
            <div class="mt-0.5 font-mono text-base font-bold text-amber-900 dark:text-amber-100">{{ fmtCirc(acInfo.acInG, 1) }} g</div>
          </div>
        </div>
      </div>
    </div>
  </section>
</template>
