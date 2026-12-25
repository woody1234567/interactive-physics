<script setup lang="ts">
import { fmtCirc, verticalCircleNormalForce } from '~/utils/ch05Phys'

const emit = defineEmits<{ (e: 'complete'): void }>()

const radius = ref(20)
const speed = ref(16)
const mass = ref(80)
const pos = ref<'bottom' | 'side' | 'top'>('top')

const res = computed(() => verticalCircleNormalForce(mass.value, radius.value, speed.value, pos.value))

const posOptions = [
  { id: 'bottom', label: '最低點 (1)' },
  { id: 'side', label: '側面水平 (2)' },
  { id: 'top', label: '最高點 (3)' }
] as const

const dotCoord = computed(() => {
  if (pos.value === 'bottom') return { x: 190, y: 168 }
  if (pos.value === 'side') return { x: 256, y: 102 }
  return { x: 190, y: 36 }
})

function resetDefaults() {
  radius.value = 20
  speed.value = 16
  mass.value = 80
  pos.value = 'top'
}
</script>

<template>
  <section class="rounded-2xl border border-slate-200 bg-white p-4 sm:p-6 shadow-sm dark:border-slate-800 dark:bg-slate-900 space-y-5">
    <div class="flex flex-col gap-3 sm:flex-row sm:items-center sm:justify-between">
      <div>
        <h2 class="text-lg sm:text-xl font-bold text-slate-900 dark:text-slate-100">
          鉛直圓周迴環與最高點最小安全速率 v_min = √(rg)
        </h2>
        <p class="mt-0.5 text-xs sm:text-sm text-slate-600 dark:text-slate-400">
          切換最低點、側面與最高點，比較軌道正向力 F_N 如何與重力疊加或對抗！
        </p>
      </div>
      <UButton icon="i-lucide-rotate-ccw" variant="soft" color="neutral" size="xs" class="self-start sm:self-auto shrink-0" @click="resetDefaults">
        重設預設值
      </UButton>
    </div>

    <div class="rounded-xl border-l-4 border-emerald-400 bg-emerald-50/60 p-4 text-xs sm:text-sm leading-relaxed text-slate-700 dark:bg-emerald-950/30 dark:text-slate-300">
      <div class="mb-1 text-xs font-bold uppercase tracking-wider text-emerald-800 dark:text-emerald-300">
        背景故事 · 特技機車倒立衝過 360° 大迴環，為什麼不會掉下來？
      </div>
      在最高點，軌道正向力與重力都朝圓心向下（<strong>F_N + mg = mv²/r</strong>）。只要速率至少達到 <strong>v_min = √(rg)</strong>，重力就剛好用來提供全部所需的向心力，讓車子穩穩貼著圓弧轉過去而不脫軌！
    </div>

    <div class="flex flex-wrap gap-2">
      <UButton
        v-for="opt in posOptions"
        :key="opt.id"
        size="xs"
        :color="pos === opt.id ? 'primary' : 'neutral'"
        :variant="pos === opt.id ? 'solid' : 'soft'"
        @click="pos = opt.id; emit('complete')"
      >
        {{ opt.label }}
      </UButton>
    </div>

    <div class="grid grid-cols-1 gap-5 lg:grid-cols-12">
      <div class="min-w-0 lg:col-span-7 rounded-xl border border-slate-200 bg-slate-50/50 p-3 sm:p-4 dark:border-slate-800 dark:bg-slate-800/40">
        <svg viewBox="0 0 380 205" class="h-auto w-full max-w-full select-none" role="img" aria-label="鉛直圓周運動四位置受力圖">
          <circle cx="190" cy="102" r="66" fill="none" stroke="var(--phys-svg-axis)" stroke-width="2.5" />
          <circle cx="190" cy="102" r="3" fill="var(--phys-svg-muted)" />
          <circle :cx="dotCoord.x" :cy="dotCoord.y" r="9" :fill="res.staysOnTrack ? 'var(--phys-svg-emerald-text)' : 'var(--phys-svg-rose-text)'" stroke="var(--phys-svg-point-stroke)" stroke-width="2" />
          <text x="190" y="194" text-anchor="middle" font-size="11" font-weight="700" fill="var(--phys-svg-text)">
            最高點不脫軌最小速率：v_min = √(rg) = {{ fmtCirc(res.minTopSpeed, 1) }} m/s
          </text>
        </svg>
      </div>

      <div class="min-w-0 lg:col-span-5 space-y-4">
        <label class="block space-y-1">
          <div class="flex justify-between text-xs"><span class="font-semibold text-indigo-700 dark:text-indigo-300">當前速率 v</span><span class="font-mono">{{ speed }} m/s</span></div>
          <USlider v-model="speed" :min="6" :max="32" :step="0.5" color="primary" @update:model-value="emit('complete')" />
        </label>
        <label class="block space-y-1">
          <div class="flex justify-between text-xs"><span class="font-semibold text-amber-700 dark:text-amber-300">迴環半徑 r</span><span class="font-mono">{{ radius }} m</span></div>
          <USlider v-model="radius" :min="5" :max="45" :step="1" color="warning" @update:model-value="emit('complete')" />
        </label>
        <div class="grid grid-cols-2 gap-3">
          <div class="rounded-xl border border-indigo-200 bg-indigo-50/70 p-3 dark:border-indigo-900/60 dark:bg-indigo-950/35">
            <div class="text-xs text-indigo-700 dark:text-indigo-300">所需向心力 F_c</div>
            <div class="mt-0.5 font-mono text-base font-bold text-indigo-900 dark:text-indigo-100">{{ fmtCirc(res.fc, 0) }} N</div>
          </div>
          <div class="rounded-xl border p-3" :class="res.staysOnTrack ? 'border-emerald-200 bg-emerald-50/70 dark:border-emerald-900/60 dark:bg-emerald-950/30' : 'border-rose-200 bg-rose-50/70 dark:border-rose-900/60 dark:bg-rose-950/30'">
            <div class="text-xs">軌道正向力 F_N</div>
            <div class="mt-0.5 font-mono text-base font-bold">{{ fmtCirc(Math.max(0, res.normalForce), 0) }} N</div>
          </div>
        </div>
        <UAlert
          :color="res.staysOnTrack ? 'success' : 'error'"
          variant="subtle"
          :title="res.staysOnTrack ? '安全通過迴環！' : '速率過慢，將在最高點脫軌！'"
        />
      </div>
    </div>
  </section>
</template>
