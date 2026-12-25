<script setup lang="ts">
const emit = defineEmits<{ (e: 'complete'): void }>()

type WaveMode = 'transverse' | 'longitudinal' | 'water'

const waveMode = ref<WaveMode>('transverse')
const isPlaying = ref(true)
const phase = ref(0)
const freq = ref(0.8)
const amplitude = ref(24)

let rafId: number | null = null
let lastTs = 0

function tick(ts: number) {
  if (!lastTs) lastTs = ts
  const dt = Math.min(0.05, (ts - lastTs) / 1000)
  lastTs = ts
  if (isPlaying.value) {
    phase.value += dt * freq.value * 2 * Math.PI
  }
  rafId = requestAnimationFrame(tick)
}

onMounted(() => {
  rafId = requestAnimationFrame(tick)
})

onBeforeUnmount(() => {
  if (rafId !== null) cancelAnimationFrame(rafId)
})

function selectMode(mode: WaveMode) {
  waveMode.value = mode
  emit('complete')
}

function togglePlay() {
  isPlaying.value = !isPlaying.value
  emit('complete')
}

function resetDefaults() {
  waveMode.value = 'transverse'
  isPlaying.value = true
  phase.value = 0
  freq.value = 0.8
  amplitude.value = 24
}

const k = (2 * Math.PI) / 150

// Transverse particles
const transversePoints = computed(() => {
  const pts: { x: number; y: number; isMarker: boolean }[] = []
  for (let i = 0; i <= 28; i++) {
    const x = 40 + i * 13
    const y = 115 - amplitude.value * Math.sin(k * (x - 40) - phase.value)
    pts.push({ x, y, isMarker: i === 12 })
  }
  return pts
})

const transversePolyline = computed(() =>
  transversePoints.value.map((p) => `${p.x.toFixed(1)},${p.y.toFixed(1)}`).join(' ')
)

// Longitudinal coils / particles
const longitudinalParticles = computed(() => {
  const list: { x: number; eqX: number; isMarker: boolean; compression: number }[] = []
  const maxDisp = Math.min(18, amplitude.value * 0.65)
  for (let i = 0; i <= 24; i++) {
    const eqX = 48 + i * 14.5
    const disp = maxDisp * Math.sin(k * (eqX - 48) - phase.value)
    const compression = Math.cos(k * (eqX - 48) - phase.value)
    list.push({ x: eqX + disp, eqX, isMarker: i === 10, compression })
  }
  return list
})

// Water surface particles (clockwise circular orbits)
const waterParticles = computed(() => {
  const r = Math.min(20, amplitude.value * 0.72)
  const list: { x: number; y: number; eqX: number; eqY: number; isMarker: boolean }[] = []
  for (let i = 0; i <= 18; i++) {
    const eqX = 44 + i * 19.5
    const eqY = 100
    const theta = k * (eqX - 44) - phase.value
    const x = eqX + r * Math.sin(theta)
    const y = eqY - r * Math.cos(theta)
    list.push({ x, y, eqX, eqY, isMarker: i === 8 })
  }
  return list
})

const waterSurfacePath = computed(() => {
  const pts = waterParticles.value
  if (!pts.length) return ''
  let d = `M ${pts[0].x.toFixed(1)} ${pts[0].y.toFixed(1)}`
  for (let i = 1; i < pts.length; i++) {
    d += ` L ${pts[i].x.toFixed(1)} ${pts[i].y.toFixed(1)}`
  }
  return d
})

const waterFillPath = computed(() => `${waterSurfacePath.value} L 405 185 L 35 185 Z`)

