<script setup lang="ts">
import { computeImpulse } from '~/utils/ch07Phys'

const emit = defineEmits<{ (e: 'complete'): void }>()

const massKg = ref(0.14)
const v0Ms = ref(-38)
const vfMs = ref(58)
const deltaTMs = ref(1.6)

const result = computed(() =>
  computeImpulse(massKg.value, v0Ms.value, vfMs.value, deltaTMs.value / 1000)
)

// Visual pulse curve normalized for SVG: fixed area represents impulse
const pulseWidthPx = computed(() => Math.max(24, Math.min(280, (deltaTMs.value / 10) * 260)))
const pulseHeightPx = computed(() => {
  // Make height proportional to avg force magnitude relative to a 10000 N scale
  return Math.max(18, Math.min(140, (Math.abs(result.value.avgForce) / 10000) * 125))
})
const pulsePath = computed(() => {
  const cx = 220
  const base = 185
  const hw = pulseWidthPx.value / 2
  const h = pulseHeightPx.value * 1.4
  return `M ${cx - hw} ${base} Q ${cx - hw * 0.4} ${base - h} ${cx} ${base - h} Q ${cx + hw * 0.4} ${base - h} ${cx + hw} ${base} Z`
})

function mark() {
  emit('complete')
}

function preset(m: number, v0: number, vf: number, dtMs: number) {
  massKg.value = m
  v0Ms.value = v0
  vfMs.value = vf
  deltaTMs.value = dtMs
  mark()
}

function resetDefaults() {
  massKg.value = 0.14
  v0Ms.value = -38
  vfMs.value = 58
  deltaTMs.value = 1.6
}
</script>

