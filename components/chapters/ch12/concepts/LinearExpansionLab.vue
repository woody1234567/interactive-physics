<script setup lang="ts">
import { EXPANSION_MATERIALS, linearExpansion } from '~/utils/ch12Phys'

const emit = defineEmits<{ (e: 'complete'): void }>()

const solids = EXPANSION_MATERIALS.filter((m) => m.category === 'solid')
const topId = ref('brass')
const botId = ref('steel')
const deltaT = ref(80)
const holeD0Mm = ref(15.0)
const holeMatId = ref('gold')

const topMat = computed(() => solids.find((m) => m.id === topId.value) ?? solids[7])
const botMat = computed(() => solids.find((m) => m.id === botId.value) ?? solids[3])
const holeMat = computed(() => solids.find((m) => m.id === holeMatId.value) ?? solids[5])

const bendScore = computed(() => (topMat.value.alpha - botMat.value.alpha) * deltaT.value)
const bendPx = computed(() => Math.max(-52, Math.min(52, bendScore.value * 0.045)))

const holeDeltaUm = computed(() => linearExpansion(holeMat.value.alpha * 1e-6, holeD0Mm.value * 1e-3, deltaT.value) * 1e6)
const visualHoleR = computed(() => 24 + Math.max(-6, Math.min(14, (holeDeltaUm.value / 40) * 10)))

function resetDefaults() {
  topId.value = 'brass'
  botId.value = 'steel'
  deltaT.value = 80
  holeD0Mm.value = 15.0
  holeMatId.value = 'gold'
  emit('complete')
}
</script>

