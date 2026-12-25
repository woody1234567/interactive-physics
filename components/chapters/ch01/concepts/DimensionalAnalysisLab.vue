<script setup lang="ts">
import {
  balanceTiltDeg,
  DIM_FLOW_RATE,
  DIM_FORMULA_PRESETS,
  dimsEqual,
  evaluatePoiseuilleDimension,
  formatDimension
} from '~/utils/ch01Phys'

const emit = defineEmits<{ (e: 'complete'): void }>()

const presetId = ref('x-half-vt')
const radiusExp = ref(2)

const activePreset = computed(
  () => DIM_FORMULA_PRESETS.find((p) => p.id === presetId.value) ?? DIM_FORMULA_PRESETS[0]!
)

const isPresetBalanced = computed(() => dimsEqual(activePreset.value.lhs, activePreset.value.rhs))
const presetTilt = computed(() => balanceTiltDeg(activePreset.value.lhs, activePreset.value.rhs))

const poiseuille = computed(() => evaluatePoiseuilleDimension(radiusExp.value))
const poiseuilleTilt = computed(() => balanceTiltDeg(poiseuille.value.lhs, poiseuille.value.rhs))

function selectPreset(id: string) {
  presetId.value = id
  emit('complete')
}

function resetDefaults() {
  presetId.value = 'x-half-vt'
  radiusExp.value = 2
}

const dimRows = computed(() => [
  { label: '質量 [M]', lhs: activePreset.value.lhs.M, rhs: activePreset.value.rhs.M },
  { label: '長度 [L]', lhs: activePreset.value.lhs.L, rhs: activePreset.value.rhs.L },
  { label: '時間 [T]', lhs: activePreset.value.lhs.T, rhs: activePreset.value.rhs.T }
])
</script>