<template>
  <div class="space-y-6">
    <section class="rounded-2xl border border-slate-200 bg-white p-4 sm:p-6 shadow-sm dark:border-slate-800 dark:bg-slate-900 space-y-5">
      <div class="flex flex-col gap-3 sm:flex-row sm:items-center sm:justify-between">
        <div>
          <h2 class="text-lg sm:text-xl font-bold text-slate-900 dark:text-slate-100">
            衝量與脈衝力實驗室：為什麼緩衝墊能保命？
          </h2>
          <p class="mt-0.5 text-xs sm:text-sm text-slate-600 dark:text-slate-400">
            觀察固定動量變化 Δp 時，拉長接觸時間 Δt 如何把尖銳的衝擊力峰值壓平。
          </p>
        </div>
        <UButton icon="i-lucide-rotate-ccw" variant="soft" color="neutral" size="xs" class="self-start sm:self-auto shrink-0" @click="resetDefaults">
          重設預設值
        </UButton>
      </div>

      <div class="rounded-xl border-l-4 border-indigo-400 bg-indigo-50/60 p-4 text-xs sm:text-sm leading-relaxed text-slate-700 dark:bg-indigo-950/35 dark:text-slate-300">
        <div class="mb-1 text-xs font-bold uppercase tracking-wider text-indigo-800 dark:text-indigo-300">
          背景故事 · 棒球強擊的 1.6 毫秒
        </div>
        棒球飛入本壘板被球棒狠狠擊出，接觸時間只有短短 <strong>1.6 毫秒</strong>，但球的動量卻瞬間從向左變成向右，球棒施加的平均力飆破 <strong>8,400 N</strong>（超過 850 公斤重！）。反過來，跳下時「彎膝緩衝」或汽車安全氣囊，則是刻意拉長 Δt，讓相同的衝量面積變得「又矮又寬」，大幅降低身體承受的平均力。
      </div>

      <div class="flex flex-wrap gap-2">
        <UButton size="xs" variant="soft" color="neutral" @click="preset(0.14, -38, 58, 1.6)">
          棒球強擊 (Δt = 1.6 ms)
        </UButton>
        <UButton size="xs" variant="soft" color="neutral" @click="preset(0.14, -38, 58, 6.4)">
          延長接觸 4 倍 (Δt = 6.4 ms)
        </UButton>
        <UButton size="xs" variant="soft" color="neutral" @click="preset(0.5, -12, 0, 2.5)">
          接球手僵硬接球
        </UButton>
        <UButton size="xs" variant="soft" color="neutral" @click="preset(0.5, -12, 0, 10)">
          接球手順勢後撤緩衝
        </UButton>
      </div>

      <div class="grid grid-cols-1 gap-4 lg:grid-cols-12 lg:gap-6">
        <div class="min-w-0 space-y-3 lg:col-span-5 rounded-xl border border-slate-200 p-4 dark:border-slate-800">
          <div class="space-y-1">
            <div class="flex justify-between text-xs font-semibold">
              <span>質量 m</span>
              <span class="font-mono text-indigo-700 dark:text-indigo-300">{{ massKg.toFixed(2) }} kg</span>
            </div>
            <input v-model.number="massKg" type="range" min="0.05" max="1.0" step="0.01" class="phys-slider" @input="mark">
          </div>
          <div class="space-y-1">
            <div class="flex justify-between text-xs font-semibold">
              <span>初速 v₀（向左為負）</span>
              <span class="font-mono">{{ v0Ms }} m/s</span>
            </div>
            <input v-model.number="v0Ms" type="range" min="-60" max="20" step="1" class="phys-slider" @input="mark">
          </div>
          <div class="space-y-1">
            <div class="flex justify-between text-xs font-semibold">
              <span>末速 v_f（向右為正）</span>
              <span class="font-mono">{{ vfMs }} m/s</span>
            </div>
            <input v-model.number="vfMs" type="range" min="-20" max="70" step="1" class="phys-slider-emerald" @input="mark">
          </div>
          <div class="space-y-1">
            <div class="flex justify-between text-xs font-semibold">
              <span>接觸時間 Δt</span>
              <span class="font-mono text-amber-700 dark:text-amber-300">{{ deltaTMs.toFixed(1) }} ms</span>
            </div>
            <input v-model.number="deltaTMs" type="range" min="1" max="10" step="0.2" class="phys-slider-amber" @input="mark">
          </div>

          <div class="grid grid-cols-2 gap-3 pt-1">
            <div class="rounded-xl bg-slate-50 border border-slate-200 p-3 dark:bg-slate-800/50 dark:border-slate-700">
              <div class="text-[11px] text-slate-500">衝量 J = Δp</div>
              <div class="font-mono text-base font-bold text-indigo-700 dark:text-indigo-300">{{ result.impulse.toFixed(2) }} N·s</div>
            </div>
            <div class="rounded-xl bg-slate-50 border border-slate-200 p-3 dark:bg-slate-800/50 dark:border-slate-700">
              <div class="text-[11px] text-slate-500">平均力 F̄ = J/Δt</div>
              <div class="font-mono text-base font-bold text-amber-700 dark:text-amber-300">{{ result.avgForce.toFixed(0) }} N</div>
            </div>
          </div>
        </div>

        <div class="min-w-0 lg:col-span-7 rounded-xl border border-slate-200 bg-slate-50/50 p-3 sm:p-4 dark:border-slate-800 dark:bg-slate-800/40">
          <svg viewBox="0 0 440 225" class="w-full h-auto max-w-full select-none" role="img" aria-label="衝擊力對時間脈衝面積圖">
            <line x1="40" y1="185" x2="405" y2="185" stroke="var(--phys-svg-axis)" stroke-width="2" />
            <line x1="40" y1="25" x2="40" y2="185" stroke="var(--phys-svg-axis)" stroke-width="2" />
            <path :d="pulsePath" fill="var(--phys-svg-area-indigo)" stroke="#4f46e5" stroke-width="2.5" />
            <!-- Average Force horizontal bar -->
            <rect
              :x="220 - pulseWidthPx / 2"
              :y="185 - pulseHeightPx"
              :width="pulseWidthPx"
              :height="pulseHeightPx"
              fill="none"
              stroke="#d97706"
              stroke-width="2"
              stroke-dasharray="5 3"
            />
            <text x="220" :y="Math.max(22, 178 - pulseHeightPx)" text-anchor="middle" font-size="11" font-weight="700" fill="var(--phys-svg-amber-text)">
              等效平均力 |F̄| = {{ Math.abs(result.avgForce).toFixed(0) }} N
            </text>
            <text x="220" y="206" text-anchor="middle" font-size="11" font-weight="600" fill="var(--phys-svg-text)">
              接觸時間 Δt = {{ deltaTMs.toFixed(1) }} ms（虛線矩形面積 = 衝量 J）
            </text>
            <text x="18" y="105" text-anchor="middle" font-size="11" font-weight="600" fill="var(--phys-svg-text)" transform="rotate(-90 18 105)">
              力 F(t)
            </text>
          </svg>
        </div>
      </div>
    </section>
  </div>
</template>
