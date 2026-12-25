<script setup lang="ts">
import { evaluateDampedDisplacement } from '~/utils/ch10Phys'

const emit = defineEmits<{ (e: 'complete'): void }>()

const zeta = ref(0.2)

const regime = computed(() => {
  if (zeta.value < 0.01) return { label: '無阻尼 (ζ = 0)', color: 'primary' as const }
  if (zeta.value < 0.99) return { label: '欠阻尼 (ζ < 1)', color: 'warning' as const }
  if (zeta.value <= 1.02) return { label: '臨界阻尼 (ζ = 1)', color: 'success' as const }
  return { label: '過阻尼 (ζ > 1)', color: 'error' as const }
})

const curvePoints = computed(() => {
  const pts: string[] = []
  for (let i = 0; i <= 120; i++) {
    const t = (i / 120) * 5
    const yVal = evaluateDampedDisplacement(t, zeta.value, 4.0, 1.0)
    const x = 35 + (i / 120) * 385
    const y = 105 - yVal * 70
    pts.push(`${x.toFixed(1)},${y.toFixed(1)}`)
  }
  return pts.join(' ')
})

function mark() {
  emit('complete')
}

function setZeta(v: number) {
  zeta.value = v
  mark()
}

function resetDefaults() {
  zeta.value = 0.2
}
</script>

<template>
  <div class="space-y-6">
    <section class="rounded-2xl border border-slate-200 bg-white p-4 sm:p-6 shadow-sm dark:border-slate-800 dark:bg-slate-900 space-y-5">
      <div class="flex flex-col gap-3 sm:flex-row sm:items-center sm:justify-between">
        <div>
          <h2 class="text-lg sm:text-xl font-bold text-slate-900 dark:text-slate-100">
            阻尼簡諧運動：汽車避震器怎麼讓車身平穩？
          </h2>
          <p class="mt-0.5 text-xs sm:text-sm text-slate-600 dark:text-slate-400">
            一鍵切換四種阻尼程度，觀察位移衰減曲線 y(t) 回歸平衡的速度與晃動次數。
          </p>
        </div>
        <UButton icon="i-lucide-rotate-ccw" variant="soft" color="neutral" size="xs" class="self-start sm:self-auto shrink-0" @click="resetDefaults">
          重設預設值
        </UButton>
      </div>

      <div class="rounded-xl border-l-4 border-indigo-400 bg-indigo-50/60 p-4 text-xs sm:text-sm leading-relaxed text-slate-700 dark:bg-indigo-950/35 dark:text-slate-300">
        <div class="mb-1 text-xs font-bold uppercase tracking-wider text-indigo-800 dark:text-indigo-300">
          背景故事 · 臨界阻尼的黃金平衡
        </div>
        壓過減速丘後，如果沒有避震器（無阻尼），車身會像彈簧床一樣上下不停晃動；阻尼太強（過阻尼）則回彈太僵硬緩慢。工程師常瞄準<strong>臨界阻尼（ζ = 1）</strong>附近，以最短時間平順消掉振動！
      </div>

      <div class="flex flex-wrap gap-2">
        <UButton size="xs" variant="soft" color="primary" @click="setZeta(0)">無阻尼 (0)</UButton>
        <UButton size="xs" variant="soft" color="warning" @click="setZeta(0.2)">欠阻尼 (0.2)</UButton>
        <UButton size="xs" variant="soft" color="success" @click="setZeta(1.0)">臨界阻尼 (1.0)</UButton>
        <UButton size="xs" variant="soft" color="error" @click="setZeta(2.2)">過阻尼 (2.2)</UButton>
        <UBadge :color="regime.color" variant="subtle" size="sm">{{ regime.label }}</UBadge>
      </div>

      <div class="space-y-1">
        <div class="flex justify-between text-xs font-semibold">
          <span>阻尼比 ζ</span>
          <span class="font-mono">{{ zeta.toFixed(2) }}</span>
        </div>
        <input v-model.number="zeta" type="range" min="0" max="2.5" step="0.05" class="phys-slider" @input="mark">
      </div>

      <div class="rounded-xl border border-slate-200 bg-slate-50/50 p-3 dark:border-slate-800 dark:bg-slate-800/40">
        <svg viewBox="0 0 440 205" class="w-full h-auto max-w-full select-none">
          <line x1="35" y1="105" x2="420" y2="105" stroke="var(--phys-svg-axis)" stroke-width="1.5" stroke-dasharray="4 3" />
          <line x1="35" y1="20" x2="35" y2="185" stroke="var(--phys-svg-axis)" stroke-width="1.5" />
          <polyline :points="curvePoints" fill="none" stroke="#4f46e5" stroke-width="3" stroke-linejoin="round" />
          <text x="228" y="198" text-anchor="middle" font-size="11" font-weight="600" fill="var(--phys-svg-text)">時間 t (s)</text>
        </svg>
      </div>
    </section>
  </div>
</template>