<template>
  <div class="space-y-6">
    <!-- Balance Scale Lab -->
    <section class="rounded-2xl border border-slate-200 bg-white p-4 sm:p-6 shadow-sm dark:border-slate-800 dark:bg-slate-900 space-y-5">
      <div class="flex flex-col gap-3 sm:flex-row sm:items-center sm:justify-between">
        <div>
          <h2 class="text-lg sm:text-xl font-bold text-slate-900 dark:text-slate-100">
            公式因次天平：一秒揪出不合理的方程式
          </h2>
          <p class="mt-0.5 text-xs sm:text-sm text-slate-600 dark:text-slate-400">
            等號兩側的基本因次 [M]、[L]、[T] 指數必須完全相等，天平才會保持水平平衡。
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
      <div class="rounded-xl border-l-4 border-indigo-400 bg-indigo-50/60 p-4 text-xs sm:text-sm leading-relaxed text-slate-700 dark:bg-indigo-950/35 dark:text-slate-300">
        <div class="mb-1 text-xs font-bold uppercase tracking-wider text-indigo-800 dark:text-indigo-300">
          背景故事 · 忘了公式到底有沒有平方？
        </div>
        推導完一段複雜算式後，最怕不小心把 <span class="font-mono font-semibold">t</span> 寫成 <span class="font-mono font-semibold">t²</span>。
        物理中的「因次（Dimension）」就像檢查食材類別：你不可能讓左邊的「長度 [L]」等於右邊的「長度 × 時間 [L·T]」。
        只要用因次天平比對左右兩側，錯誤的公式立刻無所遁形！
      </div>

      <!-- Formula Presets -->
      <div class="flex flex-wrap gap-2">
        <UButton
          v-for="p in DIM_FORMULA_PRESETS"
          :key="p.id"
          size="xs"
          :color="presetId === p.id ? (dimsEqual(p.lhs, p.rhs) ? 'success' : 'error') : 'neutral'"
          :variant="presetId === p.id ? 'solid' : 'outline'"
          @click="selectPreset(p.id)"
        >
          {{ p.expression }}
        </UButton>
      </div>

      <div class="grid grid-cols-1 gap-5 lg:grid-cols-12 lg:items-center">
        <!-- SVG Balance Beam -->
        <div class="min-w-0 lg:col-span-7 rounded-xl border border-slate-200 bg-slate-50/50 p-3 sm:p-4 dark:border-slate-800 dark:bg-slate-800/40">
          <svg viewBox="0 0 420 205" class="h-auto w-full max-w-full select-none" role="img" aria-label="因次分析平衡天平">
            <!-- Base Stand -->
            <rect x="165" y="176" width="90" height="12" rx="6" fill="var(--phys-svg-axis)" />
            <polygon points="210,104 192,176 228,176" fill="var(--phys-svg-grid)" stroke="var(--phys-svg-axis)" stroke-width="1.5" />

            <!-- Tilting Beam -->
            <g :transform="`rotate(${presetTilt}, 210, 104)`" class="transition-transform duration-300">
              <line x1="65" y1="104" x2="355" y2="104" stroke="var(--phys-svg-axis)" stroke-width="6" stroke-linecap="round" />

              <!-- Left Pan (LHS) -->
              <line x1="85" y1="104" x2="85" y2="132" stroke="var(--phys-svg-muted)" stroke-width="2" />
              <rect
                x="28"
                y="60"
                width="114"
                height="40"
                rx="8"
                :fill="isPresetBalanced ? 'var(--phys-svg-area-emerald)' : 'var(--phys-svg-area-indigo)'"
                :stroke="isPresetBalanced ? 'var(--phys-svg-emerald-text)' : 'var(--phys-svg-indigo-text)'"
                stroke-width="1.5"
              />
              <text x="85" y="76" text-anchor="middle" font-size="11" font-weight="700" fill="var(--phys-svg-text)">
                左式 {{ activePreset.lhsLabel }}
              </text>
              <text x="85" y="92" text-anchor="middle" font-size="11.5" font-weight="700" fill="var(--phys-svg-indigo-text)">
                {{ formatDimension(activePreset.lhs) }}
              </text>

              <!-- Right Pan (RHS) -->
              <line x1="335" y1="104" x2="335" y2="132" stroke="var(--phys-svg-muted)" stroke-width="2" />
              <rect
                x="278"
                y="60"
                width="114"
                height="40"
                rx="8"
                :fill="isPresetBalanced ? 'var(--phys-svg-area-emerald)' : 'var(--phys-svg-area-rose)'"
                :stroke="isPresetBalanced ? 'var(--phys-svg-emerald-text)' : 'var(--phys-svg-rose-text)'"
                stroke-width="1.5"
              />
              <text x="335" y="76" text-anchor="middle" font-size="11" font-weight="700" fill="var(--phys-svg-text)">
                右式 {{ activePreset.rhsLabel }}
              </text>
              <text
                x="335"
                y="92"
                text-anchor="middle"
                font-size="11.5"
                font-weight="700"
                :fill="isPresetBalanced ? 'var(--phys-svg-emerald-text)' : 'var(--phys-svg-rose-text)'"
              >
                {{ formatDimension(activePreset.rhs) }}
              </text>
            </g>

            <!-- Pivot Pin -->
            <circle cx="210" cy="104" r="7" fill="var(--phys-svg-surface)" stroke="var(--phys-svg-axis)" stroke-width="2.5" />

            <!-- Status Pill Text -->
            <text
              x="210"
              y="26"
              text-anchor="middle"
              font-size="13"
              font-weight="700"
              :fill="isPresetBalanced ? 'var(--phys-svg-emerald-text)' : 'var(--phys-svg-rose-text)'"
            >
              {{ isPresetBalanced ? '✓ 因次平衡：公式在物理本質上相容' : '✕ 因次失衡：公式必定錯誤！' }}
            </text>
          </svg>
        </div>

        <!-- Right: Exponent Comparison Table -->
        <div class="min-w-0 lg:col-span-5 space-y-3">
          <div class="w-full overflow-x-auto">
            <table class="w-full text-left text-xs sm:text-sm border-collapse">
              <thead>
                <tr class="border-b border-slate-200 dark:border-slate-700 text-slate-500 dark:text-slate-400">
                  <th class="py-2 pr-2">基本因次</th>
                  <th class="py-2 pr-2 text-center">左式指數</th>
                  <th class="py-2 pr-2 text-center">右式指數</th>
                  <th class="py-2 text-center">檢查</th>
                </tr>
              </thead>
              <tbody class="divide-y divide-slate-100 dark:divide-slate-800">
                <tr v-for="row in dimRows" :key="row.label">
                  <td class="py-2 pr-2 font-semibold text-slate-800 dark:text-slate-200">{{ row.label }}</td>
                  <td class="py-2 pr-2 text-center font-mono">{{ row.lhs }}</td>
                  <td class="py-2 pr-2 text-center font-mono">{{ row.rhs }}</td>
                  <td class="py-2 text-center font-bold">
                    <span :class="row.lhs === row.rhs ? 'text-emerald-600 dark:text-emerald-400' : 'text-rose-600 dark:text-rose-400'">
                      {{ row.lhs === row.rhs ? '✓' : '✕' }}
                    </span>
                  </td>
                </tr>
              </tbody>
            </table>
          </div>

          <UAlert
            :color="isPresetBalanced ? 'success' : 'error'"
            variant="soft"
            :icon="isPresetBalanced ? 'i-lucide-check-circle-2' : 'i-lucide-x-circle'"
            :title="activePreset.labelZh"
            :description="activePreset.noteZh"
          />
        </div>
      </div>
    </section>

    <!-- Exponent Solver Challenge: Poiseuille Needle Flow -->
    <section class="rounded-2xl border border-slate-200 bg-white p-4 sm:p-6 shadow-sm dark:border-slate-800 dark:bg-slate-900 space-y-4">
      <div class="flex flex-col gap-2 sm:flex-row sm:items-center sm:justify-between">
        <div>
          <h3 class="text-base sm:text-lg font-bold text-slate-900 dark:text-slate-100">
            互動挑戰：反推注射針管流量公式的半徑次方 n
          </h3>
          <p class="mt-0.5 text-xs sm:text-sm text-slate-600 dark:text-slate-400">
            體積流率 <span class="font-mono font-semibold">Q = π Rⁿ (P₂ − P₁) / (8 η L)</span>。拖動滑桿找出唯一能讓左右因次完全相符的整數 <span class="font-mono font-semibold">n</span>。
          </p>
        </div>
        <UBadge :color="poiseuille.isValid ? 'success' : 'warning'" variant="subtle" size="sm" class="self-start sm:self-auto">
          {{ poiseuille.isValid ? '答對！n = 4' : `目前 n = ${radiusExp}（尚未平衡）` }}
        </UBadge>
      </div>

      <div class="space-y-2">
        <div class="flex justify-between text-xs sm:text-sm font-medium">
          <span class="text-slate-700 dark:text-slate-300">調整半徑 R 的指數 n</span>
          <span class="font-mono font-bold text-indigo-700 dark:text-indigo-300">n = {{ radiusExp }}</span>
        </div>
        <input
          v-model.number="radiusExp"
          type="range"
          min="1"
          max="6"
          step="1"
          class="phys-slider"
          aria-label="針管半徑指數 n"
          @input="emit('complete')"
        >
      </div>

      <div class="grid grid-cols-1 gap-3 sm:grid-cols-2">
        <div class="rounded-xl border border-slate-200 bg-slate-50/50 p-4 dark:border-slate-800 dark:bg-slate-800/40">
          <div class="text-xs font-semibold text-slate-500 dark:text-slate-400">左側目標：體積流率 Q</div>
          <div class="mt-1 font-mono text-lg font-bold text-slate-900 dark:text-slate-100">
            {{ formatDimension(DIM_FLOW_RATE) }}
          </div>
          <div class="mt-0.5 text-[11px] text-slate-500 dark:text-slate-400">單位：m³/s</div>
        </div>

        <div
          class="rounded-xl border p-4 transition-colors"
          :class="
            poiseuille.isValid
              ? 'border-emerald-300 bg-emerald-50/60 dark:border-emerald-800 dark:bg-emerald-950/35'
              : 'border-amber-200 bg-amber-50/50 dark:border-amber-800 dark:bg-amber-950/30'
          "
        >
          <div class="text-xs font-semibold text-slate-500 dark:text-slate-400">
            右側計算（n = {{ radiusExp }}，天平傾角 {{ poiseuilleTilt.toFixed(0) }}°）
          </div>
          <div
            class="mt-1 font-mono text-lg font-bold"
            :class="poiseuille.isValid ? 'text-emerald-700 dark:text-emerald-300' : 'text-amber-800 dark:text-amber-300'"
          >
            {{ formatDimension(poiseuille.rhs) }}
          </div>
          <div class="mt-0.5 text-[11px] text-slate-600 dark:text-slate-300">
            {{ poiseuille.isValid ? '完美吻合！這就是流體力學中著名的「半徑四次方」效應。' : `提示：目前長度指數為 ${poiseuille.rhs.L}，目標需要 3。` }}
          </div>
        </div>
      </div>
    </section>
  </div>
</template>
