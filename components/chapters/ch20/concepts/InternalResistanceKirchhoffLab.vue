<script setup lang="ts">
import { computeTerminalVoltage, solveTwoLoopKirchhoff } from '~/utils/ch20Phys'

const emit = defineEmits<{ (e: 'complete'): void }>()

const emf = ref(12)
const rInt = ref(1.0)
const rLoad = ref(5.0)

const emf1 = ref(12)
const emf2 = ref(6)
const rk1 = ref(4)
const rk2 = ref(6)
const rk3 = ref(4)

const batt = computed(() => computeTerminalVoltage(emf.value, rInt.value, rLoad.value))
const kRes = computed(() => solveTwoLoopKirchhoff(emf1.value, emf2.value, rk1.value, rk2.value, rk3.value))
</script>

<template>
  <div class="space-y-6">
    <section class="rounded-2xl border border-slate-200 bg-white p-4 sm:p-6 shadow-sm dark:border-slate-800 dark:bg-slate-900 space-y-5">
      <div>
        <h2 class="text-lg sm:text-xl font-bold text-slate-900 dark:text-slate-100">
          電池內電阻與雙迴路克希荷夫求解室
        </h2>
        <p class="mt-0.5 text-xs sm:text-sm text-slate-600 dark:text-slate-400">
          同時觀察真實電池端電壓 V = ℰ − Ir 下滑現象，與雙電源節點／迴路守恆驗證。
        </p>
      </div>

      <div class="grid grid-cols-1 lg:grid-cols-2 gap-4">
        <!-- Internal resistance -->
        <div class="rounded-xl border border-amber-200 dark:border-amber-800/70 bg-amber-50/40 dark:bg-amber-950/20 p-4 space-y-3">
          <div class="font-bold text-sm text-amber-900 dark:text-amber-200">一、電池內電阻：V = ℰ − Ir</div>
          <div>
            <div class="flex justify-between text-xs font-medium mb-1"><span>內電阻 r</span><span class="font-bold">{{ rInt.toFixed(1) }} Ω</span></div>
            <USlider v-model="rInt" :min="0.1" :max="4.0" :step="0.1" color="error" @update:model-value="emit('complete')" />
          </div>
          <div>
            <div class="flex justify-between text-xs font-medium mb-1"><span>外接負載 R_load</span><span class="font-bold">{{ rLoad.toFixed(1) }} Ω</span></div>
            <USlider v-model="rLoad" :min="0.5" :max="20" :step="0.5" color="warning" @update:model-value="emit('complete')" />
          </div>
          <div class="grid grid-cols-2 gap-2.5 text-center">
            <div class="rounded-lg bg-white dark:bg-slate-900 p-2.5 border border-slate-200 dark:border-slate-700">
              <div class="text-[11px] text-slate-500">實際端電壓 V</div>
              <div class="text-xl font-extrabold text-amber-600 dark:text-amber-400">{{ batt.terminalV.toFixed(2) }} V</div>
            </div>
            <div class="rounded-lg bg-white dark:bg-slate-900 p-2.5 border border-slate-200 dark:border-slate-700">
              <div class="text-[11px] text-slate-500">輸出電流 I</div>
              <div class="text-xl font-extrabold text-indigo-600 dark:text-indigo-400">{{ batt.currentA.toFixed(2) }} A</div>
            </div>
          </div>
          <div class="text-[11px] text-slate-600 dark:text-slate-400">
            當 R_load 越小（例如汽車發動瞬間抽大電流），端電壓 V 就掉得越多（大燈會短暫變暗！）。
          </div>
        </div>

        <!-- Two-loop Kirchhoff -->
        <div class="rounded-xl border border-indigo-200 dark:border-indigo-800/70 bg-indigo-50/40 dark:bg-indigo-950/20 p-4 space-y-3">
          <div class="font-bold text-sm text-indigo-900 dark:text-indigo-200">二、雙電源克希荷夫求解（I₁ + I₃ = I₂）</div>
          <div class="grid grid-cols-2 gap-3">
            <div>
              <div class="flex justify-between text-xs font-medium mb-1"><span>左電池 ℰ₁</span><span class="font-bold">{{ emf1 }} V</span></div>
              <USlider v-model="emf1" :min="2" :max="24" :step="1" color="primary" @update:model-value="emit('complete')" />
            </div>
            <div>
              <div class="flex justify-between text-xs font-medium mb-1"><span>右電池 ℰ₂</span><span class="font-bold">{{ emf2 }} V</span></div>
              <USlider v-model="emf2" :min="2" :max="24" :step="1" color="success" @update:model-value="emit('complete')" />
            </div>
          </div>
          <div>
            <div class="flex justify-between text-xs font-medium mb-1"><span>中間公共電阻 R₂（左 R₁=4Ω，右 R₃=4Ω）</span><span class="font-bold">{{ rk2 }} Ω</span></div>
            <USlider v-model="rk2" :min="2" :max="20" :step="1" color="warning" @update:model-value="emit('complete')" />
          </div>
          <div class="grid grid-cols-1 sm:grid-cols-3 gap-2 text-center text-xs">
            <div class="rounded-lg bg-white dark:bg-slate-900 p-2 border border-slate-200 dark:border-slate-700">
              <div class="text-slate-500">I₁（左向上）</div>
              <div class="text-base font-extrabold text-indigo-600">{{ kRes.i1.toFixed(2) }} A</div>
            </div>
            <div class="rounded-lg bg-white dark:bg-slate-900 p-2 border border-slate-200 dark:border-slate-700">
              <div class="text-slate-500">I₂（中向下）</div>
              <div class="text-base font-extrabold text-amber-600">{{ kRes.i2.toFixed(2) }} A</div>
            </div>
            <div class="rounded-lg bg-white dark:bg-slate-900 p-2 border border-slate-200 dark:border-slate-700">
              <div class="text-slate-500">I₃（右向上）</div>
              <div class="text-base font-extrabold" :class="kRes.i3 < 0 ? 'text-rose-500' : 'text-emerald-600'">{{ kRes.i3.toFixed(2) }} A</div>
            </div>
          </div>
          <div class="text-[11px] text-slate-600 dark:text-slate-400">
            頂部節點電位 V = <strong>{{ kRes.vTop.toFixed(2) }} V</strong>
            {{ kRes.i3 < 0 ? '（I₃ 為負值，代表左電池正在對右電池反向充電！）' : '（兩顆電池同步向中間電阻供電）' }}
          </div>
        </div>
      </div>
    </section>
  </div>
</template>
