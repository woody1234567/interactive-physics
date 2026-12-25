<script setup lang="ts">
import { computeConservedAngularSpin, computeEllipticalOrbitSpeed } from '~/utils/ch09Phys'

const emit = defineEmits<{ (e: 'complete'): void }>()

const iFinal = ref(2.0)
const orbitAngleDeg = ref(0)

const spin = computed(() => computeConservedAngularSpin(4.0, 2.0, iFinal.value))
const rP = 8.37e6
const rA = 25.1e6
const vP = 8450
const vA = computed(() => computeEllipticalOrbitSpeed(rP, vP, rA))

// Visual Kepler radius approximation along ellipse
const rad = computed(() => (orbitAngleDeg.value * Math.PI) / 180)
const satR = computed(() => (rP + rA) / 2 - ((rA - rP) / 2) * Math.cos(rad.value))
const satV = computed(() => computeEllipticalOrbitSpeed(rP, vP, satR.value))

function mark() {
  emit('complete')
}

function resetDefaults() {
  iFinal.value = 2.0
  orbitAngleDeg.value = 0
}
</script>

<template>
  <div class="space-y-6">
    <section class="rounded-2xl border border-slate-200 bg-white p-4 sm:p-6 shadow-sm dark:border-slate-800 dark:bg-slate-900 space-y-5">
      <div class="flex flex-col gap-3 sm:flex-row sm:items-center sm:justify-between">
        <div>
          <h2 class="text-lg sm:text-xl font-bold text-slate-900 dark:text-slate-100">
            角動量守恆雙情境：滑冰收手與衛星橢圓軌道
          </h2>
          <p class="mt-0.5 text-xs sm:text-sm text-slate-600 dark:text-slate-400">
            驗證淨外力矩為零時 L = Iω 守恆，並注意收手時轉動動能 KE_R 反而增加了！
          </p>
        </div>
        <UButton icon="i-lucide-rotate-ccw" variant="soft" color="neutral" size="xs" class="self-start sm:self-auto shrink-0" @click="resetDefaults">
          重設預設值
        </UButton>
      </div>

      <div class="rounded-xl border-l-4 border-emerald-400 bg-emerald-50/60 p-4 text-xs sm:text-sm leading-relaxed text-slate-700 dark:bg-emerald-950/30 dark:text-slate-300">
        <div class="mb-1 text-xs font-bold uppercase tracking-wider text-emerald-800 dark:text-emerald-300">
          背景故事 · 收起手臂的魔法與克卜勒第二定律
        </div>
        花式滑冰選手收起手臂時轉動慣量 I 變小，角動量 <strong>L = Iω</strong> 維持不變使轉速 ω 瞬間飆升；更令人驚奇的是，選手克服離心趨勢做的肌肉內功，讓<strong>轉動動能 KE_R = L²/(2I) 不但沒守恆反而暴增！</strong>同樣的原理也主導著衛星在近地點飛快掠過地球的軌跡。
      </div>

      <div class="grid grid-cols-1 gap-4 lg:grid-cols-2">
        <div class="min-w-0 rounded-xl border border-slate-200 p-4 dark:border-slate-800 space-y-3">
          <div class="text-sm font-bold text-slate-900 dark:text-slate-100">
            一、滑冰選手收手（初值 I₀ = 4.0，ω₀ = 2.0，L = 8.0）
          </div>
          <div class="space-y-1">
            <div class="flex justify-between text-xs font-semibold">
              <span>收手後轉動慣量 I_f</span>
              <span class="font-mono text-indigo-700 dark:text-indigo-300">{{ iFinal.toFixed(1) }} kg·m²</span>
            </div>
            <input v-model.number="iFinal" type="range" min="1" max="4" step="0.2" class="phys-slider" @input="mark">
          </div>
          <div class="grid grid-cols-2 gap-3 text-xs">
            <div class="rounded-xl bg-indigo-50/60 border border-indigo-200 p-3 dark:bg-indigo-950/35 dark:border-indigo-900">
              <div class="text-indigo-700 dark:text-indigo-300">角速度 ω_f</div>
              <div class="font-mono text-lg font-bold">{{ spin.omegaFinal.toFixed(1) }} rad/s</div>
            </div>
            <div class="rounded-xl bg-amber-50/60 border border-amber-200 p-3 dark:bg-amber-950/30 dark:border-amber-900">
              <div class="text-amber-700 dark:text-amber-300">轉動動能 KE_R（初 8.0 J）</div>
              <div class="font-mono text-lg font-bold">{{ spin.keFinal.toFixed(1) }} J</div>
            </div>
          </div>
          <p class="text-xs text-slate-600 dark:text-slate-400">
            總角動量 L = <strong class="font-mono">{{ spin.L.toFixed(1) }} kg·m²/s</strong>（恆定不變），肌肉做正功 <strong class="font-mono">+{{ (spin.keFinal - spin.ke0).toFixed(1) }} J</strong>。
          </p>
        </div>

        <div class="min-w-0 rounded-xl border border-slate-200 p-4 dark:border-slate-800 space-y-3">
          <div class="text-sm font-bold text-slate-900 dark:text-slate-100">
            二、橢圓軌道衛星（r·v 乘積恆定）
          </div>
          <div class="space-y-1">
            <div class="flex justify-between text-xs font-semibold">
              <span>軌道角度（0° 近地點 ↔ 180° 遠地點）</span>
              <span class="font-mono text-emerald-700 dark:text-emerald-300">{{ orbitAngleDeg }}°</span>
            </div>
            <input v-model.number="orbitAngleDeg" type="range" min="0" max="180" step="5" class="phys-slider-emerald" @input="mark">
          </div>
          <div class="grid grid-cols-2 gap-3 text-xs">
            <div class="rounded-xl bg-slate-50 border border-slate-200 p-3 dark:bg-slate-800/50 dark:border-slate-700">
              <div class="text-slate-500">距地心距離 r</div>
              <div class="font-mono text-base font-bold">{{ (satR / 1e6).toFixed(2) }} × 10⁶ m</div>
            </div>
            <div class="rounded-xl bg-emerald-50/60 border border-emerald-200 p-3 dark:bg-emerald-950/30 dark:border-emerald-900">
              <div class="text-emerald-700 dark:text-emerald-300">軌道速率 v</div>
              <div class="font-mono text-base font-bold">{{ satV.toFixed(0) }} m/s</div>
            </div>
          </div>
          <p class="text-xs text-slate-600 dark:text-slate-400">
            近地點 (8.37×10⁶ m) 速率 8450 m/s；遠地點 (25.1×10⁶ m) 降至 <strong>{{ vA.toFixed(0) }} m/s</strong>。
          </p>
        </div>
      </div>
    </section>
  </div>
</template>
