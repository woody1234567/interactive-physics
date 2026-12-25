<script setup lang="ts">
import {
  calcAirfoilLift,
  calcTorricelliRange,
  calcTorricelliSpeed,
  formatCompact
} from '~/utils/ch11Phys'

const emit = defineEmits<{ (e: 'complete'): void }>()

const activeTab = ref('wing')
const tabs = [
  { label: '機翼升力', value: 'wing', icon: 'i-lucide-plane' },
  { label: '旋轉曲球', value: 'curve', icon: 'i-lucide-circle-dot' },
  { label: '托里拆利噴流', value: 'tank', icon: 'i-lucide-droplets' }
]

// Wing params
const vTop = ref(72)
const vBottom = ref(60)
const wingArea = ref(24)
const lift = computed(() => calcAirfoilLift(vTop.value, vBottom.value, 1.29, wingArea.value))

// Curveball params
const spinLevel = ref(3) // -5 to +5 (positive = counterclockwise seen from top)

// Torricelli tank params
const tankDepthM = ref(10)
const holeDepthM = ref(5)
const holeAboveFloor = computed(() => Math.max(0.5, tankDepthM.value - holeDepthM.value))
const jetSpeed = computed(() => calcTorricelliSpeed(holeDepthM.value))
const jetRange = computed(() => calcTorricelliRange(holeDepthM.value, holeAboveFloor.value))

// SVG path for jet trajectory
const jetPath = computed(() => {
  const x0 = 132
  const scale = 12
  const y0 = 198 - holeAboveFloor.value * scale
  const pts: string[] = []
  for (let i = 0; i <= 20; i++) {
    const f = i / 20
    const x = x0 + f * jetRange.value * scale
    const y = y0 + f * f * (holeAboveFloor.value * scale)
    pts.push(`${i === 0 ? 'M' : 'L'} ${x.toFixed(1)} ${y.toFixed(1)}`)
  }
  return pts.join(' ')
})

function resetDefaults() {
  vTop.value = 72
  vBottom.value = 60
  wingArea.value = 24
  spinLevel.value = 3
  tankDepthM.value = 10
  holeDepthM.value = 5
  emit('complete')
}
</script>

