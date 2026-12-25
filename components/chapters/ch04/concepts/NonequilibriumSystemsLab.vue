<script setup lang="ts">
import { fmtForce, inclinePulleySystem } from '~/utils/ch04Phys'

const emit = defineEmits<{ (e: 'complete'): void }>()

const m1 = ref(8)
const m2 = ref(22)
const angleDeg = ref(30)
const muK = ref(0)

const sys = computed(() => inclinePulleySystem(m1.value, m2.value, angleDeg.value, muK.value))

function resetDefaults() {
  m1.value = 8
  m2.value = 22
  angleDeg.value = 30
  muK.value = 0
}
</script>

<template>
  <section class="rounded-2xl border border-slate-200 bg-white p-4 sm:p-6 shadow-sm dark:border-slate-800 dark:bg-slate-900 space-y-5">
    <div class="flex flex-col gap-3 sm:flex-row sm:items-center sm:justify-between">
      <div>
        <h2 class="text-lg sm:text-xl font-bold text-slate-900 dark:text-slate-100">
          非平衡斜面滑輪連接體系統
        </h2>
        <p class="mt-0.5 text-xs sm:text-sm text-slate-600 dark:text-slate-400">
          調整兩物體質量 m₁、m₂、斜面角度 θ 與摩擦係數 μₖ，即時求解加速度 a 與繩張力 T。
        </p>
      </div>
      <UButton icon="i-lucide-rotate-ccw" variant="soft" color="neutral" size="xs" class="self-start sm:self-auto shrink-0" @click="resetDefaults">
        重設預設值
      </UButton>
    </div>

    <div class="rounded-xl border-l-4 border-emerald-400 bg-emerald-50/60 p-4 text-xs sm:text-sm leading-relaxed text-slate-700 dark:bg-emerald-950/30 dark:text-slate-300">
      <div class="mb-1 text-xs font-bold uppercase tracking-wider text-emerald-800 dark:text-emerald-300">
        背景故事 · 兩物體用繩子綁在一起加速，怎麼聯立求解？
      </div>
      斜面滑塊 m₁ 與垂吊重物 m₂ 透過理想滑輪相連，共用相同的繩張力 T 與加速度大小 |a|。只要各自寫下牛頓第二定律並相加，張力 T 就會漂亮消去，立刻得出系統加速度！
    </div>

    <div class="grid grid-cols-1 gap-5 lg:grid-cols-12">
      <div class="min-w-0 lg:col-span-7 rounded-xl border border-slate-200 bg-slate-50/50 p-3 sm:p-4 dark:border-slate-800 dark:bg-slate-800/40">
        <svg viewBox="0 0 420 212" class="h-auto w-full max-w-full select-none" role="img" aria-label="斜面滑輪雙物體連接系統圖">
          <!-- Incline triangle -->
          <polygon points="48,176 280,176 280,68" fill="var(--phys-svg-grid-subtle)" stroke="var(--phys-svg-axis)" stroke-width="2" />
          <!-- Pulley -->
          <circle cx="286" cy="60" r="10" fill="var(--phys-svg-surface)" stroke="var(--phys-svg-axis)" stroke-width="2.5" />
          <!-- Rope -->
          <line x1="176" y1="108" x2="281" y2="52" stroke="var(--phys-svg-amber-text)" stroke-width="2.5" />
          <line x1="296" y1="60" x2="296" y2="128" stroke="var(--phys-svg-amber-text)" stroke-width="2.5" />
          <!-- Block 1 on incline -->
          <g transform="rotate(-25 168 112)">
            <rect x="144" y="96" width="44" height="30" rx="4" fill="var(--phys-svg-area-indigo)" stroke="var(--phys-svg-indigo-text)" stroke-width="2" />
            <text x="166" y="115" text-anchor="middle" font-size="11" font-weight="700" fill="var(--phys-svg-indigo-text)">m₁</text>
          </g>
          <!-- Block 2 hanging -->
          <rect x="276" y="128" width="40" height="36" rx="4" fill="var(--phys-svg-area-emerald)" stroke="var(--phys-svg-emerald-text)" stroke-width="2" />
          <text x="296" y="150" text-anchor="middle" font-size="11" font-weight="700" fill="var(--phys-svg-emerald-text)">m₂</text>

          <text x="108" y="168" font-size="10" fill="var(--phys-svg-muted)">θ = {{ angleDeg }}°</text>
          <text x="210" y="198" text-anchor="middle" font-size="11" font-weight="700" fill="var(--phys-svg-text)">
            {{
              Math.abs(sys.acceleration) < 0.01
                ? '系統平衡靜止（a = 0）'
                : sys.acceleration > 0
                  ? 'm₁ 沿斜面上滑、m₂ 下降 →'
                  : '← m₁ 沿斜面下滑、m₂ 上升'
            }}
          </text>
        </svg>
      </div>

      <div class="min-w-0 lg:col-span-5 space-y-3">
        <label class="block space-y-1">
          <div class="flex justify-between text-xs"><span class="font-semibold text-indigo-700 dark:text-indigo-300">斜面滑塊質量 m₁</span><span class="font-mono">{{ m1 }} kg</span></div>
          <USlider v-model="m1" :min="2" :max="30" :step="1" color="primary" @update:model-value="emit('complete')" />
        </label>
        <label class="block space-y-1">
          <div class="flex justify-between text-xs"><span class="font-semibold text-emerald-700 dark:text-emerald-300">垂吊重物質量 m₂</span><span class="font-mono">{{ m2 }} kg</span></div>
          <USlider v-model="m2" :min="2" :max="30" :step="1" color="success" @update:model-value="emit('complete')" />
        </label>
        <label class="block space-y-1">
          <div class="flex justify-between text-xs"><span class="font-semibold text-slate-700 dark:text-slate-200">斜面傾角 θ</span><span class="font-mono">{{ angleDeg }}°</span></div>
          <USlider v-model="angleDeg" :min="10" :max="60" :step="1" color="primary" @update:model-value="emit('complete')" />
        </label>
        <label class="block space-y-1">
          <div class="flex justify-between text-xs"><span class="font-semibold text-amber-700 dark:text-amber-300">動摩擦係數 μₖ</span><span class="font-mono">{{ muK.toFixed(2) }}</span></div>
          <USlider v-model="muK" :min="0" :max="0.5" :step="0.05" color="warning" @update:model-value="emit('complete')" />
        </label>

        <div class="grid grid-cols-2 gap-3 pt-1">
          <div class="rounded-xl border border-indigo-200 bg-indigo-50/70 p-3 dark:border-indigo-900/60 dark:bg-indigo-950/35">
            <div class="text-xs text-indigo-700 dark:text-indigo-300">加速度 a</div>
            <div class="mt-0.5 font-mono text-base font-bold text-indigo-900 dark:text-indigo-100">{{ fmtForce(sys.acceleration, 2) }} m/s²</div>
          </div>
          <div class="rounded-xl border border-amber-200 bg-amber-50/70 p-3 dark:border-amber-900/60 dark:bg-amber-950/30">
            <div class="text-xs text-amber-800 dark:text-amber-300">繩內張力 T</div>
            <div class="mt-0.5 font-mono text-base font-bold text-amber-900 dark:text-amber-100">{{ fmtForce(sys.tension, 1) }} N</div>
          </div>
        </div>
      </div>
    </div>
  </section>
</template>
