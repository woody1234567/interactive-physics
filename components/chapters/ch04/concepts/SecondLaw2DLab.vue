<script setup lang="ts">
import { fmtForce, netForce2D } from '~/utils/ch04Phys'

const emit = defineEmits<{ (e: 'complete'): void }>()

const paddleF = ref(17)
const windF = ref(15)
const windDeg = ref(67)
const mass = ref(1300)

const res = computed(() =>
  netForce2D(
    [
      { label: 'P', magnitude: paddleF.value, angleDeg: 0 },
      { label: 'A', magnitude: windF.value, angleDeg: windDeg.value }
    ],
    mass.value
  )
)

const cx = 150
const cy = 150
const fScale = 3.8

function vecEnd(mag: number, deg: number) {
  const rad = (deg * Math.PI) / 180
  return { x: cx + mag * Math.cos(rad) * fScale, y: cy - mag * Math.sin(rad) * fScale }
}

function resetDefaults() {
  paddleF.value = 17
  windF.value = 15
  windDeg.value = 67
  mass.value = 1300
}
</script>

<template>
  <section class="rounded-2xl border border-slate-200 bg-white p-4 sm:p-6 shadow-sm dark:border-slate-800 dark:bg-slate-900 space-y-5">
    <div class="flex flex-col gap-3 sm:flex-row sm:items-center sm:justify-between">
      <div>
        <h2 class="text-lg sm:text-xl font-bold text-slate-900 dark:text-slate-100">
          二維合力分解：划槳與風力推動木筏
        </h2>
        <p class="mt-0.5 text-xs sm:text-sm text-slate-600 dark:text-slate-400">
          即時觀察 ΣFₓ = maₓ 與 ΣFᵧ = maᵧ 如何決定木筏的總合力與加速度方向。
        </p>
      </div>
      <UButton icon="i-lucide-rotate-ccw" variant="soft" color="neutral" size="xs" class="self-start sm:self-auto shrink-0" @click="resetDefaults">
        重設預設值
      </UButton>
    </div>

    <div class="rounded-xl border-l-4 border-indigo-400 bg-indigo-50/60 p-4 text-xs sm:text-sm leading-relaxed text-slate-700 dark:bg-indigo-950/35 dark:text-slate-300">
      <div class="mb-1 text-xs font-bold uppercase tracking-wider text-indigo-800 dark:text-indigo-300">
        背景故事 · 邊划槳往東、風卻從斜後方吹來，木筏會往哪裡飄？
      </div>
      受困海上的木筏同時受「向東划槳力 P⃗」與「斜向風力 A⃗」作用。把每個力拆成東西（x）與南北（y）分量分別加總，就能精準預測木筏加速度向量 a⃗ 的方向！
    </div>

    <div class="grid grid-cols-1 gap-5 lg:grid-cols-12">
      <div class="min-w-0 lg:col-span-7 rounded-xl border border-slate-200 bg-slate-50/50 p-3 sm:p-4 dark:border-slate-800 dark:bg-slate-800/40">
        <svg viewBox="0 0 380 215" class="h-auto w-full max-w-full select-none" role="img" aria-label="二維合力向量自由體圖">
          <defs>
            <marker id="ch04-c3-p" viewBox="0 0 10 10" refX="8" refY="5" markerWidth="6" markerHeight="6" orient="auto">
              <path d="M 0 1 L 10 5 L 0 9 z" fill="var(--phys-svg-indigo-text)" />
            </marker>
            <marker id="ch04-c3-w" viewBox="0 0 10 10" refX="8" refY="5" markerWidth="6" markerHeight="6" orient="auto">
              <path d="M 0 1 L 10 5 L 0 9 z" fill="var(--phys-svg-amber-text)" />
            </marker>
            <marker id="ch04-c3-n" viewBox="0 0 10 10" refX="8" refY="5" markerWidth="6" markerHeight="6" orient="auto">
              <path d="M 0 1 L 10 5 L 0 9 z" fill="var(--phys-svg-emerald-text)" />
            </marker>
          </defs>

          <line x1="30" :y1="cy" x2="355" :y2="cy" stroke="var(--phys-svg-axis)" stroke-width="1.3" />
          <line :x1="cx" y1="22" :x2="cx" y2="195" stroke="var(--phys-svg-axis)" stroke-width="1.3" />
          <text x="358" :y="cy + 4" font-size="11" fill="var(--phys-svg-muted)">+x (東)</text>
          <text :x="cx + 6" y="26" font-size="11" fill="var(--phys-svg-muted)">+y (北)</text>

          <!-- Paddle force -->
          <line :x1="cx" :y1="cy" :x2="vecEnd(paddleF, 0).x" :y2="cy" stroke="var(--phys-svg-indigo-text)" stroke-width="3" marker-end="url(#ch04-c3-p)" />
          <!-- Wind force -->
          <line :x1="cx" :y1="cy" :x2="vecEnd(windF, windDeg).x" :y2="vecEnd(windF, windDeg).y" stroke="var(--phys-svg-amber-text)" stroke-width="3" marker-end="url(#ch04-c3-w)" />
          <!-- Net force -->
          <line :x1="cx" :y1="cy" :x2="cx + res.fx * fScale" :y2="cy - res.fy * fScale" stroke="var(--phys-svg-emerald-text)" stroke-width="3.5" marker-end="url(#ch04-c3-n)" />
          <!-- Projection guides -->
          <line :x1="cx + res.fx * fScale" :y1="cy - res.fy * fScale" :x2="cx + res.fx * fScale" :y2="cy" stroke="var(--phys-svg-emerald-text)" stroke-dasharray="3 3" stroke-width="1.3" />
          <line :x1="cx" :y1="cy - res.fy * fScale" :x2="cx + res.fx * fScale" :y2="cy - res.fy * fScale" stroke="var(--phys-svg-emerald-text)" stroke-dasharray="3 3" stroke-width="1.3" />

          <circle :cx="cx" :cy="cy" r="5" fill="var(--phys-svg-axis)" />
          <text :x="cx + res.fx * fScale + 8" :y="cy - res.fy * fScale" font-size="11" font-weight="700" fill="var(--phys-svg-emerald-text)">ΣF⃗</text>
          <text :x="vecEnd(windF, windDeg).x - 8" :y="vecEnd(windF, windDeg).y - 8" font-size="10" font-weight="700" fill="var(--phys-svg-amber-text)">風力 A⃗</text>
          <text :x="vecEnd(paddleF, 0).x" :y="cy + 16" text-anchor="middle" font-size="10" font-weight="700" fill="var(--phys-svg-indigo-text)">划槳 P⃗</text>
        </svg>
      </div>

      <div class="min-w-0 lg:col-span-5 space-y-3">
        <label class="block space-y-1">
          <div class="flex justify-between text-xs"><span class="font-semibold text-indigo-700 dark:text-indigo-300">划槳力 P（向東）</span><span class="font-mono">{{ paddleF }} N</span></div>
          <USlider v-model="paddleF" :min="0" :max="30" :step="1" color="primary" @update:model-value="emit('complete')" />
        </label>
        <label class="block space-y-1">
          <div class="flex justify-between text-xs"><span class="font-semibold text-amber-700 dark:text-amber-300">風力 A</span><span class="font-mono">{{ windF }} N</span></div>
          <USlider v-model="windF" :min="0" :max="30" :step="1" color="warning" @update:model-value="emit('complete')" />
        </label>
        <label class="block space-y-1">
          <div class="flex justify-between text-xs"><span class="font-semibold text-amber-700 dark:text-amber-300">風力仰角 θ</span><span class="font-mono">{{ windDeg }}°</span></div>
          <USlider v-model="windDeg" :min="-120" :max="150" :step="1" color="warning" @update:model-value="emit('complete')" />
        </label>

        <div class="grid grid-cols-2 gap-3 pt-1">
          <div class="rounded-xl border border-indigo-200 bg-indigo-50/70 p-3 dark:border-indigo-900/60 dark:bg-indigo-950/35">
            <div class="text-xs text-indigo-700 dark:text-indigo-300">aₓ = ΣFₓ / m</div>
            <div class="mt-0.5 font-mono text-sm font-bold text-indigo-900 dark:text-indigo-100">{{ fmtForce(res.ax, 3) }} m/s²</div>
          </div>
          <div class="rounded-xl border border-amber-200 bg-amber-50/70 p-3 dark:border-amber-900/60 dark:bg-amber-950/30">
            <div class="text-xs text-amber-800 dark:text-amber-300">aᵧ = ΣFᵧ / m</div>
            <div class="mt-0.5 font-mono text-sm font-bold text-amber-900 dark:text-amber-100">{{ fmtForce(res.ay, 3) }} m/s²</div>
          </div>
          <div class="col-span-2 rounded-xl border border-emerald-200 bg-emerald-50/70 p-3 dark:border-emerald-900/60 dark:bg-emerald-950/30">
            <div class="text-xs text-emerald-700 dark:text-emerald-300">合力大小與加速度方向角</div>
            <div class="mt-0.5 font-mono text-base font-bold text-emerald-900 dark:text-emerald-100">
              {{ fmtForce(res.fNet, 1) }} N ｜ {{ fmtForce(res.angleDeg, 1) }}°
            </div>
          </div>
        </div>
      </div>
    </div>
  </section>
</template>