<template>
  <section class="rounded-2xl border border-slate-200 bg-white p-4 sm:p-6 shadow-sm dark:border-slate-800 dark:bg-slate-900 space-y-5">
    <div class="flex flex-col gap-3 sm:flex-row sm:items-center sm:justify-between">
      <div>
        <h2 class="text-lg sm:text-xl font-bold text-slate-900 dark:text-slate-100">
          伯努利三大應用：升力、曲球與托里拆利噴流
        </h2>
        <p class="mt-0.5 text-xs sm:text-sm text-slate-600 dark:text-slate-400">
          切換不同生活與工程場景，體驗「兩側速度差製造橫向力」與「水壓動能轉換」。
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

    <div class="rounded-xl border-l-4 border-emerald-400 bg-emerald-50/60 p-4 text-xs sm:text-sm leading-relaxed text-slate-700 dark:bg-emerald-950/30 dark:text-slate-300">
      <div class="mb-1 text-xs font-bold uppercase tracking-wider text-emerald-800 dark:text-emerald-300">
        背景故事 · 飛機怎麼靠空氣飛起來？棒球為何會在空中急轉彎？
      </div>
      不論是機翼上方流速較快、旋轉棒球一側氣流被順勢加速，還是大水箱側面開孔噴出拋物線水柱，背後都遵循同一條原則：<strong>伯努利方程式</strong>！把兩側流速差放大就能創造強大升力或側向力，把位壓 ρgh 轉為動壓 ½ρv² 就能得出 <strong>v = √(2gh)</strong>。
    </div>

    <UTabs v-model="activeTab" :items="tabs" class="w-full" @update:model-value="emit('complete')" />

    <!-- Wing Tab -->
    <div v-if="activeTab === 'wing'" class="grid grid-cols-1 gap-5 lg:grid-cols-12">
      <div class="min-w-0 lg:col-span-7 rounded-xl border border-slate-200 bg-slate-50/50 p-3 sm:p-4 dark:border-slate-800 dark:bg-slate-800/40">
        <svg viewBox="0 0 440 220" class="h-auto w-full max-w-full select-none" role="img" aria-label="飛機機翼升力示意圖">
          <defs>
            <marker id="ch11-c8-lift" viewBox="0 0 10 10" refX="8" refY="5" markerWidth="6" markerHeight="6" orient="auto">
              <path d="M 0 1 L 10 5 L 0 9 z" fill="var(--phys-svg-emerald-text)" />
            </marker>
          </defs>
          <!-- Airflow lines -->
          <path d="M 28 82 Q 160 44, 240 62 T 412 88" fill="none" stroke="var(--phys-svg-indigo-text)" stroke-width="2" stroke-dasharray="6 4" />
          <path d="M 28 134 Q 180 144, 260 132 T 412 126" fill="none" stroke="var(--phys-svg-sky-text)" stroke-width="2" stroke-dasharray="6 4" />
          <!-- Airfoil shape -->
          <path d="M 90 112 C 120 74, 210 78, 340 108 C 230 118, 120 124, 90 112 Z" fill="var(--phys-svg-area-amber)" stroke="var(--phys-svg-amber-text)" stroke-width="2.2" />
          <!-- Lift arrow -->
          <line
            x1="200"
            y1="96"
            x2="200"
            :y2="lift.liftN >= 0 ? Math.max(24, 96 - Math.min(62, Math.abs(lift.liftN) / 500)) : Math.min(188, 96 + Math.min(62, Math.abs(lift.liftN) / 500))"
            stroke="var(--phys-svg-emerald-text)"
            stroke-width="3.5"
            marker-end="url(#ch11-c8-lift)"
          />
          <text x="200" y="32" text-anchor="middle" font-size="11" font-weight="700" fill="var(--phys-svg-indigo-text)">
            上表面快流：v_top = {{ vTop }} m/s（低壓）
          </text>
          <text x="200" y="168" text-anchor="middle" font-size="11" font-weight="700" fill="var(--phys-svg-sky-text)">
            下表面慢流：v_bot = {{ vBottom }} m/s（高壓）
          </text>
          <text x="200" y="200" text-anchor="middle" font-size="12" font-weight="700" fill="var(--phys-svg-emerald-text)">
            淨壓力差 ΔP = {{ formatCompact(lift.deltaP, 1) }} Pa · 總升力 F_L = {{ formatCompact(lift.liftN, 0) }} N
          </text>
        </svg>
      </div>
      <div class="min-w-0 lg:col-span-5 flex flex-col justify-center gap-4">
        <label class="block space-y-1.5">
          <div class="flex justify-between text-xs sm:text-sm">
            <span class="font-semibold text-indigo-700 dark:text-indigo-300">機翼上方流速 v_top</span>
            <span class="font-mono">{{ vTop }} m/s</span>
          </div>
          <USlider v-model="vTop" :min="40" :max="100" :step="1" color="primary" @update:model-value="emit('complete')" />
        </label>
        <label class="block space-y-1.5">
          <div class="flex justify-between text-xs sm:text-sm">
            <span class="font-semibold text-sky-700 dark:text-sky-300">機翼下方流速 v_bot</span>
            <span class="font-mono">{{ vBottom }} m/s</span>
          </div>
          <USlider v-model="vBottom" :min="40" :max="100" :step="1" color="primary" @update:model-value="emit('complete')" />
        </label>
        <label class="block space-y-1.5">
          <div class="flex justify-between text-xs sm:text-sm">
            <span class="font-semibold text-amber-700 dark:text-amber-300">雙翼總面積 A</span>
            <span class="font-mono">{{ wingArea }} m²</span>
          </div>
          <USlider v-model="wingArea" :min="10" :max="60" :step="2" color="warning" @update:model-value="emit('complete')" />
        </label>
      </div>
    </div>

    <!-- Curveball Tab -->
    <div v-else-if="activeTab === 'curve'" class="grid grid-cols-1 gap-5 lg:grid-cols-12">
      <div class="min-w-0 lg:col-span-7 rounded-xl border border-slate-200 bg-slate-50/50 p-3 sm:p-4 dark:border-slate-800 dark:bg-slate-800/40">
        <svg viewBox="0 0 440 220" class="h-auto w-full max-w-full select-none" role="img" aria-label="旋轉棒球馬格納斯偏移示意圖">
          <defs>
            <marker id="ch11-c8-mag" viewBox="0 0 10 10" refX="8" refY="5" markerWidth="6" markerHeight="6" orient="auto">
              <path d="M 0 1 L 10 5 L 0 9 z" fill="var(--phys-svg-rose-text)" />
            </marker>
          </defs>
          <!-- Ball trajectory curve -->
          <path :d="`M 60 110 Q 220 110, 380 ${110 - spinLevel * 12}`" fill="none" stroke="var(--phys-svg-indigo-text)" stroke-width="2.5" stroke-dasharray="6 4" />
          <!-- Ball -->
          <circle cx="200" cy="110" r="30" fill="var(--phys-svg-area-amber)" stroke="var(--phys-svg-amber-text)" stroke-width="2.2" />
          <text x="200" y="114" text-anchor="middle" font-size="11" font-weight="700" fill="var(--phys-svg-amber-text)">
            {{ spinLevel > 0 ? '逆時針' : spinLevel < 0 ? '順時針' : '無旋轉' }}
          </text>
          <!-- Magnus Force Arrow -->
          <line
            v-if="spinLevel !== 0"
            x1="200"
            y1="110"
            x2="200"
            :y2="110 - spinLevel * 13"
            stroke="var(--phys-svg-rose-text)"
            stroke-width="3.5"
            marker-end="url(#ch11-c8-mag)"
          />
          <text x="220" y="34" text-anchor="middle" font-size="11" font-weight="600" fill="var(--phys-svg-text)">
            俯視圖：球向右飛，空氣相對向左吹過
          </text>
          <text x="220" y="198" text-anchor="middle" font-size="11" font-weight="700" fill="var(--phys-svg-rose-text)">
            {{ spinLevel > 0 ? '上方氣流順轉加速 → 低壓 → 向左／上偏移' : spinLevel < 0 ? '下方氣流順轉加速 → 低壓 → 向右／下偏移' : '兩側對稱 → 直線前進無橫向力' }}
          </text>
        </svg>
      </div>
      <div class="min-w-0 lg:col-span-5 flex flex-col justify-center gap-4">
        <label class="block space-y-1.5">
          <div class="flex justify-between text-xs sm:text-sm">
            <span class="font-semibold text-rose-700 dark:text-rose-300">旋轉方向與轉速等級</span>
            <span class="font-mono">{{ spinLevel }}</span>
          </div>
          <USlider v-model="spinLevel" :min="-5" :max="5" :step="1" color="error" @update:model-value="emit('complete')" />
        </label>
        <p class="text-xs sm:text-sm leading-relaxed text-slate-600 dark:text-slate-400">
          旋轉的棒球會藉由表面黏性拖動周圍薄空氣層：旋轉方向與迎面氣流「同向」的一側速度較快、壓力較低；「逆向」的一側速度較慢、壓力較高，形成使球拐彎的馬格納斯力。
        </p>
      </div>
    </div>

    <!-- Torricelli Tank Tab -->
    <div v-else class="grid grid-cols-1 gap-5 lg:grid-cols-12">
      <div class="min-w-0 lg:col-span-7 rounded-xl border border-slate-200 bg-slate-50/50 p-3 sm:p-4 dark:border-slate-800 dark:bg-slate-800/40">
        <svg viewBox="0 0 440 225" class="h-auto w-full max-w-full select-none" role="img" aria-label="托里拆利開孔水箱噴流示意圖">
          <!-- Floor -->
          <line x1="24" y1="198" x2="420" y2="198" stroke="var(--phys-svg-axis)" stroke-width="2" />
          <!-- Water tank -->
          <rect x="48" :y="198 - tankDepthM * 12" width="84" :height="tankDepthM * 12" fill="var(--phys-svg-area-sky)" stroke="var(--phys-svg-axis)" stroke-width="2" />
          <!-- Hole & jet -->
          <circle cx="132" :cy="198 - holeAboveFloor * 12" r="4" fill="var(--phys-svg-rose-text)" />
          <path :d="jetPath" fill="none" stroke="var(--phys-svg-sky-text)" stroke-width="3.5" stroke-linecap="round" />
          <!-- Labels -->
          <text x="90" :y="190 - tankDepthM * 12" text-anchor="middle" font-size="10" font-weight="600" fill="var(--phys-svg-sky-text)">
            水面 H = {{ tankDepthM }} m
          </text>
          <text x="276" y="34" text-anchor="middle" font-size="11" font-weight="700" fill="var(--phys-svg-indigo-text)">
            噴出速率 v = √(2gh) = {{ jetSpeed.toFixed(2) }} m/s
          </text>
          <text x="276" y="52" text-anchor="middle" font-size="11" font-weight="600" fill="var(--phys-svg-emerald-text)">
            水平射程 R = {{ jetRange.toFixed(2) }} m（h = H/2 時最遠）
          </text>
        </svg>
      </div>
      <div class="min-w-0 lg:col-span-5 flex flex-col justify-center gap-4">
        <label class="block space-y-1.5">
          <div class="flex justify-between text-xs sm:text-sm">
            <span class="font-semibold text-sky-700 dark:text-sky-300">開孔距水面深度 h</span>
            <span class="font-mono">{{ holeDepthM.toFixed(1) }} m</span>
          </div>
          <USlider v-model="holeDepthM" :min="0.5" :max="9.5" :step="0.5" color="primary" @update:model-value="emit('complete')" />
        </label>
        <div class="rounded-xl bg-slate-50 p-3 border border-slate-200 dark:bg-slate-800/60 dark:border-slate-700 text-xs sm:text-sm">
          水箱總高固定 H = {{ tankDepthM }} m，孔距地面 {{ holeAboveFloor.toFixed(1) }} m。當開孔正好位於一半深度 h = 5.0 m 時，水平射程達到最大値 R = H = 10.0 m！
        </div>
      </div>
    </div>
  </section>
</template>
