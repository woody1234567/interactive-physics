<script setup lang="ts">
import { THERMAL_MATERIALS, conductionHeat, conductionPower, formatSci } from '~/utils/ch13Phys'

const emit = defineEmits<{ (e: 'complete'): void }>()

const matId = ref('bodyfat')
const areaM2 = ref(1.7)
const thickCm = ref(3.0)
const deltaTC = ref(3.0)
const timeMin = ref(30)

const mat = computed(() => THERMAL_MATERIALS.find((m) => m.id === matId.value) ?? THERMAL_MATERIALS[11])
const powerW = computed(() => conductionPower(mat.value.k, areaM2.value, deltaTC.value, thickCm.value / 100))
const heatJ = computed(() => conductionHeat(mat.value.k, areaM2.value, deltaTC.value, thickCm.value / 100, timeMin.value * 60))

const arrowCount = computed(() => Math.max(1, Math.min(6, Math.round(Math.log10(powerW.value + 1) * 1.4))))

function applyPreset(id: string, A: number, Lcm: number, dT: number, min: number) {
  matId.value = id
  areaM2.value = A
  thickCm.value = Lcm
  deltaTC.value = dT
  timeMin.value = min
  emit('complete')
}

function resetDefaults() {
  applyPreset('bodyfat', 1.7, 3.0, 3.0, 30)
}
</script>

