<script setup lang="ts">
const emit = defineEmits<{ (e: 'complete'): void }>()

const scenario = ref<'heater-floor' | 'heater-ceil' | 'fridge-top' | 'inversion'>('heater-floor')
const fanOn = ref(false)
const phase = ref(0)

let rafId = 0
let lastTs = 0
function tick(ts: number) {
  if (!lastTs) lastTs = ts
  const dt = Math.min(0.05, (ts - lastTs) / 1000)
  lastTs = ts
  const speed = fanOn.value ? 1.1 : scenario.value === 'heater-floor' || scenario.value === 'fridge-top' ? 0.45 : 0.08
  phase.value = (phase.value + dt * speed) % 1
  rafId = requestAnimationFrame(tick)
}

onMounted(() => {
  rafId = requestAnimationFrame(tick)
})
onBeforeUnmount(() => {
  if (rafId) cancelAnimationFrame(rafId)
})

const scenarioMeta = {
  'heater-floor': { label: '暖氣放地板（佳）', desc: '受熱空氣密度變小向上升起，上方冷空氣沿對側下沉形成完整對流迴圈。', good: true },
  'heater-ceil': { label: '暖氣放天花板（差）', desc: '熱空氣聚集在天花板不肯下沉，下方依舊冰冷，自然對流幾乎停擺。', good: false },
  'fridge-top': { label: '冰箱冷排置頂（佳）', desc: '冷空氣密度較大向下沉降，底部暖空氣被擠上去冷卻，全箱均勻降溫。', good: true },
  inversion: { label: '大氣逆溫層（霧霾）', desc: '上層暖空氣壓住下層較冷廢氣，抑制垂直浮力對流，污染物滯留地面。', good: false }
}

const active = computed(() => scenarioMeta[scenario.value])

const loopDots = computed(() => {
  const dots: Array<{ x: number; y: number; hot: boolean }> = []
  const dir = scenario.value === 'fridge-top' ? -1 : 1
  for (let i = 0; i < 12; i++) {
    const t = ((phase.value + i / 12) % 1)
    const angle = dir * t * Math.PI * 2
    const x = 220 + Math.cos(angle) * 116
    const y = 114 + Math.sin(angle) * 58
    dots.push({ x, y, hot: scenario.value === 'fridge-top' ? x > 220 : x < 220 })
  }
  return dots
})

function resetDefaults() {
  scenario.value = 'heater-floor'
  fanOn.value = false
  emit('complete')
}
</script>

