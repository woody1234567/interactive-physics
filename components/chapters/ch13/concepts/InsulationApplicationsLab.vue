<script setup lang="ts">
import { conductionPower, rValueImperialFromSI, rValueSI, windowHeatLossFraction } from '~/utils/ch13Phys'

const emit = defineEmits<{ (e: 'complete'): void }>()

const wallThickCm = ref(10)
const windowAreaM2 = ref(0.16)
const doublePane = ref(false)
const thermosPart = ref<'vacuum' | 'silver' | 'stopper'>('vacuum')

const wallR = computed(() => rValueSI(wallThickCm.value / 100, 0.01))
const winR = computed(() => (doublePane.value ? 0.35 : rValueSI(0.002, 0.8)))
const wallPower = computed(() => conductionPower(0.01, 18, 20, wallThickCm.value / 100))
const winPower = computed(() => (windowAreaM2.value * 20) / winR.value)
const winFracPct = computed(() =>
  doublePane.value
    ? (winPower.value / (wallPower.value + winPower.value)) * 100
    : windowHeatLossFraction({ k: 0.01, A: 18, L: wallThickCm.value / 100 }, { k: 0.8, A: windowAreaM2.value, L: 0.002 }) * 100
)

const thermosNotes = {
  vacuum: { title: '雙層真空夾層', desc: '夾層內幾乎沒有空氣分子，同時切斷「傳導」與「對流」兩條熱逃逸路徑。' },
  silver: { title: '鍍銀反射鏡面', desc: '極低放射率（e ≈ 0.05–0.10）將紅外熱輻射反射回瓶內，阻斷「熱輻射」。' },
  stopper: { title: '絕熱瓶塞與支撐', desc: '採用低導熱塑膠／軟木並減少接觸面積，避免熱量從瓶口逸散。' }
}

function resetDefaults() {
  wallThickCm.value = 10
  windowAreaM2.value = 0.16
  doublePane.value = false
  thermosPart.value = 'vacuum'
  emit('complete')
}
</script>

