<script setup lang="ts">
const emit = defineEmits<{ (e: 'complete'): void }>()

const step = ref(0)
const material = ref<'conductor' | 'insulator'>('conductor')

const steps = [
  {
    idx: 0,
    title: '1. 初始電中性',
    desc: '金屬球未受外界影響，正負電荷均勻分布，淨電荷為 0。'
  },
  {
    idx: 1,
    title: '2. 負電棒靠近（不接觸）',
    desc: '同性相斥！金屬球自由電子被推往右側，左側留下等量正電。'
  },
  {
    idx: 2,
    title: '3. 接地導走電子',
    desc: '右側被排斥的自由電子經由接地導線流進大地，右側恢復電中性。'
  },
  {
    idx: 3,
    title: '4. 先斷開接地',
    desc: '必須在負電棒仍靠近時先移除接地，防止電子從大地回流！'
  },
  {
    idx: 4,
    title: '5. 移開負電棒',
    desc: '正電荷均勻分布於金屬球外表面，成功不碰觸就獲得淨正電荷！'
  }
]

const currentStep = computed(() => steps[step.value])

function setStep(idx: number) {
  step.value = idx
  emit('complete')
}
function resetDefaults() {
  step.value = 0
  material.value = 'conductor'
}
</script>

<template>
  <div class="space-y-6">
    <section class="rounded-2xl border border-slate-200 bg-white p-4 sm:p-6 shadow-sm dark:border-slate-800 dark:bg-slate-900 space-y-5">
      <div class="flex flex-col gap-3 sm:flex-row sm:items-center sm:justify-between">
        <div>
          <h2 class="text-lg sm:text-xl font-bold text-slate-900 dark:text-slate-100">
            感應起電五步驟模擬室：導體 vs 絕緣體
          </h2>
          <p class="mt-0.5 text-xs sm:text-sm text-slate-600 dark:text-slate-400">
            逐步切換感應起電流程，觀察自由電子如何受靜電力排斥而流動。
          </p>
        </div>
        <UButton icon="i-lucide-rotate-ccw" variant="soft" color="neutral" size="xs" class="self-start sm:self-auto shrink-0" @click="resetDefaults">
          重設預設值
        </UButton>
      </div>

      <div class="rounded-xl border-l-4 border-indigo-400 bg-indigo-50/60 dark:bg-indigo-950/35 p-4 text-xs sm:text-sm leading-relaxed text-slate-700 dark:text-slate-300">
        <div class="text-xs font-bold uppercase tracking-wider text-indigo-800 dark:text-indigo-300 mb-1">
          背景故事 · 不用碰觸就能幫金屬球充電？
        </div>
        金屬導體內部充滿自由電子，只要把帶電棒「靠近」而不碰觸，電子就會集體逃向遠端；這時若短暫接地讓電子逃進地球，最後斷開接地並移開棒子，金屬球就永遠留下異性淨電荷！若換成絕緣體（如橡膠），電子無法跨原子自由移動，這個過程就無法成功。
      </div>

      <div class="flex flex-wrap gap-2">
        <UButton size="xs" :color="material === 'conductor' ? 'primary' : 'neutral'" :variant="material === 'conductor' ? 'solid' : 'outline'" @click="material = 'conductor'; emit('complete')">
          導體（金屬球）
        </UButton>
        <UButton size="xs" :color="material === 'insulator' ? 'warning' : 'neutral'" :variant="material === 'insulator' ? 'solid' : 'outline'" @click="material = 'insulator'; emit('complete')">
          絕緣體（橡膠球）
        </UButton>
      </div>

      <div class="flex flex-wrap gap-1.5">
        <UButton
          v-for="s in steps"
          :key="s.idx"
          size="xs"
          :color="step === s.idx ? 'primary' : 'neutral'"
          :variant="step === s.idx ? 'solid' : 'soft'"
          @click="setStep(s.idx)"
        >
          {{ s.title }}
        </UButton>
      </div>

      <div class="rounded-xl border border-slate-200 dark:border-slate-800 bg-slate-50/50 dark:bg-slate-800/40 p-3 sm:p-4">
        <svg viewBox="0 0 440 190" class="w-full h-auto max-w-full select-none" aria-label="感應起電步驟示意圖">
          <!-- Charged negative rod (visible in steps 1, 2, 3) -->
          <g v-if="step >= 1 && step <= 3">
            <rect x="26" y="72" width="84" height="32" rx="8" class="fill-indigo-600 dark:fill-indigo-500" />
            <text x="68" y="93" text-anchor="middle" class="text-[13px] font-bold fill-white">− − − −</text>
            <text x="68" y="62" text-anchor="middle" class="text-[10px] font-semibold fill-indigo-700 dark:fill-indigo-300">帶負電棒</text>
          </g>

          <!-- Sphere -->
          <circle cx="220" cy="88" r="52" :class="material === 'conductor' ? 'fill-slate-200 dark:fill-slate-700 stroke-slate-500' : 'fill-amber-100 dark:fill-amber-950/50 stroke-amber-500'" stroke-width="3" />
          <!-- Insulating stand -->
          <rect x="212" y="140" width="16" height="32" class="fill-amber-600/70" />
          <rect x="190" y="170" width="60" height="8" rx="3" class="fill-slate-500" />

          <!-- Charges inside sphere -->
          <g v-if="material === 'conductor'">
            <template v-if="step === 0">
              <text x="200" y="76" text-anchor="middle" class="text-[13px] font-bold fill-rose-600">+</text>
              <text x="240" y="76" text-anchor="middle" class="text-[13px] font-bold fill-indigo-600">−</text>
              <text x="200" y="106" text-anchor="middle" class="text-[13px] font-bold fill-indigo-600">−</text>
              <text x="240" y="106" text-anchor="middle" class="text-[13px] font-bold fill-rose-600">+</text>
            </template>
            <template v-else-if="step === 1">
              <text x="184" y="74" text-anchor="middle" class="text-[13px] font-bold fill-rose-600">+</text>
              <text x="184" y="92" text-anchor="middle" class="text-[13px] font-bold fill-rose-600">+</text>
              <text x="184" y="110" text-anchor="middle" class="text-[13px] font-bold fill-rose-600">+</text>
              <text x="256" y="74" text-anchor="middle" class="text-[13px] font-bold fill-indigo-600">−</text>
              <text x="256" y="92" text-anchor="middle" class="text-[13px] font-bold fill-indigo-600">−</text>
              <text x="256" y="110" text-anchor="middle" class="text-[13px] font-bold fill-indigo-600">−</text>
            </template>
            <template v-else-if="step === 2 || step === 3">
              <text x="184" y="74" text-anchor="middle" class="text-[13px] font-bold fill-rose-600">+</text>
              <text x="184" y="92" text-anchor="middle" class="text-[13px] font-bold fill-rose-600">+</text>
              <text x="184" y="110" text-anchor="middle" class="text-[13px] font-bold fill-rose-600">+</text>
            </template>
            <template v-else>
              <text x="220" y="54" text-anchor="middle" class="text-[13px] font-bold fill-rose-600">+</text>
              <text x="186" y="88" text-anchor="middle" class="text-[13px] font-bold fill-rose-600">+</text>
              <text x="254" y="88" text-anchor="middle" class="text-[13px] font-bold fill-rose-600">+</text>
              <text x="220" y="128" text-anchor="middle" class="text-[13px] font-bold fill-rose-600">+</text>
            </template>
          </g>
          <g v-else>
            <text x="220" y="92" text-anchor="middle" class="text-[11px] font-bold fill-amber-800 dark:fill-amber-200">自由電子極少</text>
            <text x="220" y="110" text-anchor="middle" class="text-[10px] fill-slate-600 dark:fill-slate-300">電荷無法長距離流走</text>
          </g>

          <!-- Ground wire in step 2 -->
          <g v-if="step === 2 && material === 'conductor'">
            <polyline points="272,88 355,88 355,155" fill="none" stroke="var(--phys-svg-emerald-text)" stroke-width="3" />
            <line x1="338" y1="155" x2="372" y2="155" stroke="var(--phys-svg-emerald-text)" stroke-width="3" />
            <line x1="344" y1="162" x2="366" y2="162" stroke="var(--phys-svg-emerald-text)" stroke-width="2.5" />
            <line x1="350" y1="169" x2="360" y2="169" stroke="var(--phys-svg-emerald-text)" stroke-width="2" />
            <text x="315" y="79" text-anchor="middle" class="text-[10px] font-bold fill-emerald-700 dark:fill-emerald-400">e⁻ 流向大地 →</text>
          </g>
        </svg>
      </div>

      <UAlert
        :color="material === 'conductor' ? 'primary' : 'warning'"
        variant="subtle"
        :title="material === 'conductor' ? currentStep.title : '絕緣體限制'"
        :description="material === 'conductor' ? currentStep.desc : '絕緣體內缺乏自由移動的電子，即使靠近帶電棒並接地，也無法有效將同性電荷導走以完成感應起電。'"
      />
    </section>
  </div>
</template>
