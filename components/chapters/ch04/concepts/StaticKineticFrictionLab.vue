<script setup lang="ts">
import { evaluateFrictionState, fmtForce } from '~/utils/ch04Phys'

const emit = defineEmits<{ (e: 'complete'): void }>()

const materials = [
  { id: 'snow', label: '雪板 / 雪地', muS: 0.14, muK: 0.05 },
  { id: 'wood', label: '木塊 / 木桌', muS: 0.35, muK: 0.3 },
  { id: 'steel', label: '鋼 / 鋼（乾）', muS: 0.78, muK: 0.42 },
  { id: 'rubber', label: '橡膠 / 乾水泥', muS: 1.0, muK: 0.8 }
] as const

const matId = ref<(typeof materials)[number]['id']>('wood')
const mass = ref(20)
const appliedF = ref(50)

const mat = computed(() => materials.find((m) => m.id === matId.value) ?? materials[1])
const normal = computed(() => mass.value * 9.8)
const fr = computed(() => evaluateFrictionState(appliedF.value, normal.value, mat.value.muS, mat.value.muK))

// Plot friction vs applied force up to 240 N
const maxF = 240
function fx(f: number): number {
  return 44 + (Math.min(maxF, f) / maxF) * 340
}
function fy(f: number): number {
  const maxY = Math.max(220, fr.value.fsMax * 1.15)
  return 168 - (f / maxY) * 130
}

const curvePath = computed(() => {
  const fsM = fr.value.fsMax
  const fk = fr.value.fk
  return `M ${fx(0)} ${fy(0)} L ${fx(fsM)} ${fy(fsM)} L ${fx(fsM)} ${fy(fk)} L ${fx(maxF)} ${fy(fk)}`
})

function resetDefaults() {
  matId.value = 'wood'
  mass.value = 20
  appliedF.value = 50
}
</script>

<template>
  <section class="rounded-2xl border border-slate-200 bg-white p-4 sm:p-6 shadow-sm dark:border-slate-800 dark:bg-slate-900 space-y-5">
    <div class="flex flex-col gap-3 sm:flex-row sm:items-center sm:justify-between">
      <div>
        <h2 class="text-lg sm:text-xl font-bold text-slate-900 dark:text-slate-100">
          靜摩擦力到動摩擦力的「破冰」響應曲線
        </h2>
        <p class="mt-0.5 text-xs sm:text-sm text-slate-600 dark:text-slate-400">
          緩緩增加水平推力 F，觀察摩擦力先等比例上升（靜止），超過 μₛF_N 後驟降為定值動摩擦 μₖF_N！
        </p>
      </div>
      <UButton icon="i-lucide-rotate-ccw" variant="soft" color="neutral" size="xs" class="self-start sm:self-auto shrink-0" @click="resetDefaults">
        重設預設值
      </UButton>
    </div>

    <div class="rounded-xl border-l-4 border-amber-400 bg-amber-50/60 p-4 text-xs sm:text-sm leading-relaxed text-slate-700 dark:bg-amber-950/30 dark:text-slate-300">
      <div class="mb-1 text-xs font-bold uppercase tracking-wider text-amber-800 dark:text-amber-300">
        背景故事 · 推重箱子總是「剛開始最難，動起來就輕鬆了」？
      </div>
      在箱子動起來前，<strong>靜摩擦力</strong>會精準抵消你施加的推力（你推 30 N 它就回頂 30 N），直到推力衝破上限 <strong>f_s,max = μₛF_N</strong> 才會瞬間滑動，摩擦力也降成較小的<strong>動摩擦力 fₖ = μₖF_N</strong>。
    </div>

    <div class="flex flex-wrap gap-2">
      <UButton
        v-for="m in materials"
        :key="m.id"
        size="xs"
        :color="matId === m.id ? 'primary' : 'neutral'"
        :variant="matId === m.id ? 'solid' : 'soft'"
        @click="matId = m.id; emit('complete')"
      >
        {{ m.label }}（μₛ={{ m.muS }}, μₖ={{ m.muK }}）
      </UButton>
    </div>

    <div class="grid grid-cols-1 gap-5 lg:grid-cols-12">
      <div class="min-w-0 lg:col-span-7 rounded-xl border border-slate-200 bg-slate-50/50 p-3 sm:p-4 dark:border-slate-800 dark:bg-slate-800/40">
        <svg viewBox="0 0 415 202" class="h-auto w-full max-w-full select-none" role="img" aria-label="摩擦力對外施推力響應曲線">
          <line x1="44" y1="24" x2="44" y2="168" stroke="var(--phys-svg-axis)" stroke-width="1.5" />
          <line x1="44" y1="168" x2="392" y2="168" stroke="var(--phys-svg-axis)" stroke-width="1.5" />
          <text x="215" y="192" text-anchor="middle" font-size="11" fill="var(--phys-svg-muted)">水平施力 F (N)</text>
          <text x="50" y="20" font-size="11" fill="var(--phys-svg-muted)">摩擦力 f (N)</text>

          <path :d="curvePath" fill="none" stroke="var(--phys-svg-amber-text)" stroke-width="3" />
          <circle :cx="fx(appliedF)" :cy="fy(fr.frictionForce)" r="6" :fill="fr.isMoving ? 'var(--phys-svg-emerald-text)' : 'var(--phys-svg-indigo-text)'" stroke="var(--phys-svg-point-stroke)" stroke-width="2" />
          <text :x="fx(appliedF)" :y="Math.max(22, fy(fr.frictionForce) - 10)" text-anchor="middle" font-size="10" font-weight="700" fill="var(--phys-svg-text)">
            f = {{ fmtForce(fr.frictionForce, 0) }} N
          </text>
        </svg>
      </div>

      <div class="min-w-0 lg:col-span-5 space-y-3">
        <label class="block space-y-1">
          <div class="flex justify-between text-xs"><span class="font-semibold text-indigo-700 dark:text-indigo-300">水平施力 F</span><span class="font-mono">{{ appliedF }} N</span></div>
          <USlider v-model="appliedF" :min="0" :max="240" :step="2" color="primary" @update:model-value="emit('complete')" />
        </label>
        <label class="block space-y-1">
          <div class="flex justify-between text-xs"><span class="font-semibold text-slate-700 dark:text-slate-200">物體質量 m</span><span class="font-mono">{{ mass }} kg</span></div>
          <USlider v-model="mass" :min="5" :max="30" :step="1" color="primary" @update:model-value="emit('complete')" />
        </label>
        <div class="grid grid-cols-2 gap-3">
          <div class="rounded-xl border border-amber-200 bg-amber-50/70 p-3 dark:border-amber-900/60 dark:bg-amber-950/30">
            <div class="text-xs text-amber-800 dark:text-amber-300">上限 f_s,max</div>
            <div class="mt-0.5 font-mono text-base font-bold text-amber-900 dark:text-amber-100">{{ fmtForce(fr.fsMax, 1) }} N</div>
          </div>
          <div class="rounded-xl border border-emerald-200 bg-emerald-50/70 p-3 dark:border-emerald-900/60 dark:bg-emerald-950/30">
            <div class="text-xs text-emerald-700 dark:text-emerald-300">淨力 F − f</div>
            <div class="mt-0.5 font-mono text-base font-bold text-emerald-900 dark:text-emerald-100">{{ fmtForce(fr.netForce, 1) }} N</div>
          </div>
        </div>
        <UAlert :color="fr.isMoving ? 'success' : 'primary'" variant="subtle" :title="fr.stateZh" />
      </div>
    </div>
  </section>
</template>
