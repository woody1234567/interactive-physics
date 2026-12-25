<script setup lang="ts">
import { CH20_MATERIALS, computeOhmsLaw, computeWireResistance } from '~/utils/ch20Phys'

const emit = defineEmits<{ (e: 'complete'): void }>()

const matId = ref('copper')
const lengthM = ref(20)
const radiusMm = ref(0.5)
const tempC = ref(20)
const voltageV = ref(12)

const mat = computed(() => CH20_MATERIALS.find((m) => m.id === matId.value) ?? CH20_MATERIALS[0])
const wire = computed(() => computeWireResistance(mat.value.rho20, mat.value.alpha, tempC.value, lengthM.value, radiusMm.value))
const ohm = computed(() => computeOhmsLaw(voltageV.value, wire.value.resistanceOhm))

function resetDefaults() {
  matId.value = 'copper'
  lengthM.value = 20
  radiusMm.value = 0.5
  tempC.value = 20
  voltageV.value = 12
}
</script>

<template>
  <div class="space-y-6">
    <section class="rounded-2xl border border-slate-200 bg-white p-4 sm:p-6 shadow-sm dark:border-slate-800 dark:bg-slate-900 space-y-5">
      <div class="flex flex-col gap-3 sm:flex-row sm:items-center sm:justify-between">
        <div>
          <h2 class="text-lg sm:text-xl font-bold text-slate-900 dark:text-slate-100">
            歐姆定律與導線電阻率室：R = ρ(T)L / A
          </h2>
          <p class="mt-0.5 text-xs sm:text-sm text-slate-600 dark:text-slate-400">
            切換銅／鋁／鎢／碳等材料並調整長度、半徑與溫度，觀察電阻與電流如何連動。
          </p>
        </div>
        <UButton icon="i-lucide-rotate-ccw" variant="soft" color="neutral" size="xs" class="self-start sm:self-auto shrink-0" @click="resetDefaults">
          重設預設值
        </UButton>
      </div>

      <div class="rounded-xl border-l-4 border-indigo-400 bg-indigo-50/60 dark:bg-indigo-950/35 p-4 text-xs sm:text-sm leading-relaxed text-slate-700 dark:text-slate-300">
        <div class="text-xs font-bold uppercase tracking-wider text-indigo-800 dark:text-indigo-300 mb-1">
          背景故事 · 為何細長電線容易發燙，而高壓電纜要做得很粗？
        </div>
        導線越長、截面積越細（A = πr²），電子前進時碰撞阻礙就越多，電阻 <strong>R = ρL/A</strong> 就越大！而且溫度上升時金屬原子振動劇烈，電阻率 ρ 會線性升高；相反地，<strong>碳與熱敏電阻</strong>（α &lt; 0）溫度越高電阻反而越小。
      </div>

      <div class="flex flex-wrap gap-1.5">
        <UButton
          v-for="m in CH20_MATERIALS"
          :key="m.id"
          size="xs"
          :color="matId === m.id ? 'primary' : 'neutral'"
          :variant="matId === m.id ? 'solid' : 'outline'"
          @click="matId = m.id; emit('complete')"
        >
          {{ m.labelZh }}
        </UButton>
      </div>

      <div class="grid grid-cols-2 lg:grid-cols-4 gap-3">
        <div class="rounded-xl border border-indigo-200 dark:border-indigo-800/70 bg-indigo-50/70 dark:bg-indigo-950/35 p-3">
          <div class="text-[11px] text-indigo-700 dark:text-indigo-300">導線電阻 R</div>
          <div class="text-xl font-extrabold text-indigo-800 dark:text-indigo-200">{{ wire.resistanceOhm >= 100 ? wire.resistanceOhm.toFixed(0) : wire.resistanceOhm.toFixed(2) }} Ω</div>
        </div>
        <div class="rounded-xl border border-emerald-200 dark:border-emerald-800/70 bg-emerald-50/70 dark:bg-emerald-950/35 p-3">
          <div class="text-[11px] text-emerald-800 dark:text-emerald-300">電流 I = V / R</div>
          <div class="text-xl font-extrabold text-emerald-700 dark:text-emerald-200">{{ ohm.currentA >= 1 ? ohm.currentA.toFixed(2) : (ohm.currentA * 1000).toFixed(1) }} {{ ohm.currentA >= 1 ? 'A' : 'mA' }}</div>
        </div>
        <div class="rounded-xl border border-amber-200 dark:border-amber-800/70 bg-amber-50/70 dark:bg-amber-950/35 p-3">
          <div class="text-[11px] text-amber-800 dark:text-amber-300">電阻率 ρ(T)</div>
          <div class="text-sm font-extrabold text-amber-700 dark:text-amber-200">{{ wire.rhoT.toExponential(2) }} Ω·m</div>
        </div>
        <div class="rounded-xl border border-rose-200 dark:border-rose-800/70 bg-rose-50/70 dark:bg-rose-950/35 p-3">
          <div class="text-[11px] text-rose-700 dark:text-rose-300">發熱功率 P</div>
          <div class="text-xl font-extrabold text-rose-700 dark:text-rose-300">{{ ohm.powerW >= 1 ? `${ohm.powerW.toFixed(1)} W` : `${(ohm.powerW * 1000).toFixed(1)} mW` }}</div>
        </div>
      </div>

      <div class="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4 rounded-xl border border-slate-200 dark:border-slate-700 bg-white dark:bg-slate-900 p-4">
        <div>
          <div class="flex justify-between text-xs font-medium mb-1"><span>長度 L</span><span class="font-bold">{{ lengthM }} m</span></div>
          <USlider v-model="lengthM" :min="1" :max="100" :step="1" color="primary" @update:model-value="emit('complete')" />
        </div>
        <div>
          <div class="flex justify-between text-xs font-medium mb-1"><span>半徑 r</span><span class="font-bold">{{ radiusMm.toFixed(2) }} mm</span></div>
          <USlider v-model="radiusMm" :min="0.1" :max="2.0" :step="0.05" color="warning" @update:model-value="emit('complete')" />
        </div>
        <div>
          <div class="flex justify-between text-xs font-medium mb-1"><span>溫度 T</span><span class="font-bold">{{ tempC }} °C</span></div>
          <USlider v-model="tempC" :min="-20" :max="300" :step="5" color="error" @update:model-value="emit('complete')" />
        </div>
        <div>
          <div class="flex justify-between text-xs font-medium mb-1"><span>電壓 V</span><span class="font-bold">{{ voltageV }} V</span></div>
          <USlider v-model="voltageV" :min="1" :max="120" :step="1" color="success" @update:model-value="emit('complete')" />
        </div>
      </div>
    </section>
  </div>
</template>
