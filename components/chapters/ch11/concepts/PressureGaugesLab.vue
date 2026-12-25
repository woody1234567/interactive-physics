<script setup lang="ts">
import {
  ATM_PA,
  MERCURY_DENSITY,
  WATER_DENSITY_4C,
  calcBarometerHeight,
  calcMaxSuctionHeight,
  convertPressureUnits,
  formatCompact
} from '~/utils/ch11Phys'

const emit = defineEmits<{ (e: 'complete'): void }>()

const atmFactor = ref(1.0) // fraction of sea level 1 atm
const gaugeKpa = ref(16)
const gaugeFluid = ref<'mercury' | 'water'>('mercury')

const atmPa = computed(() => ATM_PA * atmFactor.value)
const absPa = computed(() => Math.max(0, atmPa.value + gaugeKpa.value * 1000))
const actualGaugePa = computed(() => absPa.value - atmPa.value)

const fluidDensity = computed(() => (gaugeFluid.value === 'mercury' ? MERCURY_DENSITY : WATER_DENSITY_4C))
const hgBaroM = computed(() => calcBarometerHeight(atmPa.value, MERCURY_DENSITY))
const maxSuctionM = computed(() => calcMaxSuctionHeight(atmPa.value, WATER_DENSITY_4C))

const uTubeDiffM = computed(() => actualGaugePa.value / (fluidDensity.value * 9.8))
const units = computed(() => convertPressureUnits(absPa.value))

// Visual offsets for U-tube columns
const visualShift = computed(() => Math.max(-44, Math.min(44, (actualGaugePa.value / 40000) * 34)))
const baroPx = computed(() => 24 + (hgBaroM.value / 0.85) * 116)

function applyPreset(atmF: number, gKpa: number, fluid: 'mercury' | 'water') {
  atmFactor.value = atmF
  gaugeKpa.value = gKpa
  gaugeFluid.value = fluid
  emit('complete')
}

function resetDefaults() {
  applyPreset(1.0, 16, 'mercury')
}
</script>

