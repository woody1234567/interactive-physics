<script setup lang="ts">
import {
  COMMON_DENSITIES,
  G_ACCEL,
  calcForceFromPressure,
  calcMassFromDensity,
  calcPressure,
  calcSpecificGravity,
  formatCompact
} from '~/utils/ch11Phys'

const emit = defineEmits<{ (e: 'complete'): void }>()

const selectedId = ref('water')
const volumeLiters = ref(10)
const weightN = ref(600)
const contactAreaCm2 = ref(400)

const substance = computed(
  () => COMMON_DENSITIES.find((s) => s.id === selectedId.value) ?? COMMON_DENSITIES[7]
)
const volumeM3 = computed(() => volumeLiters.value / 1000)
const massKg = computed(() => calcMassFromDensity(substance.value.density, volumeM3.value))
const weightFromSub = computed(() => massKg.value * G_ACCEL)
const sg = computed(() => calcSpecificGravity(substance.value.density))

const areaM2 = computed(() => contactAreaCm2.value / 1e4)
const pressurePa = computed(() => calcPressure(weightN.value, areaM2.value))
const handForceExample = computed(() => calcForceFromPressure(pressurePa.value, 8.4e-3))

// Visual block size scaled by volume (logarithmic-like pleasant scale)
const blockSide = computed(() => 48 + Math.min(72, Math.sqrt(volumeLiters.value) * 14))
// Visual footprint width scaled by contact area
const padWidth = computed(() => 24 + Math.min(180, Math.sqrt(contactAreaCm2.value) * 7.2))
const arrowCount = computed(() => Math.max(1, Math.min(7, Math.round(padWidth.value / 28))))

function applyFootPreset(w: number, areaCm2: number, subId?: string) {
  weightN.value = w
  contactAreaCm2.value = areaCm2
  if (subId) selectedId.value = subId
  emit('complete')
}

function resetDefaults() {
  selectedId.value = 'water'
  volumeLiters.value = 10
  weightN.value = 600
  contactAreaCm2.value = 400
  emit('complete')
}
</script>

