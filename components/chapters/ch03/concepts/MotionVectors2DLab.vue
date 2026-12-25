<script setup lang="ts">
import { formatVal, vec2AngleDeg, vec2Mag, vec2Subtract } from '~/utils/ch03Phys'

const emit = defineEmits<{ (e: 'complete'): void }>()

const tProgress = ref(0.7)

// Smooth curved racetrack path parameterized by s in [0, 1]
function trackPoint(s: number): { x: number; y: number } {
  const angle = Math.PI * (0.9 - 0.85 * s)
  return {
    x: 205 + 150 * Math.cos(angle),
    y: 175 - 125 * Math.sin(angle)
  }
}

const r0 = computed(() => trackPoint(0.2))
const r = computed(() => trackPoint(tProgress.value))
const deltaR = computed(() => vec2Subtract(r.value, r0.value))

// Numerical tangent velocity vector at s = tProgress
const tangentVel = computed(() => {
  const ds = 0.005
  const p1 = trackPoint(Math.max(0, tProgress.value - ds))
  const p2 = trackPoint(Math.min(1, tProgress.value + ds))
  const dx = p2.x - p1.x
  const dy = -(p2.y - p1.y) // math +y up
  const len = Math.max(1e-6, Math.hypot(dx, dy))
  const speed = 42
  return {
    vx: (dx / len) * speed,
    vy: (dy / len) * speed
  }
})

const curvePath = computed(() => {
  const pts: string[] = []
  for (let i = 0; i <= 50; i++) {
    const p = trackPoint(i / 50)
    pts.push(`${i === 0 ? 'M' : 'L'} ${p.x.toFixed(1)} ${p.y.toFixed(1)}`)
  }
  return pts.join(' ')
})

const origin = { x: 48, y: 185 }

function resetDefaults() {
  tProgress.value = 0.7
}
</script>