const modeSummary = computed(() => {
  if (waveMode.value === 'transverse') {
    return {
      title: '橫波（Transverse Wave）',
      particleDir: '垂直上下振動（↕）',
      waveDir: '水平向右傳遞（→）',
      examples: '吉他弦波、光波、無線電波、微波'
    }
  }
  if (waveMode.value === 'longitudinal') {
    return {
      title: '縱波（Longitudinal Wave）',
      particleDir: '水平左右來回振動（↔）',
      waveDir: '水平向右傳遞（→）',
      examples: '空氣聲波、超音波、前後推拉的彈簧波'
    }
  }
  return {
    title: '表面水波（Surface Water Wave）',
    particleDir: '鉛直平面繞順時針圓軌跡（↻）',
    waveDir: '水平向右傳遞（→）',
    examples: '湖面汽艇水波、海浪表面的浮標起伏'
  }
})
</script>

<template>
  <div class="space-y-6">
    <section class="rounded-2xl border border-slate-200 bg-white p-4 sm:p-6 shadow-sm dark:border-slate-800 dark:bg-slate-900 space-y-5">
      <div class="flex flex-col gap-3 sm:flex-row sm:items-center sm:justify-between">
        <div>
          <h2 class="text-lg sm:text-xl font-bold text-slate-900 dark:text-slate-100">
            波動類型觀察室：質點怎麼動，能量往哪去？
          </h2>
          <p class="mt-0.5 text-xs sm:text-sm text-slate-600 dark:text-slate-400">
            切換橫波、縱波與表面水波，鎖定紅色標記質點，驗證它只在原平衡點附近振動。
          </p>
        </div>
        <div class="flex flex-wrap gap-2 self-start sm:self-auto shrink-0">
          <UButton
            size="xs"
            color="primary"
            variant="soft"
            :icon="isPlaying ? 'i-lucide-pause' : 'i-lucide-play'"
            @click="togglePlay"
          >
            {{ isPlaying ? '暫停' : '播放' }}
          </UButton>
          <UButton
            icon="i-lucide-rotate-ccw"
            variant="soft"
            color="neutral"
            size="xs"
            @click="resetDefaults"
          >
            重設預設值
          </UButton>
        </div>
      </div>

      <div class="rounded-xl border-l-4 border-amber-400 bg-amber-50/60 dark:bg-amber-950/30 p-4 text-xs sm:text-sm leading-relaxed text-slate-700 dark:text-slate-300">
        <div class="text-xs font-bold uppercase tracking-wider text-amber-800 dark:text-amber-300 mb-1">
          背景故事 · 湖面汽艇與浮標之謎
        </div>
        汽艇疾駛過平靜的湖面，水波一波波向岸邊擴散，遠處的釣魚浮標也跟著晃動。但浮標真的被汽艇一路推走了嗎？其實所有波動都有兩個共同特徵：<strong>波是行進的擾動</strong>，而且<strong>只傳遞能量、不搬運整批介質</strong>。觀察下方紅色標記質點，親自比較三種截然不同的運動方式！
      </div>

      <div class="flex flex-wrap gap-2">
        <UButton
          size="xs"
          :color="waveMode === 'transverse' ? 'primary' : 'neutral'"
          :variant="waveMode === 'transverse' ? 'solid' : 'outline'"
          @click="selectMode('transverse')"
        >
          橫波（弦波）
        </UButton>
        <UButton
          size="xs"
          :color="waveMode === 'longitudinal' ? 'primary' : 'neutral'"
          :variant="waveMode === 'longitudinal' ? 'solid' : 'outline'"
          @click="selectMode('longitudinal')"
        >
          縱波（彈簧／聲波）
        </UButton>
        <UButton
          size="xs"
          :color="waveMode === 'water' ? 'primary' : 'neutral'"
          :variant="waveMode === 'water' ? 'solid' : 'outline'"
          @click="selectMode('water')"
        >
          表面水波（複合軌跡）
        </UButton>
      </div>

      <div class="grid grid-cols-1 lg:grid-cols-12 gap-4 lg:gap-6">
        <div class="lg:col-span-8 min-w-0 rounded-xl border border-slate-200 dark:border-slate-800 bg-slate-50/50 dark:bg-slate-800/40 p-3 sm:p-4">
          <svg viewBox="0 0 440 215" class="w-full h-auto max-w-full select-none" aria-label="波動類型互動模擬圖">
            <defs>
              <marker id="ch16-arrow-wave" viewBox="0 0 10 10" refX="8" refY="5" markerWidth="6" markerHeight="6" orient="auto-start-reverse">
                <path d="M 0 1 L 10 5 L 0 9 z" class="fill-indigo-600 dark:fill-indigo-400" />
              </marker>
            </defs>

            <!-- Travel direction indicator -->
            <line x1="150" y1="24" x2="290" y2="24" stroke-width="2" class="stroke-indigo-600 dark:stroke-indigo-400" marker-end="url(#ch16-arrow-wave)" />
            <text x="220" y="16" text-anchor="middle" class="text-[11px] font-semibold fill-indigo-700 dark:fill-indigo-300">
              波與能量傳遞方向（v）
            </text>

            <!-- Transverse SVG -->
            <g v-if="waveMode === 'transverse'">
              <line x1="30" y1="115" x2="415" y2="115" stroke="var(--phys-svg-grid)" stroke-dasharray="5,4" stroke-width="1.5" />
              <line
                :x1="transversePoints[12].x"
                :y1="115 - amplitude - 10"
                :x2="transversePoints[12].x"
                :y2="115 + amplitude + 10"
                stroke="var(--phys-svg-amber-text)"
                stroke-width="1.5"
                stroke-dasharray="3,3"
                opacity="0.7"
              />
              <polyline
                :points="transversePolyline"
                fill="none"
                stroke-width="3"
                class="stroke-indigo-600 dark:stroke-indigo-400"
              />
              <circle
                v-for="(p, idx) in transversePoints"
                :key="idx"
                :cx="p.x"
                :cy="p.y"
                :r="p.isMarker ? 6.5 : 2.8"
                :class="p.isMarker ? 'fill-rose-500 stroke-white dark:stroke-slate-900' : 'fill-indigo-500/80 dark:fill-indigo-300/80'"
                :stroke-width="p.isMarker ? 2 : 0"
              />
              <text :x="transversePoints[12].x" y="180" text-anchor="middle" class="text-[11px] font-semibold fill-rose-600 dark:fill-rose-400">
                紅點僅沿垂直方向上下振動
              </text>
              <text x="40" y="198" class="text-[10px] fill-slate-500 dark:fill-slate-400">
                虛線：未受擾動平衡位置
              </text>
            </g>

            <!-- Longitudinal SVG -->
            <g v-else-if="waveMode === 'longitudinal'">
              <rect x="34" y="65" width="372" height="100" rx="8" fill="none" stroke="var(--phys-svg-grid)" stroke-width="1" />
              <line x1="34" y1="115" x2="406" y2="115" stroke="var(--phys-svg-grid-subtle)" stroke-width="1.5" stroke-dasharray="4,4" />
              <line
                v-for="(p, idx) in longitudinalParticles"
                :key="idx"
                :x1="p.x"
                y1="78"
                :x2="p.x"
                y2="152"
                :stroke-width="p.isMarker ? 3.5 : (p.compression > 0.35 ? 2.5 : 1.5)"
                :class="p.isMarker
                  ? 'stroke-rose-500'
                  : (p.compression > 0.35 ? 'stroke-indigo-600 dark:stroke-indigo-400' : 'stroke-slate-400 dark:stroke-slate-500')"
                stroke-linecap="round"
              />
              <circle
                :cx="longitudinalParticles[10].x"
                cy="115"
                r="6"
                class="fill-rose-500 stroke-white dark:stroke-slate-900"
                stroke-width="2"
              />
              <line
                :x1="longitudinalParticles[10].eqX - amplitude * 0.65"
                y1="158"
                :x2="longitudinalParticles[10].eqX + amplitude * 0.65"
                y2="158"
                stroke="var(--phys-svg-amber-text)"
                stroke-width="2"
              />
              <text :x="longitudinalParticles[10].eqX" y="182" text-anchor="middle" class="text-[11px] font-semibold fill-rose-600 dark:fill-rose-400">
                紅點僅在平衡位置左右振動（疏／密部向前傳）
              </text>
              <text x="40" y="200" class="text-[10px] fill-slate-500 dark:fill-slate-400">
                深藍密集處：壓縮區（密部）　淺色稀疏處：伸長區（疏部）
              </text>
            </g>

            <!-- Water Surface SVG -->
            <g v-else>
              <path :d="waterFillPath" fill="var(--phys-svg-area-sky)" opacity="0.55" />
              <path :d="waterSurfacePath" fill="none" stroke-width="3" class="stroke-sky-600 dark:stroke-sky-400" />
              <circle
                :cx="waterParticles[8].eqX"
                :cy="waterParticles[8].eqY"
                :r="Math.min(20, amplitude * 0.72)"
                fill="none"
                stroke="var(--phys-svg-rose-text)"
                stroke-width="1.5"
                stroke-dasharray="4,3"
                opacity="0.7"
              />
              <line
                :x1="waterParticles[8].eqX"
                :y1="waterParticles[8].eqY"
                :x2="waterParticles[8].x"
                :y2="waterParticles[8].y"
                stroke="var(--phys-svg-rose-text)"
                stroke-width="1.5"
              />
              <circle
                v-for="(p, idx) in waterParticles"
                :key="idx"
                :cx="p.x"
                :cy="p.y"
                :r="p.isMarker ? 6.5 : 2.8"
                :class="p.isMarker ? 'fill-rose-500 stroke-white dark:stroke-slate-900' : 'fill-sky-600/80 dark:fill-sky-300/80'"
                :stroke-width="p.isMarker ? 2 : 0"
              />
              <text :x="waterParticles[8].eqX" y="160" text-anchor="middle" class="text-[11px] font-semibold fill-rose-600 dark:fill-rose-400">
                水面質點同時上下與前後振動，形成順時針圓軌跡
              </text>
              <text x="40" y="200" class="text-[10px] fill-slate-500 dark:fill-slate-400">
                波峰處向前運動、波谷處向後運動，一週期後回到原處
              </text>
            </g>
          </svg>
        </div>

        <div class="lg:col-span-4 min-w-0 space-y-4">
          <div class="rounded-xl border border-slate-200 dark:border-slate-700 bg-white dark:bg-slate-900 p-4 space-y-3">
            <div>
              <div class="flex items-center justify-between text-xs font-medium text-slate-700 dark:text-slate-300 mb-1.5">
                <span>振動頻率 f</span>
                <span class="font-bold text-indigo-600 dark:text-indigo-400">{{ freq.toFixed(1) }} Hz</span>
              </div>
              <USlider v-model="freq" :min="0.2" :max="1.8" :step="0.1" color="primary" @update:model-value="emit('complete')" />
            </div>
            <div>
              <div class="flex items-center justify-between text-xs font-medium text-slate-700 dark:text-slate-300 mb-1.5">
                <span>振幅 A</span>
                <span class="font-bold text-amber-600 dark:text-amber-400">{{ amplitude }} px</span>
              </div>
              <USlider v-model="amplitude" :min="8" :max="36" :step="2" color="warning" @update:model-value="emit('complete')" />
            </div>
          </div>

          <div class="rounded-xl border border-indigo-200 dark:border-indigo-800/70 bg-indigo-50/70 dark:bg-indigo-950/35 p-4 space-y-2 text-xs sm:text-sm">
            <div class="font-bold text-indigo-900 dark:text-indigo-200">{{ modeSummary.title }}</div>
            <div class="text-slate-700 dark:text-slate-300">
              <span class="font-semibold">質點方向：</span>{{ modeSummary.particleDir }}
            </div>
            <div class="text-slate-700 dark:text-slate-300">
              <span class="font-semibold">波前進方向：</span>{{ modeSummary.waveDir }}
            </div>
            <div class="text-slate-600 dark:text-slate-400 pt-1 border-t border-indigo-200/70 dark:border-indigo-800/60">
              常見實例：{{ modeSummary.examples }}
            </div>
          </div>
        </div>
      </div>
    </section>
  </div>
</template>
