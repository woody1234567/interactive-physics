<script setup lang="ts">
import { G_EARTH, G_MOON, angledProjectileMetrics, formatVal, projectileStateAtTime } from '~/utils/ch03Phys'

const emit = defineEmits<{ (e: 'complete'): void }>()

const v0 = ref(22)
const angleDeg = ref(40)
const planet = ref<'earth' | 'moon'>('earth')
const showComplement = ref(true)

const g = computed(() => (planet.value === 'earth' ? G_EARTH : G_MOON))
const main = computed(() => angledProjectileMetrics(v0.value, angleDeg.value, g.value))
const compAngle = computed(() => 90 - angleDeg.value)
const comp = computed(() => angledProjectileMetrics(v0.value, compAngle.value, g.value))

const maxX = computed(() => Math.max(60, main.value.range, showComplement.value ? comp.value.range : 0) * 1.1)
const maxY = computed(() => Math.max(20, main.value.maxHeight, showComplement.value ? comp.value.maxHeight : 0) * 1.2)

function sx(x: number): number {
  return 38 + (x / maxX.value) * 348
}
function sy(y: number): number {
  return 184 - (y / maxY.value) * 148
}

function buildArc(ang: number): string {
  const m = angledProjectileMetrics(v0.value, ang, g.value)
  const pts: string[] = []
  for (let i = 0; i <= 44; i++) {
    const ti = (m.flightTime * i) / 44
    const p = projectileStateAtTime(v0.value, ang, ti, g.value)
    pts.push(`${i === 0 ? 'M' : 'L'} ${sx(p.x).toFixed(1)} ${sy(Math.max(0, p.y)).toFixed(1)}`)
  }
  return pts.join(' ')
}

const mainPath = computed(() => buildArc(angleDeg.value))
const compPath = computed(() => buildArc(compAngle.value))
const apexX = computed(() => main.value.v0x * main.value.timeToApex)

function resetDefaults() {
  v0.value = 22
  angleDeg.value = 40
  planet.value = 'earth'
  showComplement.value = true
}
</script>

