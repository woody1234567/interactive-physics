<script setup lang="ts">
const emit = defineEmits<{ (e: 'complete'): void }>()

const capacitanceUf = ref(64)
const voltageV = ref(2500)
const dischargeMs = ref(2.0)

const chargeC = computed(() => capacitanceUf.value * 1e-6 * voltageV.value)
const energyJ = computed(() => 0.5 * capacitanceUf.value * 1e-6 * voltageV.value * voltageV.value)
const avgPowerW = computed(() => energyJ.value / (dischargeMs.value * 1e-3))

// q-V triangle area plot (normalized max V=3000, max C=100 uF)
const barW = computed(() => Math.min(310, (voltageV.value / 3000) * 310))
const barH = computed(() => Math.min(125, (chargeC.value / 0.3) * 125))

function resetDefaults() {
  capacitanceUf.value = 64
  voltageV.value = 2500
  dischargeMs.value = 2.0
}
</script>

<template>
  <div class="space-y-6">
    <section class="rounded-2xl border border-slate-200 bg-white p-4 sm:p-6 shadow-sm dark:border-slate-800 dark:bg-slate-900 space-y-5">
      <div class="flex flex-col gap-3 sm:flex-row sm:items-center sm:justify-between">
        <div>
          <h2 class="text-lg sm:text-xl font-bold text-slate-900 dark:text-slate-100">
            電容器儲能室：q–V 三角形面積與除顫器瞬時功率
          </h2>
          <p class="mt-0.5 text-xs sm:text-sm text-slate-600 dark:text-slate-400">
            調整電容 C 與充電電壓 V，觀察 U = ½qV = ½CV² 與毫秒級放電的驚人平均功率。
          </p>
        </div>
        <UButton icon="i-lucide-rotate-ccw" variant="soft" color="neutral" size="xs" class="self-start sm:self-auto shrink-0" @click="resetDefaults">
          重設預設值
        </UButton>
      </div>

      <div class="rounded-xl border-l-4 border-amber-400 bg-amber-50/60 dark:bg-amber-950/30 p-4 text-xs sm:text-sm leading-relaxed text-slate-700 dark:text-slate-300">
        <div class="text-xs font-bold uppercase tracking-wider text-amber-800 dark:text-amber-300 mb-1">
          背景故事 · 相機閃光燈與救命的除顫器
        </div>
        一般電池無法在千分之一秒內吐出數十千瓦的功率，但<strong>電容器</strong>可以慢慢充電蓄能、瞬間釋放！由於電壓從 0 線性升到 V，總儲能恰好等於 q–V 圖上的三角形面積：<strong>U = ½qV = ½CV²</strong>。
      </div>

      <div class="grid grid-cols-1 lg:grid-cols-12 gap-4 lg:gap-6 items-center">
        <div class="lg:col-span-7 min-w-0 rounded-xl border border-slate-200 dark:border-slate-800 bg-slate-50/50 dark:bg-slate-800/40 p-3 sm:p-4">
          <svg viewBox="0 0 420 190" class="w-full h-auto max-w-full select-none" aria-label="電容器 q-V 儲能三角形面積圖">
            <line x1="55" y1="22" x2="55" y2="155" stroke="var(--phys-svg-axis)" stroke-width="1.5" />
            <line x1="55" y1="155" x2="395" y2="155" stroke="var(--phys-svg-axis)" stroke-width="1.5" />
            <polygon
              :points="`55,155 ${(55 + barW).toFixed(1)},155 ${(55 + barW).toFixed(1)},${(155 - barH).toFixed(1)}`"
              fill="var(--phys-svg-area-amber)"
              stroke="var(--phys-svg-amber-text)"
              stroke-width="2"
            />
            <text :x="55 + barW * 0.62" :y="155 - barH * 0.35" text-anchor="middle" class="text-[12px] font-bold fill-amber-800 dark:fill-amber-200">
              U = {{ energyJ.toFixed(1) }} J
            </text>
            <text x="392" y="173" text-anchor="end" class="text-[11px] font-semibold fill-slate-600 dark:fill-slate-300">電壓 V（{{ voltageV }} V）</text>
            <text x="20" y="90" text-anchor="middle" transform="rotate(-90 20 90)" class="text-[11px] font-semibold fill-slate-600 dark:fill-slate-300">電荷 q</text>
          </svg>
        </div>

        <div class="lg:col-span-5 min-w-0 space-y-4">
          <div class="rounded-xl border border-slate-200 dark:border-slate-700 bg-white dark:bg-slate-900 p-4 space-y-3">
            <div>
              <div class="flex justify-between text-xs font-medium mb-1"><span>電容 C</span><span class="font-bold text-indigo-600">{{ capacitanceUf }} μF</span></div>
              <USlider v-model="capacitanceUf" :min="10" :max="100" :step="2" color="primary" @update:model-value="emit('complete')" />
            </div>
            <div>
              <div class="flex justify-between text-xs font-medium mb-1"><span>充電電壓 V</span><span class="font-bold text-amber-600">{{ voltageV }} V</span></div>
              <USlider v-model="voltageV" :min="200" :max="3000" :step="50" color="warning" @update:model-value="emit('complete')" />
            </div>
            <div>
              <div class="flex justify-between text-xs font-medium mb-1"><span>放電時間 Δt</span><span class="font-bold text-rose-600">{{ dischargeMs.toFixed(1) }} ms</span></div>
              <USlider v-model="dischargeMs" :min="0.5" :max="10.0" :step="0.5" color="error" @update:model-value="emit('complete')" />
            </div>
          </div>

          <div class="grid grid-cols-2 gap-3">
            <div class="rounded-xl border border-amber-200 dark:border-amber-800/70 bg-amber-50/70 dark:bg-amber-950/35 p-3">
              <div class="text-[11px] text-amber-800 dark:text-amber-300">儲存能量 ½CV²</div>
              <div class="text-xl font-extrabold text-amber-700 dark:text-amber-200">{{ energyJ.toFixed(1) }} J</div>
            </div>
            <div class="rounded-xl border border-rose-200 dark:border-rose-800/70 bg-rose-50/70 dark:bg-rose-950/35 p-3">
              <div class="text-[11px] text-rose-700 dark:text-rose-300">平均放電功率</div>
              <div class="text-xl font-extrabold text-rose-700 dark:text-rose-300">{{ (avgPowerW / 1000).toFixed(1) }} kW</div>
            </div>
          </div>
        </div>
      </div>
    </section>
  </div>
</template>
