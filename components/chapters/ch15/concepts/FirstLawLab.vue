<script setup lang="ts">
import { firstLawDeltaU } from '~/utils/ch15Phys'

const emit = defineEmits<{ (e: 'complete'): void }>()

const qJ = ref(1500)
const wJ = ref(2200)
const adiabaticWall = ref(false)

const effQ = computed(() => (adiabaticWall.value ? 0 : qJ.value))
const deltaU = computed(() => firstLawDeltaU(effQ.value, wJ.value))

function applyPreset(q: number, w: number, adiab = false) {
  adiabaticWall.value = adiab
  qJ.value = q
  wJ.value = w
  emit('complete')
}

function resetDefaults() {
  applyPreset(1500, 2200, false)
}
</script>

<template>
  <section class="rounded-2xl border border-slate-200 bg-white p-4 sm:p-6 shadow-sm dark:border-slate-800 dark:bg-slate-900 space-y-5">
    <div class="flex flex-col gap-3 sm:flex-row sm:items-center sm:justify-between">
      <div>
        <h2 class="text-lg sm:text-xl font-bold text-slate-900 dark:text-slate-100">
          熱力學第一定律能量記帳盒：ΔU = Q − W
        </h2>
        <p class="mt-0.5 text-xs sm:text-sm text-slate-600 dark:text-slate-400">
          調整吸／放熱 Q、對外／外界作功 W 與透熱／絕熱壁，掌握正負號約定與能量守恆。
        </p>
      </div>
      <div class="flex flex-wrap gap-2 self-start sm:self-auto shrink-0">
        <UButton size="xs" :color="adiabaticWall ? 'warning' : 'neutral'" :variant="adiabaticWall ? 'solid' : 'outline'" @click="adiabaticWall = !adiabaticWall; emit('complete')">
          {{ adiabaticWall ? '邊界：絕熱壁 (Q=0)' : '邊界：透熱壁' }}
        </UButton>
        <UButton icon="i-lucide-rotate-ccw" variant="soft" color="neutral" size="xs" @click="resetDefaults">
          重設預設值
        </UButton>
      </div>
    </div>

    <div class="rounded-xl border-l-4 border-indigo-400 bg-indigo-50/60 p-4 text-xs sm:text-sm leading-relaxed text-slate-700 dark:bg-indigo-950/35 dark:text-slate-300">
      <div class="mb-1 text-xs font-bold uppercase tracking-wider text-indigo-800 dark:text-indigo-300">
        背景故事 · 就像記銀行帳本，內能改變只看「進帳 Q」減「花掉 W」
      </div>
      系統吸熱（Q &gt; 0）就像存錢，放熱（Q &lt; 0）是提款；系統膨脹對外作功（W &gt; 0）是消費，外界壓縮系統（W &lt; 0）則是外界幫你存錢！而且內能 <strong>U 是狀態函數</strong>，不管中間走哪一條路，只要起終點相同，ΔU 永遠相等。
    </div>

    <div class="flex flex-wrap gap-2">
      <UButton size="xs" color="neutral" variant="soft" @click="applyPreset(1500, 2200, false)">吸熱 1500 / 膨脹作功 2200</UButton>
      <UButton size="xs" color="neutral" variant="soft" @click="applyPreset(1500, -2200, false)">吸熱 1500 / 被壓縮 2200</UButton>
      <UButton size="xs" color="neutral" variant="soft" @click="applyPreset(0, -1500, true)">絕熱壓縮 (Q=0, W&lt;0)</UButton>
    </div>

    <div class="grid grid-cols-1 gap-5 lg:grid-cols-12">
      <div class="min-w-0 lg:col-span-6 space-y-4">
        <label class="block space-y-1">
          <div class="flex justify-between text-xs sm:text-sm">
            <span class="font-semibold text-rose-700 dark:text-rose-300">熱量 Q（正：吸熱 / 負：放熱）</span>
            <span class="font-mono">{{ effQ >= 0 ? '+' : '' }}{{ effQ }} J</span>
          </div>
          <USlider v-model="qJ" :min="-3000" :max="3000" :step="100" :disabled="adiabaticWall" color="error" @update:model-value="emit('complete')" />
        </label>
        <label class="block space-y-1">
          <div class="flex justify-between text-xs sm:text-sm">
            <span class="font-semibold text-amber-700 dark:text-amber-300">作功 W（正：對外 / 負：外界壓縮）</span>
            <span class="font-mono">{{ wJ >= 0 ? '+' : '' }}{{ wJ }} J</span>
          </div>
          <USlider v-model="wJ" :min="-3000" :max="3000" :step="100" color="warning" @update:model-value="emit('complete')" />
        </label>
      </div>

      <div class="min-w-0 lg:col-span-6 grid grid-cols-1 sm:grid-cols-3 gap-3 items-center">
        <div class="rounded-xl bg-rose-50/70 p-3.5 border border-rose-200 text-center dark:bg-rose-950/30 dark:border-rose-800/50">
          <div class="text-xs text-rose-700 dark:text-rose-300">Q</div>
          <div class="mt-1 text-lg font-extrabold font-mono">{{ effQ >= 0 ? '+' : '' }}{{ effQ }} J</div>
        </div>
        <div class="rounded-xl bg-amber-50/70 p-3.5 border border-amber-200 text-center dark:bg-amber-950/30 dark:border-amber-800/50">
          <div class="text-xs text-amber-800 dark:text-amber-300">− W</div>
          <div class="mt-1 text-lg font-extrabold font-mono">{{ -wJ >= 0 ? '+' : '' }}{{ -wJ }} J</div>
        </div>
        <div class="rounded-xl bg-indigo-50/70 p-3.5 border border-indigo-200 text-center dark:bg-indigo-950/30 dark:border-indigo-800/50">
          <div class="text-xs text-indigo-700 dark:text-indigo-300">ΔU = Q − W</div>
          <div class="mt-1 text-lg font-extrabold font-mono" :class="deltaU >= 0 ? 'text-emerald-600 dark:text-emerald-400' : 'text-rose-600 dark:text-rose-400'">
            {{ deltaU >= 0 ? '+' : '' }}{{ deltaU }} J
          </div>
        </div>
      </div>
    </div>
  </section>
</template>