<template>
  <section class="rounded-2xl border border-slate-200 bg-white p-4 sm:p-6 shadow-sm dark:border-slate-800 dark:bg-slate-900 space-y-5">
    <div class="flex flex-col gap-3 sm:flex-row sm:items-center sm:justify-between">
      <div>
        <h2 class="text-lg sm:text-xl font-bold text-slate-900 dark:text-slate-100">
          熱對流流場模擬：自然對流 vs. 強迫對流
        </h2>
        <p class="mt-0.5 text-xs sm:text-sm text-slate-600 dark:text-slate-400">
          比較暖氣／冰箱冷排位置與大氣逆溫層，觀察浮力如何啟動或阻斷流體對流迴圈。
        </p>
      </div>
      <div class="flex flex-wrap gap-2 self-start sm:self-auto shrink-0">
        <UButton size="xs" :color="fanOn ? 'primary' : 'neutral'" :variant="fanOn ? 'solid' : 'outline'" icon="i-lucide-wind" @click="fanOn = !fanOn; emit('complete')">
          {{ fanOn ? '強迫對流風扇：開' : '強迫對流風扇：關' }}
        </UButton>
        <UButton icon="i-lucide-rotate-ccw" variant="soft" color="neutral" size="xs" @click="resetDefaults">
          重設預設值
        </UButton>
      </div>
    </div>

    <div class="rounded-xl border-l-4 border-indigo-400 bg-indigo-50/60 p-4 text-xs sm:text-sm leading-relaxed text-slate-700 dark:bg-indigo-950/35 dark:text-slate-300">
      <div class="mb-1 text-xs font-bold uppercase tracking-wider text-indigo-800 dark:text-indigo-300">
        背景故事 · 為什麼暖氣都裝在地板旁，而冷氣與冰箱冷排裝在頂部？
      </div>
      流體受熱膨脹、密度變小而產生向上浮力，較冷較重的流體則往下沉。順應這個自然規律配置熱源與冷源，無需風扇就能帶動整個空間對流循環；反之若放反了，就會像城市上空出現「逆溫層」一樣，空氣死氣沉沉毫不流動！
    </div>

    <div class="flex flex-wrap gap-2">
      <UButton
        v-for="(item, key) in scenarioMeta"
        :key="key"
        size="xs"
        :color="scenario === key ? (item.good ? 'success' : 'error') : 'neutral'"
        :variant="scenario === key ? 'solid' : 'outline'"
        @click="scenario = key as any; emit('complete')"
      >
        {{ item.label }}
      </UButton>
    </div>

    <div class="grid grid-cols-1 gap-5 lg:grid-cols-12">
      <div class="min-w-0 lg:col-span-8 rounded-xl border border-slate-200 bg-slate-50/50 p-3 sm:p-4 dark:border-slate-800 dark:bg-slate-800/40">
        <svg viewBox="0 0 440 220" class="h-auto w-full max-w-full select-none" role="img" aria-label="空氣對流循環模擬示意圖">
          <!-- Room box -->
          <rect x="48" y="34" width="344" height="156" rx="12" fill="var(--phys-svg-surface)" stroke="var(--phys-svg-axis)" stroke-width="2" />

          <!-- Inversion lid -->
          <rect v-if="scenario === 'inversion'" x="50" y="36" width="340" height="44" fill="var(--phys-svg-area-amber)" opacity="0.7" />
          <text v-if="scenario === 'inversion'" x="220" y="62" text-anchor="middle" font-size="11" font-weight="700" fill="var(--phys-svg-amber-text)">
            逆溫蓋層（上層較暖，阻斷上升）
          </text>

          <!-- Heater / Cooling coil -->
          <rect v-if="scenario === 'heater-floor'" x="64" y="160" width="90" height="18" rx="4" fill="var(--phys-svg-rose-text)" />
          <text v-if="scenario === 'heater-floor'" x="109" y="173" text-anchor="middle" font-size="10" font-weight="700" fill="#fff">暖氣熱源</text>

          <rect v-if="scenario === 'heater-ceil'" x="64" y="46" width="90" height="18" rx="4" fill="var(--phys-svg-rose-text)" />
          <text v-if="scenario === 'heater-ceil'" x="109" y="59" text-anchor="middle" font-size="10" font-weight="700" fill="#fff">暖氣熱源</text>

          <rect v-if="scenario === 'fridge-top'" x="64" y="46" width="90" height="18" rx="4" fill="var(--phys-svg-sky-text)" />
          <text v-if="scenario === 'fridge-top'" x="109" y="59" text-anchor="middle" font-size="10" font-weight="700" fill="#fff">頂部冷排</text>

          <!-- Convection loop ellipse guide -->
          <ellipse v-if="active.good || fanOn" cx="220" cy="114" rx="116" ry="58" fill="none" stroke="var(--phys-svg-grid)" stroke-width="2" stroke-dasharray="6 4" />

          <!-- Animated particles -->
          <circle
            v-for="(d, idx) in loopDots"
            :key="idx"
            :cx="d.x"
            :cy="scenario === 'heater-ceil' && !fanOn ? 62 + (idx % 3) * 10 : d.y"
            r="5"
            :fill="d.hot ? 'var(--phys-svg-rose-text)' : 'var(--phys-svg-sky-text)'"
            opacity="0.88"
          />

          <text x="220" y="209" text-anchor="middle" font-size="11" font-weight="700" :fill="active.good || fanOn ? 'var(--phys-svg-emerald-text)' : 'var(--phys-svg-rose-text)'">
            {{ fanOn ? '強迫對流加速熱交換（如風扇／血液循環）' : active.good ? '浮力驅動順暢自然對流' : '自然對流受阻，熱量分層滯留' }}
          </text>
        </svg>
      </div>

      <div class="min-w-0 lg:col-span-4 flex flex-col justify-center gap-3">
        <div class="rounded-xl p-4 border text-xs sm:text-sm space-y-1.5" :class="active.good ? 'bg-emerald-50/70 border-emerald-200 dark:bg-emerald-950/30 dark:border-emerald-800/50' : 'bg-rose-50/70 border-rose-200 dark:bg-rose-950/30 dark:border-rose-800/50'">
          <div class="font-bold">{{ active.label }}</div>
          <p class="leading-relaxed text-slate-700 dark:text-slate-300">{{ active.desc }}</p>
        </div>
        <div class="rounded-xl bg-slate-50 p-3 border border-slate-200 dark:bg-slate-800/60 dark:border-slate-700 text-xs text-slate-600 dark:text-slate-400">
          提醒：固體內部分子位置固定、無法整體流動，因此對流熱傳遞在固體中幾乎為零。
        </div>
      </div>
    </div>
  </section>
</template>
