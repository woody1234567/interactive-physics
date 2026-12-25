<script setup lang="ts">
const emit = defineEmits<{ (e: 'complete'): void }>()

const strainPct = ref(0.2)
const unloaded = ref(false)

// Piecewise stress-strain curve (0..1.0% strain): linear up to 0.4%, elastic limit 0.55%, plastic beyond
const stressVal = computed(() => {
  const s = strainPct.value
  if (s <= 0.4) return s * 250
  if (s <= 0.55) return 100 + (s - 0.4) * 180
  return 127 + (s - 0.55) * 45
})

const isPermanent = computed(() => strainPct.value > 0.55)
const statusText = computed(() => {
  if (strainPct.value <= 0.4) return { label: '線性比例區（完全遵守虎克定律）', color: 'success' as const }
  if (strainPct.value <= 0.55) return { label: '非線性彈性區（卸載仍可彈回原長）', color: 'warning' as const }
  return { label: '永久形變區（超過彈性極限！）', color: 'error' as const }
})

const px = computed(() => 48 + (strainPct.value / 1.0) * 355)
const py = computed(() => 185 - (stressVal.value / 170) * 150)

function mark() {
  unloaded.value = false
  emit('complete')
}

function testUnload() {
  unloaded.value = true
  mark()
}

function resetDefaults() {
  strainPct.value = 0.2
  unloaded.value = false
}
</script>

<template>
  <div class="space-y-6">
    <section class="rounded-2xl border border-slate-200 bg-white p-4 sm:p-6 shadow-sm dark:border-slate-800 dark:bg-slate-900 space-y-5">
      <div class="flex flex-col gap-3 sm:flex-row sm:items-center sm:justify-between">
        <div>
          <h2 class="text-lg sm:text-xl font-bold text-slate-900 dark:text-slate-100">
            應力—應變曲線與彈性極限測試
          </h2>
          <p class="mt-0.5 text-xs sm:text-sm text-slate-600 dark:text-slate-400">
            拖曳應變位置並點擊「移除外力」，測試材料會彈回原點還是留下永久形變。
          </p>
        </div>
        <UButton icon="i-lucide-rotate-ccw" variant="soft" color="neutral" size="xs" class="self-start sm:self-auto shrink-0" @click="resetDefaults">
          重設預設值
        </UButton>
      </div>

      <div class="rounded-xl border-l-4 border-rose-400 bg-rose-50/60 p-4 text-xs sm:text-sm leading-relaxed text-slate-700 dark:bg-rose-950/30 dark:text-slate-300">
        <div class="mb-1 text-xs font-bold uppercase tracking-wider text-rose-800 dark:text-rose-300">
          背景故事 · 迴紋針彎過頭為什麼回不直？
        </div>
        輕輕拉扯材料時，應力（F/A）與應變（ΔL/L₀）成正比，卸載後會完整彈回；一旦超過<strong>彈性極限（Elastic Limit）</strong>，內部晶格發生滑移重排，就算放開外力也會留下永久的伸長或彎折！
      </div>

      <div class="grid grid-cols-1 gap-4 lg:grid-cols-12 lg:gap-6">
        <div class="min-w-0 space-y-3 lg:col-span-5 rounded-xl border border-slate-200 p-4 dark:border-slate-800">
          <div class="space-y-1">
            <div class="flex justify-between text-xs font-semibold">
              <span>應變 Strain (ΔL/L₀)</span>
              <span class="font-mono text-indigo-700 dark:text-indigo-300">{{ strainPct.toFixed(2) }}%</span>
            </div>
            <input v-model.number="strainPct" type="range" min="0" max="1" step="0.02" class="phys-slider" @input="mark">
          </div>
          <div class="flex flex-wrap gap-2 items-center">
            <UButton size="xs" color="primary" variant="solid" @click="testUnload">移除外力測試卸載</UButton>
            <UBadge :color="statusText.color" variant="subtle" size="sm">{{ statusText.label }}</UBadge>
          </div>
          <div class="rounded-xl bg-slate-50 border border-slate-200 p-3 dark:bg-slate-800/50 dark:border-slate-700 text-xs space-y-1">
            <div>目前應力 Stress：<strong class="font-mono">{{ stressVal.toFixed(1) }} MPa</strong></div>
            <div v-if="unloaded" :class="isPermanent ? 'text-rose-600 dark:text-rose-400 font-semibold' : 'text-emerald-600 dark:text-emerald-400 font-semibold'">
              {{ isPermanent ? '卸載結果：留下永久殘餘應變，無法回到原長！' : '卸載結果：完美彈回 0.00% 原始長度！' }}
            </div>
          </div>
        </div>

        <div class="min-w-0 lg:col-span-7 rounded-xl border border-slate-200 bg-slate-50/50 p-3 dark:border-slate-800 dark:bg-slate-800/40">
          <svg viewBox="0 0 430 215" class="w-full h-auto max-w-full select-none">
            <line x1="48" y1="185" x2="405" y2="185" stroke="var(--phys-svg-axis)" stroke-width="1.5" />
            <line x1="48" y1="22" x2="48" y2="185" stroke="var(--phys-svg-axis)" stroke-width="1.5" />
            <!-- Elastic limit dashed line -->
            <line :x1="48 + 0.55 * 355" y1="28" :x2="48 + 0.55 * 355" y2="185" stroke="#e11d48" stroke-dasharray="4 3" />
            <text :x="48 + 0.55 * 355" y="22" text-anchor="middle" font-size="10" font-weight="700" fill="var(--phys-svg-rose-text)">彈性極限</text>
            <!-- Curve -->
            <polyline
              :points="`48,185 ${48 + 0.4 * 355},${185 - (100 / 170) * 150} ${48 + 0.55 * 355},${185 - (127 / 170) * 150} ${48 + 1.0 * 355},${185 - (147.25 / 170) * 150}`"
              fill="none"
              stroke="#4f46e5"
              stroke-width="3"
            />
            <!-- Unload dashed line -->
            <line
              v-if="unloaded && isPermanent"
              :x1="px"
              :y1="py"
              :x2="Math.max(48, px - (stressVal / 250) * 355)"
              y2="185"
              stroke="#e11d48"
              stroke-width="2"
              stroke-dasharray="5 3"
            />
            <circle :cx="px" :cy="py" r="7" :fill="isPermanent ? '#e11d48' : '#059669'" stroke="var(--phys-svg-point-stroke)" stroke-width="2" />
            <text x="225" y="205" text-anchor="middle" font-size="11" font-weight="600" fill="var(--phys-svg-text)">應變 Strain (%)</text>
          </svg>
        </div>
      </div>
    </section>
  </div>
</template>
