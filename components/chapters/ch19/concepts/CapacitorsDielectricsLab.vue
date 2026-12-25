<script setup lang="ts">
import { computeCapacitorState } from '~/utils/ch19Phys'

const emit = defineEmits<{ (e: 'complete'): void }>()

const mode = ref<'constantV' | 'constantQ'>('constantV')
const areaCm2 = ref(1.0) // keyboard-scale or lab-scale
const separationMm = ref(1.0)
const kappa = ref(1.0)

const state = computed(() =>
  computeCapacitorState({
    areaM2: areaCm2.value * 1e-4,
    separationM: separationMm.value * 1e-3,
    kappa: kappa.value,
    mode: mode.value,
    batteryV: 12,
    fixedChargeC: 10.6e-12 // q when A=1cm2, d=1mm, k=1, V=12V
  })
)

function setKeyboardPressed() {
  mode.value = 'constantV'
  areaCm2.value = 0.95
  separationMm.value = 0.15
  kappa.value = 3.5
  emit('complete')
}

function resetDefaults() {
  mode.value = 'constantV'
  areaCm2.value = 1.0
  separationMm.value = 1.0
  kappa.value = 1.0
}
</script>

<template>
  <div class="space-y-6">
    <section class="rounded-2xl border border-slate-200 bg-white p-4 sm:p-6 shadow-sm dark:border-slate-800 dark:bg-slate-900 space-y-5">
      <div class="flex flex-col gap-3 sm:flex-row sm:items-center sm:justify-between">
        <div>
          <h2 class="text-lg sm:text-xl font-bold text-slate-900 dark:text-slate-100">
            電容器與介電質實驗室：恆壓 V vs 恆電荷 Q
          </h2>
          <p class="mt-0.5 text-xs sm:text-sm text-slate-600 dark:text-slate-400">
            比較「接著電池」與「斷開電池」兩種情境下，插入介電質或改變板距 d 的連動差異。
          </p>
        </div>
        <div class="flex flex-wrap gap-2 self-start sm:self-auto shrink-0">
          <UButton size="xs" variant="outline" color="warning" @click="setKeyboardPressed">鍵盤按下預設（19.6 pF）</UButton>
          <UButton icon="i-lucide-rotate-ccw" variant="soft" color="neutral" size="xs" @click="resetDefaults">重設預設值</UButton>
        </div>
      </div>

      <div class="rounded-xl border-l-4 border-amber-400 bg-amber-50/60 dark:bg-amber-950/30 p-4 text-xs sm:text-sm leading-relaxed text-slate-700 dark:text-slate-300">
        <div class="text-xs font-bold uppercase tracking-wider text-amber-800 dark:text-amber-300 mb-1">
          背景故事 · 為何電腦鍵盤能偵測你的每一次按壓？
        </div>
        電容值 <strong>C = κε₀A / d</strong> 只取決於幾何構造與介電常數 κ。但插入介電質時，要小心<strong>「是否還接著電池」</strong>：接著電池時電壓 V 不變、電池會補進更多電荷；斷開電池時電荷 Q 固定、電壓 V 會降為 1/κ！
      </div>

      <div class="flex flex-wrap gap-2">
        <UButton size="xs" :color="mode === 'constantV' ? 'primary' : 'neutral'" :variant="mode === 'constantV' ? 'solid' : 'outline'" @click="mode = 'constantV'; emit('complete')">
          接電池（恆壓 V = 12 V）
        </UButton>
        <UButton size="xs" :color="mode === 'constantQ' ? 'warning' : 'neutral'" :variant="mode === 'constantQ' ? 'solid' : 'outline'" @click="mode = 'constantQ'; emit('complete')">
          斷開電池（恆電荷 Q = 10.6 pC）
        </UButton>
      </div>

      <div class="grid grid-cols-2 lg:grid-cols-4 gap-3">
        <div class="rounded-xl border border-indigo-200 dark:border-indigo-800/70 bg-indigo-50/70 dark:bg-indigo-950/35 p-3">
          <div class="text-[11px] text-indigo-700 dark:text-indigo-300">電容 C</div>
          <div class="text-xl font-extrabold text-indigo-800 dark:text-indigo-200">{{ (state.capacitanceF * 1e12).toFixed(2) }} pF</div>
        </div>
        <div class="rounded-xl border border-amber-200 dark:border-amber-800/70 bg-amber-50/70 dark:bg-amber-950/35 p-3">
          <div class="text-[11px] text-amber-800 dark:text-amber-300">電壓 V</div>
          <div class="text-xl font-extrabold text-amber-700 dark:text-amber-200">{{ state.voltageV.toFixed(2) }} V</div>
        </div>
        <div class="rounded-xl border border-rose-200 dark:border-rose-800/70 bg-rose-50/70 dark:bg-rose-950/35 p-3">
          <div class="text-[11px] text-rose-700 dark:text-rose-300">電荷 Q</div>
          <div class="text-xl font-extrabold text-rose-700 dark:text-rose-300">{{ (state.chargeC * 1e12).toFixed(1) }} pC</div>
        </div>
        <div class="rounded-xl border border-emerald-200 dark:border-emerald-800/70 bg-emerald-50/70 dark:bg-emerald-950/35 p-3">
          <div class="text-[11px] text-emerald-800 dark:text-emerald-300">電場 E</div>
          <div class="text-lg font-extrabold text-emerald-700 dark:text-emerald-200">{{ (state.fieldVm / 1000).toFixed(1) }} kV/m</div>
        </div>
      </div>

      <div class="grid grid-cols-1 sm:grid-cols-3 gap-4 rounded-xl border border-slate-200 dark:border-slate-700 bg-white dark:bg-slate-900 p-4">
        <div>
          <div class="flex justify-between text-xs font-medium mb-1"><span>極板面積 A</span><span class="font-bold text-indigo-600">{{ areaCm2.toFixed(2) }} cm²</span></div>
          <USlider v-model="areaCm2" :min="0.5" :max="4.0" :step="0.05" color="primary" @update:model-value="emit('complete')" />
        </div>
        <div>
          <div class="flex justify-between text-xs font-medium mb-1"><span>極板間距 d</span><span class="font-bold text-amber-600">{{ separationMm.toFixed(2) }} mm</span></div>
          <USlider v-model="separationMm" :min="0.15" :max="3.0" :step="0.05" color="warning" @update:model-value="emit('complete')" />
        </div>
        <div>
          <div class="flex justify-between text-xs font-medium mb-1"><span>介電常數 κ（1=真空）</span><span class="font-bold text-emerald-600">{{ kappa.toFixed(1) }}</span></div>
          <USlider v-model="kappa" :min="1.0" :max="6.0" :step="0.5" color="success" @update:model-value="emit('complete')" />
        </div>
      </div>
    </section>
  </div>
</template>
