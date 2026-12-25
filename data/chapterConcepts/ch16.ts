import type { ChapterConceptMap } from './types'

export const CH16_CONCEPT_MAP: ChapterConceptMap = {
  chapterNumber: 16,
  chapterKey: 'ch16',
  partLabel: 'Part IV · 波動與聲學 (Waves & Sound) · Chapter 16',
  titleZh: '波動與聲音',
  subtitleEn: 'Waves and Sound',
  introStory:
    '當戰機突破音障、吉他撥動琴弦、或消防車鳴笛呼嘯而過時，空氣與固體中都發生著同一件事：能量藉著「擾動的傳遞」飛越空間，而介質粒子本身只在原處來回振動。本章將從橫波與縱波的幾何特徵出發，一路走進弦波波速、分貝響度尺度、都卜勒效應與醫用超音波的世界。',
  groups: [
    {
      id: 'g1-wave-fundamentals',
      labelZh: '波動的本質與數學描述',
      labelEn: 'Wave Nature & Mathematical Description',
      descriptionZh: '分辨橫波、縱波與水波，掌握週期、頻率、波長、弦波波速與行進波函數。',
      color: 'indigo'
    },
    {
      id: 'g2-sound-intensity',
      labelZh: '聲波、波速與響度尺度',
      labelEn: 'Sound Speed, Intensity & Decibels',
      descriptionZh: '探索壓縮與稀疏波、氣液固體聲速差異、距離平方反比律與分貝對數響度尺度。',
      color: 'amber'
    },
    {
      id: 'g3-doppler-medical',
      labelZh: '都卜勒效應與醫學應用',
      labelEn: 'Doppler Effect & Medical Ultrasound',
      descriptionZh: '模擬波源與觀察者相對運動造成的頻率偏移，並連結超音波成像、聚焦加熱與血流偵測。',
      color: 'emerald'
    }
  ],
  concepts: [
    {
      slug: 'c1-wave-types',
      badge: '16-1',
      groupId: 'g1-wave-fundamentals',
      titleZh: '橫波、縱波與水波本質',
      titleEn: 'Transverse, Longitudinal & Water Waves',
      summaryZh: '比較質點振動方向與波前進方向的關係，理解波動只傳遞能量而不搬運整個介質。',
      estimatedMinutes: 6,
      learnSectionId: 'ch16-c1-learn',
      practiceSectionId: 'ch16-c1-practice',
      flashcards: [
        {
          id: 'ch16-c1-fc1',
          termZh: '橫波',
          termEn: 'Transverse Wave',
          definition: '介質質點的振動方向垂直於波動前進方向的波。',
          example: '吉他琴弦上的振動波、光波、無線電波與微波皆屬於橫波。'
        },
        {
          id: 'ch16-c1-fc2',
          termZh: '縱波',
          termEn: 'Longitudinal Wave',
          definition: '介質質點沿著波動前進的同一條直線來回振動，形成交替的壓縮區與稀疏區。',
          example: '空氣中的聲波以及前後推動彈簧圈所產生的疏密波。'
        },
        {
          id: 'ch16-c1-fc3',
          termZh: '表面水波',
          termEn: 'Surface Water Wave',
          definition: '同時包含橫波（上下）與縱波（前後）分量的複合波，水面質點近似沿圓形軌跡運動。',
          example: '湖面浮標在汽艇水波經過時會在鉛直面內繞小圓圈起伏，並不會跟著波浪一路漂遠。'
        }
      ],
      quizQuestions: [
        {
          id: 'ch16-c1-q1',
          question: '一艘汽艇駛過平靜湖面產生水波，當水波經過一個浮在水面的浮標時，浮標最真實的運動軌跡為何？',
          options: [
            { id: 'a', text: '被水波一路推向岸邊' },
            { id: 'b', text: '只在鉛直方向單純上下振動' },
            { id: 'c', text: '只在水平方向單純前後振動' },
            { id: 'd', text: '在鉛直平面內同時上下與前後運動，近似繞小圓形軌跡' }
          ],
          correctId: 'd',
          explanation: '表面水波同時具有橫向與縱向分量，水面質點與浮標會繞近似圓形路徑運動，能量傳遞出去但水體沒有整批外流。'
        },
        {
          id: 'ch16-c1-q2',
          question: '假設一列縱波以 1 m/s 的速率向右在彈簧上行進，請問彈簧上的單一圈環是否會在 1 ms 內向右移動 1 mm？',
          options: [
            { id: 'a', text: '是的，因為質點必須跟著波前一起前進' },
            { id: 'b', text: '不是，波速是壓縮／稀疏狀態傳播的速率，質點只在平衡位置附近來回振動' },
            { id: 'c', text: '只有在彈簧沒有摩擦力時才會' },
            { id: 'd', text: '只有在頻率大於 1000 Hz 時才會' }
          ],
          correctId: 'b',
          explanation: '所有波動皆是「擾動在介質中移動」，單一彈簧圈只會在原平衡點左右做簡諧振動，移動速率與波速完全不同。'
        },
        {
          id: 'ch16-c1-q3',
          question: '下列哪一組波動「全部」屬於橫波？',
          options: [
            { id: 'a', text: '空氣中的聲波與吉他弦波' },
            { id: 'b', text: '光波、微波與拉緊弦上的波' },
            { id: 'c', text: '表面水波與聲波' },
            { id: 'd', text: '前後推拉彈簧圈的波與超音波' }
          ],
          correctId: 'b',
          explanation: '電磁波（光波、微波、無線電波）與吉他弦波皆為橫波；聲波與超音波則為縱波。'
        }
      ],
      problems: [
        {
          id: 'ch16-c1-p1',
          label: '骨牌陣與波動分類',
          question: '將許多骨牌排成一直線後推倒第一張，倒塌的擾動會沿著骨牌列向前傳遞。請問這是橫波還是縱波？並說明它與真正彈簧縱波的一個關鍵差異。',
          solution: [
            '提示：觀察單張骨牌傾倒的方向相對於擾動前進的方向，並想想能量如何恢復。',
            '步驟 1：每張骨牌主要沿著擾動前進的同方向向前傾倒並推動下一張，因此具有縱波的方向特徵。',
            '步驟 2：與彈簧或空氣中的週期縱波不同，骨牌倒下後不會自動彈回原平衡位置來回振盪，屬於單次不可逆脈衝（除非手動扶起）。',
            '步驟 3：兩者的共同點在於：骨牌本身只是就地傾倒，擾動與位能釋放卻能一路傳到整排盡頭。'
          ]
        }
      ]
    },
    {
      slug: 'c2-periodic-wave-basics',
      badge: '16-2',
      groupId: 'g1-wave-fundamentals',
      titleZh: '週期波與基本關係式',
      titleEn: 'Periodic Waves & Wave Speed Relation',
      summaryZh: '對照空間快照圖與單點時間圖，透過 v = fλ 與 f = 1/T 連結頻率、週期、波長與波速。',
      estimatedMinutes: 7,
      learnSectionId: 'ch16-c2-learn',
      practiceSectionId: 'ch16-c2-practice',
      flashcards: [
        {
          id: 'ch16-c2-fc1',
          termZh: '波長',
          termEn: 'Wavelength (λ)',
          definition: '週期波上任意兩個相鄰等相位點（例如兩相鄰波峰或波谷）之間的空間距離，單位為公尺（m）。',
          example: '91.9 MHz 的 FM 無線電波波長約為 3.26 m。'
        },
        {
          id: 'ch16-c2-fc2',
          termZh: '週期與頻率',
          termEn: 'Period (T) & Frequency (f)',
          definition: '週期 T 是完成一次完整振動所需的時間（s）；頻率 f = 1/T 是每秒通過的完整波數（Hz）。',
          example: '若 10 秒內完成 2 個週期，T = 5.0 s，f = 0.20 Hz。'
        },
        {
          id: 'ch16-c2-fc3',
          termZh: '波速關係式',
          termEn: 'Wave Speed Equation',
          definition: '所有週期波皆滿足 v = λ/T = fλ，代表每經過一個週期 T，波峰前進一個波長 λ。',
          example: '頻率固定時，波速越快的介質中波長越長。'
        }
      ],
      quizQuestions: [
        {
          id: 'ch16-c2-q1',
          question: '某電台以速度 3.00 × 10⁸ m/s 廣播 1230 kHz 的 AM 無線電波，其相鄰兩波峰的距離最接近多少？',
          options: [
            { id: 'a', text: '3.26 m' },
            { id: 'b', text: '41.0 m' },
            { id: 'c', text: '244 m' },
            { id: 'd', text: '369 m' }
          ],
          correctId: 'c',
          explanation: 'λ = v / f = (3.00 × 10⁸) / (1.23 × 10⁶) ≈ 244 m。'
        },
        {
          id: 'ch16-c2-q2',
          question: '聲波從空氣（343 m/s）傳入淡水（1482 m/s）中。由於聲源決定了頻率 f 維持不變，進入水中後其波長會如何變化？',
          options: [
            { id: 'a', text: '維持不變' },
            { id: 'b', text: '變長約 4.3 倍' },
            { id: 'c', text: '縮短約 4.3 倍' },
            { id: 'd', text: '變成原本的 1/2' }
          ],
          correctId: 'b',
          explanation: '由 λ = v / f，當 f 不變且波速增為 1482 / 343 ≈ 4.32 倍時，波長同步增為約 4.3 倍。'
        },
        {
          id: 'ch16-c2-q3',
          question: '某繩波振幅為 A。當一個完整週期的橫波通過繩上某紅點時，該紅點累積移動的總路徑長度是多少？',
          options: [
            { id: 'a', text: 'A' },
            { id: 'b', text: '2A' },
            { id: 'c', text: '4A' },
            { id: 'd', text: 'λ' }
          ],
          correctId: 'c',
          explanation: '紅點從平衡點到波峰 (+A)、回平衡點 (+A)、到波谷 (+A)、再回平衡點 (+A)，總路徑為 4A。'
        }
      ],
      problems: [
        {
          id: 'ch16-c2-p1',
          label: '海嘯波的驚人尺度',
          question: '一場海底地震引發的海嘯波長高達 750 km，在 5.3 小時內橫越 3700 km 的大洋。求此海嘯波的 (a) 波速（m/s）、(b) 頻率（Hz）與 (c) 週期（分鐘）。',
          solution: [
            '提示：先把距離換算成公尺、時間換算成秒，再用 v = fλ。',
            '步驟 1：v = 3.70 × 10⁶ m / (5.3 × 3600 s) = 3.70 × 10⁶ / 19080 ≈ 194 m/s。',
            '步驟 2：f = v / λ = 194 m/s / (7.50 × 10⁵ m) ≈ 2.59 × 10⁻⁴ Hz。',
            '步驟 3：T = 1 / f ≈ 3866 s ≈ 64.4 分鐘（約一小時才出現一次波峰）。'
          ]
        }
      ]
    },
    {
      slug: 'c3-string-wave-speed',
      badge: '16-3',
      groupId: 'g1-wave-fundamentals',
      titleZh: '弦波波速與質點速度',
      titleEn: 'Speed of a Wave on a String',
      summaryZh: '理解張力 F 與線密度 μ = m/L 如何決定弦波波速，並釐清定值波速與質點簡諧速率的差別。',
      estimatedMinutes: 7,
      learnSectionId: 'ch16-c3-learn',
      practiceSectionId: 'ch16-c3-practice',
      flashcards: [
        {
          id: 'ch16-c3-fc1',
          termZh: '線密度',
          termEn: 'Linear Density (μ = m/L)',
          definition: '繩索或琴弦每單位長度的質量，SI 單位為 kg/m。線密度越小，質點越容易被相鄰段拉起加速。',
          example: '電吉他高音 E 弦細而輕，線密度僅約 3.31 × 10⁻⁴ kg/m。'
        },
        {
          id: 'ch16-c3-fc2',
          termZh: '弦波波速公式',
          termEn: 'String Wave Speed',
          definition: '小振幅橫波沿張緊弦傳播的速率 v = √[F / (m/L)]，僅取決於張力 F 與線密度，與振源振幅無關。',
          example: '張力變為 4 倍時，弦波波速變為原本的 2 倍。'
        }
      ],
      quizQuestions: [
        {
          id: 'ch16-c3-q1',
          question: '兩條材質與長度相同且承受相等張力的吉他弦 A 與 B。若想讓稍後發出的脈衝 B 追上並超過先發出的脈衝 A，可以怎麼做？',
          options: [
            { id: 'a', text: '用力加大脈衝 B 的振幅' },
            { id: 'b', text: '更快地甩動手腕產生更高頻率' },
            { id: 'c', text: '將弦 B 拉得更緊（提高張力 F）' },
            { id: 'd', text: '無法做到，所有橫波波速都永遠相同' }
          ],
          correctId: 'c',
          explanation: '弦波波速 v = √(F/μ) 只由介質張力與線密度決定，提高振幅或頻率都不會讓波跑更快，唯獨增加張力能加快波速。'
        },
        {
          id: 'ch16-c3-q2',
          question: '當振源維持相同頻率，但把弦上橫波的振幅加倍時，弦波波速 v 與弦上質點的最大速率 v_max 分別會如何變化？',
          options: [
            { id: 'a', text: 'v 加倍，v_max 不變' },
            { id: 'b', text: 'v 不變，v_max 加倍' },
            { id: 'c', text: '兩者皆不變' },
            { id: 'd', text: '兩者皆加倍' }
          ],
          correctId: 'b',
          explanation: 'v 由 F 與 μ 決定，維持不變；但質點做簡諧振動 v_max = 2πfA，因此振幅加倍時 v_max 隨之加倍。'
        },
        {
          id: 'ch16-c3-q3',
          question: '一條有質量的繩子垂直懸掛於天花板，下端自由垂落無重物。當一個橫波脈衝由天花板附近向下傳播時，其波速會如何變化？',
          options: [
            { id: 'a', text: '越往下越快' },
            { id: 'b', text: '全程保持定值' },
            { id: 'c', text: '越往下越慢' },
            { id: 'd', text: '先變快再變慢' }
          ],
          correctId: 'c',
          explanation: '越靠近繩子下端，下方承受的繩重越少、張力 F 越小，因此由 v = √(F/μ) 可知波速越往下越慢。'
        }
      ],
      problems: [
        {
          id: 'ch16-c3-p1',
          label: '電吉他高低音 E 弦波速比較',
          question: '一把電吉他有效弦長為 0.628 m，張力皆為 226 N。高音 E 弦質量為 0.208 g，低音 E 弦質量為 3.32 g。分別求兩條弦上的橫波波速。',
          solution: [
            '提示：注意將克（g）換算為公斤（kg），再計算 μ = m/L 並代入 v = √(F/μ)。',
            '步驟 1：高音 E 弦 μ₁ = (0.208 × 10⁻³ kg) / 0.628 m = 3.31 × 10⁻⁴ kg/m。',
            '步驟 2：v₁ = √(226 / 3.31 × 10⁻⁴) ≈ 826 m/s。',
            '步驟 3：低音 E 弦 μ₂ = (3.32 × 10⁻³ kg) / 0.628 m = 5.29 × 10⁻³ kg/m，v₂ = √(226 / 5.29 × 10⁻³) ≈ 207 m/s。'
          ]
        }
      ]
    },
    {
      slug: 'c4-wave-function',
      badge: '16-4',
      groupId: 'g1-wave-fundamentals',
      titleZh: '正弦波函數與相位角',
      titleEn: 'Mathematical Description of a Wave',
      summaryZh: '掌握 y(x,t) = A sin(2πft ∓ 2πx/λ) 中的正負號方向意義、弧度制相位角與時間延遲 x/v。',
      estimatedMinutes: 7,
      learnSectionId: 'ch16-c4-learn',
      practiceSectionId: 'ch16-c4-practice',
      flashcards: [
        {
          id: 'ch16-c4-fc1',
          termZh: '向右行進波函數',
          termEn: 'Right-Traveling Wave Function',
          definition: '沿 +x 方向傳播的正弦波位移：y(x,t) = A sin(2πft − 2πx/λ)，相位角單位為弧度（rad）。',
          example: '位置 x 處的振動相較於原點延遲了時間 x/v。'
        },
        {
          id: 'ch16-c4-fc2',
          termZh: '相位角',
          termEn: 'Phase Angle',
          definition: '三角函數括號內的弧度數值 (2πft ∓ 2πx/λ)，決定了該位置在該時刻處於振動週期的哪個狀態。',
          example: '用計算機求 sin(0.500) 時務必切換為 RAD 弧度模式（結果 0.479）。'
        }
      ],
      quizQuestions: [
        {
          id: 'ch16-c4-q1',
          question: '一條沿弦傳播的橫波方程式為 y = (0.0120 m) sin[(483 rad/s)t − (3.00 rad/m)x]。請問此波的前進方向與波速分別為何？',
          options: [
            { id: 'a', text: '沿 −x 方向，161 m/s' },
            { id: 'b', text: '沿 +x 方向，161 m/s' },
            { id: 'c', text: '沿 +x 方向，25.7 m/s' },
            { id: 'd', text: '沿 +x 方向，1449 m/s' }
          ],
          correctId: 'b',
          explanation: 'ωt − kx 形式為 +x 方向；波速 v = ω/k = 483 / 3.00 = 161 m/s。'
        },
        {
          id: 'ch16-c4-q2',
          question: '若將波函數 y = A sin(2πft − 2πx/λ) 中的減號改為加號，物理上代表什麼改變？',
          options: [
            { id: 'a', text: '波形反向翻轉（上下顛倒）' },
            { id: 'b', text: '波改向 −x（向左）方向傳播' },
            { id: 'c', text: '頻率變為兩倍' },
            { id: 'd', text: '波長變為兩倍' }
          ],
          correctId: 'b',
          explanation: '保持相位角 2πft + 2πx/λ 為常數時，t 增加必須讓 x 減少，因此波形向左（−x）傳播。'
        },
        {
          id: 'ch16-c4-q3',
          question: '已知波函數相位角為 2πf(t − x/v)，其中的 x/v 代表什麼物理意義？',
          options: [
            { id: 'a', text: '波前進距離 x 所需的時間（相位延遲）' },
            { id: 'b', text: '位置 x 處的瞬時加速度' },
            { id: 'c', text: '波在位置 x 的振幅衰減比例' },
            { id: 'd', text: '每秒經過的波峰總數' }
          ],
          correctId: 'a',
          explanation: 'x 處的質點會重複原點的簡諧運動，只是晚了波從原點走到 x 所花的傳遞時間 Δt = x/v。'
        }
      ],
      problems: [
        {
          id: 'ch16-c4-p1',
          label: '解讀正弦波方程式的完整參數',
          question: '某右行波滿足 y(x,t) = (0.040 m) sin(8.0π t − 2.0π x)，其中 x 單位為 m，t 單位為 s。求 (a) 振幅、(b) 頻率、(c) 波長、(d) 波速，以及 (e) x = 0.25 m、t = 0.25 s 時的位移 y。',
          solution: [
            '提示：與 y = A sin(2πft − 2πx/λ) 逐項對照係數，並使用弧度制計算。',
            '步驟 1：對照係數得 A = 0.040 m，2πf = 8.0π ⇒ f = 4.0 Hz，2π/λ = 2.0π ⇒ λ = 1.0 m。',
            '步驟 2：波速 v = fλ = 4.0 × 1.0 = 4.0 m/s。',
            '步驟 3：代入 x = 0.25 m, t = 0.25 s，相位角 = 8.0π(0.25) − 2.0π(0.25) = 1.5π rad，y = 0.040 × sin(1.5π) = −0.040 m。'
          ]
        }
      ]
    },
    {
      slug: 'c5-sound-nature-speed',
      badge: '16-5',
      groupId: 'g2-sound-intensity',
      titleZh: '聲波本質與各介質聲速',
      titleEn: 'Nature & Speed of Sound',
      summaryZh: '認識空氣壓縮與稀疏波、人耳可聽頻段、理想氣體聲速公式 v = √(γkT/m) 及回聲測距原理。',
      estimatedMinutes: 8,
      learnSectionId: 'ch16-c5-learn',
      practiceSectionId: 'ch16-c5-practice',
      flashcards: [
        {
          id: 'ch16-c5-fc1',
          termZh: '密部與疏部',
          termEn: 'Condensation & Rarefaction',
          definition: '聲波傳播時氣壓略高於大氣壓的壓縮區稱為密部，略低於大氣壓的膨脹區稱為疏部；兩相鄰密部間距等於一個波長。',
          example: '一般對話的聲壓振幅僅約 3 × 10⁻² Pa，遠小於大氣壓 1.01 × 10⁵ Pa。'
        },
        {
          id: 'ch16-c5-fc2',
          termZh: '理想氣體聲速公式',
          termEn: 'Speed of Sound in Ideal Gas',
          definition: 'v = √(γkT/m)，其中 T 為克氏絕對溫度（K），m 為單一分子質量，γ = c_P/c_V 為絕熱比熱比。',
          example: '氦氣分子質量小且 γ = 5/3，0°C 時聲速達 965 m/s，將近空氣的三倍。'
        },
        {
          id: 'ch16-c5-fc3',
          termZh: '次聲波與超音波',
          termEn: 'Infrasonic & Ultrasonic',
          definition: '健康年輕人約可聽見 20 Hz–20 kHz；低於 20 Hz 為次聲波，高於 20 kHz 為超音波。',
          example: '犀牛用低達 5 Hz 的次聲波通訊；蝙蝠用高達 120 kHz 的超音波定位獵物。'
        }
      ],
      quizQuestions: [
        {
          id: 'ch16-c5-q1',
          question: '在其他條件相同下，對著遠方山壁拍手聽回聲，炎熱夏天與寒冷冬天哪一天回聲回來得較快？',
          options: [
            { id: 'a', text: '炎熱夏天，因為溫度 T 越高氣體聲速越快' },
            { id: 'b', text: '寒冷冬天，因為空氣密度比較高' },
            { id: 'c', text: '兩天一樣快，聲速與溫度無關' },
            { id: 'd', text: '冬天只有濕度高時才更快' }
          ],
          correctId: 'a',
          explanation: '由 v = √(γkT/m)，聲速正比於絕對溫度的平方根，氣溫升高時回聲會更快傳回。'
        },
        {
          id: 'ch16-c5-q2',
          question: '超音波測距尺在 32°C 的空氣中發出脈衝，經過 20.0 ms 收到牆壁反射波。當時聲速約 350 m/s，牆壁距離測距尺有多遠？',
          options: [
            { id: 'a', text: '7.00 m' },
            { id: 'b', text: '3.50 m' },
            { id: 'c', text: '1.75 m' },
            { id: 'd', text: '14.0 m' }
          ],
          correctId: 'b',
          explanation: '20.0 ms 為來回總時間，單程時間 t = 10.0 ms = 0.010 s，距離 x = v × t = 350 × 0.010 = 3.50 m。'
        },
        {
          id: 'ch16-c5-q3',
          question: '一般而言，聲波在氣體、液體與固體三種狀態中的傳播速率由慢到快排列為何？',
          options: [
            { id: 'a', text: '固體 < 液體 < 氣體' },
            { id: 'b', text: '液體 < 氣體 < 固體' },
            { id: 'c', text: '氣體 < 液體 < 固體' },
            { id: 'd', text: '三者速率相差無幾' }
          ],
          correctId: 'c',
          explanation: '液體與固體難以壓縮且原子間耦合力遠強於氣體碰撞，因此聲速通常為氣體（約 343 m/s）< 液體（約 1482 m/s）< 固體（鋼約 5960 m/s）。'
        }
      ],
      problems: [
        {
          id: 'ch16-c5-p1',
          label: '比較一氧化碳、氮氣與氫氣的聲速',
          question: 'CO（莫耳質量 28 g/mol）、N₂（28 g/mol）與 H₂（2 g/mol）皆為雙原子氣體，於相同溫度下 γ ≈ 7/5。計算 20°C（293.15 K）時 N₂ 與 H₂ 的聲速比值 v(H₂)/v(N₂)，並判斷哪兩種氣體聲速幾乎相同。',
          solution: [
            '提示：相同 T 與 γ 時，聲速與分子質量的平方根成反比：v ∝ 1/√m。',
            '步驟 1：CO 與 N₂ 的平均分子量同為 28 u，且 T、γ 皆相同，因此兩者聲速幾乎相等。',
            '步驟 2：v(H₂) / v(N₂) = √(m_N₂ / m_H₂) = √(28 / 2) = √14 ≈ 3.74。',
            '步驟 3：因此相同溫度下氫氣中的聲速約為氮氣與空氣的 3.7 倍。'
          ]
        }
      ]
    },
    {
      slug: 'c6-sound-intensity',
      badge: '16-6',
      groupId: 'g2-sound-intensity',
      titleZh: '聲強與距離平方反比',
      titleEn: 'Sound Intensity & Inverse-Square Law',
      summaryZh: '區分聲功率 P（W）與聲強 I（W/m²），並視覺化無反射球面擴散的 1/r² 衰減關係。',
      estimatedMinutes: 6,
      learnSectionId: 'ch16-c6-learn',
      practiceSectionId: 'ch16-c6-practice',
      flashcards: [
        {
          id: 'ch16-c6-fc1',
          termZh: '聲強',
          termEn: 'Sound Intensity (I)',
          definition: '單位時間內垂直通過單位面積的聲波能量：I = P/A，單位為 W/m²。',
          example: '人耳對 1 kHz 聲音的最小可聽閾值約為 1.0 × 10⁻¹² W/m²。'
        },
        {
          id: 'ch16-c6-fc2',
          termZh: '球面輻射平方反比律',
          termEn: 'Inverse-Square Law',
          definition: '當點聲源向四面八方均勻輻射且無反射時，I = P / (4πr²)，距離加倍會使聲強降為原本的四分之一。',
          example: '距離煙火爆炸點從 640 m 縮近到 160 m（1/4 距離），聲強會暴增為 16 倍。'
        }
      ],
      quizQuestions: [
        {
          id: 'ch16-c6-q1',
          question: '高空煙火均勻向外發聲（忽略地面反射）。距離 640 m 處的聽者測得聲強為 0.10 W/m²，則距離 160 m 處的聽者測得聲強為多少？',
          options: [
            { id: 'a', text: '0.40 W/m²' },
            { id: 'b', text: '0.80 W/m²' },
            { id: 'c', text: '1.6 W/m²' },
            { id: 'd', text: '6.4 W/m²' }
          ],
          correctId: 'c',
          explanation: '距離縮短為 1/4，由 I ∝ 1/r² 可知聲強放大 4² = 16 倍，因此 I₁ = 16 × 0.10 = 1.6 W/m²。'
        },
        {
          id: 'ch16-c6-q2',
          question: '許多聽覺靈敏的動物長有特別寬大的外耳廓，這在物理上主要如何幫助牠們偵測微弱聲音？',
          options: [
            { id: 'a', text: '提升空氣中的聲速' },
            { id: 'b', text: '增加截獲聲波的有效面積 A，使進入耳內的總功率 P = IA 變大' },
            { id: 'c', text: '把縱波轉換成橫波' },
            { id: 'd', text: '縮小聲音的波長' }
          ],
          correctId: 'b',
          explanation: '在相同的環境聲強 I 下，耳廓收集面積 A 越大，能匯聚進入耳膜的功率 P = IA 就越大。'
        },
        {
          id: 'ch16-c6-q3',
          question: '在浴室裡唱歌時，若直接套用 I = P / (4πr²) 來估計你前方 r 公尺處的總聲強，這個公式會怎麼樣？',
          options: [
            { id: 'a', text: '高估總聲強，因為牆壁會吸收聲音' },
            { id: 'b', text: '低估總聲強，因為它忽略了磁磚牆面多次反射回來的額外聲能' },
            { id: 'c', text: '完全精準，不受環境影響' },
            { id: 'd', text: '只有在歌聲超過 1000 Hz 時才正確' }
          ],
          correctId: 'b',
          explanation: '平方反比律只適用於無反射的自由空間；浴室磁磚會不斷反射聲波疊加，這就是為什麼洗澡唱歌聽起來特別洪亮。'
        }
      ],
      problems: [
        {
          id: 'ch16-c6-p1',
          label: '反推聲源總輻射功率',
          question: '一個點聲源在空曠戶外均勻發聲（無反射）。在距離 12 m 處測得聲強為 5.0 × 10⁻³ W/m²，求該聲源的總輸出聲功率 P。',
          solution: [
            '提示：將 I = P/(4πr²) 改寫為 P = I × 4πr²。',
            '步驟 1：半徑 12 m 的球面表面積 A = 4π(12 m)² ≈ 1810 m²。',
            '步驟 2：總聲功率 P = I × A = (5.0 × 10⁻³ W/m²) × 1810 m² ≈ 9.0 W。'
          ]
        }
      ]
    },
    {
      slug: 'c7-decibel-scale',
      badge: '16-7',
      groupId: 'g2-sound-intensity',
      titleZh: '分貝尺度與人耳等響曲線',
      titleEn: 'Decibels & Fletcher–Munson Curves',
      summaryZh: '理解對數分貝尺度 β = 10 log(I/I₀)，為何 +3 dB 等於兩倍強度、+10 dB 才感覺兩倍大聲，以及人耳對頻率的靈敏度差異。',
      estimatedMinutes: 8,
      learnSectionId: 'ch16-c7-learn',
      practiceSectionId: 'ch16-c7-practice',
      flashcards: [
        {
          id: 'ch16-c7-fc1',
          termZh: '聲強級（分貝）',
          termEn: 'Sound Intensity Level (dB)',
          definition: 'β = (10 dB) log₁₀(I/I₀)，通常取聽閾 I₀ = 1.00 × 10⁻¹² W/m² 為 0 dB 參考點。分貝為無因次對數單位。',
          example: '0 dB 不代表沒有聲音，而是代表聲強恰等於參考值 I₀。'
        },
        {
          id: 'ch16-c7-fc2',
          termZh: '響度與分貝差規則',
          termEn: 'Loudness & dB Rule of Thumb',
          definition: '人耳約能分辨 1 dB 的變化；聲強變 2 倍只增加約 3 dB，而聲強變 10 倍（+10 dB）主觀上才覺得約兩倍大聲。',
          example: '200 W 音響開到最大音量，主觀上只比 20 W 音響大聲約一倍。'
        },
        {
          id: 'ch16-c7-fc3',
          termZh: '等響曲線',
          termEn: 'Equal-Loudness Curves',
          definition: '呈現不同頻率下達到相同主觀響度所需的分貝數。人耳在 1–5 kHz 最靈敏，低音量時低音與高音最容易聽不見。',
          example: '在聽閾附近，100 Hz 的聲音要比 1000 Hz 高出約 27–37 dB 才能剛好被聽見。'
        }
      ],
      quizQuestions: [
        {
          id: 'ch16-c7-q1',
          question: '兩個人同時在房間裡講話，每個人單獨在聽者位置都產生 65 dB 的聲強級。兩人同時開口時，總聲強級最接近多少？',
          options: [
            { id: 'a', text: '130 dB' },
            { id: 'b', text: '75 dB' },
            { id: 'c', text: '68 dB' },
            { id: 'd', text: '65 dB' }
          ],
          correctId: 'c',
          explanation: '兩倍聲強只能把分貝數加上 10 log₁₀(2) ≈ 3.0 dB，因此總聲強級為 65 + 3 = 68 dB，絕不是 130 dB。'
        },
        {
          id: 'ch16-c7-q2',
          question: '若想讓音響聽起來主觀上「大約兩倍大聲」，必須把輸出的聲強 I（W/m²）提高為原本的幾倍？',
          options: [
            { id: 'a', text: '2 倍' },
            { id: 'b', text: '3 倍' },
            { id: 'c', text: '10 倍' },
            { id: 'd', text: '100 倍' }
          ],
          correctId: 'c',
          explanation: '經驗上每增加 10 dB 主觀響度約加倍，對應的聲強倍率 I₂/I₁ = 10^(10/10) = 10 倍。'
        },
        {
          id: 'ch16-c7-q3',
          question: '根據人耳的等響曲線，人耳對哪一個頻率範圍的聲音最為敏感？',
          options: [
            { id: 'a', text: '20–100 Hz 超低音' },
            { id: 'b', text: '1–5 kHz 中高音（人聲主頻段）' },
            { id: 'c', text: '15–20 kHz 極高音' },
            { id: 'd', text: '人耳對所有頻率的靈敏度完全一樣' }
          ],
          correctId: 'b',
          explanation: '等響曲線在 1–5 kHz 附近有明顯低谷，代表需要最低的分貝能量就能被聽見；極低與極高頻在低音量時最不易察覺。'
        }
      ],
      problems: [
        {
          id: 'ch16-c7-p1',
          label: '由分貝差反推距離比例',
          question: '在空曠無反射環境中，點聲源均勻發聲。距離 r₁ 處的聲強級比距離 r₂ 處高出 6.0 dB，求兩者距離之比 r₂ / r₁。',
          solution: [
            '提示：先由 Δβ = 10 log₁₀(I₁/I₂) 求出聲強比，再用平方反比律 I₁/I₂ = (r₂/r₁)²。',
            '步驟 1：6.0 = 10 log₁₀(I₁/I₂) ⇒ I₁/I₂ = 10⁰·⁶ ≈ 3.98 ≈ 4。',
            '步驟 2：因為 I₁/I₂ = (r₂/r₁)²，所以 r₂/r₁ = √3.98 ≈ 2.0。',
            '步驟 3：結論：距離每增加一倍，無反射自由場的聲強級約下降 6 dB！'
          ]
        }
      ]
    },
    {
      slug: 'c8-doppler-medical',
      badge: '16-8',
      groupId: 'g3-doppler-medical',
      titleZh: '都卜勒效應與醫用超音波',
      titleEn: 'Doppler Effect & Medical Applications',
      summaryZh: '剖析移動波源與移動觀察者的頻率偏移公式 f_o = f_s(1 ± v_o/v)/(1 ∓ v_s/v)，並探索超音波成像與都卜勒血流儀。',
      estimatedMinutes: 8,
      learnSectionId: 'ch16-c8-learn',
      practiceSectionId: 'ch16-c8-practice',
      flashcards: [
        {
          id: 'ch16-c8-fc1',
          termZh: '都卜勒效應',
          termEn: 'Doppler Effect',
          definition: '當波源與觀察者相對於傳播介質有速度差時，觀察者偵測到的頻率 f_o 與波源頻率 f_s 不同的現象。',
          example: '兩者相互接近時音調升高；相互遠離時音調降低。'
        },
        {
          id: 'ch16-c8-fc2',
          termZh: '都卜勒公式符號口訣',
          termEn: 'General Doppler Formula',
          definition: 'f_o = f_s × (1 ± v_o/v) / (1 ∓ v_s/v)。分子對應觀察者（接近取 +），分母對應波源（接近取 −）。',
          example: '火車接近平交道時，前方波長被壓縮成 λ′ = (v − v_s)/f_s，頻率變高。'
        },
        {
          id: 'ch16-c8-fc3',
          termZh: '醫用超音波與解析度',
          termEn: 'Medical Ultrasound Resolution',
          definition: '欲成像偵測微小器官結構，超音波波長必須小於或等於目標尺寸，因此常採用 1–15 MHz 高頻率。',
          example: '在軟組織（v ≈ 1540 m/s）中，5 MHz 超音波的波長僅約 0.3 mm。'
        }
      ],
      quizQuestions: [
        {
          id: 'ch16-c8-q1',
          question: '一輛汽車在你身後按喇叭，已知它靜止時喇叭頻率為 600 Hz，但你現在聽到的是 580 Hz。你需不需要立刻跳開閃避？',
          options: [
            { id: 'a', text: '必須立刻跳開，車子正在衝過來' },
            { id: 'b', text: '不必驚慌，聽到的頻率變低表示車子正遠離你' },
            { id: 'c', text: '無法判斷，要看空氣溫度' },
            { id: 'd', text: '車子正以超音速接近' }
          ],
          correctId: 'b',
          explanation: '觀察到的頻率 580 Hz 低於原本的 600 Hz，代表波源與你正在互相遠離，而不是逼近。'
        },
        {
          id: 'ch16-c8-q2',
          question: '兩輛車在筆直道路上以相同速度、相同方向行駛，其中後車按喇叭。前車駕駛聽到的喇叭頻率與靜止時相比如何？',
          options: [
            { id: 'a', text: '變高，因為後車在前車後面' },
            { id: 'b', text: '變低，因為聲波追趕需要時間' },
            { id: 'c', text: '完全不變，因為兩車相對速度為零' },
            { id: 'd', text: '變成兩倍' }
          ],
          correctId: 'c',
          explanation: '當 v_o = v_s 且同向行駛時，分子 (1 − v_o/v) 與分母 (1 − v_s/v) 完全抵消，f_o = f_s。'
        },
        {
          id: 'ch16-c8-q3',
          question: '醫師想用超音波清晰辨識體內直徑僅 0.2 mm 的微小病灶，應該採取下列哪一種做法？',
          options: [
            { id: 'a', text: '降低頻率到 20 kHz 以下，讓穿透力更強' },
            { id: 'b', text: '提高超音波頻率（超過 5–8 MHz），使波長縮短到目標尺寸以下' },
            { id: 'c', text: '增加發射功率但維持 100 Hz 頻率' },
            { id: 'd', text: '把探頭移到空氣中遠距離發射' }
          ],
          correctId: 'b',
          explanation: '軟組織中 5 MHz 波長約 0.31 mm；要看清小於 0.2 mm 的構造，需提高頻率以縮短波長。'
        }
      ],
      problems: [
        {
          id: 'ch16-c8-p1',
          label: '平交道高速列車鳴笛',
          question: '一列高速火車以 44.7 m/s 的速率行駛，鳴響 415 Hz 的汽笛（當時聲速 343 m/s）。求站在平交道旁的靜止聽者，在列車 (a) 接近時與 (b) 駛離時聽到的頻率與波長。',
          solution: [
            '提示：觀察者靜止故 v_o = 0；接近時分母取減號，駛離時分母取加號，再用 λ′ = v / f_o。',
            '步驟 1：接近時 f_o = 415 / (1 − 44.7/343) ≈ 477 Hz，λ′ = 343 / 477 ≈ 0.719 m。',
            '步驟 2：駛離時 f_o = 415 / (1 + 44.7/343) ≈ 367 Hz，λ′ = 343 / 367 ≈ 0.935 m。',
            '步驟 3：火車經過的瞬間，音調會從 477 Hz 驟降到 367 Hz（下降約 110 Hz）。'
          ]
        }
      ]
    }
  ],
  reviewSectionId: 'ch16-review',
  reviewQuizQuestions: [
    {
      id: 'ch16-rev-q1',
      question: '下列關於機械波的敘述，何者正確？',
      options: [
        { id: 'a', text: '波動將介質粒子從波源一路搬運至遠處' },
        { id: 'b', text: '聲波是一種橫波，可以在真空中傳播' },
        { id: 'c', text: '波是行進的擾動，能將能量從一處傳遞至另一處' },
        { id: 'd', text: '表面水波的質點只在鉛直方向做單純上下振動' }
      ],
      correctId: 'c',
      explanation: '波動只傳遞擾動與能量，介質質點在平衡位置附近振動而不隨波遠行。'
    },
    {
      id: 'ch16-rev-q2',
      question: '一列週期波的頻率為 250 Hz，在某介質中波長為 1.40 m，則其波速與週期分別為何？',
      options: [
        { id: 'a', text: '350 m/s、0.0040 s' },
        { id: 'b', text: '179 m/s、0.0040 s' },
        { id: 'c', text: '350 m/s、0.040 s' },
        { id: 'd', text: '179 m/s、0.25 s' }
      ],
      correctId: 'a',
      explanation: 'v = fλ = 250 × 1.40 = 350 m/s；T = 1/f = 1/250 = 0.0040 s。'
    },
    {
      id: 'ch16-rev-q3',
      question: '某細繩兩端張緊，若將張力變為原本的 4 倍，同時把細繩換成相同長度但總質量為原本 2 倍的新繩，新繩上的波速是原本的幾倍？',
      options: [
        { id: 'a', text: '1 倍' },
        { id: 'b', text: '√2 倍' },
        { id: 'c', text: '2 倍' },
        { id: 'd', text: '4 倍' }
      ],
      correctId: 'b',
      explanation: 'v = √(F/μ)，因此新波速倍率為 √(4 / 2) = √2 倍。'
    },
    {
      id: 'ch16-rev-q4',
      question: '關於行進波函數 y = (0.02 m) sin(20πt + 4πx)，下列判斷何者正確？',
      options: [
        { id: 'a', text: '波向右（+x）傳播，波長 0.50 m' },
        { id: 'b', text: '波向左（−x）傳播，波長 0.50 m，波速 5.0 m/s' },
        { id: 'c', text: '波向左傳播，頻率 20 Hz' },
        { id: 'd', text: '波向右傳播，波速 80 m/s' }
      ],
      correctId: 'b',
      explanation: '加號代表向左傳播；f = 20π/(2π) = 10 Hz，λ = 2π/(4π) = 0.50 m，v = fλ = 5.0 m/s。'
    },
    {
      id: 'ch16-rev-q5',
      question: '將空氣中的氣體全部換成同溫度的氦氣（分子輕得多），當喇叭維持相同頻率發聲時，聲速與波長會如何變化？',
      options: [
        { id: 'a', text: '聲速變慢、波長變短' },
        { id: 'b', text: '聲速變快、波長變長' },
        { id: 'c', text: '聲速變快、波長不變' },
        { id: 'd', text: '兩者皆不變' }
      ],
      correctId: 'b',
      explanation: '氦氣質量小使 v = √(γkT/m) 大幅上升，頻率由喇叭決定保持不變，故 λ = v/f 變長。'
    },
    {
      id: 'ch16-rev-q6',
      question: '雷雨中看到閃電後隔了 5.0 s 才聽到雷聲（聲速 343 m/s，光速 3.0 × 10⁸ m/s），閃電發生處距離你大約多遠？',
      options: [
        { id: 'a', text: '約 340 m' },
        { id: 'b', text: '約 860 m' },
        { id: 'c', text: '約 1.7 km' },
        { id: 'd', text: '約 5.0 km' }
      ],
      correctId: 'c',
      explanation: '光幾乎瞬間抵達，因此 d ≈ v_sound × Δt = 343 × 5.0 ≈ 1715 m ≈ 1.7 km。'
    },
    {
      id: 'ch16-rev-q7',
      question: '當我們將一台音響的聲音強度級從 70 dB 調升到 90 dB 時，聲強 I（W/m²）增加了幾倍？主觀響度又約增加幾倍？',
      options: [
        { id: 'a', text: '聲強 20 倍；響度約 2 倍' },
        { id: 'b', text: '聲強 100 倍；響度約 4 倍' },
        { id: 'c', text: '聲強 2 倍；響度約 2 倍' },
        { id: 'd', text: '聲強 1000 倍；響度約 10 倍' }
      ],
      correctId: 'b',
      explanation: 'Δβ = 20 dB ⇒ I₂/I₁ = 10^(20/10) = 100 倍；每 +10 dB 主觀響度加倍，故 +20 dB 約 2 × 2 = 4 倍響度。'
    },
    {
      id: 'ch16-rev-q8',
      question: '關於 0 dB 的聲音與分貝刻度，下列敘述何者正確？',
      options: [
        { id: 'a', text: '0 dB 代表空氣分子完全靜止、聲強為 0' },
        { id: 'b', text: '1 dB 大約是一般健康人耳所能察覺的最小響度變化' },
        { id: 'c', text: '分貝數越高，聲音的頻率一定越高' },
        { id: 'd', text: '若用 ln 取代公式中的 log₁₀，結果完全相同' }
      ],
      correctId: 'b',
      explanation: '0 dB 代表 I = I₀（參考聽閾）；公式必須使用以 10 為底的常用對數 log₁₀。'
    },
    {
      id: 'ch16-rev-q9',
      question: '一個靜止的警報器發出 500 Hz 聲波。你正開車以 34.3 m/s 朝警報器直駛而去（聲速 343 m/s），你聽到的頻率是多少？',
      options: [
        { id: 'a', text: '450 Hz' },
        { id: 'b', text: '500 Hz' },
        { id: 'c', text: '550 Hz' },
        { id: 'd', text: '556 Hz' }
      ],
      correctId: 'c',
      explanation: '觀察者接近靜止波源：f_o = f_s(1 + v_o/v) = 500 × (1 + 34.3/343) = 500 × 1.1 = 550 Hz。'
    },
    {
      id: 'ch16-rev-q10',
      question: '比較「波源朝靜止觀察者移動」與「觀察者朝靜止波源移動」兩種產生都卜勒效應的物理機制，何者正確？',
      options: [
        { id: 'a', text: '兩者都會讓空氣中的聲波波長 λ 縮短' },
        { id: 'b', text: '波源移動會改變介質中的波長 λ；觀察者移動不改變波長，而是改變每秒攔截波前的次數' },
        { id: 'c', text: '只有波源移動才會改變聽到的頻率' },
        { id: 'd', text: '兩者算出的頻率 f_o 在高速下完全相同' }
      ],
      correctId: 'b',
      explanation: '移動波源壓縮前方波前使波長 λ 變短（分母 1 − v_s/v）；移動觀察者則在波長不變的情況下迎面截獲更多密部（分子 1 + v_o/v）。'
    }
  ]
}