<template>
  <section class="rounded-2xl border border-slate-200 bg-white p-4 sm:p-6 shadow-sm dark:border-slate-800 dark:bg-slate-900 space-y-5">
    <div class="flex flex-col gap-3 sm:flex-row sm:items-center sm:justify-between">
      <div>
        <h2 class="text-lg sm:text-xl font-bold text-slate-900 dark:text-slate-100">
          水銀氣壓計與開口 U 形管壓力計
        </h2>
        <p class="mt-0.5 text-xs sm:text-sm text-slate-600 dark:text-slate-400">
          調整環境大氣壓與鋼瓶表壓，即時觀察液柱高度變化與多種壓力單位換算。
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

    <div class="rounded-xl border-l-4 border-indigo-400 bg-indigo-50/60 p-4 text-xs sm:text-sm leading-relaxed text-slate-700 dark:bg-indigo-950/35 dark:text-slate-300">
      <div class="mb-1 text-xs font-bold uppercase tracking-wider text-indigo-800 dark:text-indigo-300">
        背景故事 · 地面抽水幫浦為何永遠抽不起 15 公尺深的井水？
      </div>
      抽水機其實不是「拉」水，而是抽低管內氣壓，讓外部大氣壓把水「推」上去。標準海平面大氣壓（1 atm = 101.3 kPa）最多只夠支撐 <strong>0.76 m 的水銀柱</strong>或 <strong>10.3 m 的水柱</strong>。遇到真空罐時表壓為負，但絕對壓力永遠不會低於零！
    </div>

    <div class="flex flex-wrap gap-2">
      <UButton size="xs" color="neutral" variant="soft" @click="applyPreset(1.0, 16, 'mercury')">正表壓鋼瓶 (+16 kPa)</UButton>
      <UButton size="xs" color="neutral" variant="soft" @click="applyPreset(1.0, -30, 'mercury')">真空食品罐 (−30 kPa)</UButton>
      <UButton size="xs" color="neutral" variant="soft" @click="applyPreset(0.75, 0, 'mercury')">高山低氣壓 (0.75 atm)</UButton>
      <UButton size="xs" color="neutral" variant="soft" @click="applyPreset(1.0, 10, 'water')">改用水柱測壓</UButton>
    </div>

    <div class="grid grid-cols-1 gap-5 lg:grid-cols-12">
      <div class="min-w-0 lg:col-span-7 rounded-xl border border-slate-200 bg-slate-50/50 p-3 sm:p-4 dark:border-slate-800 dark:bg-slate-800/40">
        <svg viewBox="0 0 440 235" class="h-auto w-full max-w-full select-none" role="img" aria-label="水銀氣壓計與U形管壓力計示意圖">
          <!-- Left: Mercury Barometer -->
          <rect x="14" y="14" width="150" height="206" rx="10" fill="var(--phys-svg-surface)" stroke="var(--phys-svg-grid)" stroke-width="1" />
          <text x="89" y="34" text-anchor="middle" font-size="11" font-weight="700" fill="var(--phys-svg-text)">水銀氣壓計</text>
          <!-- Basin -->
          <rect x="44" y="176" width="90" height="24" rx="4" fill="var(--phys-svg-area-amber)" stroke="var(--phys-svg-amber-text)" stroke-width="1.5" />
          <!-- Tube -->
          <rect x="78" y="46" width="22" height="140" fill="var(--phys-svg-surface-alt)" stroke="var(--phys-svg-axis)" stroke-width="1.5" />
          <rect x="79" :y="186 - baroPx" width="20" :height="baroPx" fill="var(--phys-svg-amber-text)" opacity="0.85" />
          <text x="89" :y="Math.max(58, 180 - baroPx - 4)" text-anchor="middle" font-size="10" fill="var(--phys-svg-muted)">真空</text>
          <text x="128" y="128" text-anchor="middle" font-size="10" font-weight="700" fill="var(--phys-svg-amber-text)">
            {{ (hgBaroM * 1000).toFixed(0) }} mm
          </text>
          <text x="89" y="214" text-anchor="middle" font-size="10" fill="var(--phys-svg-muted)">
            抽水極限 {{ maxSuctionM.toFixed(1) }} m
          </text>

          <!-- Right: Open U-Tube Manometer -->
          <rect x="178" y="14" width="248" height="206" rx="10" fill="var(--phys-svg-surface)" stroke="var(--phys-svg-grid)" stroke-width="1" />
          <text x="302" y="34" text-anchor="middle" font-size="11" font-weight="700" fill="var(--phys-svg-text)">
            開口 U 形管（{{ gaugeFluid === 'mercury' ? '水銀' : '水' }}）
          </text>

          <!-- Gas chamber -->
          <rect x="196" y="72" width="66" height="58" rx="10" fill="var(--phys-svg-area-indigo)" stroke="var(--phys-svg-indigo-text)" stroke-width="2" />
          <text x="229" y="98" text-anchor="middle" font-size="10" font-weight="700" fill="var(--phys-svg-indigo-text)">待測氣體</text>
          <text x="229" y="114" text-anchor="middle" font-size="10" fill="var(--phys-svg-indigo-text)">{{ (absPa / 1000).toFixed(1) }} kPa</text>

          <!-- Connector pipe -->
          <line x1="262" y1="100" x2="294" y2="100" stroke="var(--phys-svg-axis)" stroke-width="10" />
          <line x1="262" y1="100" x2="294" y2="100" stroke="var(--phys-svg-area-indigo)" stroke-width="6" />

          <!-- U-tube glass -->
          <path d="M 294 60 L 294 186 Q 294 202 310 202 L 352 202 Q 368 202 368 186 L 368 50" fill="none" stroke="var(--phys-svg-axis)" stroke-width="22" stroke-linecap="round" />
          <path d="M 294 60 L 294 186 Q 294 202 310 202 L 352 202 Q 368 202 368 186 L 368 50" fill="none" stroke="var(--phys-svg-surface-alt)" stroke-width="18" stroke-linecap="round" />

          <!-- Fluid columns inside U-tube -->
          <path
            :d="`M 294 ${124 + visualShift} L 294 186 Q 294 202 310 202 L 352 202 Q 368 202 368 186 L 368 ${124 - visualShift}`"
            fill="none"
            :stroke="gaugeFluid === 'mercury' ? 'var(--phys-svg-amber-text)' : 'var(--phys-svg-sky-text)'"
            stroke-width="15"
          />

          <!-- Height difference label -->
          <line x1="306" :y1="124 + visualShift" x2="386" :y2="124 + visualShift" stroke="var(--phys-svg-muted)" stroke-dasharray="3 3" stroke-width="1" />
          <line x1="378" :y1="124 - visualShift" x2="386" :y2="124 - visualShift" stroke="var(--phys-svg-muted)" stroke-dasharray="3 3" stroke-width="1" />
          <text x="392" y="128" font-size="10" font-weight="700" fill="var(--phys-svg-rose-text)">
            h={{ formatCompact(Math.abs(uTubeDiffM), 2) }}m
          </text>
          <text x="368" y="45" text-anchor="middle" font-size="10" fill="var(--phys-svg-muted)">大氣</text>
          <text x="302" y="216" text-anchor="middle" font-size="10" font-weight="600" fill="var(--phys-svg-text)">
            {{ actualGaugePa >= 0 ? '正表壓（開口端高）' : '負表壓（真空側高）' }}
          </text>
        </svg>
      </div>

      <div class="min-w-0 lg:col-span-5 flex flex-col justify-between gap-4">
        <div class="space-y-4">
          <div class="flex flex-wrap gap-2">
            <UButton size="xs" :color="gaugeFluid === 'mercury' ? 'primary' : 'neutral'" :variant="gaugeFluid === 'mercury' ? 'solid' : 'outline'" @click="gaugeFluid = 'mercury'; emit('complete')">水銀 (ρ = 13,600)</UButton>
            <UButton size="xs" :color="gaugeFluid === 'water' ? 'primary' : 'neutral'" :variant="gaugeFluid === 'water' ? 'solid' : 'outline'" @click="gaugeFluid = 'water'; emit('complete')">純水 (ρ = 1,000)</UButton>
          </div>

          <label class="block space-y-1.5">
            <div class="flex items-center justify-between text-xs sm:text-sm">
              <span class="font-semibold text-amber-700 dark:text-amber-300">外部大氣壓 P_atm</span>
              <span class="font-mono text-slate-700 dark:text-slate-200">{{ atmFactor.toFixed(2) }} atm（{{ (atmPa / 1000).toFixed(1) }} kPa）</span>
            </div>
            <USlider v-model="atmFactor" :min="0.3" :max="1.1" :step="0.05" color="warning" @update:model-value="emit('complete')" />
          </label>

          <label class="block space-y-1.5">
            <div class="flex items-center justify-between text-xs sm:text-sm">
              <span class="font-semibold text-indigo-700 dark:text-indigo-300">鋼瓶表壓 P_gauge</span>
              <span class="font-mono text-slate-700 dark:text-slate-200">{{ gaugeKpa >= 0 ? '+' : '' }}{{ gaugeKpa }} kPa</span>
            </div>
            <USlider v-model="gaugeKpa" :min="-60" :max="60" :step="2" color="primary" @update:model-value="emit('complete')" />
          </label>
        </div>

        <div class="grid grid-cols-2 gap-2">
          <div class="rounded-xl bg-slate-50 p-2.5 border border-slate-200 dark:bg-slate-800/60 dark:border-slate-700">
            <div class="text-xs text-slate-500 dark:text-slate-400">絕對壓 (kPa)</div>
            <div class="text-sm font-bold font-mono text-indigo-700 dark:text-indigo-300">{{ units.kpa.toFixed(1) }}</div>
          </div>
          <div class="rounded-xl bg-slate-50 p-2.5 border border-slate-200 dark:bg-slate-800/60 dark:border-slate-700">
            <div class="text-xs text-slate-500 dark:text-slate-400">大氣壓 (atm)</div>
            <div class="text-sm font-bold font-mono text-slate-900 dark:text-slate-100">{{ units.atm.toFixed(3) }}</div>
          </div>
          <div class="rounded-xl bg-slate-50 p-2.5 border border-slate-200 dark:bg-slate-800/60 dark:border-slate-700">
            <div class="text-xs text-slate-500 dark:text-slate-400">毫米汞柱 (mmHg)</div>
            <div class="text-sm font-bold font-mono text-amber-700 dark:text-amber-300">{{ units.mmHg.toFixed(0) }}</div>
          </div>
          <div class="rounded-xl bg-slate-50 p-2.5 border border-slate-200 dark:bg-slate-800/60 dark:border-slate-700">
            <div class="text-xs text-slate-500 dark:text-slate-400">磅力每平方吋 (psi)</div>
            <div class="text-sm font-bold font-mono text-emerald-700 dark:text-emerald-300">{{ units.psi.toFixed(2) }}</div>
          </div>
        </div>
      </div>
    </div>
  </section>
</template>
