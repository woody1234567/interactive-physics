<script setup lang="ts">
import { formatCompassDirection, negateVector, vectorAngleDeg, vectorFromPolar, vectorMagnitude } from '~/utils/ch01Phys'

const emit = defineEmits<{ (e: 'complete'): void }>()

const showDirection = ref(true)
const distanceKm = ref(2.0)
const angleDeg = ref(30)

const tempC = ref(20)
const vectorNegated = ref(false)

const dispVec = computed(() => vectorFromPolar(distanceKm.value, angleDeg.value))
const dispEndX = computed(() => 150 + dispVec.value.x * 26)
const dispEndY = computed(() => 130 - dispVec.value.y * 26)
const circleRadiusPx = computed(() => distanceKm.value * 26)

const forceVec = computed(() => {
  const base = vectorFromPolar(450, 0)
  return vectorNegated.value ? negateVector(base) : base
})

function toggleShowDirection(val: boolean) {
  showDirection.value = val
  emit('complete')
}

function toggleVectorSign() {
  vectorNegated.value = !vectorNegated.value
  emit('complete')
}

function resetDefaults() {
  showDirection.value = true
  distanceKm.value = 2.0
  angleDeg.value = 30
  tempC.value = 20
  vectorNegated.value = false
}
</script>

<template>
  <div class="space-y-6">
    <!-- Part 1: Distance vs Displacement Map -->
    <section class="rounded-2xl border border-slate-200 bg-white p-4 sm:p-6 shadow-sm dark:border-slate-800 dark:bg-slate-900 space-y-5">
      <div class="flex flex-col gap-3 sm:flex-row sm:items-center sm:justify-between">
        <div>
          <h2 class="text-lg sm:text-xl font-bold text-slate-900 dark:text-slate-100">
            純量 vs 向量：少了方向會發生什麼事？
          </h2>
          <p class="mt-0.5 text-xs sm:text-sm text-slate-600 dark:text-slate-400">
            切換「只給距離」與「給距離＋方向」，比較地圖上落點的確定性。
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
      <div class="rounded-xl border-l-4 border-amber-400 bg-amber-50/60 p-4 text-xs sm:text-sm leading-relaxed text-slate-700 dark:bg-amber-950/30 dark:text-slate-300">
        <div class="mb-1 text-xs font-bold uppercase tracking-wider text-amber-800 dark:text-amber-300">
          背景故事 · 一則有正負號的天氣預報
        </div>
        如果朋友告訴你「我開車移動了 2 km」，你根本不知道他往哪個方向去；但如果說「向東偏北 30° 移動 2 km」，終點就能精準鎖定。
        更讓人容易混淆的是：天氣預報說「+20°C 降到 −20°C」也有正負號，那溫度是不是向量呢？下方兩個互動面板幫你一次釐清！
      </div>

      <div class="grid grid-cols-1 gap-5 lg:grid-cols-12 lg:items-center">
        <!-- SVG Compass Map -->
        <div class="min-w-0 lg:col-span-7 rounded-xl border border-slate-200 bg-slate-50/50 p-3 sm:p-4 dark:border-slate-800 dark:bg-slate-800/40">
          <svg viewBox="0 0 300 260" class="h-auto w-full max-w-full select-none" role="img" aria-label="距離圓周與位移向量箭頭對比圖">
            <defs>
              <marker id="ch01-sv-arrow" viewBox="0 0 10 10" refX="8" refY="5" markerWidth="7" markerHeight="7" orient="auto-start-reverse">
                <path d="M 0 1 L 10 5 L 0 9 z" fill="var(--phys-svg-indigo-text)" />
              </marker>
            </defs>

            <!-- Cross Axes -->
            <line x1="20" y1="130" x2="280" y2="130" stroke="var(--phys-svg-grid)" stroke-width="1.5" />
            <line x1="150" y1="20" x2="150" y2="240" stroke="var(--phys-svg-grid)" stroke-width="1.5" />
            <text x="150" y="16" text-anchor="middle" font-size="11" font-weight="700" fill="var(--phys-svg-muted)">北 (N)</text>
            <text x="150" y="253" text-anchor="middle" font-size="11" font-weight="700" fill="var(--phys-svg-muted)">南 (S)</text>
            <text x="285" y="134" text-anchor="start" font-size="11" font-weight="700" fill="var(--phys-svg-muted)">東</text>
            <text x="15" y="134" text-anchor="end" font-size="11" font-weight="700" fill="var(--phys-svg-muted)">西</text>

            <!-- Uncertainty Circle -->
            <circle
              cx="150"
              cy="130"
              :r="circleRadiusPx"
              :fill="showDirection ? 'none' : 'var(--phys-svg-area-amber)'"
              fill-opacity="0.35"
              :stroke="showDirection ? 'var(--phys-svg-grid)' : 'var(--phys-svg-amber-text)'"
              stroke-width="2"
              stroke-dasharray="5 4"
            />

            <!-- Start point -->
            <circle cx="150" cy="130" r="5" fill="var(--phys-svg-axis)" />
            <text x="142" y="147" text-anchor="end" font-size="11" font-weight="600" fill="var(--phys-svg-text)">起點</text>

            <!-- Vector Arrow -->
            <template v-if="showDirection">
              <line
                x1="150"
                y1="130"
                :x2="dispEndX"
                :y2="dispEndY"
                stroke="var(--phys-svg-indigo-text)"
                stroke-width="3.5"
                marker-end="url(#ch01-sv-arrow)"
              />
              <circle :cx="dispEndX" :cy="dispEndY" r="4" fill="var(--phys-svg-indigo-text)" stroke="var(--phys-svg-point-stroke)" stroke-width="1.5" />
              <text
                :x="dispEndX"
                :y="dispVec.y >= 0 ? dispEndY - 12 : dispEndY + 20"
                text-anchor="middle"
                font-size="11.5"
                font-weight="700"
                fill="var(--phys-svg-indigo-text)"
              >
                終點 ({{ distanceKm.toFixed(1) }} km)
              </text>
            </template>
            <template v-else>
              <text x="150" :y="130 - circleRadiusPx - 10" text-anchor="middle" font-size="11.5" font-weight="700" fill="var(--phys-svg-amber-text)">
                終點可能落在圓周上任何一點！
              </text>
            </template>
          </svg>
        </div>

        <!-- Controls -->
        <div class="min-w-0 lg:col-span-5 space-y-4">
          <div class="flex flex-wrap gap-2">
            <UButton size="xs" :color="!showDirection ? 'warning' : 'neutral'" :variant="!showDirection ? 'solid' : 'outline'" @click="toggleShowDirection(false)">
              只給距離（純量）
            </UButton>
            <UButton size="xs" :color="showDirection ? 'primary' : 'neutral'" :variant="showDirection ? 'solid' : 'outline'" @click="toggleShowDirection(true)">
              給距離＋方向（向量）
            </UButton>
          </div>

          <div class="space-y-1">
            <div class="flex justify-between text-xs sm:text-sm font-medium">
              <span>移動距離（大小）</span>
              <span class="font-mono font-bold text-indigo-700 dark:text-indigo-300">{{ distanceKm.toFixed(1) }} km</span>
            </div>
            <input v-model.number="distanceKm" type="range" min="1" max="3.8" step="0.2" class="phys-slider" @input="emit('complete')">
          </div>

          <div class="space-y-1" :class="!showDirection ? 'opacity-45' : ''">
            <div class="flex justify-between text-xs sm:text-sm font-medium">
              <span>方向角（相對於正東逆時針）</span>
              <span class="font-mono font-bold text-amber-700 dark:text-amber-300">{{ angleDeg }}°</span>
            </div>
            <input v-model.number="angleDeg" type="range" min="0" max="355" step="5" :disabled="!showDirection" class="phys-slider-amber" @input="emit('complete')">
          </div>

          <UAlert
            :color="showDirection ? 'primary' : 'warning'"
            variant="soft"
            :icon="showDirection ? 'i-lucide-compass' : 'i-lucide-circle-dashed'"
            :title="showDirection ? `位移向量 r⃗ = ${distanceKm.toFixed(1)} km，${formatCompassDirection(angleDeg)}` : `只有距離 r = ${distanceKm.toFixed(1)} km`"
            :description="showDirection
              ? '箭頭的長度代表大小（成正比），箭頭指向代表空間方向。'
              : '缺少方向資訊時，只知道距離起點半徑相同的圓周，無法確定位置。'"
          />
        </div>
      </div>
    </section>

    <!-- Part 2: Minus Sign Comparison -->
    <section class="grid grid-cols-1 gap-5 lg:grid-cols-2">
      <!-- Scalar Temperature -->
      <div class="min-w-0 rounded-2xl border border-slate-200 bg-white p-4 sm:p-6 shadow-sm dark:border-slate-800 dark:bg-slate-900 space-y-4">
        <div class="flex items-center justify-between gap-2">
          <h3 class="text-base font-bold text-slate-900 dark:text-slate-100">
            純量的負號：溫度（Temperature）
          </h3>
          <UBadge color="warning" variant="subtle" size="xs">純量 Scalar</UBadge>
        </div>

        <div class="space-y-1">
          <div class="flex justify-between text-xs font-medium">
            <span>調整氣溫（°C）</span>
            <span class="font-mono font-bold" :class="tempC < 0 ? 'text-sky-600 dark:text-sky-400' : 'text-amber-700 dark:text-amber-300'">
              {{ tempC > 0 ? `+${tempC}` : tempC }} °C
            </span>
          </div>
          <input v-model.number="tempC" type="range" min="-30" max="40" step="2" class="phys-slider-amber" @input="emit('complete')">
        </div>

        <!-- Thermometer Bar -->
        <div class="space-y-1.5">
          <div class="relative h-5 w-full overflow-hidden rounded-full bg-slate-200 dark:bg-slate-700">
            <div class="absolute top-0 bottom-0 left-[42.8%] w-0.5 bg-slate-900 dark:bg-white z-10" />
            <div
              class="h-full transition-all"
              :class="tempC < 0 ? 'bg-sky-500' : 'bg-amber-500'"
              :style="{
                width: `${(Math.abs(tempC) / 70) * 100}%`,
                marginLeft: tempC < 0 ? `${42.8 - (Math.abs(tempC) / 70) * 100}%` : '42.8%'
              }"
            />
          </div>
          <div class="flex justify-between font-mono text-[11px] text-slate-500 dark:text-slate-400">
            <span>−30°C</span>
            <span>0°C 基準</span>
            <span>+40°C</span>
          </div>
        </div>

        <p class="text-xs leading-relaxed text-slate-600 dark:text-slate-400">
          溫度計上的「−」只表示低於 0°C 的數值刻度，完全沒有「向西」或「向下」的空間方向，因此<strong>溫度是純量</strong>。
        </p>
      </div>

      <!-- Vector Force Negation -->
      <div class="min-w-0 rounded-2xl border border-slate-200 bg-white p-4 sm:p-6 shadow-sm dark:border-slate-800 dark:bg-slate-900 space-y-4">
        <div class="flex items-center justify-between gap-2">
          <h3 class="text-base font-bold text-slate-900 dark:text-slate-100">
            向量的負號：推力（Force）
          </h3>
          <UBadge color="primary" variant="subtle" size="xs">向量 Vector</UBadge>
        </div>

        <div class="flex flex-wrap items-center gap-2">
          <UButton size="xs" :color="!vectorNegated ? 'primary' : 'error'" variant="solid" icon="i-lucide-arrow-left-right" @click="toggleVectorSign">
            {{ vectorNegated ? '目前為 −F⃗（點擊切回 +F⃗）' : '點擊乘上 −1 變成 −F⃗' }}
          </UButton>
        </div>

        <div class="rounded-xl border border-slate-200 bg-slate-50/50 p-3 dark:border-slate-800 dark:bg-slate-800/40">
          <svg viewBox="0 0 320 90" class="h-auto w-full max-w-full select-none" role="img" aria-label="力向量乘以負一反轉方向示意圖">
            <defs>
              <marker id="ch01-force-arrow" viewBox="0 0 10 10" refX="8" refY="5" markerWidth="7" markerHeight="7" orient="auto-start-reverse">
                <path d="M 0 1 L 10 5 L 0 9 z" :fill="vectorNegated ? 'var(--phys-svg-rose-text)' : 'var(--phys-svg-indigo-text)'" />
              </marker>
            </defs>
            <!-- Car Box -->
            <rect x="132" y="32" width="56" height="30" rx="6" fill="var(--phys-svg-grid)" stroke="var(--phys-svg-axis)" stroke-width="1.5" />
            <text x="160" y="51" text-anchor="middle" font-size="11" font-weight="700" fill="var(--phys-svg-text)">汽車</text>

            <!-- Force Arrow -->
            <line
              :x1="vectorNegated ? 128 : 192"
              y1="47"
              :x2="vectorNegated ? 36 : 284"
              y2="47"
              :stroke="vectorNegated ? 'var(--phys-svg-rose-text)' : 'var(--phys-svg-indigo-text)'"
              stroke-width="4"
              marker-end="url(#ch01-force-arrow)"
            />
            <text
              :x="vectorNegated ? 80 : 240"
              y="26"
              text-anchor="middle"
              font-size="11.5"
              font-weight="700"
              :fill="vectorNegated ? 'var(--phys-svg-rose-text)' : 'var(--phys-svg-indigo-text)'"
            >
              {{ vectorNegated ? '−F⃗ = 450 N（正西）' : 'F⃗ = 450 N（正東）' }}
            </text>
          </svg>
        </div>

        <p class="text-xs leading-relaxed text-slate-600 dark:text-slate-400">
          大小：<span class="font-mono font-bold">{{ vectorMagnitude(forceVec).toFixed(0) }} N</span>（<strong>永遠非負！</strong>）・方向：<span class="font-mono font-bold">{{ formatCompassDirection(vectorAngleDeg(forceVec)) }}</span>。乘以 −1 只反轉方向，不會產生「負牛頓」的大小。
        </p>
      </div>
    </section>
  </div>
</template>