<template>
  <section class="rounded-2xl border border-slate-200 bg-white p-4 sm:p-6 shadow-sm dark:border-slate-800 dark:bg-slate-900 space-y-5">
    <div class="flex flex-col gap-3 sm:flex-row sm:items-center sm:justify-between">
      <div>
        <h2 class="text-lg sm:text-xl font-bold text-slate-900 dark:text-slate-100">
          物質密度、比重與接觸面積壓強實驗室
        </h2>
        <p class="mt-0.5 text-xs sm:text-sm text-slate-600 dark:text-slate-400">
          切換常見固、液、氣體比較質量密度 ρ 與比重 SG，並觀察同樣重量作用在不同面積時壓力的劇烈變化。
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
        背景故事 · 為什麼雪地猞猁踩在鬆雪上不會陷進去？
      </div>
      同樣體重的動物走在軟雪上，細長腳掌會立刻深陷，而擁有寬大毛掌的雪地猞猁或穿著雪鞋的登山客卻能輕鬆前行。關鍵在於表面真正感受到的不是總重量 F，而是「單位面積承受的垂直力」——<strong>壓力（Pressure）P = F / A</strong>；同時我們也用 <strong>質量密度（Mass Density）ρ = m / V</strong> 來比較不同物質有多「扎實」。
    </div>

    <div class="flex flex-wrap gap-2">
      <UButton size="xs" color="neutral" variant="soft" @click="applyFootPreset(600, 1200, 'ice')">雪鞋行走 (A = 1200 cm²)</UButton>
      <UButton size="xs" color="neutral" variant="soft" @click="applyFootPreset(600, 400, 'water')">普通平底鞋 (A = 400 cm²)</UButton>
      <UButton size="xs" color="neutral" variant="soft" @click="applyFootPreset(600, 4, 'steel')">細高跟鞋尖 (A = 4 cm²)</UButton>
      <UButton size="xs" color="neutral" variant="soft" @click="applyFootPreset(690, 520, 'blood')">全血與體重對照</UButton>
    </div>

    <div class="grid grid-cols-1 gap-5 lg:grid-cols-12">
      <!-- Interactive SVG -->
      <div class="min-w-0 lg:col-span-7 rounded-xl border border-slate-200 bg-slate-50/50 p-3 sm:p-4 dark:border-slate-800 dark:bg-slate-800/40">
        <svg viewBox="0 0 440 240" class="h-auto w-full max-w-full select-none" role="img" aria-label="密度方塊與壓強示意圖">
          <defs>
            <marker id="ch11-c1-arrow" viewBox="0 0 10 10" refX="8" refY="5" markerWidth="6" markerHeight="6" orient="auto">
              <path d="M 0 1 L 10 5 L 0 9 z" fill="var(--phys-svg-rose-text)" />
            </marker>
          </defs>

          <!-- Left panel: Density cube -->
          <rect x="12" y="14" width="186" height="212" rx="10" fill="var(--phys-svg-surface)" stroke="var(--phys-svg-grid)" stroke-width="1" />
          <text x="105" y="34" text-anchor="middle" font-size="11" font-weight="700" fill="var(--phys-svg-text)">
            密度比較（ρ = m / V）
          </text>
          <rect
            :x="105 - blockSide / 2"
            :y="128 - blockSide / 2"
            :width="blockSide"
            :height="blockSide"
            rx="6"
            :fill="substance.category === 'gas' ? 'var(--phys-svg-area-sky)' : substance.category === 'liquid' ? 'var(--phys-svg-area-indigo)' : 'var(--phys-svg-area-amber)'"
            :stroke="substance.category === 'gas' ? 'var(--phys-svg-sky-text)' : substance.category === 'liquid' ? 'var(--phys-svg-indigo-text)' : 'var(--phys-svg-amber-text)'"
            stroke-width="2"
          />
          <text x="105" y="125" text-anchor="middle" font-size="11" font-weight="700" fill="var(--phys-svg-text)">
            {{ substance.nameZh }}
          </text>
          <text x="105" y="140" text-anchor="middle" font-size="10" fill="var(--phys-svg-muted)">
            {{ volumeLiters.toFixed(1) }} L
          </text>
          <text x="105" y="198" text-anchor="middle" font-size="11" font-weight="600" fill="var(--phys-svg-indigo-text)">
            m = {{ formatCompact(massKg, 2) }} kg
          </text>
          <text x="105" y="214" text-anchor="middle" font-size="10" fill="var(--phys-svg-muted)">
            比重 SG = {{ formatCompact(sg, 3) }}
          </text>

          <!-- Right panel: Pressure footprint -->
          <rect x="212" y="14" width="216" height="212" rx="10" fill="var(--phys-svg-surface)" stroke="var(--phys-svg-grid)" stroke-width="1" />
          <text x="320" y="34" text-anchor="middle" font-size="11" font-weight="700" fill="var(--phys-svg-text)">
            壓力分布（P = F / A）
          </text>

          <!-- Weight Block -->
          <rect x="275" y="54" width="90" height="44" rx="6" fill="var(--phys-svg-area-indigo)" stroke="var(--phys-svg-indigo-text)" stroke-width="1.8" />
          <text x="320" y="75" text-anchor="middle" font-size="11" font-weight="700" fill="var(--phys-svg-indigo-text)">
            F = {{ weightN }} N
          </text>
          <text x="320" y="89" text-anchor="middle" font-size="10" fill="var(--phys-svg-muted)">總正向力固定</text>

          <!-- Contact pad -->
          <rect
            :x="320 - padWidth / 2"
            y="108"
            :width="padWidth"
            height="14"
            rx="4"
            fill="var(--phys-svg-area-amber)"
            stroke="var(--phys-svg-amber-text)"
            stroke-width="1.8"
          />

          <!-- Force distribution arrows -->
          <g v-for="i in arrowCount" :key="i">
            <line
              :x1="320 - padWidth / 2 + (padWidth * (i - 0.5)) / arrowCount"
              y1="124"
              :x2="320 - padWidth / 2 + (padWidth * (i - 0.5)) / arrowCount"
              :y2="124 + Math.min(48, Math.max(16, Math.log10(pressurePa + 10) * 8))"
              stroke="var(--phys-svg-rose-text)"
              :stroke-width="arrowCount === 1 ? 3 : 1.8"
              marker-end="url(#ch11-c1-arrow)"
            />
          </g>

          <!-- Snow / ground surface -->
          <line x1="226" y1="176" x2="414" y2="176" stroke="var(--phys-svg-axis)" stroke-width="2" />
          <text x="320" y="198" text-anchor="middle" font-size="11" font-weight="700" fill="var(--phys-svg-rose-text)">
            P = {{ formatCompact(pressurePa / 1000, 2) }} kPa
          </text>
          <text x="320" y="214" text-anchor="middle" font-size="10" fill="var(--phys-svg-muted)">
            面積 A = {{ contactAreaCm2 }} cm²（垂直表面）
          </text>
        </svg>
      </div>

      <!-- Controls -->
      <div class="min-w-0 lg:col-span-5 flex flex-col justify-between gap-4">
        <div class="space-y-4">
          <div class="space-y-1.5">
            <div class="text-xs sm:text-sm font-semibold text-slate-700 dark:text-slate-200">
              選擇物質（ρ = {{ formatCompact(substance.density, 1) }} kg/m³）
            </div>
            <div class="flex flex-wrap gap-1.5">
              <UButton
                v-for="item in COMMON_DENSITIES.filter((s) => ['helium', 'air', 'pine', 'ice', 'water', 'blood', 'aluminum', 'steel', 'mercury', 'gold'].includes(s.id))"
                :key="item.id"
                size="xs"
                :color="selectedId === item.id ? 'primary' : 'neutral'"
                :variant="selectedId === item.id ? 'solid' : 'outline'"
                @click="selectedId = item.id; emit('complete')"
              >
                {{ item.nameZh }}
              </UButton>
            </div>
          </div>

          <label class="block space-y-1.5">
            <div class="flex items-center justify-between text-xs sm:text-sm">
              <span class="font-semibold text-indigo-700 dark:text-indigo-300">體積 V</span>
              <span class="font-mono text-slate-700 dark:text-slate-200">{{ volumeLiters.toFixed(1) }} L（{{ volumeM3.toFixed(4) }} m³）</span>
            </div>
            <USlider v-model="volumeLiters" :min="1" :max="25" :step="0.5" color="primary" @update:model-value="emit('complete')" />
          </label>

          <label class="block space-y-1.5">
            <div class="flex items-center justify-between text-xs sm:text-sm">
              <span class="font-semibold text-amber-700 dark:text-amber-300">垂直受力 F</span>
              <span class="font-mono text-slate-700 dark:text-slate-200">{{ weightN }} N</span>
            </div>
            <USlider v-model="weightN" :min="100" :max="1200" :step="20" color="warning" @update:model-value="emit('complete')" />
          </label>

          <label class="block space-y-1.5">
            <div class="flex items-center justify-between text-xs sm:text-sm">
              <span class="font-semibold text-rose-700 dark:text-rose-300">接觸面積 A</span>
              <span class="font-mono text-slate-700 dark:text-slate-200">{{ contactAreaCm2 }} cm²</span>
            </div>
            <USlider v-model="contactAreaCm2" :min="4" :max="1600" :step="4" color="error" @update:model-value="emit('complete')" />
          </label>
        </div>

        <div class="grid grid-cols-2 gap-2.5">
          <div class="rounded-xl bg-slate-50 p-3 border border-slate-200 dark:bg-slate-800/60 dark:border-slate-700">
            <div class="text-xs text-slate-500 dark:text-slate-400">物體重量 W = mg</div>
            <div class="mt-0.5 text-base font-bold font-mono text-slate-900 dark:text-slate-100">{{ formatCompact(weightFromSub, 1) }} N</div>
          </div>
          <div class="rounded-xl bg-slate-50 p-3 border border-slate-200 dark:bg-slate-800/60 dark:border-slate-700">
            <div class="text-xs text-slate-500 dark:text-slate-400">等效手背受力 (84 cm²)</div>
            <div class="mt-0.5 text-base font-bold font-mono text-indigo-700 dark:text-indigo-300">{{ formatCompact(handForceExample, 1) }} N</div>
          </div>
        </div>
      </div>
    </div>

    <UAlert
      color="info"
      variant="soft"
      icon="i-lucide-lightbulb"
      title="物理直覺：壓力是純量，力是向量"
      description="靜止流體內部每一點的壓力 P 沒有方向性（純量），但只要放入一塊表面（例如泳者手背或潛水鏡片），流體對它施加的力 F⃗ 永遠「垂直」壓向表面，大小為 F = P × A。"
    />
  </section>
</template>