<template>
  <section class="rounded-2xl border border-slate-200 bg-white p-4 sm:p-6 shadow-sm dark:border-slate-800 dark:bg-slate-900 space-y-5">
    <div class="flex flex-col gap-3 sm:flex-row sm:items-center sm:justify-between">
      <div>
        <h2 class="text-lg sm:text-xl font-bold text-slate-900 dark:text-slate-100">
          熱傳導實驗台：P = k A ΔT / L
        </h2>
        <p class="mt-0.5 text-xs sm:text-sm text-slate-600 dark:text-slate-400">
          切換金屬導體與多孔隔熱材，即時比較熱流功率 P 與累積傳導熱量 Q。
        </p>
      </div>
      <UButton icon="i-lucide-rotate-ccw" variant="soft" color="neutral" size="xs" class="self-start sm:self-auto shrink-0" @click="resetDefaults">
        重設預設值
      </UButton>
    </div>

    <div class="rounded-xl border-l-4 border-indigo-400 bg-indigo-50/60 p-4 text-xs sm:text-sm leading-relaxed text-slate-700 dark:bg-indigo-950/35 dark:text-slate-300">
      <div class="mb-1 text-xs font-bold uppercase tracking-wider text-indigo-800 dark:text-indigo-300">
        背景故事 · 同樣 20 °C 室溫，光腳踩磁磚為何比踩木墊冷得多？
      </div>
      皮膚感覺到的冷熱其實是「熱流失的快慢」。磁磚與金屬的<strong>熱導率 k</strong> 遠高於木頭與空氣，會迅速抽走腳底熱能；保麗龍、羽絨與積雪則靠鎖住無數<strong>死空氣空間（k ≈ 0.0256）</strong>達到極佳隔熱效果！
    </div>

    <div class="flex flex-wrap gap-1.5">
      <UButton
        v-for="item in THERMAL_MATERIALS.filter((m) => ['copper', 'aluminum', 'steel', 'ice', 'glass', 'bodyfat', 'oak', 'wool', 'air', 'styrofoam'].includes(m.id))"
        :key="item.id"
        size="xs"
        :color="matId === item.id ? 'primary' : 'neutral'"
        :variant="matId === item.id ? 'solid' : 'outline'"
        @click="matId = item.id; emit('complete')"
      >
        {{ item.nameZh }} ({{ item.k }})
      </UButton>
    </div>

    <div class="grid grid-cols-1 gap-5 lg:grid-cols-12">
      <div class="min-w-0 lg:col-span-7 rounded-xl border border-slate-200 bg-slate-50/50 p-3 sm:p-4 dark:border-slate-800 dark:bg-slate-800/40">
        <svg viewBox="0 0 440 215" class="h-auto w-full max-w-full select-none" role="img" aria-label="單層平板熱傳導示意圖">
          <defs>
            <marker id="ch13-c2-arr" viewBox="0 0 10 10" refX="8" refY="5" markerWidth="6" markerHeight="6" orient="auto">
              <path d="M 0 1 L 10 5 L 0 9 z" fill="var(--phys-svg-amber-text)" />
            </marker>
          </defs>
          <!-- Hot side -->
          <rect x="34" y="46" width="52" height="122" rx="6" fill="var(--phys-svg-area-rose)" stroke="var(--phys-svg-rose-text)" stroke-width="2" />
          <text x="60" y="110" text-anchor="middle" font-size="11" font-weight="700" fill="var(--phys-svg-rose-text)">高溫</text>
          <!-- Material slab -->
          <rect
            :x="220 - Math.min(180, Math.max(40, thickCm * 10)) / 2"
            y="46"
            :width="Math.min(180, Math.max(40, thickCm * 10))"
            height="122"
            rx="4"
            :fill="mat.category === 'metal' ? 'var(--phys-svg-area-amber)' : 'var(--phys-svg-area-indigo)'"
            :stroke="mat.category === 'metal' ? 'var(--phys-svg-amber-text)' : 'var(--phys-svg-indigo-text)'"
            stroke-width="2"
          />
          <text x="220" y="34" text-anchor="middle" font-size="11" font-weight="700" fill="var(--phys-svg-text)">
            {{ mat.nameZh }}（k = {{ mat.k }} W/(m·K)）· 厚度 {{ thickCm.toFixed(1) }} cm
          </text>
          <!-- Cold side -->
          <rect x="354" y="46" width="52" height="122" rx="6" fill="var(--phys-svg-area-sky)" stroke="var(--phys-svg-sky-text)" stroke-width="2" />
          <text x="380" y="110" text-anchor="middle" font-size="11" font-weight="700" fill="var(--phys-svg-sky-text)">低溫</text>

          <!-- Heat flow arrows -->
          <line
            v-for="i in arrowCount"
            :key="i"
            x1="96"
            :y1="56 + (102 * (i - 0.5)) / arrowCount"
            x2="342"
            :y2="56 + (102 * (i - 0.5)) / arrowCount"
            stroke="var(--phys-svg-amber-text)"
            stroke-width="2.5"
            marker-end="url(#ch13-c2-arr)"
          />

          <text x="220" y="196" text-anchor="middle" font-size="11" font-weight="700" fill="var(--phys-svg-indigo-text)">
            導熱功率 P = {{ formatSci(powerW, 2) }} W · 溫差 ΔT = {{ deltaTC.toFixed(1) }} C°
          </text>
        </svg>
      </div>

      <div class="min-w-0 lg:col-span-5 flex flex-col justify-between gap-3.5">
        <label class="block space-y-1">
          <div class="flex justify-between text-xs sm:text-sm">
            <span class="font-semibold text-indigo-700 dark:text-indigo-300">面積 A</span>
            <span class="font-mono">{{ areaM2.toFixed(1) }} m²</span>
          </div>
          <USlider v-model="areaM2" :min="0.1" :max="10" :step="0.1" color="primary" @update:model-value="emit('complete')" />
        </label>
        <label class="block space-y-1">
          <div class="flex justify-between text-xs sm:text-sm">
            <span class="font-semibold text-amber-700 dark:text-amber-300">厚度 L</span>
            <span class="font-mono">{{ thickCm.toFixed(1) }} cm</span>
          </div>
          <USlider v-model="thickCm" :min="0.5" :max="20" :step="0.5" color="warning" @update:model-value="emit('complete')" />
        </label>
        <label class="block space-y-1">
          <div class="flex justify-between text-xs sm:text-sm">
            <span class="font-semibold text-rose-700 dark:text-rose-300">溫差 ΔT</span>
            <span class="font-mono">{{ deltaTC.toFixed(1) }} C°</span>
          </div>
          <USlider v-model="deltaTC" :min="1" :max="60" :step="1" color="error" @update:model-value="emit('complete')" />
        </label>

        <div class="grid grid-cols-2 gap-2.5">
          <div class="rounded-xl bg-slate-50 p-3 border border-slate-200 dark:bg-slate-800/60 dark:border-slate-700">
            <div class="text-xs text-slate-500">功率 P = Q/t</div>
            <div class="mt-0.5 text-base font-bold font-mono text-amber-700 dark:text-amber-300">{{ formatSci(powerW, 2) }} W</div>
          </div>
          <div class="rounded-xl bg-slate-50 p-3 border border-slate-200 dark:bg-slate-800/60 dark:border-slate-700">
            <div class="text-xs text-slate-500">{{ timeMin }} 分鐘熱量 Q</div>
            <div class="mt-0.5 text-base font-bold font-mono text-indigo-700 dark:text-indigo-300">{{ formatSci(heatJ, 2) }} J</div>
          </div>
        </div>
      </div>
    </div>
  </section>
</template>
