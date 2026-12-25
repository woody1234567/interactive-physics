<script setup lang="ts">
import { RADIUS_EARTH, earthWeightAtAltitude, fmtForce } from '~/utils/ch04Phys'

const emit = defineEmits<{ (e: 'complete'): void }>()

const mass = ref(11600)
const altKm = ref(598)

const ground = computed(() => earthWeightAtAltitude(mass.value, 0))
const current = computed(() => earthWeightAtAltitude(mass.value, altKm.value * 1000))

// Plot W(r) from r = RE (6.38 Mm) to 20 Mm
const rMaxMm = 20
function rx(rMm: number): number {
  return 48 + ((rMm - 6.38) / (rMaxMm - 6.38)) * 334
}
function wy(w: number): number {
  return 168 - (w / Math.max(1, ground.value.weight)) * 130
}

const curvePath = computed(() => {
  const pts: string[] = []
  for (let i = 0; i <= 40; i++) {
    const rMm = 6.38 + ((rMaxMm - 6.38) * i) / 40
    const res = earthWeightAtAltitude(mass.value, (rMm - 6.38) * 1e6)
    pts.push(`${i === 0 ? 'M' : 'L'} ${rx(rMm).toFixed(1)} ${wy(res.weight).toFixed(1)}`)
  }
  return pts.join(' ')
})

const curRMm = computed(() => Math.min(rMaxMm, (RADIUS_EARTH + altKm.value * 1000) / 1e6))

function resetDefaults() {
  mass.value = 11600
  altKm.value = 598
}
</script>

<template>
  <section class="rounded-2xl border border-slate-200 bg-white p-4 sm:p-6 shadow-sm dark:border-slate-800 dark:bg-slate-900 space-y-5">
    <div class="flex flex-col gap-3 sm:flex-row sm:items-center sm:justify-between">
      <div>
        <h2 class="text-lg sm:text-xl font-bold text-slate-900 dark:text-slate-100">
          萬有引力平方反比曲線 W(r) ∝ 1/r²
        </h2>
        <p class="mt-0.5 text-xs sm:text-sm text-slate-600 dark:text-slate-400">
          拉高軌道高度，觀察哈伯望遠鏡的「重量」如何衰減，而「質量」始終紋風不動！
        </p>
      </div>
      <UButton icon="i-lucide-rotate-ccw" variant="soft" color="neutral" size="xs" class="self-start sm:self-auto shrink-0" @click="resetDefaults">
        重設預設值
      </UButton>
    </div>

    <div class="rounded-xl border-l-4 border-amber-400 bg-amber-50/60 p-4 text-xs sm:text-sm leading-relaxed text-slate-700 dark:bg-amber-950/30 dark:text-slate-300">
      <div class="mb-1 text-xs font-bold uppercase tracking-wider text-amber-800 dark:text-amber-300">
        背景故事 · 太空軌道上真的「沒有重力」嗎？
      </div>
      離地 598 km 繞行的哈伯望遠鏡，其實距離地心只多了地球半徑的 9%！代進萬有引力公式 <strong>W = GM_E m / r²</strong> 會發現，它依然承受地球表面超過 <strong>83%</strong> 的重力拉扯——之所以看起來「飄浮」，是因為它正在持續繞地球做自由落體！
    </div>

    <div class="grid grid-cols-1 gap-5 lg:grid-cols-12">
      <div class="min-w-0 lg:col-span-7 rounded-xl border border-slate-200 bg-slate-50/50 p-3 sm:p-4 dark:border-slate-800 dark:bg-slate-800/40">
        <svg viewBox="0 0 415 202" class="h-auto w-full max-w-full select-none" role="img" aria-label="萬有引力隨地心距離平方反比衰減曲線">
          <line x1="48" y1="24" x2="48" y2="168" stroke="var(--phys-svg-axis)" stroke-width="1.5" />
          <line x1="48" y1="168" x2="392" y2="168" stroke="var(--phys-svg-axis)" stroke-width="1.5" />
          <text x="215" y="192" text-anchor="middle" font-size="11" fill="var(--phys-svg-muted)">距地心距離 r（× 10⁶ m，地表為 6.38）</text>
          <text x="54" y="22" font-size="11" fill="var(--phys-svg-muted)">重量 W / W₀</text>

          <path :d="curvePath" fill="none" stroke="var(--phys-svg-amber-text)" stroke-width="3" />
          <circle :cx="rx(curRMm)" :cy="wy(current.weight)" r="6" fill="var(--phys-svg-indigo-text)" stroke="var(--phys-svg-point-stroke)" stroke-width="2" />
          <text :x="rx(curRMm)" :y="Math.max(20, wy(current.weight) - 10)" text-anchor="middle" font-size="10" font-weight="700" fill="var(--phys-svg-indigo-text)">
            {{ fmtForce((current.weight / ground.weight) * 100, 1) }}% W₀
          </text>
        </svg>
      </div>

      <div class="min-w-0 lg:col-span-5 space-y-4">
        <label class="block space-y-1">
          <div class="flex justify-between text-xs"><span class="font-semibold text-indigo-700 dark:text-indigo-300">離地高度 h</span><span class="font-mono">{{ altKm }} km</span></div>
          <USlider v-model="altKm" :min="0" :max="12000" :step="100" color="primary" @update:model-value="emit('complete')" />
        </label>
        <div class="flex flex-wrap gap-2">
          <UButton size="xs" color="neutral" variant="soft" @click="altKm = 0; emit('complete')">地表 (0 km)</UButton>
          <UButton size="xs" color="neutral" variant="soft" @click="altKm = 598; emit('complete')">哈伯軌道 (598 km)</UButton>
          <UButton size="xs" color="neutral" variant="soft" @click="altKm = 6380; emit('complete')">r = 2R_E（剩 25%）</UButton>
        </div>
        <div class="grid grid-cols-2 gap-3">
          <div class="rounded-xl border border-indigo-200 bg-indigo-50/70 p-3 dark:border-indigo-900/60 dark:bg-indigo-950/35">
            <div class="text-xs text-indigo-700 dark:text-indigo-300">當地重力場 g</div>
            <div class="mt-0.5 font-mono text-base font-bold text-indigo-900 dark:text-indigo-100">{{ fmtForce(current.gLocal, 2) }} m/s²</div>
          </div>
          <div class="rounded-xl border border-amber-200 bg-amber-50/70 p-3 dark:border-amber-900/60 dark:bg-amber-950/30">
            <div class="text-xs text-amber-800 dark:text-amber-300">在軌重量 W</div>
            <div class="mt-0.5 font-mono text-base font-bold text-amber-900 dark:text-amber-100">{{ fmtForce(current.weight / 1000, 1) }} kN</div>
          </div>
        </div>
      </div>
    </div>
  </section>
</template>
