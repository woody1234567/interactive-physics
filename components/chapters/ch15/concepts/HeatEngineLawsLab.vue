<script setup lang="ts">
import { checkEngineLaws, engineEfficiency } from '~/utils/ch15Phys'

const emit = defineEmits<{ (e: 'complete'): void }>()

const qHot = ref(1000)
const work = ref(220)
const qCold = ref(780)

const eff = computed(() => engineEfficiency(work.value, qHot.value))
const status = computed(() => checkEngineLaws(qHot.value, qCold.value, work.value, 600, 300))

const badgeMap = {
  'valid-reversible': { text: '合法（可逆卡諾熱機）', color: 'success' as const },
  'valid-irreversible': { text: '合法（實際不可逆熱機）', color: 'success' as const },
  'violates-first': { text: '違反第一定律（能量不守恆）', color: 'error' as const },
  'violates-second': { text: '違反第二定律（超越熱力學極限）', color: 'warning' as const },
  'violates-both': { text: '同時違反第一與第二定律！', color: 'error' as const }
}

function applyPreset(qh: number, w: number, qc: number) {
  qHot.value = qh
  work.value = w
  qCold.value = qc
  emit('complete')
}

function resetDefaults() {
  applyPreset(1000, 220, 780)
}
</script>

<template>
  <section class="rounded-2xl border border-slate-200 bg-white p-4 sm:p-6 shadow-sm dark:border-slate-800 dark:bg-slate-900 space-y-5">
    <div class="flex flex-col gap-3 sm:flex-row sm:items-center sm:justify-between">
      <div>
        <h2 class="text-lg sm:text-xl font-bold text-slate-900 dark:text-slate-100">
          熱機桑基能量流圖與定律診斷器
        </h2>
        <p class="mt-0.5 text-xs sm:text-sm text-slate-600 dark:text-slate-400">
          自由調整 |Q_H|、|W|、|Q_C|，即時判斷這台假想引擎是否同時符合熱力學第一與第二定律。
        </p>
      </div>
      <UButton icon="i-lucide-rotate-ccw" variant="soft" color="neutral" size="xs" class="self-start sm:self-auto shrink-0" @click="resetDefaults">
        重設預設值
      </UButton>
    </div>

    <div class="rounded-xl border-l-4 border-amber-400 bg-amber-50/60 p-4 text-xs sm:text-sm leading-relaxed text-slate-700 dark:bg-amber-950/30 dark:text-slate-300">
      <div class="mb-1 text-xs font-bold uppercase tracking-wider text-amber-800 dark:text-amber-300">
        背景故事 · 100% 轉換效率的引擎違反了哪一條定律？
      </div>
      假設把 1000 J 熱量全轉成 1000 J 功（0 廢熱）：它<strong>不違反第一定律</strong>（1000 = 1000 + 0），卻直接違反<strong>熱力學第二定律</strong>！以下以 600 K / 300 K 熱庫為例（卡諾極限 50%），親自測試各種引擎設計。
    </div>

    <div class="flex flex-wrap gap-2">
      <UButton size="xs" color="neutral" variant="soft" @click="applyPreset(1000, 220, 780)">合法汽車引擎 (22%)</UButton>
      <UButton size="xs" color="neutral" variant="soft" @click="applyPreset(1000, 500, 500)">理想卡諾熱機 (50%)</UButton>
      <UButton size="xs" color="neutral" variant="soft" @click="applyPreset(1000, 1000, 0)">100% 永動機（違第二）</UButton>
      <UButton size="xs" color="neutral" variant="soft" @click="applyPreset(1000, 600, 600)">憑空生能（違第一）</UButton>
    </div>

    <div class="grid grid-cols-1 gap-5 lg:grid-cols-12">
      <div class="min-w-0 lg:col-span-6 space-y-3.5">
        <label class="block space-y-1">
          <div class="flex justify-between text-xs sm:text-sm">
            <span class="font-semibold text-rose-700 dark:text-rose-300">吸入熱量 |Q_H|</span>
            <span class="font-mono">{{ qHot }} J</span>
          </div>
          <USlider v-model="qHot" :min="200" :max="1500" :step="20" color="error" @update:model-value="emit('complete')" />
        </label>
        <label class="block space-y-1">
          <div class="flex justify-between text-xs sm:text-sm">
            <span class="font-semibold text-emerald-700 dark:text-emerald-300">對外作功 |W|</span>
            <span class="font-mono">{{ work }} J</span>
          </div>
          <USlider v-model="work" :min="0" :max="1200" :step="20" color="success" @update:model-value="emit('complete')" />
        </label>
        <label class="block space-y-1">
          <div class="flex justify-between text-xs sm:text-sm">
            <span class="font-semibold text-sky-700 dark:text-sky-300">排出廢熱 |Q_C|</span>
            <span class="font-mono">{{ qCold }} J</span>
          </div>
          <USlider v-model="qCold" :min="0" :max="1500" :step="20" color="primary" @update:model-value="emit('complete')" />
        </label>
      </div>

      <div class="min-w-0 lg:col-span-6 flex flex-col justify-center gap-3">
        <div class="rounded-xl bg-slate-50 p-4 border border-slate-200 dark:bg-slate-800/60 dark:border-slate-700 text-center space-y-2">
          <UBadge :color="badgeMap[status].color" variant="solid" size="md">{{ badgeMap[status].text }}</UBadge>
          <div class="text-2xl font-extrabold font-mono text-indigo-700 dark:text-indigo-300">
            效率 e = {{ (eff * 100).toFixed(1) }}%
          </div>
          <div class="text-xs text-slate-600 dark:text-slate-400">
            能量守恆檢核：|W| + |Q_C| = {{ work + qCold }} J vs. |Q_H| = {{ qHot }} J
          </div>
        </div>
      </div>
    </div>
  </section>
</template>
