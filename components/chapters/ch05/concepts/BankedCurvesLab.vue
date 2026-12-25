<script setup lang="ts">
import { bankedCurveIdealSpeed, fmtCirc } from '~/utils/ch05Phys'

const emit = defineEmits<{ (e: 'complete'): void }>()

const bankDeg = ref(31)
const radius = ref(316)
const carSpeed = ref(43)

const idealV = computed(() => bankedCurveIdealSpeed(radius.value, bankDeg.value))
const statusText = computed(() => {
  if (Math.abs(carSpeed.value - idealV.value) <= 1.2) return { color: 'success' as const, title: '完美設計車速！完全不需摩擦力' }
  if (carSpeed.value > idealV.value) return { color: 'warning' as const, title: '車速高於設計速：無摩擦時會往外側上方滑出' }
  return { color: 'primary' as const, title: '車速低於設計速：無摩擦時會往內側下方滑下' }
})

function resetDefaults() {
  bankDeg.value = 31
  radius.value = 316
  carSpeed.value = 43
}
</script>

<template>
  <section class="rounded-2xl border border-slate-200 bg-white p-4 sm:p-6 shadow-sm dark:border-slate-800 dark:bg-slate-900 space-y-5">
    <div class="flex flex-col gap-3 sm:flex-row sm:items-center sm:justify-between">
      <div>
        <h2 class="text-lg sm:text-xl font-bold text-slate-900 dark:text-slate-100">
          無摩擦傾斜彎道：tanθ = v² / (rg)
        </h2>
        <p class="mt-0.5 text-xs sm:text-sm text-slate-600 dark:text-slate-400">
          傾斜路面讓正向力水平分量 F_N sinθ 指向圓心，看看車速高於或低於設計速時會怎麼滑！
        </p>
      </div>
      <UButton icon="i-lucide-rotate-ccw" variant="soft" color="neutral" size="xs" class="self-start sm:self-auto shrink-0" @click="resetDefaults">
        重設預設值
      </UButton>
    </div>

    <div class="rounded-xl border-l-4 border-amber-400 bg-amber-50/60 p-4 text-xs sm:text-sm leading-relaxed text-slate-700 dark:bg-amber-950/30 dark:text-slate-300">
      <div class="mb-1 text-xs font-bold uppercase tracking-wider text-amber-800 dark:text-amber-300">
        背景故事 · 為什麼 Daytona 賽車場彎道要蓋成 31° 的斜坡？
      </div>
      當彎道傾斜 θ 角時，垂直於路面的正向力 F_N 會斜向圓心，它的水平分量 <strong>F_N sinθ</strong> 就能充當向心力！這跟飛機轉彎時刻意壓低機翼讓升力提供向心分量是完全相同的智慧。
    </div>

    <div class="grid grid-cols-1 gap-5 lg:grid-cols-12">
      <div class="min-w-0 lg:col-span-7 rounded-xl border border-slate-200 bg-slate-50/50 p-3 sm:p-4 dark:border-slate-800 dark:bg-slate-800/40">
        <svg viewBox="0 0 420 212" class="h-auto w-full max-w-full select-none" role="img" aria-label="傾斜彎道正向力分解示意圖">
          <defs>
            <marker id="ch05-c4-fn" viewBox="0 0 10 10" refX="8" refY="5" markerWidth="6" markerHeight="6" orient="auto">
              <path d="M 0 1 L 10 5 L 0 9 z" fill="var(--phys-svg-emerald-text)" />
            </marker>
            <marker id="ch05-c4-fc" viewBox="0 0 10 10" refX="8" refY="5" markerWidth="6" markerHeight="6" orient="auto">
              <path d="M 0 1 L 10 5 L 0 9 z" fill="var(--phys-svg-indigo-text)" />
            </marker>
            <marker id="ch05-c4-w" viewBox="0 0 10 10" refX="8" refY="5" markerWidth="6" markerHeight="6" orient="auto">
              <path d="M 0 1 L 10 5 L 0 9 z" fill="var(--phys-svg-rose-text)" />
            </marker>
          </defs>
          <!-- Banked slope -->
          <polygon :points="`60,170 360,170 360,${170 - Math.min(130, 300 * Math.tan((bankDeg * Math.PI) / 180) * 0.55)}`" fill="var(--phys-svg-grid-subtle)" stroke="var(--phys-svg-axis)" stroke-width="2" />
          <!-- Car dot & FBD vectors -->
          <g :transform="`translate(215, ${170 - Math.min(130, 300 * Math.tan((bankDeg * Math.PI) / 180) * 0.55) * 0.52})`">
            <line x1="0" y1="0" x2="0" y2="55" stroke="var(--phys-svg-rose-text)" stroke-width="3" marker-end="url(#ch05-c4-w)" />
            <text x="10" y="45" font-size="11" font-weight="700" fill="var(--phys-svg-rose-text)">mg</text>
            <line
              x1="0"
              y1="0"
              :x2="-65 * Math.sin((bankDeg * Math.PI) / 180)"
              :y2="-65 * Math.cos((bankDeg * Math.PI) / 180)"
              stroke="var(--phys-svg-emerald-text)"
              stroke-width="3"
              marker-end="url(#ch05-c4-fn)"
            />
            <line
              x1="0"
              y1="0"
              :x2="-65 * Math.sin((bankDeg * Math.PI) / 180)"
              y2="0"
              stroke="var(--phys-svg-indigo-text)"
              stroke-width="2.5"
              stroke-dasharray="4 3"
              marker-end="url(#ch05-c4-fc)"
            />
            <circle cx="0" cy="0" r="8" fill="var(--phys-svg-amber-text)" stroke="var(--phys-svg-point-stroke)" stroke-width="2" />
            <text :x="-70 * Math.sin((bankDeg * Math.PI) / 180) - 4" y="-8" text-anchor="end" font-size="10" font-weight="700" fill="var(--phys-svg-indigo-text)">F_N sinθ → 圓心</text>
          </g>
          <text x="100" y="160" font-size="11" fill="var(--phys-svg-muted)">傾角 θ = {{ bankDeg }}°</text>
        </svg>
      </div>

      <div class="min-w-0 lg:col-span-5 space-y-4">
        <label class="block space-y-1">
          <div class="flex justify-between text-xs"><span class="font-semibold text-amber-700 dark:text-amber-300">彎道傾角 θ</span><span class="font-mono">{{ bankDeg }}°</span></div>
          <USlider v-model="bankDeg" :min="5" :max="45" :step="1" color="warning" @update:model-value="emit('complete')" />
        </label>
        <label class="block space-y-1">
          <div class="flex justify-between text-xs"><span class="font-semibold text-slate-700 dark:text-slate-200">水平彎道半徑 r</span><span class="font-mono">{{ radius }} m</span></div>
          <USlider v-model="radius" :min="80" :max="450" :step="4" color="primary" @update:model-value="emit('complete')" />
        </label>
        <label class="block space-y-1">
          <div class="flex justify-between text-xs"><span class="font-semibold text-indigo-700 dark:text-indigo-300">目前車速 v</span><span class="font-mono">{{ carSpeed }} m/s</span></div>
          <USlider v-model="carSpeed" :min="15" :max="70" :step="1" color="primary" @update:model-value="emit('complete')" />
        </label>
        <div class="rounded-xl border border-emerald-200 bg-emerald-50/70 p-3 dark:border-emerald-900/60 dark:bg-emerald-950/30">
          <div class="text-xs text-emerald-700 dark:text-emerald-300">無摩擦理想設計速率 √(rg tanθ)</div>
          <div class="mt-0.5 font-mono text-xl font-bold text-emerald-900 dark:text-emerald-100">{{ fmtCirc(idealV, 1) }} m/s</div>
        </div>
        <UAlert :color="statusText.color" variant="subtle" :title="statusText.title" />
      </div>
    </div>
  </section>
</template>
