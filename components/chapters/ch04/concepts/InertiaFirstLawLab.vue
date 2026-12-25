<script setup lang="ts">
const emit = defineEmits<{ (e: 'complete'): void }>()

const surface = ref<'ice' | 'floor'>('ice')
const velocity = ref(0)
const pos = ref(12)
const accelCmd = ref<'coast' | 'brake' | 'gas'>('coast')
let rafId: number | null = null
let lastTs = 0

const carAccel = computed(() => {
  if (accelCmd.value === 'brake') return -12
  if (accelCmd.value === 'gas') return 12
  return surface.value === 'ice' ? 0 : -2.5
})

// Pendulum angle in seatbelt mechanism responds opposite to car acceleration
const pendulumDeg = computed(() => {
  if (accelCmd.value === 'brake') return 28
  if (accelCmd.value === 'gas') return -26
  return 0
})

function stopLoop() {
  if (rafId !== null) {
    cancelAnimationFrame(rafId)
    rafId = null
  }
}

function kickPuck() {
  emit('complete')
  pos.value = 12
  velocity.value = 26
  stopLoop()
  lastTs = performance.now()
  const step = (ts: number) => {
    const dt = (ts - lastTs) / 1000
    lastTs = ts
    const drag = surface.value === 'ice' ? 0 : -9
    velocity.value = Math.max(0, velocity.value + drag * dt)
    pos.value = (pos.value + velocity.value * dt * 2.4) % 92
    if (velocity.value <= 0.1 && surface.value === 'floor') {
      velocity.value = 0
      stopLoop()
      return
    }
    rafId = requestAnimationFrame(step)
  }
  rafId = requestAnimationFrame(step)
}

function triggerCmd(cmd: 'coast' | 'brake' | 'gas') {
  accelCmd.value = cmd
  emit('complete')
}

function resetDefaults() {
  stopLoop()
  surface.value = 'ice'
  velocity.value = 0
  pos.value = 12
  accelCmd.value = 'coast'
}

onBeforeUnmount(stopLoop)
</script>

