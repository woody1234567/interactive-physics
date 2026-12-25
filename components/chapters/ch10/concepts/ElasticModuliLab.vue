<script setup lang="ts">
import { computeAxialDeformation, computeBulkDeltaV, computeShearDeformation, ELASTIC_MATERIALS } from '~/utils/ch10Phys'

const emit = defineEmits<{ (e: 'complete'): void }>()

const mode = ref<'young' | 'shear' | 'bulk'>('young')
const matId = ref('bone')
const forceN = ref(540)
const pressureMPa = ref(10)

const mat = computed(() => ELASTIC_MATERIALS.find((m) => m.id === matId.value) ?? ELASTIC_MATERIALS[3]!)
const deltaL = computed(() => computeAxialDeformation(forceN.value, 0.55, 7.7e-4, mat.value.youngPa))
const deltaX = computed(() => computeShearDeformation(forceN.value * 0.001, 0.03, 0.0049, mat.value.shearPa))
const deltaV = computed(() => computeBulkDeltaV(pressureMPa.value * 1e6, 1.0, mat.value.bulkPa))

function mark() {
  emit('complete')
}

function resetDefaults() {
  mode.value = 'young'
  matId.value = 'bone'
  forceN.value = 540
  pressureMPa.value = 10
}
</script>

<template>
  <div class="space-y-6">
    <section class="rounded-2xl border border-slate-200 bg-white p-4 sm:p-6 shadow-sm dark:border-slate-800 dark:bg-slate-900 space-y-5">
      <div class="flex flex-col gap-3 sm:flex-row sm:items-center sm:justify-between">
        <div>
          <h2 class="text-lg sm:text-xl font-bold text-slate-900 dark:text-slate-100">
            三種彈性形變與材料模數比較
          </h2>
          <p class="mt-0.5 text-xs sm:text-sm text-slate-600 dark:text-slate-400">
            切換楊氏 (Y)、剪力 (S) 與體積 (B) 形變，比較不同材料在相同負載下的形變差異。
          </p>
        </div>
        <UButton icon="i-lucide-rotate-ccw" variant="soft" color="neutral" size="xs" class="self-start sm:self-auto shrink-0" @click="resetDefaults">
          重設預設值
        </UButton>
      </div>

      <div class="rounded-xl border-l-4 border-emerald-400 bg-emerald-50/60 p-4 text-xs sm:text-sm leading-relaxed text-slate-700 dark:bg-emerald-950/30 dark:text-slate-300">
        <div class="mb-1 text-xs font-bold uppercase tracking-wider text-emerald-800 dark:text-emerald-300">
          背景故事 · 股骨承重、推果凍與深海靜水壓
        </div>
        固體原子之間就像無數微型彈簧。依受力方向不同分成三種彈性模數：<strong>垂直拉壓看楊氏模數 Y</strong>（股骨單腿承受 540 N 僅縮短 0.041 mm）、<strong>平行側推看剪力模數 S</strong>（推歪果凍），<strong>四面受壓看體積模數 B</strong>（深海潛艇）。
      </div>

      <div class="flex flex-wrap gap-2">
        <UButton size="xs" :color="mode === 'young' ? 'primary' : 'neutral'" :variant="mode === 'young' ? 'solid' : 'outline'" @click="mode = 'young'; mark()">拉伸／壓縮 (Y)</UButton>
        <UButton size="xs" :color="mode === 'shear' ? 'primary' : 'neutral'" :variant="mode === 'shear' ? 'solid' : 'outline'" @click="mode = 'shear'; matId = 'jello'; mark()">剪變形 (S)</UButton>
        <UButton size="xs" :color="mode === 'bulk' ? 'primary' : 'neutral'" :variant="mode === 'bulk' ? 'solid' : 'outline'" @click="mode = 'bulk'; matId = 'steel'; mark()">體積壓縮 (B)</UButton>
      </div>

      <div class="flex flex-wrap gap-1.5">
        <UButton
          v-for="m in ELASTIC_MATERIALS"
          :key="m.id"
          size="xs"
          :color="matId === m.id ? 'success' : 'neutral'"
          :variant="matId === m.id ? 'solid' : 'outline'"
          @click="matId = m.id; mark()"
        >
          {{ m.labelZh }}
        </UButton>
      </div>

      <div class="grid grid-cols-1 gap-4 lg:grid-cols-2">
        <div class="min-w-0 rounded-xl border border-slate-200 p-4 dark:border-slate-800 space-y-3">
          <div v-if="mode !== 'bulk'" class="space-y-1">
            <div class="flex justify-between text-xs font-semibold">
              <span>{{ mode === 'young' ? '軸向受力 F' : '剪推力 F（單位 mN）' }}</span>
              <span class="font-mono">{{ forceN }} {{ mode === 'young' ? 'N' : 'mN' }}</span>
            </div>
            <input v-model.number="forceN" type="range" min="100" max="2000" step="20" class="phys-slider" @input="mark">
          </div>
          <div v-else class="space-y-1">
            <div class="flex justify-between text-xs font-semibold">
              <span>靜水壓變化 ΔP</span>
              <span class="font-mono">{{ pressureMPa }} MPa</span>
            </div>
            <input v-model.number="pressureMPa" type="range" min="1" max="100" step="1" class="phys-slider" @input="mark">
          </div>

          <div class="rounded-xl bg-indigo-50/60 border border-indigo-200 p-4 dark:bg-indigo-950/35 dark:border-indigo-900 text-sm">
            <div class="text-xs text-indigo-700 dark:text-indigo-300">{{ mat.labelZh }} 計算形變結果</div>
            <div v-if="mode === 'young'" class="font-mono text-xl font-bold mt-1">ΔL = {{ deltaL.toExponential(2) }} m</div>
            <div v-else-if="mode === 'shear'" class="font-mono text-xl font-bold mt-1">ΔX = {{ deltaX.toExponential(2) }} m</div>
            <div v-else class="font-mono text-xl font-bold mt-1">ΔV = {{ deltaV.toExponential(2) }} m³ (原 1 m³)</div>
          </div>
        </div>

        <div class="min-w-0 w-full overflow-x-auto rounded-xl border border-slate-200 dark:border-slate-800">
          <table class="w-full text-left text-xs">
            <thead class="bg-slate-50 dark:bg-slate-800/70">
              <tr>
                <th class="px-3 py-2 font-semibold">材料</th>
                <th class="px-3 py-2 font-semibold">Y (Pa)</th>
                <th class="px-3 py-2 font-semibold">S (Pa)</th>
                <th class="px-3 py-2 font-semibold">B (Pa)</th>
              </tr>
            </thead>
            <tbody class="divide-y divide-slate-200 dark:divide-slate-800 font-mono">
              <tr v-for="m in ELASTIC_MATERIALS" :key="m.id" :class="m.id === matId ? 'bg-emerald-50/60 dark:bg-emerald-950/30 font-semibold' : ''">
                <td class="px-3 py-2 font-sans">{{ m.labelZh }}</td>
                <td class="px-3 py-2">{{ m.youngPa.toExponential(1) }}</td>
                <td class="px-3 py-2">{{ m.shearPa.toExponential(1) }}</td>
                <td class="px-3 py-2">{{ m.bulkPa.toExponential(1) }}</td>
              </tr>
            </tbody>
          </table>
        </div>
      </div>
    </section>
  </div>
</template>
