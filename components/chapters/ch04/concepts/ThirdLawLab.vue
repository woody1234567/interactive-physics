<script setup lang="ts">
import { fmtForce, mutualPushAccelerations } from '~/utils/ch04Phys'

const emit = defineEmits<{ (e: 'complete'): void }>()

const pushForce = ref(36)
const mAstro = ref(92)
const mShip = ref(11000)

const acc = computed(() => mutualPushAccelerations(pushForce.value, mAstro.value, mShip.value))

function applyPreset(f: number, m1: number, m2: number) {
  pushForce.value = f
  mAstro.value = m1
  mShip.value = m2
  emit('complete')
}
function resetDefaults() {
  applyPreset(36, 92, 11000)
}
</script>

<template>
  <section class="rounded-2xl border border-slate-200 bg-white p-4 sm:p-6 shadow-sm dark:border-slate-800 dark:bg-slate-900 space-y-5">
    <div class="flex flex-col gap-3 sm:flex-row sm:items-center sm:justify-between">
      <div>
        <h2 class="text-lg sm:text-xl font-bold text-slate-900 dark:text-slate-100">
          牛頓第三定律：等大反向、不同加速度
        </h2>
        <p class="mt-0.5 text-xs sm:text-sm text-slate-600 dark:text-slate-400">
          調整推力與兩物體質量，觀察作用力與反作用力永遠等大，但小質量一方獲得更大加速度！
        </p>
      </div>
      <UButton icon="i-lucide-rotate-ccw" variant="soft" color="neutral" size="xs" class="self-start sm:self-auto shrink-0" @click="resetDefaults">
        重設預設值
      </UButton>
    </div>

    <div class="rounded-xl border-l-4 border-indigo-400 bg-indigo-50/60 p-4 text-xs sm:text-sm leading-relaxed text-slate-700 dark:bg-indigo-950/35 dark:text-slate-300">
      <div class="mb-1 text-xs font-bold uppercase tracking-wider text-indigo-800 dark:text-indigo-300">
        背景故事 · 太空人推太空船，為何幾乎只有自己飛走？
      </div>
      當 92 kg 的太空人用 36 N 推開 11,000 kg 的太空船，太空船也同時用<strong>完全一樣大的 36 N</strong> 把他往反方向推開！受力完全相等，但這兩個力分別作用在「不同物體」上，質量差了一百多倍，加速效果自然天差地遠。
    </div>

    <div class="flex flex-wrap gap-2">
      <UButton size="xs" color="neutral" variant="soft" @click="applyPreset(36, 92, 11000)">太空人推太空船</UButton>
      <UButton size="xs" color="neutral" variant="soft" @click="applyPreset(80, 25, 75)">冰上父女互推</UButton>
      <UButton size="xs" color="neutral" variant="soft" @click="applyPreset(100, 60, 60)">等質量互推</UButton>
    </div>

    <div class="grid grid-cols-1 gap-5 lg:grid-cols-12">
      <div class="min-w-0 lg:col-span-7 rounded-xl border border-slate-200 bg-slate-50/50 p-3 sm:p-4 dark:border-slate-800 dark:bg-slate-800/40">
        <svg viewBox="0 0 420 175" class="h-auto w-full max-w-full select-none" role="img" aria-label="牛頓第三定律作用力與反作用力對照圖">
          <defs>
            <marker id="ch04-c4-l" viewBox="0 0 10 10" refX="8" refY="5" markerWidth="6" markerHeight="6" orient="auto">
              <path d="M 0 1 L 10 5 L 0 9 z" fill="var(--phys-svg-rose-text)" />
            </marker>
            <marker id="ch04-c4-r" viewBox="0 0 10 10" refX="8" refY="5" markerWidth="6" markerHeight="6" orient="auto">
              <path d="M 0 1 L 10 5 L 0 9 z" fill="var(--phys-svg-emerald-text)" />
            </marker>
          </defs>

          <!-- Object 1 (Astronaut) -->
          <rect x="75" y="66" width="54" height="44" rx="10" fill="var(--phys-svg-area-rose)" stroke="var(--phys-svg-rose-text)" stroke-width="2" />
          <text x="102" y="88" text-anchor="middle" font-size="11" font-weight="700" fill="var(--phys-svg-rose-text)">m₁</text>
          <text x="102" y="103" text-anchor="middle" font-size="10" fill="var(--phys-svg-text)">{{ mAstro }} kg</text>

          <!-- Object 2 (Spacecraft) -->
          <rect x="270" y="54" width="90" height="68" rx="12" fill="var(--phys-svg-area-emerald)" stroke="var(--phys-svg-emerald-text)" stroke-width="2" />
          <text x="315" y="86" text-anchor="middle" font-size="11" font-weight="700" fill="var(--phys-svg-emerald-text)">m₂</text>
          <text x="315" y="102" text-anchor="middle" font-size="10" fill="var(--phys-svg-text)">{{ mShip }} kg</text>

          <!-- Equal & opposite force arrows -->
          <line x1="192" y1="88" :x2="192 - Math.min(60, 20 + pushForce * 0.35)" y2="88" stroke="var(--phys-svg-rose-text)" stroke-width="3.5" marker-end="url(#ch04-c4-l)" />
          <line x1="208" y1="88" :x2="208 + Math.min(60, 20 + pushForce * 0.35)" y2="88" stroke="var(--phys-svg-emerald-text)" stroke-width="3.5" marker-end="url(#ch04-c4-r)" />
          <text x="155" y="42" text-anchor="middle" font-size="11" font-weight="700" fill="var(--phys-svg-rose-text)">−F = −{{ pushForce }} N</text>
          <text x="265" y="42" text-anchor="middle" font-size="11" font-weight="700" fill="var(--phys-svg-emerald-text)">+F = +{{ pushForce }} N</text>

          <text x="210" y="156" text-anchor="middle" font-size="11" font-weight="700" fill="var(--phys-svg-text)">
            |a₁ / a₂| = m₂ / m₁ = {{ fmtForce(mShip / mAstro, 1) }} 倍
          </text>
        </svg>
      </div>

      <div class="min-w-0 lg:col-span-5 space-y-3">
        <label class="block space-y-1">
          <div class="flex justify-between text-xs"><span class="font-semibold text-indigo-700 dark:text-indigo-300">互推力大小 F</span><span class="font-mono">{{ pushForce }} N</span></div>
          <USlider v-model="pushForce" :min="10" :max="150" :step="2" color="primary" @update:model-value="emit('complete')" />
        </label>
        <label class="block space-y-1">
          <div class="flex justify-between text-xs"><span class="font-semibold text-rose-700 dark:text-rose-300">物體 1 質量 m₁</span><span class="font-mono">{{ mAstro }} kg</span></div>
          <USlider v-model="mAstro" :min="20" :max="200" :step="2" color="error" @update:model-value="emit('complete')" />
        </label>
        <label class="block space-y-1">
          <div class="flex justify-between text-xs"><span class="font-semibold text-emerald-700 dark:text-emerald-300">物體 2 質量 m₂</span><span class="font-mono">{{ mShip }} kg</span></div>
          <USlider v-model="mShip" :min="50" :max="12000" :step="50" color="success" @update:model-value="emit('complete')" />
        </label>

        <div class="grid grid-cols-2 gap-3 pt-1">
          <div class="rounded-xl border border-rose-200 bg-rose-50/70 p-3 dark:border-rose-900/60 dark:bg-rose-950/30">
            <div class="text-xs text-rose-700 dark:text-rose-300">a₁ = −F / m₁</div>
            <div class="mt-0.5 font-mono text-base font-bold text-rose-900 dark:text-rose-100">{{ fmtForce(acc.a1, 3) }} m/s²</div>
          </div>
          <div class="rounded-xl border border-emerald-200 bg-emerald-50/70 p-3 dark:border-emerald-900/60 dark:bg-emerald-950/30">
            <div class="text-xs text-emerald-700 dark:text-emerald-300">a₂ = +F / m₂</div>
            <div class="mt-0.5 font-mono text-base font-bold text-emerald-900 dark:text-emerald-100">{{ fmtForce(acc.a2, 4) }} m/s²</div>
          </div>
        </div>
      </div>
    </div>
  </section>
</template>
