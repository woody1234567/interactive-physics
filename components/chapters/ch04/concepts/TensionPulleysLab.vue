<script setup lang="ts">
import { fmtForce } from '~/utils/ch04Phys'

const emit = defineEmits<{ (e: 'complete'): void }>()

const mode = ref<'tug' | 'scaffold'>('scaffold')
const tugForce = ref(500)
const pullT = ref(540)
const strands = ref(3)
const mass = ref(155)

const weight = computed(() => mass.value * 9.8)
const totalUp = computed(() => pullT.value * strands.value)
const accel = computed(() => (totalUp.value - weight.value) / mass.value)

function resetDefaults() {
  tugForce.value = 500
  pullT.value = 540
  strands.value = 3
  mass.value = 155
}
</script>

<template>
  <section class="rounded-2xl border border-slate-200 bg-white p-4 sm:p-6 shadow-sm dark:border-slate-800 dark:bg-slate-900 space-y-5">
    <div class="flex flex-col gap-3 sm:flex-row sm:items-center sm:justify-between">
      <div>
        <h2 class="text-lg sm:text-xl font-bold text-slate-900 dark:text-slate-100">
          張力傳遞：拔河迷思與滑輪吊籃
        </h2>
        <p class="mt-0.5 text-xs sm:text-sm text-slate-600 dark:text-slate-400">
          破解「兩邊各拉 500 N 張力是否等於 1000 N」，並體驗多股滑輪繩索如何放大向上合力！
        </p>
      </div>
      <UButton icon="i-lucide-rotate-ccw" variant="soft" color="neutral" size="xs" class="self-start sm:self-auto shrink-0" @click="resetDefaults">
        重設預設值
      </UButton>
    </div>

    <div class="rounded-xl border-l-4 border-amber-400 bg-amber-50/60 p-4 text-xs sm:text-sm leading-relaxed text-slate-700 dark:bg-amber-950/30 dark:text-slate-300">
      <div class="mb-1 text-xs font-bold uppercase tracking-wider text-amber-800 dark:text-amber-300">
        背景故事 · 洗窗工人拉出 540 N，怎麼能吊起 1520 N 的自己與吊籃？
      </div>
      當同一條無質量輕繩繞過理想滑輪時，整條繩索內部的張力 T 處處相等。只要讓 <strong>3 段繩子</strong>同時向上拉著工人與吊籃系統，就能用 540 N 的手拉力量換取 <strong>3 × 540 = 1620 N</strong> 的向上總升力！
    </div>

    <div class="flex flex-wrap gap-2">
      <UButton size="sm" :color="mode === 'scaffold' ? 'primary' : 'neutral'" :variant="mode === 'scaffold' ? 'solid' : 'soft'" @click="mode = 'scaffold'; emit('complete')">滑輪吊籃省力</UButton>
      <UButton size="sm" :color="mode === 'tug' ? 'primary' : 'neutral'" :variant="mode === 'tug' ? 'solid' : 'soft'" @click="mode = 'tug'; emit('complete')">拔河 vs. 綁樹對照</UButton>
    </div>

    <div v-if="mode === 'scaffold'" class="grid grid-cols-1 gap-5 lg:grid-cols-12">
      <div class="min-w-0 lg:col-span-7 rounded-xl border border-slate-200 bg-slate-50/50 p-3 sm:p-4 dark:border-slate-800 dark:bg-slate-800/40">
        <svg viewBox="0 0 420 205" class="h-auto w-full max-w-full select-none" role="img" aria-label="滑輪吊籃多股張力示意圖">
          <defs>
            <marker id="ch04-c8-t" viewBox="0 0 10 10" refX="8" refY="5" markerWidth="6" markerHeight="6" orient="auto">
              <path d="M 0 1 L 10 5 L 0 9 z" fill="var(--phys-svg-emerald-text)" />
            </marker>
          </defs>
          <line x1="80" y1="24" x2="340" y2="24" stroke="var(--phys-svg-axis)" stroke-width="4" />
          <g v-for="i in strands" :key="i">
            <line
              :x1="150 + (i - 1) * (120 / Math.max(1, strands - 1))"
              y1="126"
              :x2="150 + (i - 1) * (120 / Math.max(1, strands - 1))"
              y2="46"
              stroke="var(--phys-svg-emerald-text)"
              stroke-width="3"
              marker-end="url(#ch04-c8-t)"
            />
            <text :x="150 + (i - 1) * (120 / Math.max(1, strands - 1))" y="40" text-anchor="middle" font-size="10" font-weight="700" fill="var(--phys-svg-emerald-text)">T={{ pullT }}N</text>
          </g>
          <rect x="130" y="128" width="160" height="44" rx="8" fill="var(--phys-svg-area-indigo)" stroke="var(--phys-svg-indigo-text)" stroke-width="2" />
          <text x="210" y="154" text-anchor="middle" font-size="11" font-weight="700" fill="var(--phys-svg-indigo-text)">吊籃 + 工人（{{ mass }} kg）</text>
          <text x="210" y="192" text-anchor="middle" font-size="11" fill="var(--phys-svg-muted)">向上總升力 = {{ strands }}T = {{ totalUp }} N ｜ 重力 W = {{ fmtForce(weight, 0) }} N</text>
        </svg>
      </div>
      <div class="min-w-0 lg:col-span-5 space-y-4">
        <label class="block space-y-1">
          <div class="flex justify-between text-xs"><span class="font-semibold text-emerald-700 dark:text-emerald-300">單手下拉力量（即繩張力 T）</span><span class="font-mono">{{ pullT }} N</span></div>
          <USlider v-model="pullT" :min="250" :max="900" :step="10" color="success" @update:model-value="emit('complete')" />
        </label>
        <label class="block space-y-1">
          <div class="flex justify-between text-xs"><span class="font-semibold text-indigo-700 dark:text-indigo-300">支撐繩股數 n</span><span class="font-mono">{{ strands }} 段</span></div>
          <USlider v-model="strands" :min="1" :max="4" :step="1" color="primary" @update:model-value="emit('complete')" />
        </label>
        <div class="rounded-xl border p-4" :class="accel >= 0 ? 'border-emerald-200 bg-emerald-50/70 dark:border-emerald-900/60 dark:bg-emerald-950/30' : 'border-rose-200 bg-rose-50/70 dark:border-rose-900/60 dark:bg-rose-950/30'">
          <div class="text-xs font-semibold">吊籃加速度 a = (nT − mg) / m</div>
          <div class="mt-1 font-mono text-2xl font-bold">{{ accel >= 0 ? '+' : '' }}{{ fmtForce(accel, 2) }} m/s²</div>
        </div>
      </div>
    </div>

    <div v-else class="grid grid-cols-1 gap-4 sm:grid-cols-2">
      <div class="rounded-xl border border-indigo-200 bg-indigo-50/60 p-4 dark:border-indigo-900/60 dark:bg-indigo-950/35 space-y-2">
        <div class="text-sm font-bold text-indigo-800 dark:text-indigo-300">五對五拔河僵持（每隊拉 {{ tugForce }} N）</div>
        <div class="font-mono text-2xl font-bold text-indigo-900 dark:text-indigo-100">繩張力 T = {{ tugForce }} N</div>
        <p class="text-xs text-slate-600 dark:text-slate-300">左隊往左拉 {{ tugForce }} N，右隊只是扮演「固定牆壁」反拉 {{ tugForce }} N，繩內張力並不會相加變成 2 倍！</p>
      </div>
      <div class="rounded-xl border border-rose-200 bg-rose-50/60 p-4 dark:border-rose-900/60 dark:bg-rose-950/30 space-y-2">
        <div class="text-sm font-bold text-rose-800 dark:text-rose-300">十人同側拉綁在樹上的繩子</div>
        <div class="font-mono text-2xl font-bold text-rose-900 dark:text-rose-100">繩張力 T = {{ tugForce * 2 }} N</div>
        <p class="text-xs text-slate-600 dark:text-slate-300">十人合力 {{ tugForce * 2 }} N，樹幹反拉 {{ tugForce * 2 }} N，繩內張力整整翻倍，更容易斷裂！</p>
      </div>
      <div class="sm:col-span-2">
        <label class="block space-y-1">
          <div class="flex justify-between text-xs"><span class="font-semibold">每組五人施力大小</span><span class="font-mono">{{ tugForce }} N</span></div>
          <USlider v-model="tugForce" :min="100" :max="1000" :step="50" color="primary" @update:model-value="emit('complete')" />
        </label>
      </div>
    </div>
  </section>
</template>
