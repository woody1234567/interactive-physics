<script setup lang="ts">
import { elevatorApparentWeight, fmtForce } from '~/utils/ch04Phys'

const emit = defineEmits<{ (e: 'complete'): void }>()

const mass = ref(71.43) // ~700 N true weight
const accelUp = ref(0)

const res = computed(() => elevatorApparentWeight(mass.value, accelUp.value))

function applyPreset(a: number) {
  accelUp.value = a
  emit('complete')
}

function resetDefaults() {
  mass.value = 71.43
  accelUp.value = 0
}
</script>

<template>
  <section class="rounded-2xl border border-slate-200 bg-white p-4 sm:p-6 shadow-sm dark:border-slate-800 dark:bg-slate-900 space-y-5">
    <div class="flex flex-col gap-3 sm:flex-row sm:items-center sm:justify-between">
      <div>
        <h2 class="text-lg sm:text-xl font-bold text-slate-900 dark:text-slate-100">
          正向力與電梯體重計「視重」變化
        </h2>
        <p class="mt-0.5 text-xs sm:text-sm text-slate-600 dark:text-slate-400">
          切換電梯加速啟動、等速、減速與自由落體，觀察正向力 F_N = mg + ma 如何改變磅秤讀數。
        </p>
      </div>
      <UButton icon="i-lucide-rotate-ccw" variant="soft" color="neutral" size="xs" class="self-start sm:self-auto shrink-0" @click="resetDefaults">
        重設預設值
      </UButton>
    </div>

    <div class="rounded-xl border-l-4 border-amber-400 bg-amber-50/60 p-4 text-xs sm:text-sm leading-relaxed text-slate-700 dark:bg-amber-950/30 dark:text-slate-300">
      <div class="mb-1 text-xs font-bold uppercase tracking-wider text-amber-800 dark:text-amber-300">
        背景故事 · 站在電梯的體重計上，為什麼起步瞬間會突然變重？
      </div>
      體重計真正測量的不是你的重力，而是「腳壓磅秤的正向力 F_N（視重）」。當電梯向上加速時，地板必須額外施力幫你加速，所以讀數變大（<strong>F_N = mg + ma</strong>）；若鋼纜斷裂一起自由落體（a = −g），讀數就會歸零！
    </div>

    <div class="flex flex-wrap gap-2">
      <UButton size="xs" color="neutral" variant="soft" @click="applyPreset(0)">靜止 / 等速 (a = 0)</UButton>
      <UButton size="xs" color="warning" variant="soft" @click="applyPreset(4.2)">向上急加速 (+4.2 m/s²)</UButton>
      <UButton size="xs" color="primary" variant="soft" @click="applyPreset(-4.2)">向下急加速 (−4.2 m/s²)</UButton>
      <UButton size="xs" color="error" variant="soft" @click="applyPreset(-9.8)">自由落體（失重！）</UButton>
    </div>

    <div class="grid grid-cols-1 gap-5 lg:grid-cols-12">
      <div class="min-w-0 lg:col-span-7 rounded-xl border border-slate-200 bg-slate-50/50 p-3 sm:p-4 dark:border-slate-800 dark:bg-slate-800/40">
        <svg viewBox="0 0 420 205" class="h-auto w-full max-w-full select-none" role="img" aria-label="電梯內正向力與視重對照圖">
          <defs>
            <marker id="ch04-c6-fn" viewBox="0 0 10 10" refX="8" refY="5" markerWidth="6" markerHeight="6" orient="auto">
              <path d="M 0 1 L 10 5 L 0 9 z" fill="var(--phys-svg-emerald-text)" />
            </marker>
            <marker id="ch04-c6-w" viewBox="0 0 10 10" refX="8" refY="5" markerWidth="6" markerHeight="6" orient="auto">
              <path d="M 0 1 L 10 5 L 0 9 z" fill="var(--phys-svg-rose-text)" />
            </marker>
          </defs>

          <!-- Elevator cabin -->
          <rect x="70" y="24" width="150" height="156" rx="10" fill="none" stroke="var(--phys-svg-axis)" stroke-width="2.5" />
          <!-- Scale platform -->
          <rect x="108" y="152" width="74" height="14" rx="3" fill="var(--phys-svg-area-indigo)" stroke="var(--phys-svg-indigo-text)" stroke-width="1.5" />
          <!-- Person -->
          <circle cx="145" cy="96" r="14" fill="var(--phys-svg-indigo-text)" opacity="0.85" />
          <rect x="131" y="112" width="28" height="38" rx="6" fill="var(--phys-svg-indigo-text)" opacity="0.85" />

          <!-- Weight vector (down) -->
          <line x1="120" y1="115" x2="120" y2="162" stroke="var(--phys-svg-rose-text)" stroke-width="3" marker-end="url(#ch04-c6-w)" />
          <text x="112" y="144" text-anchor="end" font-size="10" font-weight="700" fill="var(--phys-svg-rose-text)">mg</text>

          <!-- Normal force vector (up) -->
          <line
            v-if="res.apparentWeight > 5"
            x1="170"
            y1="150"
            x2="170"
            :y2="150 - Math.min(92, (res.apparentWeight / 1400) * 92)"
            stroke="var(--phys-svg-emerald-text)"
            stroke-width="3.5"
            marker-end="url(#ch04-c6-fn)"
          />
          <text x="178" y="112" font-size="10" font-weight="700" fill="var(--phys-svg-emerald-text)">F_N</text>

          <!-- Scale Dial Box -->
          <rect x="255" y="48" width="135" height="106" rx="14" fill="var(--phys-svg-surface)" stroke="var(--phys-svg-axis)" stroke-width="2" />
          <text x="322" y="74" text-anchor="middle" font-size="11" fill="var(--phys-svg-muted)">體重計讀數（視重）</text>
          <text
            x="322"
            y="112"
            text-anchor="middle"
            font-size="24"
            font-weight="800"
            :fill="res.apparentWeight < 1 ? 'var(--phys-svg-rose-text)' : 'var(--phys-svg-emerald-text)'"
          >
            {{ fmtForce(res.apparentWeight, 0) }} N
          </text>
          <text x="322" y="138" text-anchor="middle" font-size="10" fill="var(--phys-svg-muted)">
            實重 {{ fmtForce(res.trueWeight, 0) }} N（{{ fmtForce(res.ratio * 100, 0) }}%）
          </text>
        </svg>
      </div>

      <div class="min-w-0 lg:col-span-5 space-y-4">
        <label class="block space-y-1.5">
          <div class="flex justify-between text-xs sm:text-sm">
            <span class="font-semibold text-indigo-700 dark:text-indigo-300">電梯加速度 a（向上為正）</span>
            <span class="font-mono">{{ accelUp >= 0 ? '+' : '' }}{{ fmtForce(accelUp, 1) }} m/s²</span>
          </div>
          <USlider v-model="accelUp" :min="-9.8" :max="9.8" :step="0.2" color="primary" @update:model-value="emit('complete')" />
        </label>

        <UAlert
          :color="res.apparentWeight <= 1 ? 'error' : accelUp > 0.1 ? 'warning' : accelUp < -0.1 ? 'primary' : 'success'"
          variant="subtle"
          :title="res.feelingZh"
          :description="`F_N = mg + ma = ${fmtForce(res.trueWeight, 0)} + (${fmtForce(mass * accelUp, 0)}) = ${fmtForce(res.apparentWeight, 0)} N。`"
        />
      </div>
    </div>
  </section>
</template>
