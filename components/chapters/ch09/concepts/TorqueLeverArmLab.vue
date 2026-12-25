<script setup lang="ts">
import { computeTorque } from '~/utils/ch09Phys'

const emit = defineEmits<{ (e: 'complete'): void }>()

const forceN = ref(55)
const radiusM = ref(0.8)
const angleDeg = ref(90)

const res = computed(() => computeTorque(forceN.value, radiusM.value, angleDeg.value))

const hingeX = 80
const hingeY = 140
const doorPx = computed(() => (radiusM.value / 1.0) * 240)
const fx = computed(() => hingeX + doorPx.value)
const fy = hingeY
const rad = computed(() => (angleDeg.value * Math.PI) / 180)
const fTipX = computed(() => fx.value + 75 * Math.cos(rad.value))
const fTipY = computed(() => fy - 75 * Math.sin(rad.value))

function mark() {
  emit('complete')
}

function preset(f: number, r: number, a: number) {
  forceN.value = f
  radiusM.value = r
  angleDeg.value = a
  mark()
}

function resetDefaults() {
  preset(55, 0.8, 90)
}
</script>

<template>
  <div class="space-y-6">
    <section class="rounded-2xl border border-slate-200 bg-white p-4 sm:p-6 shadow-sm dark:border-slate-800 dark:bg-slate-900 space-y-5">
      <div class="flex flex-col gap-3 sm:flex-row sm:items-center sm:justify-between">
        <div>
          <h2 class="text-lg sm:text-xl font-bold text-slate-900 dark:text-slate-100">
            俯視推門力矩實驗室：力臂 ℓ 決定轉動效果
          </h2>
          <p class="mt-0.5 text-xs sm:text-sm text-slate-600 dark:text-slate-400">
            調整施力位置 r、施力大小 F 與夾角 θ，即時檢視 τ = Fℓ = Fr sin θ。
          </p>
        </div>
        <UButton icon="i-lucide-rotate-ccw" variant="soft" color="neutral" size="xs" class="self-start sm:self-auto shrink-0" @click="resetDefaults">
          重設預設值
        </UButton>
      </div>

      <div class="rounded-xl border-l-4 border-indigo-400 bg-indigo-50/60 p-4 text-xs sm:text-sm leading-relaxed text-slate-700 dark:bg-indigo-950/35 dark:text-slate-300">
        <div class="mb-1 text-xs font-bold uppercase tracking-wider text-indigo-800 dark:text-indigo-300">
          背景故事 · 為什麼門把總裝在離門軸最遠的地方？
        </div>
        推門把輕輕一推就開，推靠近門軸的地方卻費力無比，朝著門軸直接推更是動也不動！決定轉動能力的物理量叫做<strong>力矩（τ = Fℓ）</strong>，只有「垂直於門板」且離轉軸越遠的力臂 ℓ 才越省力。
      </div>

      <div class="flex flex-wrap gap-2">
        <UButton size="xs" variant="soft" color="neutral" @click="preset(55, 0.8, 90)">推門把垂直（最大）</UButton>
        <UButton size="xs" variant="soft" color="neutral" @click="preset(55, 0.8, 30)">斜推門把（30°）</UButton>
        <UButton size="xs" variant="soft" color="neutral" @click="preset(55, 0.3, 90)">靠近門軸推</UButton>
        <UButton size="xs" variant="soft" color="neutral" @click="preset(55, 0.8, 0)">對準門軸推（0°）</UButton>
      </div>

      <div class="grid grid-cols-1 gap-4 lg:grid-cols-12 lg:gap-6">
        <div class="min-w-0 space-y-3 lg:col-span-5 rounded-xl border border-slate-200 p-4 dark:border-slate-800">
          <div class="space-y-1">
            <div class="flex justify-between text-xs font-semibold">
              <span>施力大小 F</span>
              <span class="font-mono text-indigo-700 dark:text-indigo-300">{{ forceN }} N</span>
            </div>
            <input v-model.number="forceN" type="range" min="10" max="100" step="1" class="phys-slider" @input="mark">
          </div>
          <div class="space-y-1">
            <div class="flex justify-between text-xs font-semibold">
              <span>施力點距門軸 r</span>
              <span class="font-mono text-amber-700 dark:text-amber-300">{{ radiusM.toFixed(2) }} m</span>
            </div>
            <input v-model.number="radiusM" type="range" min="0" max="1" step="0.05" class="phys-slider-amber" @input="mark">
          </div>
          <div class="space-y-1">
            <div class="flex justify-between text-xs font-semibold">
              <span>夾角 θ（90° 為垂直）</span>
              <span class="font-mono text-emerald-700 dark:text-emerald-300">{{ angleDeg }}°</span>
            </div>
            <input v-model.number="angleDeg" type="range" min="0" max="180" step="1" class="phys-slider-emerald" @input="mark">
          </div>

          <div class="grid grid-cols-2 gap-3 pt-1">
            <div class="rounded-xl bg-amber-50/60 border border-amber-200 p-3 dark:bg-amber-950/30 dark:border-amber-900">
              <div class="text-[11px] text-amber-700 dark:text-amber-300">垂直力臂 ℓ = r sin θ</div>
              <div class="font-mono text-base font-bold">{{ res.leverArm.toFixed(2) }} m</div>
            </div>
            <div class="rounded-xl bg-indigo-50/60 border border-indigo-200 p-3 dark:bg-indigo-950/35 dark:border-indigo-900">
              <div class="text-[11px] text-indigo-700 dark:text-indigo-300">力矩 τ = Fℓ</div>
              <div class="font-mono text-base font-bold">{{ res.torque.toFixed(1) }} N·m</div>
            </div>
          </div>
        </div>

        <div class="min-w-0 lg:col-span-7 rounded-xl border border-slate-200 bg-slate-50/50 p-3 dark:border-slate-800 dark:bg-slate-800/40">
          <svg viewBox="0 0 440 215" class="w-full h-auto max-w-full select-none">
            <defs>
              <marker id="ch09-t-arr" viewBox="0 0 10 10" refX="8" refY="5" markerWidth="6" markerHeight="6" orient="auto-start-reverse"><path d="M 0 1 L 10 5 L 0 9 z" fill="#4f46e5" /></marker>
            </defs>
            <!-- Door -->
            <rect :x="hingeX" :y="hingeY - 8" width="240" height="16" rx="4" fill="var(--phys-svg-area-amber)" stroke="#d97706" stroke-width="2" />
            <!-- Hinge -->
            <circle :cx="hingeX" :cy="hingeY" r="9" fill="var(--phys-svg-axis)" />
            <text :x="hingeX" :y="hingeY + 26" text-anchor="middle" font-size="10" font-weight="700" fill="var(--phys-svg-text)">門軸</text>
            <!-- Force Vector -->
            <line :x1="fx" :y1="fy" :x2="fTipX" :y2="fTipY" stroke="#4f46e5" stroke-width="3.5" marker-end="url(#ch09-t-arr)" />
            <circle :cx="fx" :cy="fy" r="5" fill="#4f46e5" />
            <text :x="fTipX + 6" :y="fTipY - 4" font-size="11" font-weight="700" fill="var(--phys-svg-indigo-text)">F⃗ = {{ forceN }} N</text>
            <text x="220" y="198" text-anchor="middle" font-size="11" font-weight="600" fill="var(--phys-svg-text)">
              {{ res.torque > 0.1 ? `逆時針力矩 τ = +${res.torque.toFixed(1)} N·m` : '力矩為零（無法轉動門）' }}
            </text>
          </svg>
        </div>
      </div>
    </section>
  </div>
</template>
