import type { ChapterConceptMap } from './types'

export const CH10_CONCEPT_MAP: ChapterConceptMap = {
  chapterNumber: 10,
  chapterKey: 'ch10',
  partLabel: 'Part II · 轉動與簡諧運動 (Rotation & Oscillations) · Chapter 10',
  titleZh: '簡諧運動與彈性',
  subtitleEn: 'Simple Harmonic Motion and Elasticity',
  introStory:
    '短跑義肢的碳纖維彎曲蓄能、喇叭振膜每秒來回千次、汽車避震器迅速撫平震動，以及大海潮汐與芬迪灣的驚人共振——背後都源於「恢復力與形變」的物理。本章從理想彈簧與單擺出發，延伸到阻尼、共振與真實固體材料的彈性模數。',
  groups: [
    {
      id: 'g1-shm-energy',
      labelZh: '簡諧運動與能量',
      labelEn: 'SHM & Energy',
      descriptionZh: '建立虎克定律恢復力、參考圓投影運動學，以及彈性位能與力學能守恆。',
      color: 'indigo'
    },
    {
      id: 'g2-pendulum-resonance',
      labelZh: '擺動、阻尼與共振',
      labelEn: 'Pendulums, Damping & Resonance',
      descriptionZh: '比較單擺與物理擺週期，並探索阻尼抑制振盪與外力頻率匹配的共振奇觀。',
      color: 'amber'
    },
    {
      id: 'g3-elasticity',
      labelZh: '彈性形變與應力應變',
      labelEn: 'Elastic Deformation & Stress–Strain',
      descriptionZh: '認識楊氏、剪力與體積三大彈性模數，並判讀應力–應變曲線與彈性極限。',
      color: 'emerald'
    }
  ],
  concepts: [
    {
      slug: 'c1-spring-hookes-law',
      badge: '10-1',
      groupId: 'g1-shm-energy',
      titleZh: '虎克定律與理想彈簧',
      titleEn: "Hooke's Law & the Ideal Spring",
      summaryZh: '理解恢復力 Fₓ = −kx 的負號意義、勁度常數 k 與切割彈簧對剛性的影響。',
      estimatedMinutes: 6,
      learnSectionId: 'ch10-c1-learn',
      practiceSectionId: 'ch10-c1-practice',
      flashcards: [
        {
          id: 'ch10-c1-fc1',
          termZh: '虎克定律恢復力',
          termEn: "Hooke's Law Restoring Force",
          definition: '理想彈簧對外施展的恢復力為 Fₓ = −kx，負號代表力的方向永遠指向平衡位置（x = 0）。',
          example: '勁度常數 k = 320 N/m 的輪胎氣壓計壓縮 0.020 m，所需外力為 6.4 N。'
        },
        {
          id: 'ch10-c1-fc2',
          termZh: '切割彈簧效應',
          termEn: 'Cutting a Spring',
          definition: '將一條均勻彈簧等分成 N 段時，每小段在同樣受力下伸長量變為 1/N，因此勁度常數變為 Nk（越短越硬）。',
          example: '把 10 圈彈簧剪成兩半，每一半的 k 會變成原本的 2 倍。'
        }
      ],
      quizQuestions: [
        {
          id: 'ch10-c1-q1',
          question: '一支輪胎氣壓計內彈簧常數 k = 320 N/m，當彈簧被壓縮 x = 2.0 cm（0.020 m）時，施加的外力大小是多少？',
          options: [
            { id: 'a', text: '3.2 N' },
            { id: 'b', text: '6.4 N' },
            { id: 'c', text: '16 N' },
            { id: 'd', text: '640 N' }
          ],
          correctId: 'b',
          explanation: 'F_applied = kx = 320 × 0.020 = 6.4 N（恢復力為 −6.4 N）。'
        },
        {
          id: 'ch10-c1-q2',
          question: '將一條彈簧常數為 k 的均勻彈簧對半剪開，其中一半的新彈簧常數為何？',
          options: [
            { id: 'a', text: '0.5 k' },
            { id: 'b', text: 'k（不變）' },
            { id: 'c', text: '2 k' },
            { id: 'd', text: '4 k' }
          ],
          correctId: 'c',
          explanation: '長度減半時相同拉力只會伸長一半，因此彈簧更硬，k_new = 2k。'
        },
        {
          id: 'ch10-c1-q3',
          question: '理想彈簧公式 Fₓ = −kx 中的負號代表什麼物理意義？',
          options: [
            { id: 'a', text: '彈簧常數 k 是負的' },
            { id: 'b', text: '恢復力永遠朝向平衡點，與位移方向相反' },
            { id: 'c', text: '彈簧只能被壓縮不能被拉伸' },
            { id: 'd', text: '彈簧會消耗能量' }
          ],
          correctId: 'b',
          explanation: '拉伸（x > 0）時恢復力拉回 −x 方向；壓縮（x < 0）時推回 +x 方向。'
        }
      ],
      problems: [
        {
          id: 'ch10-c1-p1',
          label: '鉛直彈簧的靜平衡伸長量',
          question: '將質量 m = 0.50 kg 的重物掛在勁度常數 k = 98 N/m 的鉛直彈簧下端（g = 9.80 m/s²），求達靜力平衡時的伸長量 d₀。',
          solution: [
            '提示：靜平衡時向上彈力等於向下重力：kd₀ = mg。',
            '步驟 1：mg = 0.50 × 9.80 = 4.90 N。',
            '步驟 2：d₀ = 4.90 / 98 = 0.050 m = 5.0 cm。'
          ]
        }
      ]
    },
    {
      slug: 'c2-reference-circle-shm',
      badge: '10-2',
      groupId: 'g1-shm-energy',
      titleZh: '參考圓與簡諧運動運動學',
      titleEn: 'Reference Circle & SHM Kinematics',
      summaryZh: '用等速圓周投影直覺理解 x(t)、vₓ(t)、aₓ(t) 相位差與 ω = √(k/m)。',
      estimatedMinutes: 7,
      learnSectionId: 'ch10-c2-learn',
      practiceSectionId: 'ch10-c2-practice',
      flashcards: [
        {
          id: 'ch10-c2-fc1',
          termZh: '簡諧運動最大速度與加速度',
          termEn: 'SHM Maximum Speed & Acceleration',
          definition: 'v_max = Aω = 2πfA（發生於平衡點 x = 0）；a_max = Aω² = A(2πf)²（發生於端點 x = ±A）。',
          example: '頻率 1.0 kHz、振幅 0.20 mm 的喇叭振膜，最大加速度高達約 7900 m/s²（超過 800g！）。'
        },
        {
          id: 'ch10-c2-fc2',
          termZh: '彈簧振盪角頻率與週期',
          termEn: 'Spring Angular Frequency & Period',
          definition: 'ω = √(k/m)，週期 T = 2π√(m/k)，與振幅 A 無關！',
          example: '無重力太空站中的太空人就是靠測量振盪椅的週期 T 來算出自身體重。'
        }
      ],
      quizQuestions: [
        {
          id: 'ch10-c2-q1',
          question: '一片喇叭振膜以頻率 f = 1.0 kHz、振幅 A = 0.20 mm（2.0×10⁻⁴ m）做簡諧振動，它的最大速率 v_max 最接近多少？',
          options: [
            { id: 'a', text: '0.20 m/s' },
            { id: 'b', text: '1.26 m/s' },
            { id: 'c', text: '6.28 m/s' },
            { id: 'd', text: '790 m/s' }
          ],
          correctId: 'b',
          explanation: 'v_max = A(2πf) = (2.0×10⁻⁴)(2π×1000) ≈ 1.26 m/s。'
        },
        {
          id: 'ch10-c2-q2',
          question: '在簡諧運動中，當振子通過「平衡點 x = 0」的瞬間，速度與加速度的大小分別處於什麼狀態？',
          options: [
            { id: 'a', text: '速度為 0，加速度最大' },
            { id: 'b', text: '速度最大，加速度為 0' },
            { id: 'c', text: '兩者同時最大' },
            { id: 'd', text: '兩者同時為 0' }
          ],
          correctId: 'b',
          explanation: 'x = 0 時恢復力 F = −kx = 0 故 a = 0；所有位能都轉為動能故速率最大。'
        },
        {
          id: 'ch10-c2-q3',
          question: '太空人質量量測椅的彈簧常數 k = 606 N/m、空椅重 12.0 kg，測得振動週期 T = 2.41 s。太空人本人的質量最接近多少？',
          options: [
            { id: 'a', text: '65.2 kg' },
            { id: 'b', text: '77.2 kg' },
            { id: 'c', text: '89.2 kg' },
            { id: 'd', text: '101 kg' }
          ],
          correctId: 'b',
          explanation: 'm_total = kT²/(4π²) ≈ 89.2 kg，減去空椅 12.0 kg 得太空人質量約 77.2 kg。'
        }
      ],
      problems: [
        {
          id: 'ch10-c2-p1',
          label: '算出喇叭振膜承受的 g 值',
          question: '接續喇叭振膜條件（f = 1000 Hz，A = 2.0×10⁻⁴ m），求最大加速度 a_max 相當於幾倍重力加速度 g（g = 9.80 m/s²）？',
          solution: [
            '提示：代入 a_max = A(2πf)² 再除以 9.80。',
            '步驟 1：a_max = (2.0×10⁻⁴)(2π×1000)² ≈ 7896 m/s²。',
            '步驟 2：7896 / 9.80 ≈ 806 g（超過太空人所能承受的百倍！）。'
          ]
        }
      ]
    },
    {
      slug: 'c3-shm-energy',
      badge: '10-3',
      groupId: 'g1-shm-energy',
      titleZh: '彈性位能與力學能守恆',
      titleEn: 'Elastic Potential Energy & Conservation',
      summaryZh: '掌握 PE_elastic = ½kx² 與總能 E = ½mv² + mgh + ½kx² 的動態轉換。',
      estimatedMinutes: 6,
      learnSectionId: 'ch10-c3-learn',
      practiceSectionId: 'ch10-c3-practice',
      flashcards: [
        {
          id: 'ch10-c3-fc1',
          termZh: '彈性位能',
          termEn: 'Elastic Potential Energy',
          definition: '儲存在伸長或壓縮理想彈簧中的能量：PE_elastic = ½kx²，恆 ≥ 0，拉伸與壓縮同樣距離儲存相同能量。',
          example: '短跑選手的碳纖維義肢就像彈簧，落地壓縮蓄能、離地回彈推人前進。'
        },
        {
          id: 'ch10-c3-fc2',
          termZh: '鉛直彈簧自由落下最大距離',
          termEn: 'Vertical Spring Max Drop',
          definition: '物體從原長彈簧下端靜止釋放，落下最大伸長量為 h₀ = 2mg/k，正好是靜平衡伸長量 d₀ 的 2 倍！',
          example: 'k = 28 N/m、m = 0.20 kg 時，靜平衡在 7 cm，但靜止釋放會一路落到 14 cm 才折返。'
        }
      ],
      quizQuestions: [
        {
          id: 'ch10-c3-q1',
          question: '水平彈簧振子（m = 0.200 kg、k = 545 N/m）拉開至振幅 A = 4.50 cm 後靜止釋放，通過平衡點 x = 0 時的速率最接近多少？',
          options: [
            { id: 'a', text: '1.20 m/s' },
            { id: 'b', text: '2.03 m/s' },
            { id: 'c', text: '2.35 m/s' },
            { id: 'd', text: '4.70 m/s' }
          ],
          correctId: 'c',
          explanation: 'E = ½kA² ≈ 0.552 J；x = 0 時 v_max = √(2E/m) ≈ 2.35 m/s。'
        },
        {
          id: 'ch10-c3-q2',
          question: '將一個質量 m = 0.20 kg 的球掛在原長彈簧（k = 28 N/m）下端後「由靜止放手」，它能落下的最大距離 h₀ 是多少（g = 9.8 m/s²）？',
          options: [
            { id: 'a', text: '0.070 m' },
            { id: 'b', text: '0.14 m' },
            { id: 'c', text: '0.28 m' },
            { id: 'd', text: '0.56 m' }
          ],
          correctId: 'b',
          explanation: 'mgh₀ = ½kh₀² ⇒ h₀ = 2mg/k = 2(0.20)(9.8)/28 = 0.14 m（是靜平衡伸長量 0.07 m 的 2 倍！）。'
        },
        {
          id: 'ch10-c3-q3',
          question: '一個水平彈簧振子從原長壓縮了 −A，另一個拉伸了 +A，哪一個儲存的彈性位能比較大？',
          options: [
            { id: 'a', text: '拉伸 +A 的較大' },
            { id: 'b', text: '壓縮 −A 的較大' },
            { id: 'c', text: '兩者完全相同（皆為 ½kA²）' },
            { id: 'd', text: '壓縮時位能為負' }
          ],
          correctId: 'c',
          explanation: 'PE_elastic = ½kx² 中 x² 恆正，因此拉伸與壓縮同樣距離儲存相同能量。'
        }
      ],
      problems: [
        {
          id: 'ch10-c3-p1',
          label: '半振幅處的能量分配',
          question: '水平彈簧振子振幅為 A，當振子位於 x = 0.5 A 時，彈性位能與動能各占總力學能的百分之多少？',
          solution: [
            '提示：將 x = 0.5 A 代入 ½kx²，再與 ½kA² 比較。',
            '步驟 1：PE / E = (0.5 A)² / A² = 0.25 = 25%。',
            '步驟 2：KE / E = 1 − 25% = 75%。'
          ]
        }
      ]
    },
    {
      slug: 'c4-simple-physical-pendulum',
      badge: '10-4',
      groupId: 'g2-pendulum-resonance',
      titleZh: '單擺與物理擺',
      titleEn: 'Simple & Physical Pendulums',
      summaryZh: '理解小角度單擺 T = 2π√(L/g) 與質量無關，並延伸到走路腿部的物理擺週期。',
      estimatedMinutes: 6,
      learnSectionId: 'ch10-c4-learn',
      practiceSectionId: 'ch10-c4-practice',
      flashcards: [
        {
          id: 'ch10-c4-fc1',
          termZh: '單擺週期',
          termEn: 'Simple Pendulum Period',
          definition: '在小角度（θ ≤ 10°）近似下，單擺週期 T = 2π√(L/g)，僅取決於擺長 L 與重力加速度 g，與擺錘質量 m 無關。',
          example: '要做出週期恰好 1.00 秒的擺鐘（地球 g = 9.80 m/s²），擺長須為 0.248 m。'
        },
        {
          id: 'ch10-c4-fc2',
          termZh: '物理擺',
          termEn: 'Physical Pendulum',
          definition: '繞非質心支點擺動的真實剛體，小角度角頻率 ω = √(mgL/I)，其中 L 為支點到質心的距離。',
          example: '人類放鬆走路時，大腿像均勻細桿繞髖關節擺動，自然單步時間約 0.73 s。'
        }
      ],
      quizQuestions: [
        {
          id: 'ch10-c4-q1',
          question: '在地球上（g = 9.80 m/s²），若想製作一個完整來回週期恰好為 T = 1.00 s 的小角度單擺，擺長 L 應該是多少？',
          options: [
            { id: 'a', text: '0.124 m' },
            { id: 'b', text: '0.248 m' },
            { id: 'c', text: '0.496 m' },
            { id: 'd', text: '1.00 m' }
          ],
          correctId: 'b',
          explanation: 'L = gT² / (4π²) = 9.80 × 1.00 / (4π²) ≈ 0.248 m。'
        },
        {
          id: 'ch10-c4-q2',
          question: '若把一座在地球上走得很準的擺鐘帶到月球（重力約地球 1/6），它的擺動週期會如何變化？',
          options: [
            { id: 'a', text: '變快（週期變短）' },
            { id: 'b', text: '變慢（週期變長為約 √6 倍）' },
            { id: 'c', text: '完全不變' },
            { id: 'd', text: '停止擺動' }
          ],
          correctId: 'b',
          explanation: 'T ∝ 1/√g，重力越小恢復力越弱，週期變長約 2.45 倍。'
        },
        {
          id: 'ch10-c4-q3',
          question: '小角度單擺的擺錘質量從 100 g 換成 500 g，其週期 T 會如何改變？',
          options: [
            { id: 'a', text: '變長為 5 倍' },
            { id: 'b', text: '變長為 √5 倍' },
            { id: 'c', text: '維持不變' },
            { id: 'd', text: '變短為 1/5' }
          ],
          correctId: 'c',
          explanation: '重力恢復力矩與轉動慣量都正比於 m，因此 m 在 T = 2π√(L/g) 中完全消去。'
        }
      ],
      problems: [
        {
          id: 'ch10-c4-p1',
          label: '走路的物理擺節奏',
          question: '將長 L_leg = 0.80 m 的腿部簡化為均勻細桿繞髖關節擺動（I = ⅓mL_leg²，質心距離 L = ½L_leg），計算單步向前擺動的時間（半週期 t = ½T）。',
          solution: [
            '提示：代入 T = 2π√(2L_leg / 3g) 後除以 2。',
            '步驟 1：t = π√[(2 × 0.80) / (3 × 9.80)] = π√0.0544 ≈ 0.73 s。',
            '結論：這正是人們輕鬆散步時的自然跨步節奏！'
          ]
        }
      ]
    },
    {
      slug: 'c5-damped-harmonic-motion',
      badge: '10-5',
      groupId: 'g2-pendulum-resonance',
      titleZh: '阻尼簡諧運動',
      titleEn: 'Damped Harmonic Motion',
      summaryZh: '比較無阻尼、欠阻尼、臨界阻尼與過阻尼的衰減曲線與汽車避震器應用。',
      estimatedMinutes: 5,
      learnSectionId: 'ch10-c5-learn',
      practiceSectionId: 'ch10-c5-practice',
      flashcards: [
        {
          id: 'ch10-c5-fc1',
          termZh: '臨界阻尼',
          termEn: 'Critical Damping',
          definition: '系統在不發生來回振盪的前提下，以「最短時間」平順回歸平衡位置的阻尼狀態。',
          example: '高級儀表板指針與自動門油壓器常希望接近臨界阻尼。'
        },
        {
          id: 'ch10-c5-fc2',
          termZh: '欠阻尼 vs. 過阻尼',
          termEn: 'Underdamped vs. Overdamped',
          definition: '欠阻尼會伴隨振幅遞減的振盪；過阻尼不會振盪但因阻力過大，回歸平衡速度慢。',
          example: '汽車避震器若老化（阻尼太小）就會像跳跳床一樣反覆晃動。'
        }
      ],
      quizQuestions: [
        {
          id: 'ch10-c5-q1',
          question: '哪一種阻尼狀態能讓受擾動的系統「不來回晃動」且用「最短時間」回到平衡位置？',
          options: [
            { id: 'a', text: '無阻尼' },
            { id: 'b', text: '欠阻尼' },
            { id: 'c', text: '臨界阻尼' },
            { id: 'd', text: '過阻尼' }
          ],
          correctId: 'c',
          explanation: '臨界阻尼（ζ = 1）剛好介於振盪與緩慢爬回之間，回歸最快。'
        },
        {
          id: 'ch10-c5-q2',
          question: '汽車壓過減速丘後，若車身上下來回彈跳了五六次才停下來，代表避震器可能處於什麼狀態？',
          options: [
            { id: 'a', text: '過阻尼' },
            { id: 'b', text: '欠阻尼程度過高（阻尼液不足或老化）' },
            { id: 'c', text: '完美臨界阻尼' },
            { id: 'd', text: '完全共振' }
          ],
          correctId: 'b',
          explanation: '阻尼係數太小會使機械能耗散過慢，導致明顯的多次震盪。'
        },
        {
          id: 'ch10-c5-q3',
          question: '阻尼振盪中，系統的總力學能隨時間如何變化？',
          options: [
            { id: 'a', text: '維持不變' },
            { id: 'b', text: '持續增加' },
            { id: 'c', text: '隨時間逐漸遞減（轉化為熱能）' },
            { id: 'd', text: '週期性歸零' }
          ],
          correctId: 'c',
          explanation: '摩擦力或流體阻力做負功，使振動機械能持續耗散。'
        }
      ],
      problems: [
        {
          id: 'ch10-c5-p1',
          label: '比較四種阻尼設計取捨',
          question: '為什麼醫院自動門或磅秤指針不應該設計成「阻尼越大越好（極度過阻尼）」？請以阻尼特性說明。',
          solution: [
            '提示：思考極大阻力下回歸平衡的時間。',
            '步驟 1：過阻尼雖然不會晃動，但阻力過強會讓門或指針緩慢「爬行」很久才歸位。',
            '步驟 2：實務上會選接近臨界阻尼或輕微欠阻尼，在速度與穩定間取得最佳平衡。'
          ]
        }
      ]
    },
    {
      slug: 'c6-driven-resonance',
      badge: '10-6',
      groupId: 'g2-pendulum-resonance',
      titleZh: '受驅振動與共振',
      titleEn: 'Driven Harmonic Motion & Resonance',
      summaryZh: '理解驅動頻率等於自然頻率 f_d = f₀ 時持續作正功引發的驚人振幅放大。',
      estimatedMinutes: 6,
      learnSectionId: 'ch10-c6-learn',
      practiceSectionId: 'ch10-c6-practice',
      flashcards: [
        {
          id: 'ch10-c6-fc1',
          termZh: '共振',
          termEn: 'Resonance',
          definition: '當週期性外力驅動頻率 f_d 接近系統自然頻率 f₀，且施力與速度同向持續做正功時，振幅會急劇放大。',
          example: '加拿大芬迪灣自然週期（12.5 h）極接近月球潮汐週期（12.42 h），激發出高達 15 m 的全球最大潮差！'
        },
        {
          id: 'ch10-c6-fc2',
          termZh: '自然頻率',
          termEn: 'Natural Frequency (f₀)',
          definition: '系統在沒有外力驅動下自由振動時的固有頻率，由結構剛性與質量決定（如單擺取決於 L、彈簧取決於 √(k/m)）。',
          example: '推鞦韆時配合鞦韆的自然頻率在對的瞬間施力，就能越盪越高。'
        }
      ],
      quizQuestions: [
        {
          id: 'ch10-c6-q1',
          question: '加拿大芬迪灣（Bay of Fundy）為什麼能產生高達約 15 公尺的驚人潮差？',
          options: [
            { id: 'a', text: '因為那裡離月球特別近' },
            { id: 'b', text: '因為海灣自然振盪週期（12.5 h）與潮汐週期（12.42 h）幾乎相同，產生強烈共振' },
            { id: 'c', text: '因為海水鹽度極高' },
            { id: 'd', text: '因為灣底有海底火山' }
          ],
          correctId: 'b',
          explanation: '驅動頻率匹配自然頻率使海水每次都被推得更高，形成壯觀的潮汐共振。'
        },
        {
          id: 'ch10-c6-q2',
          question: '推朋友盪鞦韆時，怎樣施力最容易讓振幅越盪越大？',
          options: [
            { id: 'a', text: '隨機亂推' },
            { id: 'b', text: '配合鞦韆自然頻率，每次都在前進方向與速度同向時推一把（持續作正功）' },
            { id: 'c', text: '逆著速度方向用力拉' },
            { id: 'd', text: '以自然頻率的 10 倍快推' }
          ],
          correctId: 'b',
          explanation: '驅動力與速度同相且頻率等於 f₀ 時，每週期都持續輸入正功。'
        },
        {
          id: 'ch10-c6-q3',
          question: '若增加系統的阻尼係數，共振曲線的尖峰會發生什麼變化？',
          options: [
            { id: 'a', text: '尖峰變得更高更尖' },
            { id: 'b', text: '尖峰變得更矮更寬' },
            { id: 'c', text: '完全消失變成直線' },
            { id: 'd', text: '不改變高度' }
          ],
          correctId: 'b',
          explanation: '阻尼耗散能量，因此會壓低並加寬共振峰值（建築防震阻尼器即利用此原理）。'
        }
      ],
      problems: [
        {
          id: 'ch10-c6-p1',
          label: '橋樑與大樓防共振',
          question: '士兵過吊橋時為何要「便步走」而不要整齊齊步踏步？',
          solution: [
            '提示：比較齊步踏步頻率與橋樑自然頻率。',
            '步驟 1：整齊踏步會形成強大週期性驅動力。',
            '步驟 2：若頻率剛好接近橋樑的自然頻率，就會引發共振使振幅失控甚至斷裂。'
          ]
        }
      ]
    },
    {
      slug: 'c7-elastic-moduli',
      badge: '10-7',
      groupId: 'g3-elasticity',
      titleZh: '三種彈性形變與模數',
      titleEn: "Young's, Shear & Bulk Moduli",
      summaryZh: '比較拉伸壓縮（楊氏 Y）、剪變形（剪力 S）與靜水壓（體積 B）三種彈性形變公式。',
      estimatedMinutes: 7,
      learnSectionId: 'ch10-c7-learn',
      practiceSectionId: 'ch10-c7-practice',
      flashcards: [
        {
          id: 'ch10-c7-fc1',
          termZh: '楊氏模數與剪力模數',
          termEn: "Young's (Y) & Shear (S) Moduli",
          definition: '拉伸／壓縮：F/A = Y(ΔL/L₀)（F 垂直截面積）；剪變形：F/A = S(ΔX/L₀)（F 平行表面）。',
          example: '鋼鐵的楊氏模數約 2.0×10¹¹ Pa，遠比尼龍（3.7×10⁹ Pa）與果凍堅硬。'
        },
        {
          id: 'ch10-c7-fc2',
          termZh: '壓力與體積模數',
          termEn: 'Pressure & Bulk Modulus (B)',
          definition: '壓力 P = F/A 為純量（Pa = N/m²）。體積壓縮：ΔP = −B(ΔV/V₀)，負號確保壓力增加時體積縮小且 B > 0。',
          example: '深海潛艇承受來自四面八方的靜水壓，體積略微壓縮。'
        }
      ],
      quizQuestions: [
        {
          id: 'ch10-c7-q1',
          question: '體重 1080 N 的人雙腳平均分擔站立，單腿股骨長 L₀ = 0.55 m、截面積 A = 7.7×10⁻⁴ m²、受壓楊氏模數 Y = 9.4×10⁹ N/m²。單腿股骨縮短了多少？',
          options: [
            { id: 'a', text: '4.1 × 10⁻⁵ m（約 0.041 mm）' },
            { id: 'b', text: '4.1 × 10⁻³ m（4.1 mm）' },
            { id: 'c', text: '0.041 m（4.1 cm）' },
            { id: 'd', text: '0 m' }
          ],
          correctId: 'a',
          explanation: '單腿受力 F = 540 N；ΔL = FL₀ / (YA) = (540 × 0.55) / (9.4×10⁹ × 7.7×10⁻⁴) ≈ 4.1×10⁻⁵ m。'
        },
        {
          id: 'ch10-c7-q2',
          question: '一塊果凍頂面 0.070 m × 0.070 m、高 0.030 m，以平行頂面的 0.45 N 推力側推後頂部偏移 6.0×10⁻³ m，它的剪力模數 S 約為何？',
          options: [
            { id: 'a', text: '92 N/m²' },
            { id: 'b', text: '460 N/m²' },
            { id: 'c', text: '2300 N/m²' },
            { id: 'd', text: '9400 N/m²' }
          ],
          correctId: 'b',
          explanation: 'S = (F/A) / (ΔX/L₀) = (0.45/0.0049) / (0.006/0.030) ≈ 459 N/m²。'
        },
        {
          id: 'ch10-c7-q3',
          question: '剪應力 F/A 的單位與壓力 P = F/A 相同（皆為 N/m²），但兩者主要差異為何？',
          options: [
            { id: 'a', text: '剪應力的施力方向「平行」於表面，而壓力施力「垂直」於表面' },
            { id: 'b', text: '壓力只存在於固體' },
            { id: 'c', text: '剪應力永遠為負' },
            { id: 'd', text: '沒有任何差異' }
          ],
          correctId: 'a',
          explanation: '壓力是垂直表面的純量壓縮量；剪應力則是平行表面的切向作用力除以面積。'
        }
      ],
      problems: [
        {
          id: 'ch10-c7-p1',
          label: '比較人工關節與骨頭的剛性',
          question: '為何高剛性的鋼製人工骨植體（Y = 2.0×10¹¹ Pa）有時反而會讓周圍天然骨頭（Y ≈ 9.4×10⁹ Pa）退化？',
          solution: [
            '提示：比較相同應變下的受力分配。',
            '步驟 1：鋼的楊氏模數約為骨骼的 20 倍，相同形變下金屬植體會承擔絕大部分負荷。',
            '步驟 2：天然骨骼缺乏應力刺激反而可能發生骨質流失（應力遮蔽效應）。'
          ]
        }
      ]
    },
    {
      slug: 'c8-stress-strain-hooke',
      badge: '10-8',
      groupId: 'g3-elasticity',
      titleZh: '應力、應變與彈性極限',
      titleEn: 'Stress, Strain & Elastic Limit',
      summaryZh: '理解廣義虎克定律（應力 ∝ 應變），並區分比例極限、彈性極限與永久形變。',
      estimatedMinutes: 5,
      learnSectionId: 'ch10-c8-learn',
      practiceSectionId: 'ch10-c8-practice',
      flashcards: [
        {
          id: 'ch10-c8-fc1',
          termZh: '應力與應變',
          termEn: 'Stress & Strain',
          definition: '應力 = F/A（單位 Pa，代表內部單位面積受力）；應變 = 相對形變量 ΔL/L₀（無因次）。',
          example: '虎克定律一般形式指出：在比例極限內，應力與應變呈線性正比。'
        },
        {
          id: 'ch10-c8-fc2',
          termZh: '彈性極限',
          termEn: 'Elastic Limit',
          definition: '材料卸載後仍能完全恢復原本形狀與長度的最大應力門檻；超過此門檻後將留下永久形變。',
          example: '迴紋針輕微彎折會彈回；彎過頭就會永久變形再也回不直。'
        }
      ],
      quizQuestions: [
        {
          id: 'ch10-c8-q1',
          question: '關於「應變（Strain）」的國際單位，下列何者正確？',
          options: [
            { id: 'a', text: '牛頓（N）' },
            { id: 'b', text: '帕斯卡（Pa）' },
            { id: 'c', text: '公尺（m）' },
            { id: 'd', text: '無因次（純比值，無單位）' }
          ],
          correctId: 'd',
          explanation: '應變定義為 ΔL/L₀、ΔX/L₀ 或 ΔV/V₀，上下單位互相消去，因此無單位。'
        },
        {
          id: 'ch10-c8-q2',
          question: '當材料受到的拉伸應力超過「彈性極限（Elastic Limit）」後再把外力完全移除，會發生什麼事？',
          options: [
            { id: 'a', text: '立刻恢復原始長度' },
            { id: 'b', text: '留下永久形變，無法完全彈回原長' },
            { id: 'c', text: '自動縮得比原本更短' },
            { id: 'd', text: '楊氏模數變成無限大' }
          ],
          correctId: 'b',
          explanation: '超過彈性極限代表微觀原子鍵結已發生滑移重排，卸載後會殘留永久應變。'
        },
        {
          id: 'ch10-c8-q3',
          question: '在應力—應變圖的線性比例區內，曲線的「斜率」正好代表什麼物理量？',
          options: [
            { id: 'a', text: '彈性模數（如楊氏模數 Y）' },
            { id: 'b', text: '物體重量' },
            { id: 'c', text: '彈性極限' },
            { id: 'd', text: '原始長度 L₀' }
          ],
          correctId: 'a',
          explanation: 'Stress / Strain = Y，因此線性區越陡峭代表材料越硬、楊氏模數越大。'
        }
      ],
      problems: [
        {
          id: 'ch10-c8-p1',
          label: '計算股骨承受的應變',
          question: '一支原長 L₀ = 0.55 m 的股骨在承受重量時縮短了 ΔL = 4.1 × 10⁻⁵ m，請問這支股骨的應變是多少？',
          solution: [
            '提示：使用 Strain = ΔL / L₀。',
            '步驟 1：Strain = 4.1×10⁻⁵ / 0.55 ≈ 7.45 × 10⁻⁵（約 0.0075%，極為微小！）。'
          ]
        }
      ]
    }
  ],
  reviewSectionId: 'ch10-review',
  reviewQuizQuestions: [
    {
      id: 'ch10-rev-q1',
      question: '理想彈簧振子的運動週期 T = 2π√(m/k) 與下列哪一個物理量「無關」？',
      options: [
        { id: 'a', text: '振子質量 m' },
        { id: 'b', text: '彈簧常數 k' },
        { id: 'c', text: '振幅 A' },
        { id: 'd', text: '角頻率 ω' }
      ],
      correctId: 'c',
      explanation: '只要在虎克定律範圍內，簡諧運動週期與振幅大小完全無關。'
    },
    {
      id: 'ch10-rev-q2',
      question: '把一條均勻彈簧剪成 3 等分，其中 1 小段的新勁度常數是多少？',
      options: [
        { id: 'a', text: 'k/3' },
        { id: 'b', text: 'k' },
        { id: 'c', text: '3k' },
        { id: 'd', text: '9k' }
      ],
      correctId: 'c',
      explanation: '均勻彈簧切分成 N 段後，每小段剛性變為原來的 N 倍。'
    },
    {
      id: 'ch10-rev-q3',
      question: '簡諧運動振子停留在最大位移端點 x = +A 的瞬間，速度與加速度分別為何？',
      options: [
        { id: 'a', text: '速度最大，加速度為 0' },
        { id: 'b', text: '速度為 0，加速度大小最大且指向 −x' },
        { id: 'c', text: '速度與加速度皆為 0' },
        { id: 'd', text: '速度與加速度皆指向 +x' }
      ],
      correctId: 'b',
      explanation: '端點是折返瞬間故 v = 0，此時恢復力最大且指向平衡點。'
    },
    {
      id: 'ch10-rev-q4',
      question: '如果把簡諧運動的頻率 f 加倍、振幅 A 維持不變，最大加速度 a_max = A(2πf)² 會變成原本幾倍？',
      options: [
        { id: 'a', text: '2 倍' },
        { id: 'b', text: '4 倍' },
        { id: 'c', text: '8 倍' },
        { id: 'd', text: '不變' }
      ],
      correctId: 'b',
      explanation: '最大加速度與頻率平方成正比，f 加倍時 a_max 變為 4 倍。'
    },
    {
      id: 'ch10-rev-q5',
      question: '水平彈簧振子在 x = 0 處總力學能為 10 J，當運動到端點 x = ±A 時，彈性位能是多少？',
      options: [
        { id: 'a', text: '0 J' },
        { id: 'b', text: '5 J' },
        { id: 'c', text: '10 J' },
        { id: 'd', text: '20 J' }
      ],
      correctId: 'c',
      explanation: '無摩擦時力學能守恆，端點動能為 0，故 10 J 全部儲存為彈性位能。'
    },
    {
      id: 'ch10-rev-q6',
      question: '哪一種日常週期運動「不屬於」簡諧運動（SHM）？',
      options: [
        { id: 'a', text: '小角度擺動的單擺' },
        { id: 'b', text: '遵守虎克定律的彈簧振子' },
        { id: 'c', text: '在堅硬地面等高反覆彈跳的鋼球' },
        { id: 'd', text: '參考圓在直徑上的等速投影' }
      ],
      correctId: 'c',
      explanation: '鋼球受力為常數重力而非 F = −kx，雖具週期性但不是簡諧運動。'
    },
    {
      id: 'ch10-rev-q7',
      question: '關於小角度單擺，下列哪一項改變會讓它的週期變長？',
      options: [
        { id: 'a', text: '把擺錘質量加倍' },
        { id: 'b', text: '把擺長 L 變長' },
        { id: 'c', text: '把重力加速度 g 變大' },
        { id: 'd', text: '把振幅從 3° 改成 6°' }
      ],
      correctId: 'b',
      explanation: 'T = 2π√(L/g)，擺長 L 增加會直接讓週期變長。'
    },
    {
      id: 'ch10-rev-q8',
      question: '關於共振現象，下列敘述何者錯誤？',
      options: [
        { id: 'a', text: '驅動頻率接近自然頻率時振幅劇增' },
        { id: 'b', text: '驅動力持續與速度同向做正功' },
        { id: 'c', text: '增加阻尼會讓共振尖峰變得更高' },
        { id: 'd', text: '芬迪灣超大潮差是潮汐共振的實例' }
      ],
      correctId: 'c',
      explanation: '增加阻尼會耗散能量，使共振峰值變矮變寬而非更高。'
    },
    {
      id: 'ch10-rev-q9',
      question: '將一本厚書平放在桌面，用手平行於封面往側邊推歪。這種形變對應哪一種彈性模數？',
      options: [
        { id: 'a', text: '楊氏模數 Y' },
        { id: 'b', text: '剪力模數 S' },
        { id: 'c', text: '體積模數 B' },
        { id: 'd', text: '彈簧常數 k' }
      ],
      correctId: 'b',
      explanation: '施力平行於表面造成側向位移 ΔX，屬於剪變形（Shear modulus S）。'
    },
    {
      id: 'ch10-rev-q10',
      question: '在應力—應變曲線上，若卸載後材料「無法」回到原本長度，代表先前受力已超過何者？',
      options: [
        { id: 'a', text: '自然頻率' },
        { id: 'b', text: '彈性極限' },
        { id: 'c', text: '零位面' },
        { id: 'd', text: '臨界阻尼' }
      ],
      correctId: 'b',
      explanation: '超過彈性極限後材料會產生永久形變。'
    }
  ]
}
