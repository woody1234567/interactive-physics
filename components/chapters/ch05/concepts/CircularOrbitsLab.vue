<script setup lang="ts">
import { circularOrbitMetrics, fmtCirc } from '~/utils/ch05Phys'

const emit = defineEmits<{ (e: 'complete'): void }>()

const altitudeKm = ref(598)
const sat = computed(() => circularOrbitMetrics(altitudeKm.value * 1000))

function setPreset(alt: number) {
  altitudeKm.value = alt
  emit('complete')
}

const rSvg = computed(() => {
  const norm = Math.min(1, altitudeKm.value / 36000)
  return 44 + norm * 48
})

function resetDefaults() {
  altitudeKm.value = 598
}
</script>

<template>
  <section class="rounded-2xl border border-slate-200 bg-white p-4 sm:p-6 shadow-sm dark:border-slate-800 dark:bg-slate-900 space-y-5">
    <div class="flex flex-col gap-3 sm:flex-row sm:items-center sm:justify-between">
      <div>
        <h2 class="text-lg sm:text-xl font-bold text-slate-900 dark:text-slate-100">
          人造衛星圓軌道速率 v 與週期 T（克卜勒第三定律）
        </h2>
        <p class="mt-0.5 text-xs sm:text-sm text-slate-600 dark:text-slate-400">
          從哈伯望遠鏡拉升到地球同步軌道，親眼驗證「越高的軌道飛越慢，但繞一圈越久」。
        </p>
      </div>
      <UButton icon="i-lucide-rotate-ccw" variant="soft" color="neutral" size="xs" class="self-start sm:self-auto shrink-0" @click="resetDefaults">
        重設預設值
      </UButton>
    </div>

    <div class="rounded-xl border-l-4 border-amber-400 bg-amber-50/60 p-4 text-xs sm:text-sm leading-relaxed text-slate-700 dark:bg-amber-950/30 dark:text-slate-300">
      <div class="mb-1 text-xs font-bold uppercase tracking-wider text-amber-800 dark:text-amber-300">
        背景故事 · 離地 35,900 km 的同步衛星為什麼看起來「停在天上不動」？
      </div>
      萬有引力提供衛星的向心力，推導得出 <strong>v = √(GM_E / r)</strong> 與 <strong>T = 2πr^(3/2)/√(GM_E)</strong>。當高度剛好在赤道上方約 <strong>35,870 km</strong> 時，週期剛好等於地球自轉一天的 24 小時，從地面仰望就像靜止的通訊中繼站！
    </div>

    <div class="flex flex-wrap gap-2">
      <UButton size="xs" color="neutral" variant="soft" @click="setPreset(598)">哈伯望遠鏡 (598 km)</UButton>
      <UButton size="xs" color="neutral" variant="soft" @click="setPreset(20200)">GPS 導航 (20,200 km)</UButton>
      <UButton size="xs" color="warning" variant="soft" @click="setPreset(35870)">地球同步軌道 (35,870 km)</UButton>
    </div>

    <div class="grid grid-cols-1 gap-5 lg:grid-cols-12">
      <div class="min-w-0 lg:col-span-7 rounded-xl border border-slate-200 bg-slate-50/50 p-3 sm:p-4 dark:border-slate-800 dark:bg-slate-800/40">
        <svg viewBox="0 0 380 220" class="h-auto w-full max-w-full select-none" role="img" aria-label="人造衛星圓形軌道示意圖">
          <circle cx="190" cy="110" :r="rSvg" fill="none" stroke="var(--phys-svg-amber-text)" stroke-width="2" stroke-dasharray="5 4" />
          <circle cx="190" cy="110" r="28" fill="var(--phys-svg-sky-text)" opacity="0.85" />
          <text x="190" y="114" text-anchor="middle" font-size="11" font-weight="700" fill="#ffffff">地球</text>
          <circle :cx="190 + rSvg" cy="110" r="7" fill="var(--phys-svg-amber-text)" stroke="var(--phys-svg-point-stroke)" stroke-width="2" />
          <text x="190" y="210" text-anchor="middle" font-size="10" fill="var(--phys-svg-muted)">軌道半徑 r = {{ fmtCirc(sat.orbitalRadius / 1e6, 2) }} × 10⁶ m（從地心起算！）</text>
        </svg>
      </div>

      <div class="min-w-0 lg:col-span-5 space-y-4">
        <label class="block space-y-1">
          <div class="flex justify-between text-xs"><span class="font-semibold text-amber-700 dark:text-amber-300">離地高度 H</span><span class="font-mono">{{ altitudeKm.toLocaleString() }} km</span></div>
          <USlider v-model="altitudeKm" :min="200" :max="40000" :step="100" color="warning" @update:model-value="emit('complete')" />
        </label>
        <div class="grid grid-cols-2 gap-3">
          <div class="rounded-xl border border-indigo-200 bg-indigo-50/70 p-3 dark:border-indigo-900/60 dark:bg-indigo-950/35">
            <div class="text-xs text-indigo-700 dark:text-indigo-300">軌道速率 v</div>
            <div class="mt-0.5 font-mono text-base font-bold text-indigo-900 dark:text-indigo-100">{{ fmtCirc(sat.speed / 1000, 2) }} km/s</div>
          </div>
          <div class="rounded-xl border border-amber-200 bg-amber-50/70 p-3 dark:border-amber-900/60 dark:bg-amber-950/30">
            <div class="text-xs text-amber-800 dark:text-amber-300">軌道週期 T</div>
            <div class="mt-0.5 font-mono text-base font-bold text-amber-900 dark:text-amber-100">{{ fmtCirc(sat.periodHours, 2) }} h</div>
          </div>
        </div>
        <UAlert
          v-if="Math.abs(sat.periodHours - 24) < 0.35"
          color="success"
          variant="subtle"
          title="達成地球同步軌道！"
          description="週期恰好約等於 24 小時，衛星與地球自轉保持同步。"
        />
      </div>
    </div>
  </section>
</template>
