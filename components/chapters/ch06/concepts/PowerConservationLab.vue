<script setup lang="ts">
import {
  computeAveragePower,
  computeClimbHeightFromEnergy,
  METABOLIC_ACTIVITIES
} from '~/utils/ch06Phys'

const emit = defineEmits<{ (e: 'complete'): void }>()

const totalWorkKj = ref(360)
const timeCarA = ref(4)
const timeCarB = ref(8)

const selectedActivityId = ref('jog')
const efficiencyPct = ref(50)
const foodCal = ref(250)
const climberMass = ref(65)

const powerA = computed(() => computeAveragePower(totalWorkKj.value * 1000, timeCarA.value))
const powerB = computed(() => computeAveragePower(totalWorkKj.value * 1000, timeCarB.value))
const activity = computed(
  () => METABOLIC_ACTIVITIES.find((a) => a.id === selectedActivityId.value) ?? METABOLIC_ACTIVITIES[4]!
)
const equivalentBulbs = computed(() => activity.value.watts / 75)
const climbHeight = computed(() =>
  computeClimbHeightFromEnergy(foodCal.value * 4186, climberMass.value, efficiencyPct.value / 100)
)

const maxWatts = computed(() => Math.max(1, powerA.value.watts, powerB.value.watts))

function mark() {
  emit('complete')
}

function resetDefaults() {
  totalWorkKj.value = 360
  timeCarA.value = 4
  timeCarB.value = 8
  selectedActivityId.value = 'jog'
  efficiencyPct.value = 50
  foodCal.value = 250
  climberMass.value = 65
}
</script>