<template>
  <section class="rounded-2xl border border-slate-200 bg-white p-4 sm:p-6 shadow-sm dark:border-slate-800 dark:bg-slate-900 space-y-5">
    <div class="flex flex-col gap-3 sm:flex-row sm:items-center sm:justify-between">
      <div>
        <h2 class="text-lg sm:text-xl font-bold text-slate-900 dark:text-slate-100">
          R 值隔熱設計、窗戶熱損占比與杜瓦保溫瓶
        </h2>
        <p class="mt-0.5 text-xs sm:text-sm text-slate-600 dark:text-slate-400">
          檢視小小一扇單層玻璃窗如何吃掉整面牆逾九成熱損，並拆解保溫瓶三機制阻斷。
        </p>
      </div>
      <UButton icon="i-lucide-rotate-ccw" variant="soft" color="neutral" size="xs" class="self-start sm:self-auto shrink-0" @click="resetDefaults">
        重設預設值
      </UButton>
    </div>

    <div class="rounded-xl border-l-4 border-emerald-400 bg-emerald-50/60 p-4 text-xs sm:text-sm leading-relaxed text-slate-700 dark:bg-emerald-950/30 dark:text-slate-300">
      <div class="mb-1 text-xs font-bold uppercase tracking-wider text-emerald-800 dark:text-emerald-300">
        背景故事 · 為什麼保麗龍牆開一扇 0.16 m² 的玻璃小窗，隔熱就破功？
      </div>
      隔熱工程使用 <strong>R 值 = L / k</strong> 評估阻熱能力，多層疊加可直接相加。但建築中最致命的是「低 R 值短板」：一面 18 m² 厚保麗龍牆只漏 36 W，旁邊一小扇 2 mm 單層玻璃窗卻瘋狂漏掉 <strong>1280 W</strong>（超過 97% 總熱損）！
    </div>

    <div class="grid grid-cols-1 gap-5 lg:grid-cols-12">
      <div class="min-w-0 lg:col-span-6 space-y-4 rounded-xl border border-slate-200 bg-slate-50/50 p-4 dark:border-slate-800 dark:bg-slate-800/40">
        <div class="text-xs sm:text-sm font-bold text-slate-900 dark:text-slate-100">牆壁 vs. 窗戶熱損比例（ΔT = 20 C°）</div>
        <label class="block space-y-1">
          <div class="flex justify-between text-xs">
            <span class="font-semibold text-indigo-700 dark:text-indigo-300">保麗龍牆厚（18 m²）</span>
            <span class="font-mono">{{ wallThickCm }} cm (R_SI = {{ wallR.toFixed(1) }} / 英制 {{ rValueImperialFromSI(wallR).toFixed(0) }})</span>
          </div>
          <USlider v-model="wallThickCm" :min="2" :max="20" :step="1" color="primary" @update:model-value="emit('complete')" />
        </label>
        <label class="block space-y-1">
          <div class="flex justify-between text-xs">
            <span class="font-semibold text-rose-700 dark:text-rose-300">玻璃窗面積</span>
            <span class="font-mono">{{ windowAreaM2.toFixed(2) }} m²</span>
          </div>
          <USlider v-model="windowAreaM2" :min="0.05" :max="2.0" :step="0.05" color="error" @update:model-value="emit('complete')" />
        </label>
        <UButton size="xs" :color="doublePane ? 'success' : 'warning'" variant="soft" @click="doublePane = !doublePane; emit('complete')">
          {{ doublePane ? '目前：雙層中空節能玻璃' : '目前：單層 2 mm 普通玻璃（點此升級）' }}
        </UButton>
        <div class="rounded-lg bg-white dark:bg-slate-900 p-3 border border-slate-200 dark:border-slate-700 text-xs sm:text-sm">
          牆漏熱 <strong class="font-mono">{{ wallPower.toFixed(0) }} W</strong> vs. 窗漏熱 <strong class="font-mono text-rose-600 dark:text-rose-400">{{ winPower.toFixed(0) }} W</strong>
          （窗佔總熱損 <strong class="font-mono">{{ winFracPct.toFixed(1) }}%</strong>）
        </div>
      </div>

      <div class="min-w-0 lg:col-span-6 space-y-3 rounded-xl border border-slate-200 bg-slate-50/50 p-4 dark:border-slate-800 dark:bg-slate-800/40">
        <div class="text-xs sm:text-sm font-bold text-slate-900 dark:text-slate-100">杜瓦保溫瓶：點擊檢視三機制阻斷</div>
        <div class="flex flex-wrap gap-2">
          <UButton size="xs" :color="thermosPart === 'vacuum' ? 'primary' : 'neutral'" :variant="thermosPart === 'vacuum' ? 'solid' : 'outline'" @click="thermosPart = 'vacuum'; emit('complete')">雙層真空</UButton>
          <UButton size="xs" :color="thermosPart === 'silver' ? 'warning' : 'neutral'" :variant="thermosPart === 'silver' ? 'solid' : 'outline'" @click="thermosPart = 'silver'; emit('complete')">鍍銀鏡面</UButton>
          <UButton size="xs" :color="thermosPart === 'stopper' ? 'success' : 'neutral'" :variant="thermosPart === 'stopper' ? 'solid' : 'outline'" @click="thermosPart = 'stopper'; emit('complete')">絕熱瓶塞</UButton>
        </div>
        <div class="rounded-xl bg-white dark:bg-slate-900 p-4 border border-slate-200 dark:border-slate-700 text-xs sm:text-sm space-y-1.5">
          <div class="font-bold text-indigo-700 dark:text-indigo-300">{{ thermosNotes[thermosPart].title }}</div>
          <p class="leading-relaxed text-slate-600 dark:text-slate-300">{{ thermosNotes[thermosPart].desc }}</p>
        </div>
      </div>
    </div>
  </section>
</template>
