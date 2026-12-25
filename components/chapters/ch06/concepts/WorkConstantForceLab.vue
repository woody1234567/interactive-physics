<script setup lang="ts">
import { computeWorkConstantForce, degToRad } from '~/utils/ch06Phys'

const emit = defineEmits<{ (e: 'complete'): void }>()

const mode = ref<'pull' | 'lift'>('pull')
const forceN = ref(45)
const thetaDeg = ref(50)
const displacementM = ref(75)
const liftDir = ref<'up' | 'down'>('up')

const activeTheta = computed(() => {
  if (mode.value === 'lift') return liftDir.value === 'up' ? 0 : 180
  return thetaDeg.value
})
const activeForce = computed(() => (mode.value === 'lift' ? 710 : forceN.value))
const activeDisp = computed(() => (mode.value === 'lift' ? 0.65 : displacementM.value))

const result = computed(() =>
  computeWorkConstantForce(activeForce.value, activeTheta.value, activeDisp.value)
)

const statusBadge = computed(() => {
  if (result.value.classification === 'positive') {
    return { label: '正功（輸入能量）', color: 'success' as const }
  }
  if (result.value.classification === 'negative') {
    return { label: '負功（移除能量）', color: 'error' as const }
  }
  return { label: '零功（不改變能量）', color: 'neutral' as const }
})

// Force vector arrow endpoint in SVG coordinates (box center at 140, 148)
const vecLen = computed(() => Math.min(95, 35 + (activeForce.value / 100) * 55))
const fx = computed(() => {
  if (mode.value === 'lift') return 220
  const rad = degToRad(activeTheta.value)
  return 140 + vecLen.value * Math.cos(rad)
})
const fy = computed(() => {
  if (mode.value === 'lift') return 140 - (liftDir.value === 'up' ? 75 : 75)
  const rad = degToRad(activeTheta.value)
  return 148 - vecLen.value * Math.sin(rad)
})

function mark() {
  emit('complete')
}

function setPreset(f: number, t: number, s: number) {
  mode.value = 'pull'
  forceN.value = f
  thetaDeg.value = t
  displacementM.value = s
  mark()
}

function switchMode(next: 'pull' | 'lift') {
  mode.value = next
  mark()
}

function resetDefaults() {
  mode.value = 'pull'
  forceN.value = 45
  thetaDeg.value = 50
  displacementM.value = 75
  liftDir.value = 'up'
}
</script>