<template>
  <section class="rounded-2xl border border-slate-200 bg-white p-4 sm:p-6 shadow-sm dark:border-slate-800 dark:bg-slate-900 space-y-5">
    <div class="flex flex-col gap-3 sm:flex-row sm:items-center sm:justify-between">
      <div>
        <h2 class="text-lg sm:text-xl font-bold text-slate-900 dark:text-slate-100">
          斜拋運動軌跡沙盒：45° 最大射程與互補角
        </h2>
        <p class="mt-0.5 text-xs sm:text-sm text-slate-600 dark:text-slate-400">
          自由調整仰角 θ、初速 v₀ 與星球重力，同時對照互補角 (90° − θ) 的等射程拋物線！
        </p>
      </div>
      <UButton icon="i-lucide-rotate-ccw" variant="soft" color="neutral" size="xs" class="self-start sm:self-auto shrink-0" @click="resetDefaults">
        重設預設值
      </UButton>
    </div>

    <div class="rounded-xl border-l-4 border-amber-400 bg-amber-50/60 p-4 text-xs sm:text-sm leading-relaxed text-slate-700 dark:bg-amber-950/30 dark:text-slate-300">
      <div class="mb-1 text-xs font-bold uppercase tracking-wider text-amber-800 dark:text-amber-300">
        背景故事 · 踢幾度最遠？高拋跟平射居然會落在同一點！
      </div>
      噴泉水柱與足球開球都沿著拋物線飛行。因為水平射程公式 <strong>R = v₀² sin(2θ) / g</strong>，仰角 <strong>45°</strong> 會讓射程衝上最大；而像 30° 與 60° 這對「互補角」，雖然飛行高度與滯空時間差很大，卻會精準落在同一個位置。
    </div>

    <div class="flex flex-wrap gap-2">
      <UButton size="xs" :color="planet === 'earth' ? 'primary' : 'neutral'" :variant="planet === 'earth' ? 'solid' : 'soft'" @click="planet = 'earth'; emit('complete')">地球 (9.80 m/s²)</UButton>
      <UButton size="xs" :color="planet === 'moon' ? 'primary' : 'neutral'" :variant="planet === 'moon' ? 'solid' : 'soft'" @click="planet = 'moon'; emit('complete')">月球 (1.62 m/s²)</UButton>
      <UButton size="xs" color="warning" variant="soft" @click="angleDeg = 45; emit('complete')">鎖定 45° 最大射程</UButton>
      <UButton size="xs" color="neutral" :variant="showComplement ? 'solid' : 'outline'" @click="showComplement = !showComplement; emit('complete')">
        {{ showComplement ? '顯示互補角對照' : '隱藏互補角對照' }}
      </UButton>
    </div>

    <div class="grid grid-cols-1 gap-5 lg:grid-cols-12">
      <div class="min-w-0 lg:col-span-7 rounded-xl border border-slate-200 bg-slate-50/50 p-3 sm:p-4 dark:border-slate-800 dark:bg-slate-800/40">
        <svg viewBox="0 0 420 212" class="h-auto w-full max-w-full select-none" role="img" aria-label="斜拋運動與互補角軌跡圖">
          <line x1="38" y1="22" x2="38" y2="184" stroke="var(--phys-svg-axis)" stroke-width="1.5" />
          <line x1="38" y1="184" x2="395" y2="184" stroke="var(--phys-svg-axis)" stroke-width="2" />

          <!-- Complementary curve -->
          <path v-if="showComplement && angleDeg !== 45" :d="compPath" fill="none" stroke="var(--phys-svg-amber-text)" stroke-width="2" stroke-dasharray="5 4" />
          <!-- Main curve -->
          <path :d="mainPath" fill="none" stroke="var(--phys-svg-indigo-text)" stroke-width="3" />

          <!-- Apex marker -->
          <circle :cx="sx(apexX)" :cy="sy(main.maxHeight)" r="5" fill="var(--phys-svg-emerald-text)" stroke="var(--phys-svg-point-stroke)" stroke-width="1.8" />
          <text :x="sx(apexX)" :y="Math.max(16, sy(main.maxHeight) - 9)" text-anchor="middle" font-size="10" font-weight="700" fill="var(--phys-svg-emerald-text)">
            最高點 vᵧ=0 ({{ formatVal(main.maxHeight, 1) }} m)
          </text>

          <!-- Range dot -->
          <circle :cx="sx(main.range)" cy="184" r="4.5" fill="var(--phys-svg-indigo-text)" />
          <text x="210" y="203" text-anchor="middle" font-size="10" fill="var(--phys-svg-muted)">
            實線：{{ angleDeg }}° ｜ {{ showComplement && angleDeg !== 45 ? `虛線：互補角 ${compAngle}°（同射程！）` : '目前為 45° 最大射程' }}
          </text>
        </svg>
      </div>

      <div class="min-w-0 lg:col-span-5 space-y-4">
        <label class="block space-y-1.5">
          <div class="flex justify-between text-xs sm:text-sm"><span class="font-semibold text-indigo-700 dark:text-indigo-300">初速度 v₀</span><span class="font-mono">{{ v0 }} m/s</span></div>
          <USlider v-model="v0" :min="10" :max="40" :step="1" color="primary" @update:model-value="emit('complete')" />
        </label>
        <label class="block space-y-1.5">
          <div class="flex justify-between text-xs sm:text-sm"><span class="font-semibold text-amber-700 dark:text-amber-300">發射仰角 θ</span><span class="font-mono">{{ angleDeg }}°</span></div>
          <USlider v-model="angleDeg" :min="10" :max="80" :step="1" color="warning" @update:model-value="emit('complete')" />
        </label>

        <div class="grid grid-cols-2 gap-3">
          <div class="rounded-xl border border-emerald-200 bg-emerald-50/70 p-3 dark:border-emerald-900/60 dark:bg-emerald-950/30">
            <div class="text-xs text-emerald-700 dark:text-emerald-300">最大高度 H</div>
            <div class="mt-1 font-mono text-base font-bold text-emerald-900 dark:text-emerald-100">{{ formatVal(main.maxHeight, 1) }} m</div>
          </div>
          <div class="rounded-xl border border-indigo-200 bg-indigo-50/70 p-3 dark:border-indigo-900/60 dark:bg-indigo-950/35">
            <div class="text-xs text-indigo-700 dark:text-indigo-300">水平射程 R</div>
            <div class="mt-1 font-mono text-base font-bold text-indigo-900 dark:text-indigo-100">{{ formatVal(main.range, 1) }} m</div>
          </div>
          <div class="rounded-xl border border-amber-200 bg-amber-50/70 p-3 dark:border-amber-900/60 dark:bg-amber-950/30">
            <div class="text-xs text-amber-800 dark:text-amber-300">總滯空時間 T</div>
            <div class="mt-1 font-mono text-base font-bold text-amber-900 dark:text-amber-100">{{ formatVal(main.flightTime, 2) }} s</div>
          </div>
          <div class="rounded-xl border border-slate-200 bg-slate-50 p-3 dark:border-slate-700 dark:bg-slate-800/60">
            <div class="text-xs text-slate-600 dark:text-slate-400">最高點速率 vₓ</div>
            <div class="mt-1 font-mono text-base font-bold text-slate-900 dark:text-slate-100">{{ formatVal(main.v0x, 1) }} m/s</div>
          </div>
        </div>
      </div>
    </div>
  </section>
</template>
