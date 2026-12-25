<script setup lang="ts">
import { computeElectronCount, computeEqualizedCharges } from '~/utils/ch18Phys'

const emit = defineEmits<{ (e: 'complete'): void }>()

const q1uC = ref(-8.0)
const q2uC = ref(-2.0)
const touched = ref(false)

const finalQ = computed(() =>
  touched.value ? computeEqualizedCharges([q1uC.value, q2uC.value]) : null
)
const displayQ1 = computed(() => (finalQ.value !== null ? finalQ.value : q1uC.value))
const displayQ2 = computed(() => (finalQ.value !== null ? finalQ.value : q2uC.value))
const totalQ = computed(() => q1uC.value + q2uC.value)
const transferredUC = computed(() =>
  finalQ.value !== null ? Math.abs(q1uC.value - finalQ.value) : 0
)
const transferredElectrons = computed(() => computeElectronCount(transferredUC.value * 1e-6))

function touchSpheres() {
  touched.value = true
  emit('complete')
}

function resetDefaults() {
  q1uC.value = -8.0
  q2uC.value = -2.0
  touched.value = false
}
</script>

<template>
  <div class="space-y-6">
    <section class="rounded-2xl border border-slate-200 bg-white p-4 sm:p-6 shadow-sm dark:border-slate-800 dark:bg-slate-900 space-y-5">
      <div class="flex flex-col gap-3 sm:flex-row sm:items-center sm:justify-between">
        <div>
          <h2 class="text-lg sm:text-xl font-bold text-slate-900 dark:text-slate-100">
            電荷量子化與接觸均分室：電子搬移與守恆驗證
          </h2>
          <p class="mt-0.5 text-xs sm:text-sm text-slate-600 dark:text-slate-400">
            設定兩顆相同金屬球的初始電量，點擊「接觸後分開」觀察轉移的電子數量與總電荷守恆。
          </p>
        </div>
        <UButton icon="i-lucide-rotate-ccw" variant="soft" color="neutral" size="xs" class="self-start sm:self-auto shrink-0" @click="resetDefaults">
          重設預設值
        </UButton>
      </div>

      <div class="rounded-xl border-l-4 border-indigo-400 bg-indigo-50/60 dark:bg-indigo-950/35 p-4 text-xs sm:text-sm leading-relaxed text-slate-700 dark:text-slate-300">
        <div class="text-xs font-bold uppercase tracking-wider text-indigo-800 dark:text-indigo-300 mb-1">
          背景故事 · 冬天摸門把被電到的電子從哪來？
        </div>
        摩擦起電並沒有「創造」新的電荷，而是把電子從一個物體搬到另一個物體。每個電子帶電 <strong>−e = −1.60 × 10⁻¹⁹ C</strong>，因此任何淨電荷必為 e 的整數倍（<strong>量子化</strong>）；而在整個孤立系統中，總電荷永遠維持不變（<strong>守恆定律</strong>）。
      </div>

      <div class="grid grid-cols-1 lg:grid-cols-12 gap-4 lg:gap-6">
        <div class="lg:col-span-7 min-w-0 rounded-xl border border-slate-200 dark:border-slate-800 bg-slate-50/50 dark:bg-slate-800/40 p-3 sm:p-4">
          <svg viewBox="0 0 430 185" class="w-full h-auto max-w-full select-none" aria-label="兩顆相同金屬球接觸均分示意圖">
            <!-- Connection bar when touched -->
            <rect v-if="touched" x="155" y="84" width="120" height="8" rx="4" class="fill-amber-400" />
            <!-- Sphere 1 -->
            <circle cx="115" cy="88" r="46" :class="displayQ1 > 0 ? 'fill-rose-100 stroke-rose-500 dark:fill-rose-950/50' : displayQ1 < 0 ? 'fill-indigo-100 stroke-indigo-500 dark:fill-indigo-950/50' : 'fill-slate-100 stroke-slate-400 dark:fill-slate-800'" stroke-width="3" />
            <text x="115" y="84" text-anchor="middle" class="text-[11px] font-semibold fill-slate-600 dark:fill-slate-300">金屬球 A</text>
            <text x="115" y="102" text-anchor="middle" class="text-[14px] font-extrabold fill-slate-900 dark:fill-slate-100">{{ displayQ1 >= 0 ? '+' : '' }}{{ displayQ1.toFixed(1) }} μC</text>

            <!-- Sphere 2 -->
            <circle cx="315" cy="88" r="46" :class="displayQ2 > 0 ? 'fill-rose-100 stroke-rose-500 dark:fill-rose-950/50' : displayQ2 < 0 ? 'fill-indigo-100 stroke-indigo-500 dark:fill-indigo-950/50' : 'fill-slate-100 stroke-slate-400 dark:fill-slate-800'" stroke-width="3" />
            <text x="315" y="84" text-anchor="middle" class="text-[11px] font-semibold fill-slate-600 dark:fill-slate-300">金屬球 B</text>
            <text x="315" y="102" text-anchor="middle" class="text-[14px] font-extrabold fill-slate-900 dark:fill-slate-100">{{ displayQ2 >= 0 ? '+' : '' }}{{ displayQ2.toFixed(1) }} μC</text>

            <text x="215" y="164" text-anchor="middle" class="text-[11px] font-semibold fill-emerald-700 dark:fill-emerald-400">
              系統總電荷 Q = {{ totalQ >= 0 ? '+' : '' }}{{ totalQ.toFixed(1) }} μC（接觸前後完全守恆）
            </text>
          </svg>
        </div>

        <div class="lg:col-span-5 min-w-0 space-y-4">
          <div class="rounded-xl border border-slate-200 dark:border-slate-700 bg-white dark:bg-slate-900 p-4 space-y-3">
            <div>
              <div class="flex justify-between text-xs font-medium text-slate-700 dark:text-slate-300 mb-1">
                <span>球 A 初始電量 q₁</span>
                <span class="font-bold text-indigo-600 dark:text-indigo-400">{{ q1uC >= 0 ? '+' : '' }}{{ q1uC.toFixed(1) }} μC</span>
              </div>
              <USlider v-model="q1uC" :min="-12" :max="12" :step="0.5" color="primary" @update:model-value="touched = false; emit('complete')" />
            </div>
            <div>
              <div class="flex justify-between text-xs font-medium text-slate-700 dark:text-slate-300 mb-1">
                <span>球 B 初始電量 q₂</span>
                <span class="font-bold text-rose-600 dark:text-rose-400">{{ q2uC >= 0 ? '+' : '' }}{{ q2uC.toFixed(1) }} μC</span>
              </div>
              <USlider v-model="q2uC" :min="-12" :max="12" :step="0.5" color="error" @update:model-value="touched = false; emit('complete')" />
            </div>
            <div class="flex gap-2">
              <UButton size="xs" color="warning" variant="solid" class="flex-1" @click="touchSpheres">
                接觸均分再分開
              </UButton>
              <UButton size="xs" color="neutral" variant="outline" @click="touched = false">
                恢復接觸前
              </UButton>
            </div>
          </div>

          <div class="rounded-xl border border-emerald-200 dark:border-emerald-800/70 bg-emerald-50/70 dark:bg-emerald-950/35 p-3 text-xs sm:text-sm space-y-1">
            <div class="font-bold text-emerald-900 dark:text-emerald-200">
              {{ touched ? `轉移電量：${transferredUC.toFixed(2)} μC` : '點擊上方按鈕觸發接觸轉移' }}
            </div>
            <div class="text-slate-700 dark:text-slate-300 font-mono text-xs">
              {{ touched ? `相當於 ${transferredElectrons.toExponential(2)} 個電子移動` : `球 A 含 ${computeElectronCount(q1uC * 1e-6).toExponential(2)} 個淨基本電荷` }}
            </div>
          </div>
        </div>
      </div>
    </section>
  </div>
</template>