<template>
  <section class="rounded-2xl border border-slate-200 bg-white p-4 sm:p-6 shadow-sm dark:border-slate-800 dark:bg-slate-900 space-y-5">
    <div class="flex flex-col gap-3 sm:flex-row sm:items-center sm:justify-between">
      <div>
        <h2 class="text-lg sm:text-xl font-bold text-slate-900 dark:text-slate-100">
          平面彎道上的位置、位移 Δr⃗ 與切線速度 v⃗
        </h2>
        <p class="mt-0.5 text-xs sm:text-sm text-slate-600 dark:text-slate-400">
          沿著彎道移動賽車位置，觀察位移箭頭 Δr⃗ 永遠連接起末兩點，而瞬時速度 v⃗ 恆沿切線方向！
        </p>
      </div>
      <UButton icon="i-lucide-rotate-ccw" variant="soft" color="neutral" size="xs" class="self-start sm:self-auto shrink-0" @click="resetDefaults">
        重設預設值
      </UButton>
    </div>

    <div class="rounded-xl border-l-4 border-indigo-400 bg-indigo-50/60 p-4 text-xs sm:text-sm leading-relaxed text-slate-700 dark:bg-indigo-950/35 dark:text-slate-300">
      <div class="mb-1 text-xs font-bold uppercase tracking-wider text-indigo-800 dark:text-indigo-300">
        背景故事 · 賽車過彎時，方向不再只是「＋」或「−」
      </div>
      在平面賽道上，一輛賽車的位置需要用原點出發的<strong>位置向量 r⃗</strong>來標定；從 t₀ 到 t 的直線變化就是<strong>位移 Δr⃗ = r⃗ − r₀⃗</strong>。當觀察時間縮到極小，瞬間速度 <strong>v⃗</strong> 必然沿著彎道的切線飛出，並可拆解成水平分量 vₓ 與鉛直分量 vᵧ。
    </div>

    <div class="grid grid-cols-1 gap-5 lg:grid-cols-12">
      <div class="min-w-0 lg:col-span-7 rounded-xl border border-slate-200 bg-slate-50/50 p-3 sm:p-4 dark:border-slate-800 dark:bg-slate-800/40">
        <svg viewBox="0 0 420 215" class="h-auto w-full max-w-full select-none" role="img" aria-label="二維位置、位移與切線速度向量圖">
          <defs>
            <marker id="ch03-c1-r" viewBox="0 0 10 10" refX="8" refY="5" markerWidth="6" markerHeight="6" orient="auto">
              <path d="M 0 1 L 10 5 L 0 9 z" fill="var(--phys-svg-muted)" />
            </marker>
            <marker id="ch03-c1-dr" viewBox="0 0 10 10" refX="8" refY="5" markerWidth="6" markerHeight="6" orient="auto">
              <path d="M 0 1 L 10 5 L 0 9 z" fill="var(--phys-svg-amber-text)" />
            </marker>
            <marker id="ch03-c1-v" viewBox="0 0 10 10" refX="8" refY="5" markerWidth="6" markerHeight="6" orient="auto">
              <path d="M 0 1 L 10 5 L 0 9 z" fill="var(--phys-svg-emerald-text)" />
            </marker>
          </defs>

          <!-- Axes -->
          <line x1="30" :y1="origin.y" x2="395" :y2="origin.y" stroke="var(--phys-svg-axis)" stroke-width="1.5" />
          <line :x1="origin.x" y1="20" :x2="origin.x" y2="200" stroke="var(--phys-svg-axis)" stroke-width="1.5" />
          <text x="398" :y="origin.y + 4" font-size="11" fill="var(--phys-svg-muted)">+x</text>
          <text :x="origin.x + 6" y="24" font-size="11" fill="var(--phys-svg-muted)">+y</text>

          <!-- Racetrack curve -->
          <path :d="curvePath" fill="none" stroke="var(--phys-svg-grid)" stroke-width="10" stroke-linecap="round" />
          <path :d="curvePath" fill="none" stroke="var(--phys-svg-indigo-text)" stroke-width="2" stroke-dasharray="6 4" />

          <!-- r0 and r vectors -->
          <line :x1="origin.x" :y1="origin.y" :x2="r0.x" :y2="r0.y" stroke="var(--phys-svg-muted)" stroke-width="1.8" marker-end="url(#ch03-c1-r)" />
          <line :x1="origin.x" :y1="origin.y" :x2="r.x" :y2="r.y" stroke="var(--phys-svg-muted)" stroke-width="1.8" marker-end="url(#ch03-c1-r)" />

          <!-- Displacement Delta r -->
          <line :x1="r0.x" :y1="r0.y" :x2="r.x" :y2="r.y" stroke="var(--phys-svg-amber-text)" stroke-width="3" marker-end="url(#ch03-c1-dr)" />

          <!-- Tangent velocity vector & components -->
          <line :x1="r.x" :y1="r.y" :x2="r.x + tangentVel.vx" :y2="r.y" stroke="var(--phys-svg-indigo-text)" stroke-width="2" stroke-dasharray="3 2" />
          <line :x1="r.x + tangentVel.vx" :y1="r.y" :x2="r.x + tangentVel.vx" :y2="r.y - tangentVel.vy" stroke="var(--phys-svg-rose-text)" stroke-width="2" stroke-dasharray="3 2" />
          <line :x1="r.x" :y1="r.y" :x2="r.x + tangentVel.vx" :y2="r.y - tangentVel.vy" stroke="var(--phys-svg-emerald-text)" stroke-width="3" marker-end="url(#ch03-c1-v)" />

          <!-- Car dots -->
          <circle :cx="r0.x" :cy="r0.y" r="5" fill="var(--phys-svg-amber-text)" stroke="var(--phys-svg-point-stroke)" stroke-width="1.8" />
          <circle :cx="r.x" :cy="r.y" r="6" fill="var(--phys-svg-emerald-text)" stroke="var(--phys-svg-point-stroke)" stroke-width="2" />
          <text :x="r0.x - 14" :y="r0.y - 8" font-size="11" font-weight="700" fill="var(--phys-svg-amber-text)">r₀⃗</text>
          <text :x="r.x + tangentVel.vx + 6" :y="r.y - tangentVel.vy + 4" font-size="11" font-weight="700" fill="var(--phys-svg-emerald-text)">v⃗</text>
          <text :x="(r0.x + r.x) / 2" :y="(r0.y + r.y) / 2 - 8" text-anchor="middle" font-size="11" font-weight="700" fill="var(--phys-svg-amber-text)">Δr⃗</text>
        </svg>
      </div>

      <div class="min-w-0 lg:col-span-5 space-y-4">
        <label class="block space-y-1.5">
          <div class="flex justify-between text-xs sm:text-sm">
            <span class="font-semibold text-indigo-700 dark:text-indigo-300">賽車沿彎道進度</span>
            <span class="font-mono">{{ (tProgress * 100).toFixed(0) }}%</span>
          </div>
          <USlider v-model="tProgress" :min="0.25" :max="0.95" :step="0.02" color="primary" @update:model-value="emit('complete')" />
        </label>

        <div class="grid grid-cols-2 gap-3">
          <div class="rounded-xl border border-amber-200 bg-amber-50/70 p-3 dark:border-amber-900/60 dark:bg-amber-950/30">
            <div class="text-xs text-amber-800 dark:text-amber-300">位移大小 |Δr⃗|</div>
            <div class="mt-1 font-mono text-base font-bold text-amber-900 dark:text-amber-100">{{ formatVal(vec2Mag(deltaR), 1) }} m</div>
          </div>
          <div class="rounded-xl border border-emerald-200 bg-emerald-50/70 p-3 dark:border-emerald-900/60 dark:bg-emerald-950/30">
            <div class="text-xs text-emerald-700 dark:text-emerald-300">切線速度仰角</div>
            <div class="mt-1 font-mono text-base font-bold text-emerald-900 dark:text-emerald-100">{{ formatVal(vec2AngleDeg({ x: tangentVel.vx, y: tangentVel.vy }), 1) }}°</div>
          </div>
          <div class="rounded-xl border border-indigo-200 bg-indigo-50/70 p-3 dark:border-indigo-900/60 dark:bg-indigo-950/35">
            <div class="text-xs text-indigo-700 dark:text-indigo-300">水平分量 vₓ</div>
            <div class="mt-1 font-mono text-base font-bold text-indigo-900 dark:text-indigo-100">{{ formatVal(tangentVel.vx, 1) }} m/s</div>
          </div>
          <div class="rounded-xl border border-rose-200 bg-rose-50/70 p-3 dark:border-rose-900/60 dark:bg-rose-950/30">
            <div class="text-xs text-rose-700 dark:text-rose-300">鉛直分量 vᵧ</div>
            <div class="mt-1 font-mono text-base font-bold text-rose-900 dark:text-rose-100">{{ formatVal(tangentVel.vy, 1) }} m/s</div>
          </div>
        </div>
      </div>
    </div>
  </section>
</template>