<template>
  <section class="rounded-2xl border border-slate-200 bg-white p-4 sm:p-6 shadow-sm dark:border-slate-800 dark:bg-slate-900 space-y-5">
    <div class="flex flex-col gap-3 sm:flex-row sm:items-center sm:justify-between">
      <div>
        <h2 class="text-lg sm:text-xl font-bold text-slate-900 dark:text-slate-100">
          雙金屬片自動開關與孔洞等比例膨脹
        </h2>
        <p class="mt-0.5 text-xs sm:text-sm text-slate-600 dark:text-slate-400">
          調整上下層金屬與溫差 ΔT，觀察雙金屬片彎向較短一側，並驗證孔洞隨周圍材料同步放大。
        </p>
      </div>
      <UButton icon="i-lucide-rotate-ccw" variant="soft" color="neutral" size="xs" class="self-start sm:self-auto shrink-0" @click="resetDefaults">
        重設預設值
      </UButton>
    </div>

    <div class="rounded-xl border-l-4 border-amber-400 bg-amber-50/60 p-4 text-xs sm:text-sm leading-relaxed text-slate-700 dark:bg-amber-950/30 dark:text-slate-300">
      <div class="mb-1 text-xs font-bold uppercase tracking-wider text-amber-800 dark:text-amber-300">
        背景故事 · 加熱有圓洞的金屬板，中間的洞會變大還是變小？
      </div>
      熱膨脹就像把整張照片等比例放大——每兩個原子之間的間距都拉長了，所以<strong>孔洞一定會變大</strong>！把兩種 α 不同的金屬片黏在一起製成雙金屬片，受熱時 α 大的一側伸長更多、必須走較長的外弧，就能做成咖啡機與電熨斗的自動斷電開關。
    </div>

    <div class="grid grid-cols-1 gap-5 lg:grid-cols-12">
      <div class="min-w-0 lg:col-span-7 rounded-xl border border-slate-200 bg-slate-50/50 p-3 sm:p-4 dark:border-slate-800 dark:bg-slate-800/40">
        <svg viewBox="0 0 440 225" class="h-auto w-full max-w-full select-none" role="img" aria-label="雙金屬片彎曲與孔洞放大示意圖">
          <!-- Left: Bimetallic strip -->
          <rect x="12" y="14" width="214" height="196" rx="10" fill="var(--phys-svg-surface)" stroke="var(--phys-svg-grid)" stroke-width="1" />
          <text x="119" y="34" text-anchor="middle" font-size="11" font-weight="700" fill="var(--phys-svg-text)">雙金屬片彎曲</text>
          <rect x="28" y="88" width="12" height="44" rx="2" fill="var(--phys-svg-axis)" />
          <!-- Top layer -->
          <path :d="`M 40 105 Q 116 105, 198 ${105 + bendPx}`" fill="none" stroke="var(--phys-svg-amber-text)" stroke-width="10" stroke-linecap="round" />
          <!-- Bottom layer -->
          <path :d="`M 40 115 Q 116 115, 198 ${115 + bendPx}`" fill="none" stroke="var(--phys-svg-indigo-text)" stroke-width="10" stroke-linecap="round" />
          <text x="119" y="182" text-anchor="middle" font-size="10" font-weight="600" fill="var(--phys-svg-text)">
            {{ bendPx > 1 ? `彎向下側（${botMat.nameZh}）` : bendPx < -1 ? `彎向上側（${topMat.nameZh}）` : '無彎曲（α相同或 ΔT=0）' }}
          </text>
          <text x="119" y="198" text-anchor="middle" font-size="10" fill="var(--phys-svg-muted)">
            上 {{ topMat.nameZh }}({{ topMat.alpha }}) / 下 {{ botMat.nameZh }}({{ botMat.alpha }})
          </text>

          <!-- Right: Expanding hole -->
          <rect x="238" y="14" width="190" height="196" rx="10" fill="var(--phys-svg-surface)" stroke="var(--phys-svg-grid)" stroke-width="1" />
          <text x="333" y="34" text-anchor="middle" font-size="11" font-weight="700" fill="var(--phys-svg-text)">
            孔洞放大（{{ holeMat.nameZh }}）
          </text>
          <rect x="275" y="54" width="116" height="112" rx="10" fill="var(--phys-svg-area-amber)" stroke="var(--phys-svg-amber-text)" stroke-width="2" />
          <circle cx="333" cy="110" :r="visualHoleR" fill="var(--phys-svg-surface)" stroke="var(--phys-svg-rose-text)" stroke-width="2.2" />
          <circle cx="333" cy="110" r="24" fill="none" stroke="var(--phys-svg-muted)" stroke-dasharray="4 3" stroke-width="1.2" />
          <text x="333" y="184" text-anchor="middle" font-size="10" font-weight="700" fill="var(--phys-svg-rose-text)">
            Δd = {{ holeDeltaUm >= 0 ? '+' : '' }}{{ holeDeltaUm.toFixed(1) }} μm
          </text>
          <text x="333" y="199" text-anchor="middle" font-size="10" fill="var(--phys-svg-muted)">虛線為 ΔT=0 原孔徑</text>
        </svg>
      </div>

      <div class="min-w-0 lg:col-span-5 flex flex-col justify-between gap-4">
        <div class="space-y-3">
          <div class="space-y-1">
            <div class="text-xs font-semibold text-amber-700 dark:text-amber-300">上層金屬（黃）</div>
            <div class="flex flex-wrap gap-1.5">
              <UButton v-for="m in solids.filter((s) => ['steel', 'copper', 'brass', 'aluminum', 'lead'].includes(s.id))" :key="'t-' + m.id" size="xs" :color="topId === m.id ? 'warning' : 'neutral'" :variant="topId === m.id ? 'solid' : 'outline'" @click="topId = m.id; emit('complete')">
                {{ m.nameZh }}
              </UButton>
            </div>
          </div>
          <div class="space-y-1">
            <div class="text-xs font-semibold text-indigo-700 dark:text-indigo-300">下層金屬（藍）</div>
            <div class="flex flex-wrap gap-1.5">
              <UButton v-for="m in solids.filter((s) => ['steel', 'copper', 'brass', 'aluminum', 'lead'].includes(s.id))" :key="'b-' + m.id" size="xs" :color="botId === m.id ? 'primary' : 'neutral'" :variant="botId === m.id ? 'solid' : 'outline'" @click="botId = m.id; emit('complete')">
                {{ m.nameZh }}
              </UButton>
            </div>
          </div>
          <label class="block space-y-1">
            <div class="flex justify-between text-xs sm:text-sm">
              <span class="font-semibold text-rose-700 dark:text-rose-300">溫度變化 ΔT</span>
              <span class="font-mono">{{ deltaT >= 0 ? '+' : '' }}{{ deltaT }} C°</span>
            </div>
            <USlider v-model="deltaT" :min="-60" :max="200" :step="5" color="error" @update:model-value="emit('complete')" />
          </label>
        </div>

        <div class="rounded-xl bg-slate-50 p-3 border border-slate-200 dark:bg-slate-800/60 dark:border-slate-700 text-xs sm:text-sm">
          黃金戒指（d₀ = 15.0 mm，α = 14×10⁻⁶）在 ΔT = {{ deltaT }} C° 下內徑變化為
          <strong class="font-mono text-indigo-700 dark:text-indigo-300">
            {{ (linearExpansion(14e-6, 0.015, deltaT) * 1e6).toFixed(2) }} μm
          </strong>。
        </div>
      </div>
    </div>
  </section>
</template>