<template>
  <div class="space-y-6">
    <section class="rounded-2xl border border-slate-200 bg-white p-4 sm:p-6 shadow-sm dark:border-slate-800 dark:bg-slate-900 space-y-5">
      <div class="flex flex-col gap-3 sm:flex-row sm:items-center sm:justify-between">
        <div>
          <h2 class="text-lg sm:text-xl font-bold text-slate-900 dark:text-slate-100">
            定力做功分解室：角度如何決定正功、零功與負功？
          </h2>
          <p class="mt-0.5 text-xs sm:text-sm text-slate-600 dark:text-slate-400">
            調整施力大小 F、夾角 θ 與位移 s，即時觀察沿位移分力 F cos θ 與做功正負號。
          </p>
        </div>
        <UButton
          icon="i-lucide-rotate-ccw"
          variant="soft"
          color="neutral"
          size="xs"
          class="self-start sm:self-auto shrink-0"
          @click="resetDefaults"
        >
          重設預設值
        </UButton>
      </div>

      <!-- Background Story -->
      <div class="rounded-xl border-l-4 border-amber-400 bg-amber-50/60 p-4 text-xs sm:text-sm leading-relaxed text-slate-700 dark:bg-amber-950/30 dark:text-slate-300">
        <div class="mb-1 text-xs font-bold uppercase tracking-wider text-amber-800 dark:text-amber-300">
          背景故事 · 拉行李箱與推牆的差別
        </div>
        拖著登機箱走過機場大廳時，你的手臂斜向上施力，但行李箱卻只在地面水平滑動——真正把能量傳遞給行李箱前進的，只有「沿著移動方向」的那一部分分力。至於死命推著不動的牆壁，因為位移為零，即使滿頭大汗，物理上的「功」依然是零！
      </div>

      <!-- Mode Switcher & Presets -->
      <div class="flex flex-wrap gap-2">
        <UButton
          size="xs"
          :color="mode === 'pull' ? 'primary' : 'neutral'"
          :variant="mode === 'pull' ? 'solid' : 'outline'"
          @click="switchMode('pull')"
        >
          拉行李箱模式
        </UButton>
        <UButton
          size="xs"
          :color="mode === 'lift' ? 'primary' : 'neutral'"
          :variant="mode === 'lift' ? 'solid' : 'outline'"
          @click="switchMode('lift')"
        >
          臥推舉重模式
        </UButton>
        <template v-if="mode === 'pull'">
          <UButton size="xs" variant="soft" color="neutral" @click="setPreset(45, 50, 75)">
            登機箱（50°）
          </UButton>
          <UButton size="xs" variant="soft" color="neutral" @click="setPreset(60, 0, 10)">
            水平推（0°）
          </UButton>
          <UButton size="xs" variant="soft" color="neutral" @click="setPreset(60, 90, 10)">
            垂直提（90°）
          </UButton>
          <UButton size="xs" variant="soft" color="neutral" @click="setPreset(60, 180, 10)">
            煞車阻力（180°）
          </UButton>
          <UButton size="xs" variant="soft" color="neutral" @click="setPreset(80, 0, 0)">
            推不動的牆（s = 0）
          </UButton>
        </template>
      </div>

      <!-- Main Split Layout -->
      <div class="grid grid-cols-1 gap-4 lg:grid-cols-12 lg:gap-6">
        <!-- Controls -->
        <div class="min-w-0 space-y-4 lg:col-span-5">
          <div v-if="mode === 'pull'" class="space-y-4 rounded-xl border border-slate-200 p-4 dark:border-slate-800">
            <div class="space-y-1.5">
              <div class="flex items-center justify-between text-xs sm:text-sm font-semibold">
                <span class="text-slate-700 dark:text-slate-300">施力大小 F</span>
                <span class="font-mono text-indigo-700 dark:text-indigo-300">{{ forceN.toFixed(0) }} N</span>
              </div>
              <input v-model.number="forceN" type="range" min="0" max="100" step="1" class="phys-slider" @input="mark">
            </div>

            <div class="space-y-1.5">
              <div class="flex items-center justify-between text-xs sm:text-sm font-semibold">
                <span class="text-slate-700 dark:text-slate-300">力與位移夾角 θ</span>
                <span class="font-mono text-amber-700 dark:text-amber-300">{{ thetaDeg }}°</span>
              </div>
              <input v-model.number="thetaDeg" type="range" min="0" max="180" step="1" class="phys-slider-amber" @input="mark">
            </div>

            <div class="space-y-1.5">
              <div class="flex items-center justify-between text-xs sm:text-sm font-semibold">
                <span class="text-slate-700 dark:text-slate-300">位移大小 s</span>
                <span class="font-mono text-emerald-700 dark:text-emerald-300">{{ displacementM }} m</span>
              </div>
              <input v-model.number="displacementM" type="range" min="0" max="100" step="1" class="phys-slider-emerald" @input="mark">
            </div>
          </div>

          <div v-else class="space-y-3 rounded-xl border border-slate-200 p-4 dark:border-slate-800">
            <p class="text-xs sm:text-sm leading-relaxed text-slate-600 dark:text-slate-400">
              雙手以 <strong>710 N</strong> 等速推動槓鈴移動 <strong>0.65 m</strong>。切換「上舉」與「下放」觀察雙手施力做功的正負號變化：
            </p>
            <div class="flex flex-wrap gap-2">
              <UButton
                size="sm"
                :color="liftDir === 'up' ? 'success' : 'neutral'"
                :variant="liftDir === 'up' ? 'solid' : 'outline'"
                @click="liftDir = 'up'; mark()"
              >
                向上舉起（θ = 0°）
              </UButton>
              <UButton
                size="sm"
                :color="liftDir === 'down' ? 'error' : 'neutral'"
                :variant="liftDir === 'down' ? 'solid' : 'outline'"
                @click="liftDir = 'down'; mark()"
              >
                等速下放（θ = 180°）
              </UButton>
            </div>
            <p class="text-xs text-slate-500 dark:text-slate-400">
              提示：完成一次「上舉 +461.5 J」加上「下放 −461.5 J」，來回淨功剛好為 <strong>0 J</strong>。
            </p>
          </div>

          <!-- KPI Pair + Result -->
          <div class="grid grid-cols-2 gap-3">
            <div class="rounded-xl border border-slate-200 bg-slate-50/70 p-3 dark:border-slate-800 dark:bg-slate-800/50">
              <div class="text-[11px] font-medium text-slate-500 dark:text-slate-400">
                平行分力 F cos θ
              </div>
              <div class="mt-0.5 font-mono text-base font-bold text-slate-900 dark:text-slate-100">
                {{ result.fParallel.toFixed(1) }} N
              </div>
            </div>
            <div class="rounded-xl border border-slate-200 bg-slate-50/70 p-3 dark:border-slate-800 dark:bg-slate-800/50">
              <div class="text-[11px] font-medium text-slate-500 dark:text-slate-400">
                垂直分力 F sin θ
              </div>
              <div class="mt-0.5 font-mono text-base font-bold text-slate-900 dark:text-slate-100">
                {{ result.fPerp.toFixed(1) }} N
              </div>
            </div>
          </div>

          <div class="rounded-xl border border-indigo-200 bg-indigo-50/60 p-4 dark:border-indigo-900 dark:bg-indigo-950/35 space-y-2">
            <div class="flex items-center justify-between gap-2">
              <span class="text-xs font-semibold text-indigo-800 dark:text-indigo-200">
                所做之功 W = (F cos θ)s
              </span>
              <UBadge :color="statusBadge.color" variant="subtle" size="sm">
                {{ statusBadge.label }}
              </UBadge>
            </div>
            <div class="font-mono text-2xl font-extrabold text-indigo-900 dark:text-indigo-100">
              {{ result.work >= 0 ? (result.work === 0 ? '0.0' : `+${result.work.toFixed(1)}`) : result.work.toFixed(1) }} J
            </div>
            <div class="text-[11px] font-mono text-slate-600 dark:text-slate-400">
              ({{ activeForce }} × cos {{ activeTheta }}°) × {{ activeDisp }} m
            </div>
          </div>
        </div>

        <!-- SVG Diagram -->
        <div class="min-w-0 lg:col-span-7 flex flex-col">
          <div class="flex-1 rounded-xl border border-slate-200 bg-slate-50/50 p-3 sm:p-4 dark:border-slate-800 dark:bg-slate-800/40 flex items-center justify-center">
            <svg
              v-if="mode === 'pull'"
              viewBox="0 0 440 230"
              class="w-full h-auto max-w-full select-none"
              role="img"
              aria-label="定力與位移角度分解示意圖"
            >
              <defs>
                <marker id="ch06-arr-indigo" viewBox="0 0 10 10" refX="8" refY="5" markerWidth="6" markerHeight="6" orient="auto-start-reverse">
                  <path d="M 0 1 L 10 5 L 0 9 z" fill="#4f46e5" />
                </marker>
                <marker id="ch06-arr-emerald" viewBox="0 0 10 10" refX="8" refY="5" markerWidth="6" markerHeight="6" orient="auto-start-reverse">
                  <path d="M 0 1 L 10 5 L 0 9 z" fill="#059669" />
                </marker>
                <marker id="ch06-arr-amber" viewBox="0 0 10 10" refX="8" refY="5" markerWidth="6" markerHeight="6" orient="auto-start-reverse">
                  <path d="M 0 1 L 10 5 L 0 9 z" fill="#d97706" />
                </marker>
              </defs>

              <!-- Ground -->
              <line x1="20" y1="185" x2="420" y2="185" stroke="var(--phys-svg-axis)" stroke-width="2" />
              <!-- Subtle grid -->
              <line x1="140" y1="25" x2="140" y2="185" stroke="var(--phys-svg-grid)" stroke-dasharray="4 4" />

              <!-- Displacement arrow -->
              <line
                v-if="displacementM > 0"
                x1="140"
                y1="205"
                :x2="140 + Math.max(40, (displacementM / 100) * 230)"
                y2="205"
                stroke="#059669"
                stroke-width="3"
                marker-end="url(#ch06-arr-emerald)"
              />
              <text
                x="230"
                y="223"
                text-anchor="middle"
                font-size="11"
                font-weight="600"
                fill="var(--phys-svg-emerald-text)"
              >
                {{ displacementM > 0 ? `位移 s = ${displacementM} m →` : 's = 0 m（靜止不動，做零功）' }}
              </text>

              <!-- Suitcase Box -->
              <rect
                x="110"
                y="115"
                width="60"
                height="58"
                rx="8"
                fill="var(--phys-svg-area-indigo)"
                stroke="#4f46e5"
                stroke-width="2"
              />
              <circle cx="122" cy="179" r="6" fill="var(--phys-svg-axis)" />
              <circle cx="158" cy="179" r="6" fill="var(--phys-svg-axis)" />
              <text x="140" y="149" text-anchor="middle" font-size="11" font-weight="700" fill="var(--phys-svg-indigo-text)">
                行李箱
              </text>

              <!-- Projection dashed lines -->
              <line
                :x1="fx"
                :y1="fy"
                :x2="fx"
                y2="148"
                stroke="var(--phys-svg-muted)"
                stroke-width="1.5"
                stroke-dasharray="4 3"
              />

              <!-- Parallel component arrow -->
              <line
                v-if="Math.abs(result.fParallel) > 0.5 && activeForce > 0"
                x1="140"
                y1="148"
                :x2="fx"
                y2="148"
                stroke="#d97706"
                stroke-width="3"
                marker-end="url(#ch06-arr-amber)"
              />

              <!-- Main Force vector -->
              <line
                v-if="activeForce > 0"
                x1="140"
                y1="148"
                :x2="fx"
                :y2="fy"
                stroke="#4f46e5"
                stroke-width="3.5"
                marker-end="url(#ch06-arr-indigo)"
              />

              <!-- Labels -->
              <text
                :x="fx + (fx >= 140 ? 8 : -8)"
                :y="fy - 6"
                :text-anchor="fx >= 140 ? 'start' : 'end'"
                font-size="12"
                font-weight="700"
                fill="var(--phys-svg-indigo-text)"
              >
                F⃗ = {{ activeForce }} N
              </text>
              <text
                :x="(140 + fx) / 2"
                y="138"
                text-anchor="middle"
                font-size="11"
                font-weight="600"
                fill="var(--phys-svg-amber-text)"
              >
                F cos θ = {{ result.fParallel.toFixed(1) }} N
              </text>
              <text
                x="140"
                y="26"
                text-anchor="middle"
                font-size="12"
                font-weight="700"
                fill="var(--phys-svg-text)"
              >
                θ = {{ activeTheta }}°　（cos θ = {{ Math.cos(degToRad(activeTheta)).toFixed(2) }}）
              </text>
            </svg>

            <!-- Lift Mode SVG -->
            <svg
              v-else
              viewBox="0 0 440 230"
              class="w-full h-auto max-w-full select-none"
              role="img"
              aria-label="臥推舉重上舉與下放做功示意圖"
            >
              <defs>
                <marker id="ch06-lift-force" viewBox="0 0 10 10" refX="8" refY="5" markerWidth="6" markerHeight="6" orient="auto-start-reverse">
                  <path d="M 0 1 L 10 5 L 0 9 z" fill="#4f46e5" />
                </marker>
                <marker id="ch06-lift-disp" viewBox="0 0 10 10" refX="8" refY="5" markerWidth="6" markerHeight="6" orient="auto-start-reverse">
                  <path d="M 0 1 L 10 5 L 0 9 z" fill="#059669" />
                </marker>
              </defs>

              <!-- Bench -->
              <rect x="130" y="185" width="180" height="16" rx="6" fill="var(--phys-svg-grid)" stroke="var(--phys-svg-axis)" stroke-width="1.5" />
              <!-- Barbell -->
              <line x1="115" y1="110" x2="325" y2="110" stroke="var(--phys-svg-axis)" stroke-width="6" stroke-linecap="round" />
              <rect x="125" y="80" width="18" height="60" rx="4" fill="var(--phys-svg-area-indigo)" stroke="#4f46e5" stroke-width="2" />
              <rect x="297" y="80" width="18" height="60" rx="4" fill="var(--phys-svg-area-indigo)" stroke="#4f46e5" stroke-width="2" />

              <!-- Upward hand force -->
              <line x1="190" y1="110" x2="190" y2="42" stroke="#4f46e5" stroke-width="3.5" marker-end="url(#ch06-lift-force)" />
              <text x="176" y="54" text-anchor="end" font-size="12" font-weight="700" fill="var(--phys-svg-indigo-text)">
                雙手推力 F⃗ = 710 N ↑
              </text>

              <!-- Displacement -->
              <line
                x1="255"
                :y1="liftDir === 'up' ? 140 : 48"
                x2="255"
                :y2="liftDir === 'up' ? 48 : 140"
                stroke="#059669"
                stroke-width="3.5"
                marker-end="url(#ch06-lift-disp)"
              />
              <text x="270" y="96" text-anchor="start" font-size="12" font-weight="700" fill="var(--phys-svg-emerald-text)">
                {{ liftDir === 'up' ? '位移 s ↑ (θ = 0°)' : '位移 s ↓ (θ = 180°)' }}
              </text>

              <text x="220" y="218" text-anchor="middle" font-size="12" font-weight="700" fill="var(--phys-svg-text)">
                {{ liftDir === 'up' ? 'W = +461.5 J（上舉輸入能量）' : 'W = −461.5 J（下放移除能量）' }}
              </text>
            </svg>
          </div>
        </div>
      </div>
    </section>
  </div>
</template>