<template>
  <section class="rounded-2xl border border-slate-200 bg-white p-4 sm:p-6 shadow-sm dark:border-slate-800 dark:bg-slate-900 space-y-5">
    <div class="flex flex-col gap-3 sm:flex-row sm:items-center sm:justify-between">
      <div>
        <h2 class="text-lg sm:text-xl font-bold text-slate-900 dark:text-slate-100">
          慣性冰球滑行與汽車安全帶鎖定機構
        </h2>
        <p class="mt-0.5 text-xs sm:text-sm text-slate-600 dark:text-slate-400">
          切換無摩擦冰面與一般地面感受牛頓第一定律，並測試急煞時安全帶擺錘如何靠慣性自動鎖死！
        </p>
      </div>
      <UButton icon="i-lucide-rotate-ccw" variant="soft" color="neutral" size="xs" class="self-start sm:self-auto shrink-0" @click="resetDefaults">
        重設預設值
      </UButton>
    </div>

    <div class="rounded-xl border-l-4 border-indigo-400 bg-indigo-50/60 p-4 text-xs sm:text-sm leading-relaxed text-slate-700 dark:bg-indigo-950/35 dark:text-slate-300">
      <div class="mb-1 text-xs font-bold uppercase tracking-wider text-indigo-800 dark:text-indigo-300">
        背景故事 · 沒有摩擦力的冰球會滑多遠？
      </div>
      若能徹底消除地面摩擦與風阻，冰球只要被輕敲一下，不需要任何持續推力就能<strong>永遠沿直線等速滑行</strong>。汽車安全帶內部也藏了一顆重擺錘：平常等速時垂在下方讓你自由抽拉；一旦車子急煞，擺錘因慣性繼續向前擺動，瞬間卡住棘輪保護你！
    </div>

    <div class="grid grid-cols-1 gap-5 lg:grid-cols-2">
      <!-- Puck simulation -->
      <div class="min-w-0 space-y-3 rounded-xl border border-slate-200 bg-slate-50/50 p-4 dark:border-slate-800 dark:bg-slate-800/40">
        <div class="flex flex-wrap items-center justify-between gap-2">
          <div class="text-xs font-bold text-slate-700 dark:text-slate-200">實驗一：冰球滑行（摩擦開關）</div>
          <div class="flex gap-1.5">
            <UButton size="xs" :color="surface === 'ice' ? 'primary' : 'neutral'" :variant="surface === 'ice' ? 'solid' : 'soft'" @click="surface = 'ice'; emit('complete')">無摩擦冰面</UButton>
            <UButton size="xs" :color="surface === 'floor' ? 'warning' : 'neutral'" :variant="surface === 'floor' ? 'solid' : 'soft'" @click="surface = 'floor'; emit('complete')">粗糙地板</UButton>
          </div>
        </div>
        <svg viewBox="0 0 360 110" class="h-auto w-full max-w-full select-none" role="img" aria-label="冰球慣性滑行軌道">
          <rect x="16" y="72" width="328" height="12" rx="4" :fill="surface === 'ice' ? 'var(--phys-svg-area-sky)' : 'var(--phys-svg-area-amber)'" stroke="var(--phys-svg-axis)" stroke-width="1" />
          <rect :x="20 + pos * 3.1" y="54" width="26" height="16" rx="4" fill="var(--phys-svg-indigo-text)" />
          <text x="180" y="30" text-anchor="middle" font-size="11" font-weight="700" fill="var(--phys-svg-text)">
            當前速度 v = {{ velocity.toFixed(1) }} m/s（{{ surface === 'ice' ? '無阻力，等速永續滑行' : '受摩擦減速至停止' }}）
          </text>
          <text x="180" y="102" text-anchor="middle" font-size="10" fill="var(--phys-svg-muted)">
            {{ surface === 'ice' ? 'ΣF = 0 → a = 0（牛頓第一定律）' : 'ΣF ≠ 0 → 阻力讓速度不斷下降' }}
          </text>
        </svg>
        <UButton size="sm" color="primary" icon="i-lucide-play" @click="kickPuck">擊出冰球（v₀ = 26 m/s）</UButton>
      </div>

      <!-- Seatbelt inertia pendulum -->
      <div class="min-w-0 space-y-3 rounded-xl border border-slate-200 bg-slate-50/50 p-4 dark:border-slate-800 dark:bg-slate-800/40">
        <div class="text-xs font-bold text-slate-700 dark:text-slate-200">實驗二：安全帶慣性擺錘（車行方向 → 右）</div>
        <svg viewBox="0 0 360 110" class="h-auto w-full max-w-full select-none" role="img" aria-label="安全帶慣性鎖定擺錘示意圖">
          <!-- Pivot -->
          <circle cx="180" cy="24" r="4" fill="var(--phys-svg-axis)" />
          <!-- Swinging pendulum -->
          <g :transform="`rotate(${-pendulumDeg} 180 24)`" style="transition: transform 0.35s ease">
            <line x1="180" y1="24" x2="180" y2="70" stroke="var(--phys-svg-indigo-text)" stroke-width="3" />
            <circle cx="180" cy="74" r="10" :fill="accelCmd === 'brake' ? 'var(--phys-svg-rose-text)' : 'var(--phys-svg-indigo-text)'" />
          </g>
          <!-- Ratchet wheel indicator -->
          <circle cx="115" cy="54" r="22" fill="none" :stroke="accelCmd === 'brake' ? 'var(--phys-svg-rose-text)' : 'var(--phys-svg-muted)'" stroke-width="3" stroke-dasharray="6 4" />
          <text x="115" y="58" text-anchor="middle" font-size="10" font-weight="700" :fill="accelCmd === 'brake' ? 'var(--phys-svg-rose-text)' : 'var(--phys-svg-muted)'">
            {{ accelCmd === 'brake' ? '鎖定!' : '自由轉' }}
          </text>
          <text x="180" y="102" text-anchor="middle" font-size="10" fill="var(--phys-svg-text)">
            車體加速度 a = {{ carAccel.toFixed(1) }} m/s²（{{ accelCmd === 'brake' ? '急煞！擺錘因慣性前擺鎖住棘輪' : accelCmd === 'gas' ? '急加速！擺錘相對車廂後仰' : '等速行駛，擺錘垂直下垂' }}）
          </text>
        </svg>
        <div class="flex flex-wrap gap-2">
          <UButton size="xs" :color="accelCmd === 'gas' ? 'success' : 'neutral'" :variant="accelCmd === 'gas' ? 'solid' : 'soft'" @click="triggerCmd('gas')">急加速</UButton>
          <UButton size="xs" :color="accelCmd === 'coast' ? 'primary' : 'neutral'" :variant="accelCmd === 'coast' ? 'solid' : 'soft'" @click="triggerCmd('coast')">等速前進</UButton>
          <UButton size="xs" :color="accelCmd === 'brake' ? 'error' : 'neutral'" :variant="accelCmd === 'brake' ? 'solid' : 'soft'" @click="triggerCmd('brake')">急煞車！</UButton>
        </div>
      </div>
    </div>
  </section>
</template>
