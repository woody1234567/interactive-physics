<script setup lang="ts">
const emit = defineEmits<{ (e: 'complete'): void }>()

const mode = ref<'copier' | 'inkjet'>('copier')
const copierStep = ref(0)
const dropletCharged = ref(true)

const copierSteps = [
  { title: '1. 鼓面充正電', desc: '電暈電極在黑暗中將硒塗層鋁筒（光導體）表面均勻充上正電。' },
  { title: '2. 曝光成像', desc: '白底反光處照光後變成導體，正電被鋁筒電子中和；文字暗區仍保留正電影像！' },
  { title: '3. 吸附負電碳粉', desc: '灑上帶負電的黑色碳粉，碳粉會選擇性地吸附在留有正電的文字筆畫區。' },
  { title: '4. 轉印至白紙', desc: '白紙充上「更強的正電」，把負電碳粉從硒鼓搶過來轉印到紙面上。' },
  { title: '5. 熱壓定影', desc: '紙張通過高溫滾筒，把碳粉熔融壓入紙纖維，完成清晰複印！' }
]
</script>

<template>
  <div class="space-y-6">
    <section class="rounded-2xl border border-slate-200 bg-white p-4 sm:p-6 shadow-sm dark:border-slate-800 dark:bg-slate-900 space-y-5">
      <div class="flex flex-col gap-3 sm:flex-row sm:items-center sm:justify-between">
        <div>
          <h2 class="text-lg sm:text-xl font-bold text-slate-900 dark:text-slate-100">
            靜電科技室：影印機硒鼓與噴墨偏轉板
          </h2>
          <p class="mt-0.5 text-xs sm:text-sm text-slate-600 dark:text-slate-400">
            一步步操作影印機五階段，並切換噴墨印表機充電控制觀察墨滴軌跡。
          </p>
        </div>
      </div>

      <div class="rounded-xl border-l-4 border-emerald-400 bg-emerald-50/60 dark:bg-emerald-950/30 p-4 text-xs sm:text-sm leading-relaxed text-slate-700 dark:text-slate-300">
        <div class="text-xs font-bold uppercase tracking-wider text-emerald-800 dark:text-emerald-300 mb-1">
          背景故事 · 靜電如何把文字一秒印在白紙上？
        </div>
        不論是辦公室影印機、雷射印表機或連續式噴墨頭，核心都是利用<strong>同性相斥、異性相吸</strong>與<strong>平行板電場</strong>，精準指揮微小的碳粉或墨滴去該去的地方！
      </div>

      <div class="flex flex-wrap gap-2">
        <UButton size="xs" :color="mode === 'copier' ? 'success' : 'neutral'" :variant="mode === 'copier' ? 'solid' : 'outline'" @click="mode = 'copier'; emit('complete')">
          影印機五步驟
        </UButton>
        <UButton size="xs" :color="mode === 'inkjet' ? 'success' : 'neutral'" :variant="mode === 'inkjet' ? 'solid' : 'outline'" @click="mode = 'inkjet'; emit('complete')">
          連續式噴墨偏轉模擬
        </UButton>
      </div>

      <div v-if="mode === 'copier'" class="space-y-4">
        <div class="flex flex-wrap gap-1.5">
          <UButton
            v-for="(s, idx) in copierSteps"
            :key="s.title"
            size="xs"
            :color="copierStep === idx ? 'primary' : 'neutral'"
            :variant="copierStep === idx ? 'solid' : 'soft'"
            @click="copierStep = idx; emit('complete')"
          >
            {{ s.title }}
          </UButton>
        </div>
        <div class="rounded-xl border border-indigo-200 dark:border-indigo-800/70 bg-indigo-50/60 dark:bg-indigo-950/35 p-4 text-sm text-slate-800 dark:text-slate-200 space-y-1">
          <div class="font-bold text-indigo-800 dark:text-indigo-200">{{ copierSteps[copierStep].title }}</div>
          <p class="text-xs sm:text-sm text-slate-700 dark:text-slate-300">{{ copierSteps[copierStep].desc }}</p>
        </div>
      </div>

      <div v-else class="space-y-4">
        <div class="flex flex-wrap items-center gap-2">
          <UButton size="xs" :color="dropletCharged ? 'error' : 'neutral'" :variant="dropletCharged ? 'solid' : 'outline'" @click="dropletCharged = true; emit('complete')">
            開啟充電控制（空白處 → 進回收槽）
          </UButton>
          <UButton size="xs" :color="!dropletCharged ? 'success' : 'neutral'" :variant="!dropletCharged ? 'solid' : 'outline'" @click="dropletCharged = false; emit('complete')">
            關閉充電控制（印字 → 直射紙面）
          </UButton>
        </div>
        <div class="rounded-xl border border-slate-200 dark:border-slate-800 bg-slate-50/50 dark:bg-slate-800/40 p-3 sm:p-4">
          <svg viewBox="0 0 430 165" class="w-full h-auto max-w-full select-none" aria-label="噴墨印表機偏轉板模擬圖">
            <!-- Nozzle -->
            <rect x="20" y="65" width="46" height="24" rx="4" class="fill-slate-600 dark:fill-slate-400" />
            <text x="43" y="57" text-anchor="middle" class="text-[10px] font-semibold fill-slate-600 dark:fill-slate-300">噴嘴</text>
            <!-- Charging electrode -->
            <rect x="98" y="45" width="16" height="64" rx="2" :class="dropletCharged ? 'fill-rose-500' : 'fill-slate-300 dark:fill-slate-600'" />
            <text x="106" y="38" text-anchor="middle" class="text-[10px] fill-slate-600 dark:fill-slate-300">充電極</text>
            <!-- Deflection plates -->
            <rect x="165" y="40" width="90" height="10" rx="2" class="fill-rose-500" />
            <rect x="165" y="104" width="90" height="10" rx="2" class="fill-indigo-600" />
            <text x="210" y="32" text-anchor="middle" class="text-[10px] fill-slate-600 dark:fill-slate-300">偏轉電場板（±）</text>
            <!-- Gutter & Paper -->
            <rect x="330" y="118" width="48" height="24" rx="4" class="fill-amber-400/80" />
            <text x="354" y="134" text-anchor="middle" class="text-[10px] font-bold fill-slate-900">回收槽</text>
            <rect x="382" y="25" width="10" height="86" rx="2" class="fill-emerald-500" />
            <text x="398" y="72" class="text-[11px] font-bold fill-emerald-700 dark:fill-emerald-400">紙</text>

            <!-- Droplet trajectory -->
            <path
              v-if="dropletCharged"
              d="M 66 77 L 165 77 Q 230 77 330 128"
              fill="none"
              stroke-width="3"
              stroke-dasharray="6,4"
              class="stroke-rose-500"
            />
            <line
              v-else
              x1="66"
              y1="77"
              x2="380"
              y2="77"
              stroke-width="3"
              stroke-dasharray="6,4"
              class="stroke-emerald-500"
            />
          </svg>
        </div>
      </div>
    </section>
  </div>
</template>