<template>
  <div class="space-y-6">
    <section class="rounded-2xl border border-slate-200 bg-white p-4 sm:p-6 shadow-sm dark:border-slate-800 dark:bg-slate-900 space-y-5">
      <div class="flex flex-col gap-3 sm:flex-row sm:items-center sm:justify-between">
        <div>
          <h2 class="text-lg sm:text-xl font-bold text-slate-900 dark:text-slate-100">
            功率與能量轉換儀表板：做得快與做得久差在哪？
          </h2>
          <p class="mt-0.5 text-xs sm:text-sm text-slate-600 dark:text-slate-400">
            比較兩台做相同功但耗時不同的引擎功率，並換算食物熱量與人體活動消耗功率。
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

      <div class="rounded-xl border-l-4 border-emerald-400 bg-emerald-50/60 p-4 text-xs sm:text-sm leading-relaxed text-slate-700 dark:bg-emerald-950/30 dark:text-slate-300">
        <div class="mb-1 text-xs font-bold uppercase tracking-wider text-emerald-800 dark:text-emerald-300">
          背景故事 · 一顆能量棒能爬多高？慢跑等於幾顆燈泡？
        </div>
        跑車 4 秒加速到時速 100 km/h，一般轎車需要 8 秒——兩者賦予車身的動能幾乎一樣，但跑車引擎的<strong>功率（P = W/t）</strong>卻是兩倍！而在日常生活中，以 15 km/h 慢跑時人體代謝功率高達 1150 W，相當於同時點亮超過 15 顆傳統 75 W 燈泡。
      </div>

      <!-- Car Power Comparison -->
      <div class="grid grid-cols-1 gap-4 lg:grid-cols-2">
        <div class="min-w-0 rounded-xl border border-slate-200 p-4 dark:border-slate-800 space-y-3">
          <div class="text-sm font-bold text-slate-900 dark:text-slate-100">
            一、引擎功率對決（P = W / t，1 hp ≈ 745.7 W）
          </div>
          <div class="space-y-1">
            <div class="flex justify-between text-xs font-semibold">
              <span>加速總功 W</span>
              <span class="font-mono text-indigo-700 dark:text-indigo-300">{{ totalWorkKj }} kJ</span>
            </div>
            <input v-model.number="totalWorkKj" type="range" min="100" max="800" step="20" class="phys-slider" @input="mark">
          </div>
          <div class="space-y-1">
            <div class="flex justify-between text-xs font-semibold">
              <span>跑車 A 加速時間 t_A</span>
              <span class="font-mono text-amber-700 dark:text-amber-300">{{ timeCarA }} s</span>
            </div>
            <input v-model.number="timeCarA" type="range" min="2" max="12" step="1" class="phys-slider-amber" @input="mark">
          </div>
          <div class="space-y-1">
            <div class="flex justify-between text-xs font-semibold">
              <span>轎車 B 加速時間 t_B</span>
              <span class="font-mono text-emerald-700 dark:text-emerald-300">{{ timeCarB }} s</span>
            </div>
            <input v-model.number="timeCarB" type="range" min="2" max="16" step="1" class="phys-slider-emerald" @input="mark">
          </div>

          <div class="space-y-2.5 pt-2 text-xs">
            <div>
              <div class="flex justify-between mb-1">
                <span class="font-semibold">跑車 A</span>
                <span class="font-mono">{{ (powerA.watts / 1000).toFixed(1) }} kW（{{ powerA.hp.toFixed(0) }} hp）</span>
              </div>
              <div class="h-4 rounded-full bg-slate-200 dark:bg-slate-700 overflow-hidden">
                <div class="h-full bg-amber-500 rounded-full transition-all" :style="{ width: `${(powerA.watts / maxWatts) * 100}%` }" />
              </div>
            </div>
            <div>
              <div class="flex justify-between mb-1">
                <span class="font-semibold">轎車 B</span>
                <span class="font-mono">{{ (powerB.watts / 1000).toFixed(1) }} kW（{{ powerB.hp.toFixed(0) }} hp）</span>
              </div>
              <div class="h-4 rounded-full bg-slate-200 dark:bg-slate-700 overflow-hidden">
                <div class="h-full bg-emerald-500 rounded-full transition-all" :style="{ width: `${(powerB.watts / maxWatts) * 100}%` }" />
              </div>
            </div>
          </div>
        </div>

        <!-- Energy Conversion & Metabolism -->
        <div class="min-w-0 rounded-xl border border-slate-200 p-4 dark:border-slate-800 space-y-3">
          <div class="text-sm font-bold text-slate-900 dark:text-slate-100">
            二、人體代謝功率與食物能量轉換
          </div>
          <div class="flex flex-wrap gap-1.5">
            <UButton
              v-for="act in METABOLIC_ACTIVITIES"
              :key="act.id"
              size="xs"
              :color="selectedActivityId === act.id ? 'primary' : 'neutral'"
              :variant="selectedActivityId === act.id ? 'solid' : 'outline'"
              @click="selectedActivityId = act.id; mark()"
            >
              {{ act.labelZh }}
            </UButton>
          </div>
          <div class="rounded-lg bg-slate-50 p-3 dark:bg-slate-800/60 text-xs sm:text-sm">
            目前代謝功率：<strong class="font-mono text-indigo-700 dark:text-indigo-300">{{ activity.watts }} W</strong>，相當於同時點亮約
            <strong class="font-mono text-amber-700 dark:text-amber-300">{{ equivalentBulbs.toFixed(1) }} 顆</strong> 75 W 燈泡。
          </div>

          <div class="pt-2 border-t border-slate-200 dark:border-slate-800 space-y-2">
            <div class="space-y-1">
              <div class="flex justify-between text-xs font-semibold">
                <span>食物熱量（1 大卡 ≈ 4186 J）</span>
                <span class="font-mono">{{ foodCal }} 大卡</span>
              </div>
              <input v-model.number="foodCal" type="range" min="100" max="600" step="25" class="phys-slider" @input="mark">
            </div>
            <div class="space-y-1">
              <div class="flex justify-between text-xs font-semibold">
                <span>轉換為重力位能的效率</span>
                <span class="font-mono text-emerald-700 dark:text-emerald-300">{{ efficiencyPct }}%</span>
              </div>
              <input v-model.number="efficiencyPct" type="range" min="10" max="100" step="5" class="phys-slider-emerald" @input="mark">
            </div>
            <div class="text-xs sm:text-sm text-slate-700 dark:text-slate-300">
              一位 65 kg 登山者可爬升約 <strong class="font-mono text-emerald-700 dark:text-emerald-300">{{ climbHeight.toFixed(0) }} m</strong>（其餘 {{ 100 - efficiencyPct }}% 主要轉為體熱散失）。
            </div>
          </div>
        </div>
      </div>
    </section>
  </div>
</template>
