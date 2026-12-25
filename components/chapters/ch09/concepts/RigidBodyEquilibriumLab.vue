<script setup lang="ts">
import { computeDivingBoardForces, computeLadderEquilibrium } from '~/utils/ch09Phys'

const emit = defineEmits<{ (e: 'complete'): void }>()

const mode = ref<'diving' | 'ladder'>('diving')
const diverW = ref(530)
const personPos = ref(6.3)
const ladderAngle = ref(50)

const diving = computed(() => computeDivingBoardForces(diverW.value, 3.9, 1.4))
const ladder = computed(() => computeLadderEquilibrium(8.0, 355, 875, personPos.value, ladderAngle.value))

function mark() {
  emit('complete')
}

function resetDefaults() {
  mode.value = 'diving'
  diverW.value = 530
  personPos.value = 6.3
  ladderAngle.value = 50
}
</script>

<template>
  <div class="space-y-6">
    <section class="rounded-2xl border border-slate-200 bg-white p-4 sm:p-6 shadow-sm dark:border-slate-800 dark:bg-slate-900 space-y-5">
      <div class="flex flex-col gap-3 sm:flex-row sm:items-center sm:justify-between">
        <div>
          <h2 class="text-lg sm:text-xl font-bold text-slate-900 dark:text-slate-100">
            剛體靜力平衡自由體圖：ΣF = 0 且 Στ = 0
          </h2>
          <p class="mt-0.5 text-xs sm:text-sm text-slate-600 dark:text-slate-400">
            調整跳水員體重或消防員爬梯高度與角度，即時解算各支撐反力與靜摩擦力。
          </p>
        </div>
        <UButton icon="i-lucide-rotate-ccw" variant="soft" color="neutral" size="xs" class="self-start sm:self-auto shrink-0" @click="resetDefaults">
          重設預設值
        </UButton>
      </div>

      <div class="rounded-xl border-l-4 border-amber-400 bg-amber-50/60 p-4 text-xs sm:text-sm leading-relaxed text-slate-700 dark:bg-amber-950/30 dark:text-slate-300">
        <div class="mb-1 text-xs font-bold uppercase tracking-wider text-amber-800 dark:text-amber-300">
          背景故事 · 為什麼跳水板支點承受的力幾乎是體重的 3 倍？
        </div>
        體重 530 N 的跳水員站在板尖端時，中間支點竟然要向上頂起高達 <strong>1480 N</strong> 的力！因為左端固定螺栓必須用力向下拉住板尾平衡力矩，兩者合力才等於跳水員體重。
      </div>

      <div class="flex flex-wrap gap-2">
        <UButton size="xs" :color="mode === 'diving' ? 'primary' : 'neutral'" :variant="mode === 'diving' ? 'solid' : 'outline'" @click="mode = 'diving'; mark()">
          跳水板平衡
        </UButton>
        <UButton size="xs" :color="mode === 'ladder' ? 'primary' : 'neutral'" :variant="mode === 'ladder' ? 'solid' : 'outline'" @click="mode = 'ladder'; mark()">
          消防員靠牆梯
        </UButton>
      </div>

      <div v-if="mode === 'diving'" class="grid grid-cols-1 gap-4 lg:grid-cols-12 lg:gap-6 items-center">
        <div class="min-w-0 space-y-3 lg:col-span-5 rounded-xl border border-slate-200 p-4 dark:border-slate-800">
          <div class="space-y-1">
            <div class="flex justify-between text-xs font-semibold">
              <span>跳水員體重 W</span>
              <span class="font-mono text-indigo-700 dark:text-indigo-300">{{ diverW }} N</span>
            </div>
            <input v-model.number="diverW" type="range" min="300" max="1000" step="10" class="phys-slider" @input="mark">
          </div>
          <div class="grid grid-cols-2 gap-3 pt-1">
            <div class="rounded-xl bg-rose-50/60 border border-rose-200 p-3 dark:bg-rose-950/30 dark:border-rose-900">
              <div class="text-[11px] text-rose-700 dark:text-rose-300">螺栓下拉 F₁ ↓</div>
              <div class="font-mono text-base font-bold">{{ diving.f1Down.toFixed(0) }} N</div>
            </div>
            <div class="rounded-xl bg-emerald-50/60 border border-emerald-200 p-3 dark:bg-emerald-950/30 dark:border-emerald-900">
              <div class="text-[11px] text-emerald-700 dark:text-emerald-300">支點上頂 F₂ ↑</div>
              <div class="font-mono text-base font-bold">{{ diving.f2Up.toFixed(0) }} N</div>
            </div>
          </div>
        </div>
        <div class="min-w-0 lg:col-span-7 rounded-xl border border-slate-200 bg-slate-50/50 p-3 dark:border-slate-800 dark:bg-slate-800/40">
          <svg viewBox="0 0 420 175" class="w-full h-auto max-w-full select-none">
            <rect x="60" y="84" width="300" height="12" rx="4" fill="var(--phys-svg-area-amber)" stroke="#d97706" stroke-width="2" />
            <polygon points="168,96 156,120 180,120" fill="#059669" />
            <!-- F1 down -->
            <line x1="65" y1="96" x2="65" y2="145" stroke="#e11d48" stroke-width="3" />
            <text x="65" y="160" text-anchor="middle" font-size="10" font-weight="700" fill="var(--phys-svg-rose-text)">F₁ = {{ diving.f1Down.toFixed(0) }} N ↓</text>
            <!-- F2 up -->
            <line x1="168" y1="84" x2="168" y2="25" stroke="#059669" stroke-width="3.5" />
            <text x="168" y="18" text-anchor="middle" font-size="10" font-weight="700" fill="var(--phys-svg-emerald-text)">F₂ = {{ diving.f2Up.toFixed(0) }} N ↑</text>
            <!-- W down -->
            <line x1="350" y1="96" x2="350" y2="140" stroke="#4f46e5" stroke-width="3" />
            <text x="350" y="156" text-anchor="middle" font-size="10" font-weight="700" fill="var(--phys-svg-indigo-text)">W = {{ diverW }} N ↓</text>
          </svg>
        </div>
      </div>

      <div v-else class="grid grid-cols-1 gap-4 lg:grid-cols-12 lg:gap-6 items-center">
        <div class="min-w-0 space-y-3 lg:col-span-5 rounded-xl border border-slate-200 p-4 dark:border-slate-800">
          <div class="space-y-1">
            <div class="flex justify-between text-xs font-semibold">
              <span>消防員爬梯位置（總長 8 m）</span>
              <span class="font-mono text-indigo-700 dark:text-indigo-300">{{ personPos.toFixed(1) }} m</span>
            </div>
            <input v-model.number="personPos" type="range" min="1" max="7.5" step="0.1" class="phys-slider" @input="mark">
          </div>
          <div class="space-y-1">
            <div class="flex justify-between text-xs font-semibold">
              <span>梯子與地面夾角 θ</span>
              <span class="font-mono text-amber-700 dark:text-amber-300">{{ ladderAngle }}°</span>
            </div>
            <input v-model.number="ladderAngle" type="range" min="30" max="75" step="1" class="phys-slider-amber" @input="mark">
          </div>
          <div class="grid grid-cols-2 gap-3 pt-1">
            <div class="rounded-xl bg-amber-50/60 border border-amber-200 p-3 dark:bg-amber-950/30 dark:border-amber-900">
              <div class="text-[11px] text-amber-700 dark:text-amber-300">牆面推力 P = fₛ</div>
              <div class="font-mono text-base font-bold">{{ ladder.wallForce.toFixed(0) }} N</div>
            </div>
            <div class="rounded-xl bg-emerald-50/60 border border-emerald-200 p-3 dark:bg-emerald-950/30 dark:border-emerald-900">
              <div class="text-[11px] text-emerald-700 dark:text-emerald-300">地面正向力 G_y</div>
              <div class="font-mono text-base font-bold">{{ ladder.groundNormal.toFixed(0) }} N</div>
            </div>
          </div>
        </div>
        <div class="min-w-0 lg:col-span-7 rounded-xl border border-slate-200 bg-slate-50/50 p-4 dark:border-slate-800 dark:bg-slate-800/40 text-xs sm:text-sm text-slate-700 dark:text-slate-300 leading-relaxed">
          你會發現消防員爬得越高、或者梯子架得越平緩（θ 越小），所需要的<strong>地面靜摩擦力 fₛ</strong> 就越大——這就是為什麼靠牆梯子架太斜容易在人爬到頂端時突然滑倒！
        </div>
      </div>
    </section>
  </div>
</template>
