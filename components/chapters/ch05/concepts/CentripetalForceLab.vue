<script setup lang="ts">
import { centripetalForce, fmtCirc, maxFlatTurnSpeed } from '~/utils/ch05Phys'

const emit = defineEmits<{ (e: 'complete'): void }>()

const roads = [
  { id: 'dry', label: '乾燥路面', muS: 0.95 },
  { id: 'wet', label: '潮濕雨地', muS: 0.5 },
  { id: 'ice', label: '結冰路面', muS: 0.1 }
] as const

const roadId = ref<(typeof roads)[number]['id']>('dry')
const radius = ref(51)
const speed = ref(18)
const mass = ref(1200)

const muS = computed(() => roads.find((r) => r.id === roadId.value)?.muS ?? 0.95)
const fcNeed = computed(() => centripetalForce(mass.value, speed.value, radius.value))
const fsMax = computed(() => muS.value * mass.value * 9.8)
const vMax = computed(() => maxFlatTurnSpeed(radius.value, muS.value))
const skids = computed(() => speed.value > vMax.value + 1e-6)

function resetDefaults() {
  roadId.value = 'dry'
  radius.value = 51
  speed.value = 18
  mass.value = 1200
}
</script>

<template>
  <section class="rounded-2xl border border-slate-200 bg-white p-4 sm:p-6 shadow-sm dark:border-slate-800 dark:bg-slate-900 space-y-5">
    <div class="flex flex-col gap-3 sm:flex-row sm:items-center sm:justify-between">
      <div>
        <h2 class="text-lg sm:text-xl font-bold text-slate-900 dark:text-slate-100">
          水平彎道向心力與輪胎打滑臨界模擬
        </h2>
        <p class="mt-0.5 text-xs sm:text-sm text-slate-600 dark:text-slate-400">
          切換乾地／濕地／結冰路面與車重，驗證所需向心力 F_c = mv²/r 與靜摩擦上限 μₛmg 的對決！
        </p>
      </div>
      <UButton icon="i-lucide-rotate-ccw" variant="soft" color="neutral" size="xs" class="self-start sm:self-auto shrink-0" @click="resetDefaults">
        重設預設值
      </UButton>
    </div>

    <div class="rounded-xl border-l-4 border-indigo-400 bg-indigo-50/60 p-4 text-xs sm:text-sm leading-relaxed text-slate-700 dark:bg-indigo-950/35 dark:text-slate-300">
      <div class="mb-1 text-xs font-bold uppercase tracking-wider text-indigo-800 dark:text-indigo-300">
        背景故事 · 結冰路面上，大休旅車會比小轎車更不容易打滑嗎？
      </div>
      平坦轉彎的唯一向心力來源是輪胎與路面之間的「靜摩擦力」。令 <strong>mv²/r = μₛmg</strong> 後你會發現車重 m 竟然兩邊約分消掉了！只要輪胎材質相同，安全轉彎車速上限 <strong>v_max = √(μₛrg)</strong> 完全與車重無關。
    </div>

    <div class="flex flex-wrap gap-2">
      <UButton
        v-for="r in roads"
        :key="r.id"
        size="xs"
        :color="roadId === r.id ? 'primary' : 'neutral'"
        :variant="roadId === r.id ? 'solid' : 'soft'"
        @click="roadId = r.id; emit('complete')"
      >
        {{ r.label }}（μₛ = {{ r.muS }}）
      </UButton>
    </div>

    <div class="grid grid-cols-1 gap-5 lg:grid-cols-12">
      <div class="min-w-0 lg:col-span-7 space-y-3">
        <div class="rounded-xl border border-slate-200 bg-slate-50/50 p-4 dark:border-slate-800 dark:bg-slate-800/40 space-y-3">
          <div class="flex justify-between text-xs font-semibold">
            <span class="text-indigo-700 dark:text-indigo-300">轉彎所需向心力 F_c = mv²/r</span>
            <span class="font-mono">{{ fmtCirc(fcNeed / 1000, 2) }} kN</span>
          </div>
          <div class="h-4 w-full overflow-hidden rounded-full bg-slate-200 dark:bg-slate-700">
            <div class="h-full rounded-full transition-all" :class="skids ? 'bg-rose-500' : 'bg-indigo-500'" :style="{ width: `${Math.min(100, (fcNeed / Math.max(1, fsMax)) * 75)}%` }" />
          </div>
          <div class="flex justify-between text-xs font-semibold pt-2">
            <span class="text-emerald-700 dark:text-emerald-300">路面最大靜摩擦 f_s,max = μₛmg</span>
            <span class="font-mono">{{ fmtCirc(fsMax / 1000, 2) }} kN</span>
          </div>
          <div class="h-4 w-full overflow-hidden rounded-full bg-slate-200 dark:bg-slate-700">
            <div class="h-full w-3/4 rounded-full bg-emerald-500" />
          </div>
        </div>
        <UAlert
          :color="skids ? 'error' : 'success'"
          variant="subtle"
          :icon="skids ? 'i-lucide-alert-triangle' : 'i-lucide-shield-check'"
          :title="skids ? '抓地力不足！車輛將沿切線打滑衝出' : '安全過彎中'"
          :description="`當前路面最大安全速率 v_max = √(μₛrg) = ${fmtCirc(vMax, 1)} m/s（約 ${fmtCirc(vMax * 3.6, 0)} km/h）。`"
        />
      </div>

      <div class="min-w-0 lg:col-span-5 space-y-3">
        <label class="block space-y-1">
          <div class="flex justify-between text-xs"><span class="font-semibold text-indigo-700 dark:text-indigo-300">車速 v</span><span class="font-mono">{{ speed }} m/s</span></div>
          <USlider v-model="speed" :min="2" :max="35" :step="0.5" color="primary" @update:model-value="emit('complete')" />
        </label>
        <label class="block space-y-1">
          <div class="flex justify-between text-xs"><span class="font-semibold text-amber-700 dark:text-amber-300">彎道半徑 r</span><span class="font-mono">{{ radius }} m</span></div>
          <USlider v-model="radius" :min="20" :max="120" :step="1" color="warning" @update:model-value="emit('complete')" />
        </label>
        <label class="block space-y-1">
          <div class="flex justify-between text-xs"><span class="font-semibold text-slate-700 dark:text-slate-200">車重質量 m（試試改變它！）</span><span class="font-mono">{{ mass }} kg</span></div>
          <USlider v-model="mass" :min="800" :max="2800" :step="100" color="primary" @update:model-value="emit('complete')" />
        </label>
      </div>
    </div>
  </section>
</template>
