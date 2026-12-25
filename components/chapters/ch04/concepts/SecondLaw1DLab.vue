<script setup lang="ts">
import { acceleration1D, fmtForce } from '~/utils/ch04Phys'

const emit = defineEmits<{ (e: 'complete'): void }>()

const push1 = ref(275)
const push2 = ref(395)
const oppose = ref(560)
const mass = ref(1850)

const netF = computed(() => push1.value + push2.value - oppose.value)
const accel = computed(() => acceleration1D(netF.value, mass.value))

function resetDefaults() {
  push1.value = 275
  push2.value = 395
  oppose.value = 560
  mass.value = 1850
}

function arrowLen(f: number): number {
  return Math.min(115, Math.abs(f) * 0.16)
}
</script>

<template>
  <section class="rounded-2xl border border-slate-200 bg-white p-4 sm:p-6 shadow-sm dark:border-slate-800 dark:bg-slate-900 space-y-5">
    <div class="flex flex-col gap-3 sm:flex-row sm:items-center sm:justify-between">
      <div>
        <h2 class="text-lg sm:text-xl font-bold text-slate-900 dark:text-slate-100">
          一維自由體圖與牛頓第二定律（ΣF = ma）
        </h2>
        <p class="mt-0.5 text-xs sm:text-sm text-slate-600 dark:text-slate-400">
          調整兩位路人的推力、路面摩擦阻力與汽車質量，即時觀察合力與加速度變化。
        </p>
      </div>
      <UButton icon="i-lucide-rotate-ccw" variant="soft" color="neutral" size="xs" class="self-start sm:self-auto shrink-0" @click="resetDefaults">
        重設預設值
      </UButton>
    </div>

    <div class="rounded-xl border-l-4 border-indigo-400 bg-indigo-50/60 p-4 text-xs sm:text-sm leading-relaxed text-slate-700 dark:bg-indigo-950/35 dark:text-slate-300">
      <div class="mb-1 text-xs font-bold uppercase tracking-wider text-indigo-800 dark:text-indigo-300">
        背景故事 · 兩人推拋錨汽車，為什麼動得那麼慢？
      </div>
      兩個人合力往前推一台 1850 kg 的車，輪胎與地面的阻力卻一直往後拉。把汽車簡化成一個點、只畫作用在它身上的外力，就是<strong>自由體圖（Free-Body Diagram）</strong>。算出淨外力 ΣF 後，除以質量就能預測加速度 <strong>a = ΣF / m</strong>！
    </div>

    <div class="grid grid-cols-1 gap-5 lg:grid-cols-12">
      <div class="min-w-0 lg:col-span-7 rounded-xl border border-slate-200 bg-slate-50/50 p-3 sm:p-4 dark:border-slate-800 dark:bg-slate-800/40">
        <svg viewBox="0 0 420 190" class="h-auto w-full max-w-full select-none" role="img" aria-label="推拋錨汽車自由體圖">
          <defs>
            <marker id="ch04-c2-f" viewBox="0 0 10 10" refX="8" refY="5" markerWidth="6" markerHeight="6" orient="auto">
              <path d="M 0 1 L 10 5 L 0 9 z" fill="var(--phys-svg-indigo-text)" />
            </marker>
            <marker id="ch04-c2-r" viewBox="0 0 10 10" refX="8" refY="5" markerWidth="6" markerHeight="6" orient="auto">
              <path d="M 0 1 L 10 5 L 0 9 z" fill="var(--phys-svg-rose-text)" />
            </marker>
            <marker id="ch04-c2-net" viewBox="0 0 10 10" refX="8" refY="5" markerWidth="6" markerHeight="6" orient="auto">
              <path d="M 0 1 L 10 5 L 0 9 z" fill="var(--phys-svg-emerald-text)" />
            </marker>
          </defs>

          <!-- Axes -->
          <line x1="25" y1="88" x2="395" y2="88" stroke="var(--phys-svg-grid)" stroke-width="1.5" />
          <text x="398" y="92" font-size="11" fill="var(--phys-svg-muted)">+x</text>

          <!-- Opposing friction vector (left) -->
          <line x1="210" y1="88" :x2="210 - arrowLen(oppose)" y2="88" stroke="var(--phys-svg-rose-text)" stroke-width="3.5" marker-end="url(#ch04-c2-r)" />
          <text :x="210 - arrowLen(oppose) / 2" y="76" text-anchor="middle" font-size="11" font-weight="700" fill="var(--phys-svg-rose-text)">阻力 {{ oppose }} N</text>

          <!-- Push forces (right) -->
          <line x1="210" y1="74" :x2="210 + arrowLen(push1)" y2="74" stroke="var(--phys-svg-indigo-text)" stroke-width="3" marker-end="url(#ch04-c2-f)" />
          <text :x="215 + arrowLen(push1)" y="77" font-size="10" fill="var(--phys-svg-indigo-text)">F₁={{ push1 }}N</text>

          <line x1="210" y1="102" :x2="210 + arrowLen(push2)" y2="102" stroke="var(--phys-svg-indigo-text)" stroke-width="3" marker-end="url(#ch04-c2-f)" />
          <text :x="215 + arrowLen(push2)" y="106" font-size="10" fill="var(--phys-svg-indigo-text)">F₂={{ push2 }}N</text>

          <!-- Car mass dot -->
          <circle cx="210" cy="88" r="10" fill="var(--phys-svg-axis)" stroke="var(--phys-svg-point-stroke)" stroke-width="2" />
          <text x="210" y="130" text-anchor="middle" font-size="11" font-weight="700" fill="var(--phys-svg-text)">m = {{ mass }} kg</text>

          <!-- Net force arrow below -->
          <text x="210" y="150" text-anchor="middle" font-size="11" font-weight="700" fill="var(--phys-svg-emerald-text)">
            合力 ΣF = {{ netF >= 0 ? '+' : '' }}{{ netF }} N
          </text>
          <line
            v-if="Math.abs(netF) > 5"
            x1="210"
            y1="168"
            :x2="210 + Math.sign(netF) * Math.min(130, Math.abs(netF) * 0.28)"
            y2="168"
            stroke="var(--phys-svg-emerald-text)"
            stroke-width="4"
            marker-end="url(#ch04-c2-net)"
          />
          <circle v-else cx="210" cy="168" r="4.5" fill="var(--phys-svg-emerald-text)" />
        </svg>
      </div>

      <div class="min-w-0 lg:col-span-5 space-y-3">
        <label class="block space-y-1">
          <div class="flex justify-between text-xs"><span class="font-semibold text-indigo-700 dark:text-indigo-300">推力 F₁</span><span class="font-mono">+{{ push1 }} N</span></div>
          <USlider v-model="push1" :min="0" :max="600" :step="5" color="primary" @update:model-value="emit('complete')" />
        </label>
        <label class="block space-y-1">
          <div class="flex justify-between text-xs"><span class="font-semibold text-indigo-700 dark:text-indigo-300">推力 F₂</span><span class="font-mono">+{{ push2 }} N</span></div>
          <USlider v-model="push2" :min="0" :max="600" :step="5" color="primary" @update:model-value="emit('complete')" />
        </label>
        <label class="block space-y-1">
          <div class="flex justify-between text-xs"><span class="font-semibold text-rose-700 dark:text-rose-300">路面阻力</span><span class="font-mono">−{{ oppose }} N</span></div>
          <USlider v-model="oppose" :min="0" :max="800" :step="10" color="error" @update:model-value="emit('complete')" />
        </label>
        <label class="block space-y-1">
          <div class="flex justify-between text-xs"><span class="font-semibold text-slate-700 dark:text-slate-200">車重質量 m</span><span class="font-mono">{{ mass }} kg</span></div>
          <USlider v-model="mass" :min="800" :max="3000" :step="50" color="primary" @update:model-value="emit('complete')" />
        </label>

        <div class="grid grid-cols-2 gap-3 pt-1">
          <div class="rounded-xl border border-emerald-200 bg-emerald-50/70 p-3 dark:border-emerald-900/60 dark:bg-emerald-950/30">
            <div class="text-xs text-emerald-700 dark:text-emerald-300">淨外力 ΣF</div>
            <div class="mt-0.5 font-mono text-base font-bold text-emerald-900 dark:text-emerald-100">{{ netF >= 0 ? '+' : '' }}{{ netF }} N</div>
          </div>
          <div class="rounded-xl border border-indigo-200 bg-indigo-50/70 p-3 dark:border-indigo-900/60 dark:bg-indigo-950/35">
            <div class="text-xs text-indigo-700 dark:text-indigo-300">加速度 a = ΣF/m</div>
            <div class="mt-0.5 font-mono text-base font-bold text-indigo-900 dark:text-indigo-100">{{ accel >= 0 ? '+' : '' }}{{ fmtForce(accel, 3) }} m/s²</div>
          </div>
        </div>
      </div>
    </div>
  </section>
</template>
