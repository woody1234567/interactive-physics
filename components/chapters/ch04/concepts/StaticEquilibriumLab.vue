<script setup lang="ts">
import { fmtForce, symmetricHangingTensions } from '~/utils/ch04Phys'

const emit = defineEmits<{ (e: 'complete'): void }>()

const weight = ref(1000)
const angleDeg = ref(30)

const sol = computed(() => symmetricHangingTensions(weight.value, angleDeg.value))

const midX = 210
const midY = 112
const dx = 135
const dy = computed(() => dx * Math.tan((angleDeg.value * Math.PI) / 180))
const anchorY = computed(() => Math.max(24, midY - Math.min(82, dy.value)))

function resetDefaults() {
  weight.value = 1000
  angleDeg.value = 30
}
</script>

<template>
  <section class="rounded-2xl border border-slate-200 bg-white p-4 sm:p-6 shadow-sm dark:border-slate-800 dark:bg-slate-900 space-y-5">
    <div class="flex flex-col gap-3 sm:flex-row sm:items-center sm:justify-between">
      <div>
        <h2 class="text-lg sm:text-xl font-bold text-slate-900 dark:text-slate-100">
          靜力平衡：對稱雙繩吊重與水平拉繩極限
        </h2>
        <p class="mt-0.5 text-xs sm:text-sm text-slate-600 dark:text-slate-400">
          調小吊繩與水平線的夾角 θ，驗證為何越想拉平繩子，繩張力 T = W/(2sinθ) 越會飆升！
        </p>
      </div>
      <UButton icon="i-lucide-rotate-ccw" variant="soft" color="neutral" size="xs" class="self-start sm:self-auto shrink-0" @click="resetDefaults">
        重設預設值
      </UButton>
    </div>

    <div class="rounded-xl border-l-4 border-emerald-400 bg-emerald-50/60 p-4 text-xs sm:text-sm leading-relaxed text-slate-700 dark:bg-emerald-950/30 dark:text-slate-300">
      <div class="mb-1 text-xs font-bold uppercase tracking-wider text-emerald-800 dark:text-emerald-300">
        背景故事 · 為什麼曬衣繩掛了衣服後，永遠拉不到「完全筆直水平」？
      </div>
      吊掛重物靜止平衡時，兩側水平分力互相抵消（ΣFₓ = 0），兩側垂直分力共同托住重量（<strong>2T sinθ = W</strong>）。當角度 θ 逼近 0° 時，sinθ 趨近於 0，張力 T 必須暴衝到無限大——因此世界上沒有任何繩子能掛重物還保持完全水平！
    </div>

    <div class="grid grid-cols-1 gap-5 lg:grid-cols-12">
      <div class="min-w-0 lg:col-span-7 rounded-xl border border-slate-200 bg-slate-50/50 p-3 sm:p-4 dark:border-slate-800 dark:bg-slate-800/40">
        <svg viewBox="0 0 420 205" class="h-auto w-full max-w-full select-none" role="img" aria-label="對稱雙繩吊重平衡自由體圖">
          <defs>
            <marker id="ch04-c9-w" viewBox="0 0 10 10" refX="8" refY="5" markerWidth="6" markerHeight="6" orient="auto">
              <path d="M 0 1 L 10 5 L 0 9 z" fill="var(--phys-svg-rose-text)" />
            </marker>
          </defs>
          <!-- Horizontal reference -->
          <line x1="65" :y1="midY" x2="355" :y2="midY" stroke="var(--phys-svg-grid)" stroke-dasharray="4 3" stroke-width="1.2" />
          <!-- Cables -->
          <line :x1="midX - dx" :y1="anchorY" :x2="midX" :y2="midY" stroke="var(--phys-svg-emerald-text)" stroke-width="3.5" />
          <line :x1="midX + dx" :y1="anchorY" :x2="midX" :y2="midY" stroke="var(--phys-svg-emerald-text)" stroke-width="3.5" />
          <!-- Weight -->
          <line :x1="midX" :y1="midY" :x2="midX" y2="176" stroke="var(--phys-svg-rose-text)" stroke-width="3.5" marker-end="url(#ch04-c9-w)" />
          <circle :cx="midX" :cy="midY" r="7" fill="var(--phys-svg-indigo-text)" stroke="var(--phys-svg-point-stroke)" stroke-width="2" />

          <text :x="midX - 68" :y="(midY + anchorY) / 2 - 8" text-anchor="middle" font-size="11" font-weight="700" fill="var(--phys-svg-emerald-text)">T = {{ fmtForce(sol.tension, 0) }} N</text>
          <text :x="midX + 68" :y="(midY + anchorY) / 2 - 8" text-anchor="middle" font-size="11" font-weight="700" fill="var(--phys-svg-emerald-text)">T = {{ fmtForce(sol.tension, 0) }} N</text>
          <text :x="midX + 12" y="166" font-size="11" font-weight="700" fill="var(--phys-svg-rose-text)">W = {{ weight }} N</text>
          <text :x="midX" y="196" text-anchor="middle" font-size="10" fill="var(--phys-svg-muted)">ΣFₓ = 0 ｜ ΣFᵧ = 2T sin({{ angleDeg }}°) − {{ weight }} = 0</text>
        </svg>
      </div>

      <div class="min-w-0 lg:col-span-5 space-y-4">
        <label class="block space-y-1">
          <div class="flex justify-between text-xs"><span class="font-semibold text-emerald-700 dark:text-emerald-300">繩與水平夾角 θ</span><span class="font-mono">{{ angleDeg }}°</span></div>
          <USlider v-model="angleDeg" :min="5" :max="80" :step="1" color="success" @update:model-value="emit('complete')" />
        </label>
        <label class="block space-y-1">
          <div class="flex justify-between text-xs"><span class="font-semibold text-rose-700 dark:text-rose-300">懸掛物重量 W</span><span class="font-mono">{{ weight }} N</span></div>
          <USlider v-model="weight" :min="200" :max="3200" :step="50" color="error" @update:model-value="emit('complete')" />
        </label>

        <div class="grid grid-cols-2 gap-3">
          <div class="rounded-xl border border-emerald-200 bg-emerald-50/70 p-3 dark:border-emerald-900/60 dark:bg-emerald-950/30">
            <div class="text-xs text-emerald-700 dark:text-emerald-300">單繩張力 T</div>
            <div class="mt-0.5 font-mono text-base font-bold text-emerald-900 dark:text-emerald-100">{{ fmtForce(sol.tension, 0) }} N</div>
          </div>
          <div class="rounded-xl border border-indigo-200 bg-indigo-50/70 p-3 dark:border-indigo-900/60 dark:bg-indigo-950/35">
            <div class="text-xs text-indigo-700 dark:text-indigo-300">張力 / 重量比</div>
            <div class="mt-0.5 font-mono text-base font-bold text-indigo-900 dark:text-indigo-100">{{ fmtForce(sol.tension / weight, 2) }}×</div>
          </div>
        </div>

        <UAlert
          v-if="angleDeg <= 12"
          color="warning"
          variant="subtle"
          icon="i-lucide-alert-triangle"
          title="角度過平，張力急劇飆升！"
          :description="`每條繩索承擔了重物 ${fmtForce(sol.tension / weight, 1)} 倍的驚人拉力！`"
        />
      </div>
    </div>
  </section>
</template>
