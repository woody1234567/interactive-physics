<script setup lang="ts">
import { computeMomentOfInertiaTwoMass, INERTIA_SHAPES } from '~/utils/ch09Phys'

const emit = defineEmits<{ (e: 'complete'): void }>()

const axisPos = ref(0.5)
const massKg = ref(2.0)
const selectedShapeId = ref('hoop')

const iTwoMass = computed(() => computeMomentOfInertiaTwoMass(massKg.value, massKg.value, 1.0, axisPos.value))
const selectedShape = computed(
  () => INERTIA_SHAPES.find((s) => s.id === selectedShapeId.value) ?? INERTIA_SHAPES[0]!
)

function mark() {
  emit('complete')
}

function resetDefaults() {
  axisPos.value = 0.5
  massKg.value = 2.0
  selectedShapeId.value = 'hoop'
}
</script>

<template>
  <div class="space-y-6">
    <section class="rounded-2xl border border-slate-200 bg-white p-4 sm:p-6 shadow-sm dark:border-slate-800 dark:bg-slate-900 space-y-5">
      <div class="flex flex-col gap-3 sm:flex-row sm:items-center sm:justify-between">
        <div>
          <h2 class="text-lg sm:text-xl font-bold text-slate-900 dark:text-slate-100">
            轉動慣量實驗室：轉軸位置與形狀係數對照
          </h2>
          <p class="mt-0.5 text-xs sm:text-sm text-slate-600 dark:text-slate-400">
            拖動轉軸位置觀察 I = Σmr² 如何劇烈變化，並比較常見剛體的轉動慣量公式。
          </p>
        </div>
        <UButton icon="i-lucide-rotate-ccw" variant="soft" color="neutral" size="xs" class="self-start sm:self-auto shrink-0" @click="resetDefaults">
          重設預設值
        </UButton>
      </div>

      <div class="rounded-xl border-l-4 border-amber-400 bg-amber-50/60 p-4 text-xs sm:text-sm leading-relaxed text-slate-700 dark:bg-amber-950/30 dark:text-slate-300">
        <div class="mb-1 text-xs font-bold uppercase tracking-wider text-amber-800 dark:text-amber-300">
          背景故事 · 握球棒中間 vs. 握末端
        </div>
        質量是物體固定的屬性，但<strong>轉動慣量 I = Σmr²</strong> 會隨著轉軸移動而大幅改變！把兩個等重小球綁在 1 m 桿兩端，轉軸在正中時 I 最小；移到一端時 I 直接變成原本的 <strong>2 倍</strong>！這也是為什麼射箭手會裝長長的穩定桿，刻意把質量放遠以抗拒抖動。
      </div>

      <div class="grid grid-cols-1 gap-4 lg:grid-cols-2">
        <div class="min-w-0 rounded-xl border border-slate-200 p-4 dark:border-slate-800 space-y-4">
          <div class="text-sm font-bold text-slate-900 dark:text-slate-100">一、雙質點滑動轉軸實驗（L = 1.0 m）</div>
          <div class="space-y-1">
            <div class="flex justify-between text-xs font-semibold">
              <span>轉軸位置（0 = 左球、0.5 = 中心、1.0 = 右球）</span>
              <span class="font-mono text-indigo-700 dark:text-indigo-300">{{ axisPos.toFixed(2) }} m</span>
            </div>
            <input v-model.number="axisPos" type="range" min="0" max="1" step="0.05" class="phys-slider" @input="mark">
          </div>
          <div class="space-y-1">
            <div class="flex justify-between text-xs font-semibold">
              <span>單顆球質量 M</span>
              <span class="font-mono text-amber-700 dark:text-amber-300">{{ massKg.toFixed(1) }} kg</span>
            </div>
            <input v-model.number="massKg" type="range" min="0.5" max="5" step="0.5" class="phys-slider-amber" @input="mark">
          </div>
          <svg viewBox="0 0 360 95" class="w-full h-auto max-w-full select-none">
            <line x1="60" y1="45" x2="300" y2="45" stroke="var(--phys-svg-axis)" stroke-width="4" />
            <circle cx="60" cy="45" r="14" fill="var(--phys-svg-area-indigo)" stroke="#4f46e5" stroke-width="2" />
            <circle cx="300" cy="45" r="14" fill="var(--phys-svg-area-indigo)" stroke="#4f46e5" stroke-width="2" />
            <line :x1="60 + axisPos * 240" y1="15" :x2="60 + axisPos * 240" y2="75" stroke="#d97706" stroke-width="3" stroke-dasharray="4 3" />
            <text :x="60 + axisPos * 240" y="90" text-anchor="middle" font-size="11" font-weight="700" fill="var(--phys-svg-amber-text)">
              轉軸 I = {{ iTwoMass.toFixed(2) }} kg·m²
            </text>
          </svg>
        </div>

        <div class="min-w-0 rounded-xl border border-slate-200 p-4 dark:border-slate-800 space-y-3">
          <div class="text-sm font-bold text-slate-900 dark:text-slate-100">二、常見剛體轉動慣量係數比較</div>
          <div class="flex flex-wrap gap-1.5">
            <UButton
              v-for="shape in INERTIA_SHAPES"
              :key="shape.id"
              size="xs"
              :color="selectedShapeId === shape.id ? 'primary' : 'neutral'"
              :variant="selectedShapeId === shape.id ? 'solid' : 'outline'"
              @click="selectedShapeId = shape.id; mark()"
            >
              {{ shape.labelZh }}
            </UButton>
          </div>
          <div class="rounded-xl bg-indigo-50/60 border border-indigo-200 p-4 dark:bg-indigo-950/35 dark:border-indigo-900">
            <div class="text-xs font-semibold text-indigo-800 dark:text-indigo-200">{{ selectedShape.labelZh }}</div>
            <div class="mt-1 font-mono text-2xl font-extrabold text-indigo-900 dark:text-indigo-100">I = {{ selectedShape.formula }}</div>
            <div class="mt-1 text-xs text-slate-600 dark:text-slate-400">形狀係數 c = {{ selectedShape.coeff.toFixed(3) }}（越大代表質量分布越靠外緣，越難啟動旋轉）。</div>
          </div>
        </div>
      </div>
    </section>
  </div>
</template>
