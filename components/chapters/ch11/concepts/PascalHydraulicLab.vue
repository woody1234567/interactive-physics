<script setup lang="ts">
import { calcHydraulicLift, formatCompact } from '~/utils/ch11Phys'

const emit = defineEmits<{ (e: 'complete'): void }>()

const r1Cm = ref(1.2)
const r2Cm = ref(15)
const outputForceN = ref(20500)
const heightDiffM = ref(0) // positive => output piston is LOWER than input piston

const lift = computed(() =>
  calcHydraulicLift(r1Cm.value / 100, r2Cm.value / 100, outputForceN.value, heightDiffM.value, 800, 0.1)
)

const leftW = computed(() => 26 + Math.min(34, r1Cm.value * 7))
const rightW = computed(() => 64 + Math.min(90, r2Cm.value * 3.8))
const rightTopY = computed(() => 104 + Math.max(-24, Math.min(36, heightDiffM.value * 14)))

function applyPreset(r1: number, r2: number, f2: number, h: number) {
  r1Cm.value = r1
  r2Cm.value = r2
  outputForceN.value = f2
  heightDiffM.value = h
  emit('complete')
}

function resetDefaults() {
  applyPreset(1.2, 15, 20500, 0)
}
</script>

<template>
  <section class="rounded-2xl border border-slate-200 bg-white p-4 sm:p-6 shadow-sm dark:border-slate-800 dark:bg-slate-900 space-y-5">
    <div class="flex flex-col gap-3 sm:flex-row sm:items-center sm:justify-between">
      <div>
        <h2 class="text-lg sm:text-xl font-bold text-slate-900 dark:text-slate-100">
          帕斯卡原理：液壓舉升機模擬室
        </h2>
        <p class="mt-0.5 text-xs sm:text-sm text-slate-600 dark:text-slate-400">
          調整大小活塞半徑與高度差 h，觀察省力倍率 (r₂/r₁)²、行程比 d₁/d₂ 與作功守恆。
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

    <div class="rounded-xl border-l-4 border-amber-400 bg-amber-50/60 p-4 text-xs sm:text-sm leading-relaxed text-slate-700 dark:bg-amber-950/30 dark:text-slate-300">
      <div class="mb-1 text-xs font-bold uppercase tracking-wider text-amber-800 dark:text-amber-300">
        背景故事 · 輕推 131 牛頓，憑什麼舉起 2 噸重的汽車？
      </div>
      密閉液壓油無法壓縮，在輸入端施加的額外壓力 ΔP = F₁/A₁ 會完整無損地傳到輸出端。當輸出活塞面積是輸入的 156 倍時，推力就放大 156 倍！但別忘了能量守恆：小活塞必須往下推 <strong>156 倍的距離</strong>，輸入功永遠等於輸出功。
    </div>

    <div class="flex flex-wrap gap-2">
      <UButton size="xs" color="neutral" variant="soft" @click="applyPreset(1.2, 15, 20500, 0)">等高汽車舉升 (F₁≈131 N)</UButton>
      <UButton size="xs" color="neutral" variant="soft" @click="applyPreset(1.2, 15, 20500, 1.1)">輸出端低 1.1 m (F₁≈127 N)</UButton>
      <UButton size="xs" color="neutral" variant="soft" @click="applyPreset(2.0, 10, 10000, 0)">25 倍放大倍率</UButton>
    </div>

    <div class="grid grid-cols-1 gap-5 lg:grid-cols-12">
      <div class="min-w-0 lg:col-span-7 rounded-xl border border-slate-200 bg-slate-50/50 p-3 sm:p-4 dark:border-slate-800 dark:bg-slate-800/40">
        <svg viewBox="0 0 440 245" class="h-auto w-full max-w-full select-none" role="img" aria-label="液壓舉升機示意圖">
          <defs>
            <marker id="ch11-c4-down" viewBox="0 0 10 10" refX="8" refY="5" markerWidth="6" markerHeight="6" orient="auto">
              <path d="M 0 1 L 10 5 L 0 9 z" fill="var(--phys-svg-indigo-text)" />
            </marker>
            <marker id="ch11-c4-up" viewBox="0 0 10 10" refX="8" refY="5" markerWidth="6" markerHeight="6" orient="auto">
              <path d="M 0 1 L 10 5 L 0 9 z" fill="var(--phys-svg-amber-text)" />
            </marker>
          </defs>

          <!-- Hydraulic oil connected body -->
          <path
            :d="`M ${100 - leftW / 2} 104 L ${100 + leftW / 2} 104 L ${100 + leftW / 2} 174 L ${310 - rightW / 2} 174 L ${310 - rightW / 2} ${rightTopY} L ${310 + rightW / 2} ${rightTopY} L ${310 + rightW / 2} 204 L ${100 - leftW / 2} 204 Z`"
            fill="var(--phys-svg-area-amber)"
            stroke="var(--phys-svg-amber-text)"
            stroke-width="2"
          />

          <!-- Left Piston -->
          <rect :x="100 - leftW / 2" y="92" :width="leftW" height="12" rx="3" fill="var(--phys-svg-axis)" />
          <line x1="100" y1="42" x2="100" y2="86" stroke="var(--phys-svg-indigo-text)" stroke-width="3" marker-end="url(#ch11-c4-down)" />
          <text x="100" y="34" text-anchor="middle" font-size="11" font-weight="700" fill="var(--phys-svg-indigo-text)">
            F₁ = {{ formatCompact(lift.inputForceN, 1) }} N
          </text>
          <text x="100" y="222" text-anchor="middle" font-size="10" fill="var(--phys-svg-muted)">r₁ = {{ r1Cm.toFixed(1) }} cm</text>

          <!-- Right Piston + Car block -->
          <rect :x="310 - rightW / 2" :y="rightTopY - 12" :width="rightW" height="12" rx="3" fill="var(--phys-svg-axis)" />
          <rect :x="310 - 44" :y="rightTopY - 46" width="88" height="32" rx="6" fill="var(--phys-svg-area-emerald)" stroke="var(--phys-svg-emerald-text)" stroke-width="1.8" />
          <text x="310" :y="rightTopY - 26" text-anchor="middle" font-size="11" font-weight="700" fill="var(--phys-svg-emerald-text)">
            F₂ = {{ formatCompact(outputForceN, 0) }} N
          </text>
          <line x1="398" :y1="rightTopY + 10" x2="398" :y2="rightTopY - 38" stroke="var(--phys-svg-amber-text)" stroke-width="3" marker-end="url(#ch11-c4-up)" />
          <text x="310" y="222" text-anchor="middle" font-size="10" fill="var(--phys-svg-muted)">r₂ = {{ r2Cm.toFixed(1) }} cm</text>

          <!-- Height difference guide -->
          <g v-if="Math.abs(heightDiffM) > 0.05">
            <line x1="120" y1="104" x2="230" y2="104" stroke="var(--phys-svg-rose-text)" stroke-dasharray="4 3" stroke-width="1.2" />
            <text x="195" :y="104 + (rightTopY - 104) / 2" text-anchor="middle" font-size="10" font-weight="700" fill="var(--phys-svg-rose-text)">
              h = {{ heightDiffM > 0 ? '+' : '' }}{{ heightDiffM.toFixed(1) }} m
            </text>
          </g>

          <text x="205" y="193" text-anchor="middle" font-size="10" font-weight="600" fill="var(--phys-svg-amber-text)">
            液壓油 ρ = 800 kg/m³ · 力放大倍率 {{ lift.mechanicalAdvantage.toFixed(1) }}×
          </text>
        </svg>
      </div>

      <div class="min-w-0 lg:col-span-5 flex flex-col justify-between gap-4">
        <div class="space-y-3.5">
          <label class="block space-y-1">
            <div class="flex items-center justify-between text-xs sm:text-sm">
              <span class="font-semibold text-indigo-700 dark:text-indigo-300">輸入小活塞半徑 r₁</span>
              <span class="font-mono text-slate-700 dark:text-slate-200">{{ r1Cm.toFixed(1) }} cm</span>
            </div>
            <USlider v-model="r1Cm" :min="0.6" :max="4" :step="0.2" color="primary" @update:model-value="emit('complete')" />
          </label>

          <label class="block space-y-1">
            <div class="flex items-center justify-between text-xs sm:text-sm">
              <span class="font-semibold text-emerald-700 dark:text-emerald-300">輸出大活塞半徑 r₂</span>
              <span class="font-mono text-slate-700 dark:text-slate-200">{{ r2Cm.toFixed(1) }} cm</span>
            </div>
            <USlider v-model="r2Cm" :min="6" :max="24" :step="0.5" color="success" @update:model-value="emit('complete')" />
          </label>

          <label class="block space-y-1">
            <div class="flex items-center justify-between text-xs sm:text-sm">
              <span class="font-semibold text-amber-700 dark:text-amber-300">舉升負載 F₂</span>
              <span class="font-mono text-slate-700 dark:text-slate-200">{{ outputForceN }} N</span>
            </div>
            <USlider v-model="outputForceN" :min="5000" :max="40000" :step="500" color="warning" @update:model-value="emit('complete')" />
          </label>

          <label class="block space-y-1">
            <div class="flex items-center justify-between text-xs sm:text-sm">
              <span class="font-semibold text-rose-700 dark:text-rose-300">高度差 h = y₁ − y₂（正：輸出較低）</span>
              <span class="font-mono text-slate-700 dark:text-slate-200">{{ heightDiffM >= 0 ? '+' : '' }}{{ heightDiffM.toFixed(1) }} m</span>
            </div>
            <USlider v-model="heightDiffM" :min="-2" :max="2" :step="0.1" color="error" @update:model-value="emit('complete')" />
          </label>
        </div>

        <div class="grid grid-cols-2 gap-2.5">
          <div class="rounded-xl bg-slate-50 p-3 border border-slate-200 dark:bg-slate-800/60 dark:border-slate-700">
            <div class="text-xs text-slate-500 dark:text-slate-400">若負載升 0.10 m，需壓 d₁</div>
            <div class="mt-0.5 text-base font-bold font-mono text-indigo-700 dark:text-indigo-300">{{ lift.displacement1M.toFixed(2) }} m</div>
          </div>
          <div class="rounded-xl bg-slate-50 p-3 border border-slate-200 dark:bg-slate-800/60 dark:border-slate-700">
            <div class="text-xs text-slate-500 dark:text-slate-400">輸入／輸出功（等高）</div>
            <div class="mt-0.5 text-base font-bold font-mono text-emerald-700 dark:text-emerald-300">{{ formatCompact(lift.workOutJ, 0) }} J</div>
          </div>
        </div>
      </div>
    </div>
  </section>
</template>
