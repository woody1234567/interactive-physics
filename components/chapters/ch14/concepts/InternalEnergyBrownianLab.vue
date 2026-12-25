<script setup lang="ts">
import { idealGasInternalEnergy } from '~/utils/ch14Phys'

const emit = defineEmits<{ (e: 'complete'): void }>()

const moles = ref(2.0)
const tempK = ref(300)
const uMono = computed(() => idealGasInternalEnergy(moles.value, tempK.value, 1.5))
const uDia = computed(() => idealGasInternalEnergy(moles.value, tempK.value, 2.5))
const maxU = computed(() => Math.max(uDia.value, 1000))

function resetDefaults() {
  moles.value = 2.0
  tempK.value = 300
  emit('complete')
}
</script>

<template>
  <section class="rounded-2xl border border-slate-200 bg-white p-4 sm:p-6 shadow-sm dark:border-slate-800 dark:bg-slate-900 space-y-5">
    <div class="flex flex-col gap-3 sm:flex-row sm:items-center sm:justify-between">
      <div>
        <h2 class="text-lg sm:text-xl font-bold text-slate-900 dark:text-slate-100">
          理想氣體內能與布朗運動對照
        </h2>
        <p class="mt-0.5 text-xs sm:text-sm text-slate-600 dark:text-slate-400">
          比較單原子 (3/2 nRT) 與雙原子 (5/2 nRT) 氣體儲存內能的差異，理解同溫重微粒為何慢。
        </p>
      </div>
      <UButton icon="i-lucide-rotate-ccw" variant="soft" color="neutral" size="xs" class="self-start sm:self-auto shrink-0" @click="resetDefaults">
        重設預設值
      </UButton>
    </div>

    <div class="rounded-xl border-l-4 border-amber-400 bg-amber-50/60 p-4 text-xs sm:text-sm leading-relaxed text-slate-700 dark:bg-amber-950/30 dark:text-slate-300">
      <div class="mb-1 text-xs font-bold uppercase tracking-wider text-amber-800 dark:text-amber-300">
        背景故事 · 煙粒跟氧分子一樣「熱」，為何看起來只是慢慢抖動？
      </div>
      布朗運動的懸浮微粒和周圍氣體分子擁有完全相同的平均動能 (3/2)kT，但因煙粒質量龐大數十億倍，換算成速率僅剩數 mm/s。至於純理想氣體，單原子氣體只有平動動能 <strong>U = 3/2 nRT</strong>，雙原子氣體還能把額外能量存進分子轉動中！
    </div>

    <div class="grid grid-cols-1 gap-5 lg:grid-cols-12">
      <div class="min-w-0 lg:col-span-7 rounded-xl border border-slate-200 bg-slate-50/50 p-3 sm:p-4 dark:border-slate-800 dark:bg-slate-800/40">
        <svg viewBox="0 0 420 205" class="h-auto w-full max-w-full select-none" role="img" aria-label="單原子與雙原子理想氣體內能條圖">
          <line x1="48" y1="164" x2="380" y2="164" stroke="var(--phys-svg-axis)" stroke-width="1.8" />
          <rect x="92" :y="164 - (uMono / maxU) * 116" width="84" :height="(uMono / maxU) * 116" rx="4" fill="var(--phys-svg-area-indigo)" stroke="var(--phys-svg-indigo-text)" stroke-width="2" />
          <text x="134" y="182" text-anchor="middle" font-size="11" font-weight="700" fill="var(--phys-svg-indigo-text)">單原子 (He, Ar)</text>
          <text x="134" :y="Math.max(24, 156 - (uMono / maxU) * 116)" text-anchor="middle" font-size="11" font-weight="700" fill="var(--phys-svg-indigo-text)">{{ (uMono / 1000).toFixed(2) }} kJ</text>

          <rect x="244" :y="164 - (uDia / maxU) * 116" width="84" :height="(uDia / maxU) * 116" rx="4" fill="var(--phys-svg-area-amber)" stroke="var(--phys-svg-amber-text)" stroke-width="2" />
          <text x="286" y="182" text-anchor="middle" font-size="11" font-weight="700" fill="var(--phys-svg-amber-text)">雙原子 (N₂, O₂)</text>
          <text x="286" :y="Math.max(24, 156 - (uDia / maxU) * 116)" text-anchor="middle" font-size="11" font-weight="700" fill="var(--phys-svg-amber-text)">{{ (uDia / 1000).toFixed(2) }} kJ</text>
        </svg>
      </div>

      <div class="min-w-0 lg:col-span-5 flex flex-col justify-center gap-4">
        <label class="block space-y-1">
          <div class="flex justify-between text-xs sm:text-sm">
            <span class="font-semibold text-indigo-700 dark:text-indigo-300">莫耳數 n</span>
            <span class="font-mono">{{ moles.toFixed(1) }} mol</span>
          </div>
          <USlider v-model="moles" :min="0.5" :max="5" :step="0.5" color="primary" @update:model-value="emit('complete')" />
        </label>
        <label class="block space-y-1">
          <div class="flex justify-between text-xs sm:text-sm">
            <span class="font-semibold text-amber-700 dark:text-amber-300">絕對溫度 T</span>
            <span class="font-mono">{{ tempK }} K</span>
          </div>
          <USlider v-model="tempK" :min="150" :max="900" :step="10" color="warning" @update:model-value="emit('complete')" />
        </label>
        <div class="rounded-xl bg-slate-50 p-3 border border-slate-200 dark:bg-slate-800/60 dark:border-slate-700 text-xs sm:text-sm">
          雙原子比單原子多出的 <strong>nRT = {{ ((uDia - uMono) / 1000).toFixed(2) }} kJ</strong> 正是儲存在分子旋轉自由度中的能量！
        </div>
      </div>
    </div>
  </section>
</template>
