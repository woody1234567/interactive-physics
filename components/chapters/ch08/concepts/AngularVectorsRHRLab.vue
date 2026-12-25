<script setup lang="ts">
const emit = defineEmits<{ (e: 'complete'): void }>()

const spinDir = ref<'ccw' | 'cw'>('ccw')
const accelState = ref<'speeding' | 'constant' | 'slowing'>('speeding')

const omegaOutOfPage = computed(() => spinDir.value === 'ccw')
const alphaOutOfPage = computed(() => {
  if (accelState.value === 'constant') return null
  if (accelState.value === 'speeding') return omegaOutOfPage.value
  return !omegaOutOfPage.value
})

function mark() {
  emit('complete')
}

function resetDefaults() {
  spinDir.value = 'ccw'
  accelState.value = 'speeding'
}
</script>

<template>
  <div class="space-y-6">
    <section class="rounded-2xl border border-slate-200 bg-white p-4 sm:p-6 shadow-sm dark:border-slate-800 dark:bg-slate-900 space-y-5">
      <div class="flex flex-col gap-3 sm:flex-row sm:items-center sm:justify-between">
        <div>
          <h2 class="text-lg sm:text-xl font-bold text-slate-900 dark:text-slate-100">
            角向量與右手定則（Right-Hand Rule）
          </h2>
          <p class="mt-0.5 text-xs sm:text-sm text-slate-600 dark:text-slate-400">
            切換旋轉方向與加速／減速狀態，動態檢視沿轉軸指向的 ω⃗ 與 α⃗ 方向。
          </p>
        </div>
        <UButton icon="i-lucide-rotate-ccw" variant="soft" color="neutral" size="xs" class="self-start sm:self-auto shrink-0" @click="resetDefaults">
          重設預設值
        </UButton>
      </div>

      <div class="rounded-xl border-l-4 border-indigo-400 bg-indigo-50/60 p-4 text-xs sm:text-sm leading-relaxed text-slate-700 dark:bg-indigo-950/35 dark:text-slate-300">
        <div class="mb-1 text-xs font-bold uppercase tracking-wider text-indigo-800 dark:text-indigo-300">
          背景故事 · 沒有質點沿著轉軸動，為什麼 ω⃗ 卻指向轉軸？
        </div>
        為了完整描述旋轉軸的空間朝向與順／逆時針，物理學家用<strong>右手定則</strong>定義角向量：右手四指順著物體轉動方向彎曲，大拇指所指的轉軸方向就是 <strong>ω⃗</strong>！加速時 α⃗ 與 ω⃗ 同向，減速時則反向。
      </div>

      <div class="flex flex-wrap gap-2">
        <UButton size="xs" :color="spinDir === 'ccw' ? 'primary' : 'neutral'" :variant="spinDir === 'ccw' ? 'solid' : 'outline'" @click="spinDir = 'ccw'; mark()">
          逆時針旋轉 (CCW)
        </UButton>
        <UButton size="xs" :color="spinDir === 'cw' ? 'primary' : 'neutral'" :variant="spinDir === 'cw' ? 'solid' : 'outline'" @click="spinDir = 'cw'; mark()">
          順時針旋轉 (CW)
        </UButton>
        <UButton size="xs" :color="accelState === 'speeding' ? 'success' : 'neutral'" variant="soft" @click="accelState = 'speeding'; mark()">
          加速中
        </UButton>
        <UButton size="xs" :color="accelState === 'constant' ? 'primary' : 'neutral'" variant="soft" @click="accelState = 'constant'; mark()">
          等速旋轉
        </UButton>
        <UButton size="xs" :color="accelState === 'slowing' ? 'warning' : 'neutral'" variant="soft" @click="accelState = 'slowing'; mark()">
          減速煞停
        </UButton>
      </div>

      <div class="grid grid-cols-1 gap-4 lg:grid-cols-2 items-center">
        <div class="rounded-xl border border-slate-200 bg-slate-50/50 p-4 dark:border-slate-800 dark:bg-slate-800/40">
          <svg viewBox="0 0 320 210" class="w-full h-auto max-w-full select-none">
            <defs>
              <marker id="ch08-rhr-w" viewBox="0 0 10 10" refX="8" refY="5" markerWidth="6" markerHeight="6" orient="auto-start-reverse"><path d="M 0 1 L 10 5 L 0 9 z" fill="#4f46e5" /></marker>
              <marker id="ch08-rhr-a" viewBox="0 0 10 10" refX="8" refY="5" markerWidth="6" markerHeight="6" orient="auto-start-reverse"><path d="M 0 1 L 10 5 L 0 9 z" fill="#d97706" /></marker>
            </defs>
            <!-- Tilted ellipse disk -->
            <ellipse cx="160" cy="115" rx="95" ry="34" fill="var(--phys-svg-area-indigo)" stroke="#4f46e5" stroke-width="2.5" />
            <!-- ω vector along vertical axis -->
            <line
              x1="150"
              y1="115"
              x2="150"
              :y2="omegaOutOfPage ? 25 : 195"
              stroke="#4f46e5"
              stroke-width="4"
              marker-end="url(#ch08-rhr-w)"
            />
            <text x="138" :y="omegaOutOfPage ? 42 : 185" text-anchor="end" font-size="13" font-weight="700" fill="var(--phys-svg-indigo-text)">
              ω⃗ ({{ omegaOutOfPage ? '↑ ⊙' : '↓ ⊗' }})
            </text>
            <!-- α vector -->
            <line
              v-if="alphaOutOfPage !== null"
              x1="176"
              y1="115"
              x2="176"
              :y2="alphaOutOfPage ? 45 : 180"
              stroke="#d97706"
              stroke-width="3.5"
              marker-end="url(#ch08-rhr-a)"
            />
            <text v-if="alphaOutOfPage !== null" x="190" :y="alphaOutOfPage ? 58 : 176" text-anchor="start" font-size="13" font-weight="700" fill="var(--phys-svg-amber-text)">
              α⃗ ({{ alphaOutOfPage ? '↑ ⊙' : '↓ ⊗' }})
            </text>
            <text x="160" y="138" text-anchor="middle" font-size="11" font-weight="600" fill="var(--phys-svg-text)">
              {{ spinDir === 'ccw' ? '俯視逆時針旋轉 ↺' : '俯視順時針旋轉 ↻' }}
            </text>
          </svg>
        </div>

        <div class="space-y-3">
          <div class="rounded-xl border border-indigo-200 bg-indigo-50/50 p-4 dark:border-indigo-900 dark:bg-indigo-950/30">
            <div class="text-xs font-bold text-indigo-800 dark:text-indigo-200">角速度向量 ω⃗</div>
            <div class="mt-1 text-sm text-slate-700 dark:text-slate-200">
              {{ omegaOutOfPage ? '垂直向上（射出紙面 ⊙）' : '垂直向下（射入紙面 ⊗）' }}
            </div>
          </div>
          <div class="rounded-xl border border-amber-200 bg-amber-50/50 p-4 dark:border-amber-900 dark:bg-amber-950/30">
            <div class="text-xs font-bold text-amber-800 dark:text-amber-200">角加速度向量 α⃗</div>
            <div class="mt-1 text-sm text-slate-700 dark:text-slate-200">
              <template v-if="alphaOutOfPage === null">α⃗ = 0（等速旋轉，無角加速度）</template>
              <template v-else-if="alphaOutOfPage === omegaOutOfPage">
                {{ alphaOutOfPage ? '垂直向上（與 ω⃗ 同向 → 加速）' : '垂直向下（與 ω⃗ 同向 → 加速）' }}
              </template>
              <template v-else>
                {{ alphaOutOfPage ? '垂直向上（與 ω⃗ 反向 → 減速）' : '垂直向下（與 ω⃗ 反向 → 減速）' }}
              </template>
            </div>
          </div>
        </div>
      </div>
    </section>
  </div>
</template>
