<script setup lang="ts">
import {
  CH19_ELECTRON_MASS,
  CH19_ELEMENTARY_CHARGE,
  CH19_PROTON_MASS,
  computeAcceleratedSpeed,
  computePotentialWorkAndEnergy
} from '~/utils/ch19Phys'

const emit = defineEmits<{ (e: 'complete'): void }>()

const particle = ref<'proton' | 'electron'>('proton')
const vA = ref(100)
const vB = ref(0)

const qC = computed(() => (particle.value === 'proton' ? CH19_ELEMENTARY_CHARGE : -CH19_ELEMENTARY_CHARGE))
const massKg = computed(() => (particle.value === 'proton' ? CH19_PROTON_MASS : CH19_ELECTRON_MASS))
const workInfo = computed(() => computePotentialWorkAndEnergy(qC.value, vA.value, vB.value))
const speedMs = computed(() => computeAcceleratedSpeed(qC.value, massKg.value, vA.value, vB.value))
const willAccelerate = computed(() => workInfo.value.workByFieldJ > 0)

function resetDefaults() {
  particle.value = 'proton'
  vA.value = 100
  vB.value = 0
}
</script>

<template>
  <div class="space-y-6">
    <section class="rounded-2xl border border-slate-200 bg-white p-4 sm:p-6 shadow-sm dark:border-slate-800 dark:bg-slate-900 space-y-5">
      <div class="flex flex-col gap-3 sm:flex-row sm:items-center sm:justify-between">
        <div>
          <h2 class="text-lg sm:text-xl font-bold text-slate-900 dark:text-slate-100">
            電位能與電子伏特室：正負粒子怎麼順勢加速？
          </h2>
          <p class="mt-0.5 text-xs sm:text-sm text-slate-600 dark:text-slate-400">
            切換質子（+e）或電子（−e）並設定起終點電位 V_A、V_B，比較做功、ΔEPE（eV）與末速率。
          </p>
        </div>
        <UButton icon="i-lucide-rotate-ccw" variant="soft" color="neutral" size="xs" class="self-start sm:self-auto shrink-0" @click="resetDefaults">
          重設預設值
        </UButton>
      </div>

      <div class="rounded-xl border-l-4 border-indigo-400 bg-indigo-50/60 dark:bg-indigo-950/35 p-4 text-xs sm:text-sm leading-relaxed text-slate-700 dark:text-slate-300">
        <div class="text-xs font-bold uppercase tracking-wider text-indigo-800 dark:text-indigo-300 mb-1">
          背景故事 · 如同重力讓籃球往下掉
        </div>
        籃球總是往低處掉落，把重力位能轉成動能；在電場裡，<strong>正電荷</strong>會自動從高電位滑向低電位，<strong>負電荷（電子）</strong>則恰恰相反，會從低電位加速衝向高電位！而且因為電子質量極輕，通過相同 100 V 電壓時，電子飆出的速度遠比質子快 43 倍。
      </div>

      <div class="flex flex-wrap gap-2">
        <UButton size="xs" :color="particle === 'proton' ? 'error' : 'neutral'" :variant="particle === 'proton' ? 'solid' : 'outline'" @click="particle = 'proton'; emit('complete')">
          質子（+e）
        </UButton>
        <UButton size="xs" :color="particle === 'electron' ? 'primary' : 'neutral'" :variant="particle === 'electron' ? 'solid' : 'outline'" @click="particle = 'electron'; emit('complete')">
          電子（−e）
        </UButton>
      </div>

      <div class="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-3">
        <div class="rounded-xl border border-slate-200 dark:border-slate-700 bg-slate-50/70 dark:bg-slate-800/40 p-3">
          <div class="text-[11px] text-slate-500 dark:text-slate-400">電位差 ΔV = V_B − V_A</div>
          <div class="text-xl font-extrabold text-indigo-600 dark:text-indigo-400">{{ workInfo.deltaV >= 0 ? '+' : '' }}{{ workInfo.deltaV }} V</div>
        </div>
        <div class="rounded-xl border border-slate-200 dark:border-slate-700 bg-slate-50/70 dark:bg-slate-800/40 p-3">
          <div class="text-[11px] text-slate-500 dark:text-slate-400">電位能變化 ΔEPE</div>
          <div class="text-xl font-extrabold text-amber-600 dark:text-amber-400">{{ workInfo.deltaEpeEv >= 0 ? '+' : '' }}{{ workInfo.deltaEpeEv.toFixed(0) }} eV</div>
        </div>
        <div class="rounded-xl border border-slate-200 dark:border-slate-700 bg-slate-50/70 dark:bg-slate-800/40 p-3">
          <div class="text-[11px] text-slate-500 dark:text-slate-400">靜電力做功 W_AB</div>
          <div class="text-base font-extrabold" :class="willAccelerate ? 'text-emerald-600 dark:text-emerald-400' : 'text-rose-600 dark:text-rose-400'">
            {{ workInfo.workByFieldJ.toExponential(2) }} J
          </div>
        </div>
        <div class="rounded-xl border border-slate-200 dark:border-slate-700 bg-slate-50/70 dark:bg-slate-800/40 p-3">
          <div class="text-[11px] text-slate-500 dark:text-slate-400">從靜止加速後末速率</div>
          <div class="text-base font-extrabold text-indigo-700 dark:text-indigo-300">
            {{ willAccelerate ? `${speedMs.toExponential(2)} m/s` : '無法自發抵達' }}
          </div>
        </div>
      </div>

      <div class="grid grid-cols-1 sm:grid-cols-2 gap-4 rounded-xl border border-slate-200 dark:border-slate-700 bg-white dark:bg-slate-900 p-4">
        <div>
          <div class="flex justify-between text-xs font-medium mb-1"><span>起點電位 V_A</span><span class="font-bold text-rose-600">{{ vA }} V</span></div>
          <USlider v-model="vA" :min="-200" :max="200" :step="10" color="error" @update:model-value="emit('complete')" />
        </div>
        <div>
          <div class="flex justify-between text-xs font-medium mb-1"><span>終點電位 V_B</span><span class="font-bold text-indigo-600">{{ vB }} V</span></div>
          <USlider v-model="vB" :min="-200" :max="200" :step="10" color="primary" @update:model-value="emit('complete')" />
        </div>
      </div>

      <UAlert
        :color="willAccelerate ? 'success' : 'warning'"
        variant="subtle"
        :title="willAccelerate ? '順勢加速：位能轉化為動能！' : '逆勢上坡：靜電力做負功，需外部施力推動！'"
        :description="willAccelerate ? '此方向上 ΔEPE < 0，靜電力做正功讓粒子由靜止順利加速。' : '若從靜止釋放，粒子不會自發往這個方向移動（反而會朝相反方向加速）。'"
      />
    </section>
  </div>
</template>
