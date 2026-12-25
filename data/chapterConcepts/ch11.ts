import type { ChapterConceptMap } from './types'

export const CH11_CONCEPT_MAP: ChapterConceptMap = {
  chapterNumber: 11,
  chapterKey: 'ch11',
  partLabel: 'Part III · 流體與熱力學 (Fluids & Thermodynamics) · Chapter 11',
  titleZh: '流體力學',
  subtitleEn: 'Fluids',
  introStory:
    '龍捲風高速旋轉的空氣為何能輕易掀翻整片屋頂？鋼鐵鑄造的巨輪又為何能安穩漂浮在海上？從靜止水壩承受的深度壓力、修車廠輕鬆舉車的液壓千斤頂，到飛機升空與細窄血管裡的壓降，液體與氣體同屬於「流體」，全都遵循同一套壓力、浮力與能量守恆規律。',
  groups: [
    {
      id: 'g1-static-basics',
      labelZh: '靜流體基礎與壓力',
      labelEn: 'Static Fluids & Pressure',
      descriptionZh: '認識密度、比重與純量壓力，掌握靜水壓與深度關係及各類壓力計的量測原理。',
      color: 'indigo'
    },
    {
      id: 'g2-hydrostatic-principles',
      labelZh: '靜力學原理與應用',
      labelEn: 'Hydrostatic Principles',
      descriptionZh: '透過帕斯卡原理打造省力液壓機械，並以阿基米德原理預測所有物體的浮沉與載重。',
      color: 'amber'
    },
    {
      id: 'g3-fluid-dynamics',
      labelZh: '流體動力學與黏性流',
      labelEn: 'Fluid Dynamics & Viscous Flow',
      descriptionZh: '從理想流體的連續方程式與伯努利定理，一路走進真實黏性流體與帕肅葉定律。',
      color: 'emerald'
    }
  ],
  concepts: [
    {
      slug: 'c1-density-and-pressure',
      badge: '11-1',
      groupId: 'g1-static-basics',
      titleZh: '質量密度、比重與壓力',
      titleEn: 'Mass Density, Specific Gravity & Pressure',
      summaryZh: '比較不同物質的質量密度與比重，並透過接觸面積實驗體會壓力 P = F / A 的物理意義。',
      estimatedMinutes: 7,
      learnSectionId: 'ch11-c1-learn',
      practiceSectionId: 'ch11-c1-practice',
      flashcards: [
        {
          id: 'c1-fc1',
          termZh: '質量密度',
          termEn: 'Mass Density (ρ)',
          definition: '物質單位體積所含的質量，定義為 ρ = m / V，SI 單位為 kg/m³。',
          example: '純水在 4 °C 時密度為 1000 kg/m³；黃金高達 19,300 kg/m³。'
        },
        {
          id: 'c1-fc2',
          termZh: '比重',
          termEn: 'Specific Gravity (SG)',
          definition: '物質密度相對於 4 °C 純水密度（1000 kg/m³）的無因次比值：SG = ρ / ρ_water。',
          example: '水銀密度為 13,600 kg/m³，因此比重為 13.6（沒有單位）。'
        },
        {
          id: 'c1-fc3',
          termZh: '壓力',
          termEn: 'Pressure (P)',
          definition: '作用於表面的垂直正向力大小除以受力面積：P = F / A。壓力是純量，SI 單位為 Pa（N/m²）。',
          example: '雪地猞猁擁有寬大的腳掌，藉由增加面積 A 來大幅降低對雪地的壓力而不會下陷。'
        }
      ],
      quizQuestions: [
        {
          id: 'c1-q1',
          question: '一塊均質鋁塊若被均勻切成體積完全相等的兩半，每一半的密度與比重會如何變化？',
          options: [
            { id: 'a', text: '兩者都變為原本的一半' },
            { id: 'b', text: '密度不變，比重減半' },
            { id: 'c', text: '兩者都維持不變' },
            { id: 'd', text: '兩者都變為原本的兩倍' }
          ],
          correctId: 'c',
          explanation: '質量與體積同時減半，比值 ρ = m / V 不變；比重是相對於 4 °C 水密度的比值，因此也完全不變。'
        },
        {
          id: 'c1-q2',
          question: '關於靜止流體所產生的「壓力」與其施加在容器內壁上的「力」，下列敘述何者正確？',
          options: [
            { id: 'a', text: '壓力是向量，方向恆朝下' },
            { id: 'b', text: '壓力是純量，但流體對接觸面施力必垂直於表面' },
            { id: 'c', text: '流體只對容器底部施力，不對側壁施力' },
            { id: 'd', text: '壓力的 SI 單位是 kg/m²' }
          ],
          correctId: 'b',
          explanation: '壓力 P = F / A 是純量；若靜止流體對壁面有切線分力，依牛頓第三定律壁面會反施切線力使流體開始流動，因此受力必垂直表面。'
        },
        {
          id: 'c1-q3',
          question: '泳者手背面積為 8.4 × 10⁻³ m²，所處水深處的絕對壓力為 1.2 × 10⁵ Pa。水對其手背施加的垂直力大小約為何？',
          options: [
            { id: 'a', text: '14 N' },
            { id: 'b', text: '100 N' },
            { id: 'c', text: '1008 N' },
            { id: 'd', text: '1.4 × 10⁷ N' }
          ],
          correctId: 'c',
          explanation: '由 F = PA = (1.2 × 10⁵ Pa)(8.4 × 10⁻³ m²) = 1008 N（約 1.0 × 10³ N）。'
        }
      ],
      problems: [
        {
          id: 'c1-p1',
          label: '例題 11-1｜人體血液重量占比（基礎）',
          question: '一位體重 690 N 的成人體內約有 5.2 × 10⁻³ m³ 的全血（ρ = 1060 kg/m³，g = 9.80 m/s²）。求血液的總重量及其佔體重的百分比。',
          solution: [
            '血液質量 m = ρV = (1060 kg/m³)(5.2 × 10⁻³ m³) = 5.512 kg。',
            '血液重量 W = mg = 5.512 × 9.80 ≈ 54.0 N。',
            '佔體重比例 = 54.0 / 690 × 100% ≈ 7.8%。'
          ]
        }
      ]
    },
    {
      slug: 'c2-pressure-and-depth',
      badge: '11-2',
      groupId: 'g1-static-basics',
      titleZh: '靜止流體的壓力與深度',
      titleEn: 'Hydrostatic Pressure & Depth',
      summaryZh: '操作異形容器探針驗證 P₂ = P₁ + ρgh，破解「水量多壓力就大」的直覺迷思。',
      estimatedMinutes: 7,
      learnSectionId: 'ch11-c2-learn',
      practiceSectionId: 'ch11-c2-practice',
      flashcards: [
        {
          id: 'c2-fc1',
          termZh: '靜水壓力公式',
          termEn: 'Hydrostatic Pressure',
          definition: '密度均勻的不可壓縮靜止流體中，深度差 h 兩點的壓力關係為 P₂ = P₁ + ρgh。',
          example: '在淡水中每下潛約 10.3 m，壓力就會增加 1 個大氣壓（1.013 × 10⁵ Pa）。'
        },
        {
          id: 'c2-fc2',
          termZh: '等高面等壓',
          termEn: 'Equal Depth, Equal Pressure',
          definition: '連通且同種靜止流體中，只要位於同一水平高度，不論容器形狀寬窄或上方水量多寡，壓力皆完全相等。',
          example: '一座長 200 km 的湖泊與一堵等高、厚僅 1 cm 的水膜，對水壩產生的靜水壓力完全相同。'
        }
      ],
      quizQuestions: [
        {
          id: 'c2-q1',
          question: '三個形狀完全不同的連通容器（廣口、細管、傾斜管）裝有相同深度的純水，底部壓力何者最大？',
          options: [
            { id: 'a', text: '裝水量最多的廣口容器' },
            { id: 'b', text: '水位柱看起來最長的傾斜管' },
            { id: 'c', text: '截面最小的細管' },
            { id: 'd', text: '三者底部壓力完全相等' }
          ],
          correctId: 'd',
          explanation: '靜止流體壓力 P = P₁ + ρgh 只取決於流體密度 ρ、重力 g 與垂直深度 h，與容器形狀或總水量無關。'
        },
        {
          id: 'c2-q2',
          question: '一位泳池潛水員位於水深 5.50 m 處，水面大氣壓為 1.01 × 10⁵ Pa，水密度 1000 kg/m³。他周圍的絕對壓力約為多少？',
          options: [
            { id: 'a', text: '5.39 × 10⁴ Pa' },
            { id: 'b', text: '1.01 × 10⁵ Pa' },
            { id: 'c', text: '1.55 × 10⁵ Pa' },
            { id: 'd', text: '2.55 × 10⁵ Pa' }
          ],
          correctId: 'c',
          explanation: 'P₂ = P₁ + ρgh = 1.01 × 10⁵ + (1000)(9.80)(5.50) = 1.01 × 10⁵ + 0.539 × 10⁵ ≈ 1.55 × 10⁵ Pa。'
        },
        {
          id: 'c2-q3',
          question: '人從平躺改為站立時，心臟下方 1.35 m 處足部動脈相較於心臟的靜水壓會如何變化？（血液密度 ρ = 1060 kg/m³）',
          options: [
            { id: 'a', text: '降低約 1.40 × 10⁴ Pa' },
            { id: 'b', text: '升高約 1.40 × 10⁴ Pa' },
            { id: 'c', text: '完全不變' },
            { id: 'd', text: '升高約 1.01 × 10⁵ Pa' }
          ],
          correctId: 'b',
          explanation: '站立時足部低於心臟 h = 1.35 m，額外血柱壓力 ΔP = ρgh = (1060)(9.80)(1.35) ≈ 1.40 × 10⁴ Pa。'
        }
      ],
      problems: [
        {
          id: 'c2-p1',
          label: '例題 11-2｜水壩承受的總水平推力（進階）',
          question: '一座垂直矩形水壩寬 40 m、蓄水深度為 20 m（純水密度 1000 kg/m³，忽略兩側相同大氣壓）。求水對水壩施加的總靜水推力。',
          solution: [
            '表壓隨深度線性增加：水面為 0，壩底為 ρgH = (1000)(9.80)(20) = 1.96 × 10⁵ Pa。',
            '平均表壓 P_avg = ½ ρgH = 9.80 × 10⁴ Pa。',
            '總面積 A = W × H = 40 × 20 = 800 m²。',
            '總水平推力 F = P_avg × A = (9.80 × 10⁴)(800) = 7.84 × 10⁷ N。'
          ]
        }
      ]
    },
    {
      slug: 'c3-pressure-gauges',
      badge: '11-3',
      groupId: 'g1-static-basics',
      titleZh: '氣壓計、U 形管與表壓／絕對壓',
      titleEn: 'Pressure Gauges & Atmospheric Pressure',
      summaryZh: '切換水銀氣壓計與開口 U 形管壓力計，換算 Pa、atm、mmHg、psi 並驗證抽水井極限。',
      estimatedMinutes: 7,
      learnSectionId: 'ch11-c3-learn',
      practiceSectionId: 'ch11-c3-practice',
      flashcards: [
        {
          id: 'c3-fc1',
          termZh: '表壓力',
          termEn: 'Gauge Pressure',
          definition: '待測絕對壓力相對於外部大氣壓力的差值：P_gauge = P_abs − P_atm。真空包裝的表壓為負值。',
          example: '胎壓計讀到 220 kPa 指的是高於大氣壓 220 kPa，實際絕對壓力約為 321 kPa。'
        },
        {
          id: 'c3-fc2',
          termZh: '標準大氣壓',
          termEn: 'Standard Atmosphere (1 atm)',
          definition: '海平面標準氣壓，等於 1.013 × 10⁵ Pa ≈ 760 mmHg ≈ 14.7 psi，足以支撐約 10.3 m 高的水柱。',
          example: '在沒有大氣壓的月球表面，普通吸管完全無法把飲料吸起來。'
        }
      ],
      quizQuestions: [
        {
          id: 'c3-q1',
          question: '為什麼置於地面的抽水幫浦再強力，也無法直接從 15 m 深的井中把水抽上來？',
          options: [
            { id: 'a', text: '水的密度太小無法被吸住' },
            { id: 'b', text: '抽水靠外部大氣壓推升水柱，1 atm 最多只支撐約 10.3 m 水柱' },
            { id: 'c', text: '水管越長摩擦力一定無限大' },
            { id: 'd', text: '15 m 深處的水已經結冰' }
          ],
          correctId: 'b',
          explanation: '即使抽水機頂端達到完全真空，h_max = P_atm / (ρg) = 1.013×10⁵ / (1000×9.80) ≈ 10.3 m，深井須改用沉水式幫浦由底部上推。'
        },
        {
          id: 'c3-q2',
          question: '某真空密封食品罐內部壓力低於外界大氣壓 30 kPa，外界大氣壓為 101 kPa。其表壓與絕對壓分別為何？',
          options: [
            { id: 'a', text: '表壓 +30 kPa，絕對壓 131 kPa' },
            { id: 'b', text: '表壓 −30 kPa，絕對壓 71 kPa' },
            { id: 'c', text: '表壓 71 kPa，絕對壓 30 kPa' },
            { id: 'd', text: '表壓 −30 kPa，絕對壓 −30 kPa' }
          ],
          correctId: 'b',
          explanation: '絕對壓恆大於等於零：P_abs = 101 − 30 = 71 kPa；表壓 P_gauge = P_abs − P_atm = −30 kPa。'
        },
        {
          id: 'c3-q3',
          question: '水銀氣壓計在標準海平面可支撐約 760 mm 水銀柱（ρ = 13,600 kg/m³）。若改用水來做同樣氣壓計，管子至少需要多高？',
          options: [
            { id: 'a', text: '0.76 m' },
            { id: 'b', text: '1.36 m' },
            { id: 'c', text: '約 10.3 m' },
            { id: 'd', text: '約 13.6 m' }
          ],
          correctId: 'c',
          explanation: 'h_water = h_Hg × (ρ_Hg / ρ_water) = 0.76 m × 13.6 ≈ 10.3 m。'
        }
      ],
      problems: [
        {
          id: 'c3-p1',
          label: '例題 11-3｜開口 U 形管壓力計讀數（基礎）',
          question: '一個裝有水銀（ρ = 13,600 kg/m³）的開口 U 形管接上氣體鋼瓶。若開口端水銀面比鋼瓶端高出 0.120 m，當時大氣壓為 1.013 × 10⁵ Pa，求鋼瓶內的表壓與絕對壓。',
          solution: [
            '開口端較高代表氣體壓力高於大氣壓：P_gauge = ρgh = (13,600)(9.80)(0.120) ≈ 1.60 × 10⁴ Pa（約 120 mmHg）。',
            '絕對壓力 P_abs = P_atm + P_gauge = 1.013 × 10⁵ + 1.60 × 10⁴ = 1.173 × 10⁵ Pa。'
          ]
        }
      ]
    },
    {
      slug: 'c4-pascals-principle',
      badge: '11-4',
      groupId: 'g2-hydrostatic-principles',
      titleZh: '帕斯卡原理與液壓機械',
      titleEn: "Pascal's Principle & Hydraulic Lift",
      summaryZh: '調整大小活塞半徑與高度差，即時驗證省力倍率 A₂/A₁ 與作功守恆 F₁d₁ = F₂d₂。',
      estimatedMinutes: 7,
      learnSectionId: 'ch11-c4-learn',
      practiceSectionId: 'ch11-c4-practice',
      flashcards: [
        {
          id: 'c4-fc1',
          termZh: '帕斯卡原理',
          termEn: "Pascal's Principle",
          definition: '對密閉且靜止的流體某處施加的任何額外壓力變化，都會無損地傳遞到流體的每一部分與容器內壁。',
          example: '液壓煞車與修車廠舉升機皆是將小活塞的微小施力放大成大活塞的強大推力。'
        },
        {
          id: 'c4-fc2',
          termZh: '理想液壓省力與功守恆',
          termEn: 'Hydraulic Advantage & Work',
          definition: '兩活塞等高時 F₂ / F₁ = A₂ / A₁ = (r₂ / r₁)²，但位移也滿足 d₁ / d₂ = A₂ / A₁，總作功 F₁d₁ = F₂d₂ 不會增加。',
          example: '若把力放大 100 倍，小活塞就必須下壓 100 倍的距離。'
        }
      ],
      quizQuestions: [
        {
          id: 'c4-q1',
          question: '等高液壓舉升機的小活塞半徑為 r₁、大活塞半徑為 r₂。若將大活塞半徑加倍（2r₂），力的放大倍率會變成原本的幾倍？',
          options: [
            { id: 'a', text: '2 倍' },
            { id: 'b', text: '4 倍' },
            { id: 'c', text: '8 倍' },
            { id: 'd', text: '不變' }
          ],
          correctId: 'b',
          explanation: '圓形活塞面積 A = πr²，因此放大倍率 A₂ / A₁ = (r₂ / r₁)²。半徑加倍使面積變 4 倍，力也放大 4 倍。'
        },
        {
          id: 'c4-q2',
          question: '某理想等高液壓機用 100 N 的小力舉起 5000 N 的汽車。若汽車上升了 0.20 m，小活塞需要下壓多遠？',
          options: [
            { id: 'a', text: '0.20 m' },
            { id: 'b', text: '2.0 m' },
            { id: 'c', text: '10 m' },
            { id: 'd', text: '50 m' }
          ],
          correctId: 'c',
          explanation: '依液體體積不可壓縮與作功守恆：d₁ = d₂ × (F₂ / F₁) = 0.20 × (5000 / 100) = 10 m。'
        },
        {
          id: 'c4-q3',
          question: '在液壓舉升機中，若大活塞（輸出端）比小活塞（輸入端）的位置「更低」了高度 h，為了支撐相同重量 F₂，所需的輸入推力 F₁ 會如何變化？',
          options: [
            { id: 'a', text: '變小（液柱重幫忙分擔一部分壓力）' },
            { id: 'b', text: '變大' },
            { id: 'c', text: '完全不變' },
            { id: 'd', text: '必定為零' }
          ],
          correctId: 'a',
          explanation: '平衡式為 P₂ = P₁ + ρgh，因此 F₁ / A₁ = F₂ / A₂ − ρgh，較高的輸入端液柱會幫忙產生 ρgh，使所需 F₁ 變小。'
        }
      ],
      problems: [
        {
          id: 'c4-p1',
          label: '例題 11-4｜液壓舉升機等高與不等高對照（進階）',
          question: '液壓舉升機輸入活塞半徑 r₁ = 0.0120 m、輸出活塞半徑 r₂ = 0.150 m，欲舉起 20,500 N 的汽車（液壓油 ρ = 800 kg/m³）。求 (a) 兩活塞等高時所需 F₁，(b) 若輸出活塞低於輸入活塞 1.10 m，所需 F₁ 為多少？',
          solution: [
            '面積比 A₁ / A₂ = (0.0120 / 0.150)² = 0.00640。',
            '(a) 等高時 F₁ = F₂(A₁ / A₂) = 20,500 × 0.00640 ≈ 131 N。',
            '(b) 不等高時扣除油柱貢獻：ρghA₁ = (800)(9.80)(1.10)(π × 0.0120²) ≈ 3.90 N。',
            '所需 F₁ ≈ 131.2 − 3.90 ≈ 127 N。'
          ]
        }
      ]
    },
    {
      slug: 'c5-archimedes-buoyancy',
      badge: '11-5',
      groupId: 'g2-hydrostatic-principles',
      titleZh: '阿基米德原理與浮力',
      titleEn: "Archimedes' Principle & Buoyancy",
      summaryZh: '切換固體／液體密度與氦氣飛船模式，即時檢視排開流體重量、吃水深度與沉浮狀態。',
      estimatedMinutes: 8,
      learnSectionId: 'ch11-c5-learn',
      practiceSectionId: 'ch11-c5-practice',
      flashcards: [
        {
          id: 'c5-fc1',
          termZh: '阿基米德原理',
          termEn: "Archimedes' Principle",
          definition: '浸在流體中的任何物體所受向上的浮力大小，等於它所排開的流體重量：F_B = ρ_fluid × V_disp × g。',
          example: '完全浸沒的鋼塊與同體積的木塊相比，受到的浮力完全相同（雖然鋼塊會下沉）。'
        },
        {
          id: 'c5-fc2',
          termZh: '漂浮條件與吃水比例',
          termEn: 'Floating & Submerged Fraction',
          definition: '均質實心物體密度小於流體時會漂浮，平衡時浸沒體積比例等於密度比：V_disp / V_obj = ρ_obj / ρ_fluid。',
          example: '冰的密度約 917 kg/m³，在純水中會有 91.7% 浸在水面以下，只有約 8.3% 露出水面。'
        }
      ],
      quizQuestions: [
        {
          id: 'c5-q1',
          question: '一隻裝有重鉛塊的小船浮在泳池裡。如果把鉛塊從船上拿起來直接丟入泳池沉底，泳池的水位會如何變化？',
          options: [
            { id: 'a', text: '上升' },
            { id: 'b', text: '下降' },
            { id: 'c', text: '完全不變' },
            { id: 'd', text: '先升後降最後不變' }
          ],
          correctId: 'b',
          explanation: '在船上時鉛塊靠船體排開與「鉛塊重量」等重的水；沉底後只排開與「鉛塊體積」相等的水，因 ρ_lead > ρ_water，排開水量變少，水位下降。'
        },
        {
          id: 'c5-q2',
          question: '一塊均質松木筏（ρ = 550 kg/m³）厚 0.30 m，安靜漂浮在淡水（ρ = 1000 kg/m³）上，它浸入水中的深度（吃水深）約為多少？',
          options: [
            { id: 'a', text: '0.10 m' },
            { id: 'b', text: '0.165 m' },
            { id: 'c', text: '0.24 m' },
            { id: 'd', text: '0.30 m' }
          ],
          correctId: 'b',
          explanation: '吃水比例 = ρ_obj / ρ_fluid = 550 / 1000 = 0.55，因此吃水深度 h = 0.55 × 0.30 m = 0.165 m。'
        },
        {
          id: 'c5-q3',
          question: '一個完全密封且體積固定不變的鐵球沉在海底。如果把它再往更深的海溝下放 100 m，它所受到的浮力會怎麼變化？（忽略海水密度微小變化）',
          options: [
            { id: 'a', text: '明顯變大' },
            { id: 'b', text: '明顯變小' },
            { id: 'c', text: '維持不變' },
            { id: 'd', text: '變為零' }
          ],
          correctId: 'c',
          explanation: '浮力 F_B = ρ_fluid V_disp g。雖然上下表面壓力都增加，但壓力差不變，排開體積也固定，因此浮力維持不變。'
        }
      ],
      problems: [
        {
          id: 'c5-p1',
          label: '例題 11-5｜氦氣飛船最大載重（進階）',
          question: '一艘大型氦氣飛船氣囊體積為 5.40 × 10³ m³。已知空氣密度 ρ_air = 1.20 kg/m³、氦氣密度 ρ_He = 0.179 kg/m³，求飛船最多能額外承載的總重量（含外殼與乘客）。',
          solution: [
            '飛船受到的向上總浮力 F_B = ρ_air V g = (1.20)(5.40 × 10³)(9.80) ≈ 6.35 × 10⁴ N。',
            '氦氣本身重量 W_He = ρ_He V g = (0.179)(5.40 × 10³)(9.80) ≈ 9.47 × 10³ N。',
            '最大可承載重量 W_load = F_B − W_He = (1.20 − 0.179)(5.40 × 10³)(9.80) ≈ 5.40 × 10⁴ N。'
          ]
        }
      ]
    },
    {
      slug: 'c6-flow-and-continuity',
      badge: '11-6',
      groupId: 'g3-fluid-dynamics',
      titleZh: '流體流動類型與連續方程式',
      titleEn: 'Fluid Flow & Equation of Continuity',
      summaryZh: '操作變徑水管流線動畫，即時驗證體積流率 Q = Av 與質量流率 ρAv 守恆。',
      estimatedMinutes: 7,
      learnSectionId: 'ch11-c6-learn',
      practiceSectionId: 'ch11-c6-practice',
      flashcards: [
        {
          id: 'c6-fc1',
          termZh: '理想流體',
          termEn: 'Ideal Fluid',
          definition: '同時滿足不可壓縮（密度 ρ 為常數）且非黏性（無內部摩擦阻力 η = 0）的理論流動模型。',
          example: '許多日常低速流動的水或短距離氣流，可用理想流體進行良好近似。'
        },
        {
          id: 'c6-fc2',
          termZh: '連續方程式',
          termEn: 'Equation of Continuity',
          definition: '源自質量守恆：ρ₁A₁v₁ = ρ₂A₂v₂。對於不可壓縮流體可簡化為體積流率守恆 Q = A₁v₁ = A₂v₂。',
          example: '用手捏扁花園水管口讓面積減半時，水流噴出的速度就會變為原來的 2 倍。'
        }
      ],
      quizQuestions: [
        {
          id: 'c6-q1',
          question: '一條沒有分支的水平水管，流過的是不可壓縮的穩定水流。若管徑從半徑 r 漸縮為 r / 2，窄段水流的速度是寬段的幾倍？',
          options: [
            { id: 'a', text: '1/2 倍' },
            { id: 'b', text: '2 倍' },
            { id: 'c', text: '4 倍' },
            { id: 'd', text: '不變' }
          ],
          correctId: 'c',
          explanation: '截面積 A = πr²，半徑減半使面積縮小為 1/4；由 A₁v₁ = A₂v₂ 可知速度必變為 4 倍。'
        },
        {
          id: 'c6-q2',
          question: '穩定流（Steady flow）中，如果流體從寬管流進窄管加速前進，它是否還算「穩定流」？',
          options: [
            { id: 'a', text: '不算，只要流速改變就不是穩定流' },
            { id: 'b', text: '算，穩定流只要求「同一固定位置」的速度不隨時間改變' },
            { id: 'c', text: '不算，穩流代表每一點速度完全相等' },
            { id: 'd', text: '只有氣體可以算穩定流' }
          ],
          correctId: 'b',
          explanation: '穩定流的定義是空間中任一固定點的速度不隨時間變化，但不同位置的速度可以不同（流線永不相交）。'
        },
        {
          id: 'c6-q3',
          question: '心臟血管某處因斑塊阻塞，血流速度量測為正常區段的 3.0 倍。阻塞處的有效半徑約縮小為正常半徑的幾分之幾？',
          options: [
            { id: 'a', text: '1/3' },
            { id: 'b', text: '1/√3（約 0.58）' },
            { id: 'c', text: '1/9' },
            { id: 'd', text: '√3' }
          ],
          correctId: 'b',
          explanation: '由 A₁v₁ = A₂v₂ 得 (r₁ / r₂)² = v₂ / v₁ = 3.0，故 r₂ = r₁ / √3 ≈ 0.58 r₁。'
        }
      ],
      problems: [
        {
          id: 'c6-p1',
          label: '例題 11-6｜花園水管噴嘴流速（基礎）',
          question: '截面積為 2.85 × 10⁻⁴ m² 的花園水管在 30.0 s 內裝滿體積 8.00 × 10⁻³ m³ 的水桶。求 (a) 管內流速 v₁，(b) 若用拇指擋住一半出口面積，噴射速度 v₂ 為多少？',
          solution: [
            '(a) 體積流率 Q = V / t = 8.00 × 10⁻³ / 30.0 = 2.67 × 10⁻⁴ m³/s。',
            '管內流速 v₁ = Q / A₁ = 2.67 × 10⁻⁴ / 2.85 × 10⁻⁴ ≈ 0.936 m/s。',
            '(b) 出口面積減半（A₂ = A₁ / 2），故 v₂ = 2v₁ ≈ 1.87 m/s。'
          ]
        }
      ]
    },
    {
      slug: 'c7-bernoulli-equation',
      badge: '11-7',
      groupId: 'g3-fluid-dynamics',
      titleZh: '伯努利方程式與能量守恆',
      titleEn: "Bernoulli's Equation",
      summaryZh: '調整高低變徑管參數，動態比較靜壓 P、動壓 ½ρv² 與位壓 ρgy 的堆疊能量守恆。',
      estimatedMinutes: 8,
      learnSectionId: 'ch11-c7-learn',
      practiceSectionId: 'ch11-c7-practice',
      flashcards: [
        {
          id: 'c7-fc1',
          termZh: '伯努利方程式',
          termEn: "Bernoulli's Equation",
          definition: '對穩定、不可壓縮且非黏性的理想流體，沿流線滿足 P + ½ρv² + ρgy = 常數（單位為 Pa = J/m³，即單位體積能量）。',
          example: '在水平管中，流體進入窄段加速（½ρv² 變大），靜壓力 P 就會跟著下降。'
        },
        {
          id: 'c7-fc2',
          termZh: '靜水壓特例',
          termEn: 'Hydrostatic Limit',
          definition: '當流體靜止或兩點流速相同（v₁ = v₂）時，動壓項抵銷，伯努利方程式自然退化回 P₂ = P₁ + ρg(y₁ − y₂)。',
          example: '等粗且沒有分支的垂直管中穩定水流，各高度壓力差仍遵守靜水壓公式。'
        }
      ],
      quizQuestions: [
        {
          id: 'c7-q1',
          question: '伯努利方程式 P₁ + ½ρv₁² + ρgy₁ = P₂ + ½ρv₂² + ρgy₂ 中的每一項，除了壓力 Pa 之外，還等價於哪個物理意義？',
          options: [
            { id: 'a', text: '單位時間的質量（kg/s）' },
            { id: 'b', text: '單位體積的能量（J/m³）' },
            { id: 'c', text: '單位面積的質量（kg/m²）' },
            { id: 'd', text: '角動量密度' }
          ],
          correctId: 'b',
          explanation: 'Pa = N/m² = (N·m)/m³ = J/m³。伯努利方程式本質上是流體的功能定理與力學能守恆。'
        },
        {
          id: 'c7-q2',
          question: '一段水平變徑水管中，不可壓縮的水流過窄段時流速明顯變快。與寬段相比，窄段的水壓會如何變化？',
          options: [
            { id: 'a', text: '變高' },
            { id: 'b', text: '變低' },
            { id: 'c', text: '保持不變' },
            { id: 'd', text: '先高後低' }
          ],
          correctId: 'b',
          explanation: '高度相同（y₁ = y₂）時 P + ½ρv² 為定值，因此流速 v 越大、動壓 ½ρv² 越大，靜壓 P 必越小。'
        },
        {
          id: 'c7-q3',
          question: '一輛蓋著帆布蓬的卡車在高速公路高速行駛時，帆布蓬通常會呈現什麼狀態？',
          options: [
            { id: 'a', text: '向內凹陷緊貼貨物' },
            { id: 'b', text: '向外鼓起膨脹' },
            { id: 'c', text: '完全平直不動' },
            { id: 'd', text: '會與車速無關地上下翻動' }
          ],
          correctId: 'b',
          explanation: '蓬外高速氣流使壓力降低，蓬內相對靜止空氣壓力較高，由內向外的壓力差將帆布蓬向外鼓起。'
        }
      ],
      problems: [
        {
          id: 'c7-p1',
          label: '例題 11-7｜文氏管水平壓差計算（基礎）',
          question: '純水（ρ = 1000 kg/m³）流經水平變徑管，寬處壓力 P₁ = 1.50 × 10⁵ Pa、流速 v₁ = 2.00 m/s；窄處流速加速至 v₂ = 6.00 m/s。求窄處壓力 P₂。',
          solution: [
            '高度相同，使用水平伯努利式：P₁ + ½ρv₁² = P₂ + ½ρv₂²。',
            'P₂ = P₁ + ½ρ(v₁² − v₂²) = 1.50 × 10⁵ + 0.5 × 1000 × (4.00 − 36.0)。',
            'P₂ = 1.50 × 10⁵ − 1.60 × 10⁴ = 1.34 × 10⁵ Pa。'
          ]
        }
      ]
    },
    {
      slug: 'c8-bernoulli-applications',
      badge: '11-8',
      groupId: 'g3-fluid-dynamics',
      titleZh: '伯努利應用：升力、曲球與托里拆利定理',
      titleEn: "Bernoulli Applications & Torricelli's Theorem",
      summaryZh: '切換機翼升力、曲球旋轉偏移與開孔水箱噴流三個互動場景，理解速度差如何創造力。',
      estimatedMinutes: 8,
      learnSectionId: 'ch11-c8-learn',
      practiceSectionId: 'ch11-c8-practice',
      flashcards: [
        {
          id: 'c8-fc1',
          termZh: '機翼升力與馬格納斯效應',
          termEn: 'Airfoil Lift & Magnus Effect',
          definition: '當氣流通過物體兩側速度不對稱時，流速較快的一側壓力較低，形成垂直於流動方向的淨壓力差與偏移力。',
          example: '飛機機翼上方流速大於下方產生升力；旋轉的棒球帶動周圍空氣使兩側流速不同而轉彎。'
        },
        {
          id: 'c8-fc2',
          termZh: '托里拆利定理',
          termEn: "Torricelli's Theorem",
          definition: '大型開放水箱側面距水面深 h 處開一小孔時，水流噴出速度 v = √(2gh)，與自由落體落下高度 h 的速率相同。',
          example: '水深 5.0 m 處小孔理想流出速度約為 9.9 m/s（真實黏性流體會略小）。'
        }
      ],
      quizQuestions: [
        {
          id: 'c8-q1',
          question: '拿兩張紙平行垂放，往兩張紙「中間」用力吹氣時，兩張紙會發生什麼現象？',
          options: [
            { id: 'a', text: '互相分開越吹越遠' },
            { id: 'b', text: '互相靠近吸在一起' },
            { id: 'c', text: '完全靜止不動' },
            { id: 'd', text: '同時向上飄起' }
          ],
          correctId: 'b',
          explanation: '兩紙中間空氣流速大、壓力降低；外側靜止空氣壓力較高，因此把兩張紙往內推靠近。'
        },
        {
          id: 'c8-q2',
          question: '大水箱敞開於大氣中，在距水面深 h = 5.0 m 處有一個小孔。忽略黏性與水面下降速度，水剛噴出小孔的速度約為何？',
          options: [
            { id: 'a', text: '4.9 m/s' },
            { id: 'b', text: '7.0 m/s' },
            { id: 'c', text: '9.9 m/s' },
            { id: 'd', text: '49 m/s' }
          ],
          correctId: 'c',
          explanation: '由托里拆利定理 v = √(2gh) = √(2 × 9.80 × 5.0) = √98 ≈ 9.9 m/s。'
        },
        {
          id: 'c8-q3',
          question: '為何高原稀薄低密度空氣（ρ 較小）的機場，飛機需要更長的跑道才能起飛？',
          options: [
            { id: 'a', text: '重力在高原變得很大' },
            { id: 'b', text: '升力 ΔP·A 正比於空氣密度 ρ，密度低時需更大起飛速度才能產生足夠升力' },
            { id: 'c', text: '低密度空氣會讓機翼變重' },
            { id: 'd', text: '伯努利方程式在高原完全不成立' }
          ],
          correctId: 'b',
          explanation: '機翼壓力差 ΔP = ½ρ(v_top² − v_bot²)，空氣密度 ρ 下降時必須提高速度 v 才能達到相同升力。'
        }
      ],
      problems: [
        {
          id: 'c8-p1',
          label: '例題 11-8｜機翼升力估算（基礎）',
          question: '飛機兩側機翼總面積為 24 m²，某時刻空氣流過機翼上表面的速率為 72 m/s、下表面為 60 m/s（空氣密度 ρ = 1.29 kg/m³）。求上下表面的壓力差 ΔP 與總升力。',
          solution: [
            '壓力差 ΔP = ½ρ(v_top² − v_bot²) = 0.5 × 1.29 × (72² − 60²)。',
            '72² − 60² = 5184 − 3600 = 1584 m²/s²，故 ΔP ≈ 1022 Pa。',
            '總升力 F_L = ΔP × A = 1022 × 24 ≈ 2.45 × 10⁴ N。'
          ]
        }
      ]
    },
    {
      slug: 'c9-viscous-flow-poiseuille',
      badge: '11-9',
      groupId: 'g3-fluid-dynamics',
      titleZh: '黏性流與帕肅葉定律',
      titleEn: "Viscous Flow & Poiseuille's Law",
      summaryZh: '比較理想平坦流速與真實拋物線剖面，體驗半徑四次方 R⁴ 壓降威力與層流雷諾數邊界。',
      estimatedMinutes: 8,
      learnSectionId: 'ch11-c9-learn',
      practiceSectionId: 'ch11-c9-practice',
      flashcards: [
        {
          id: 'c9-fc1',
          termZh: '黏滯係數',
          termEn: 'Coefficient of Viscosity (η)',
          definition: '衡量流體抵抗層間相對滑動摩擦阻力的參數，SI 單位為 Pa·s（1 poise = 0.1 Pa·s）。溫度升高時液體黏度降低、氣體黏度升高。',
          example: '蜂蜜或冷機油的 η 遠大於水，因此流動緩慢且壓降巨大。'
        },
        {
          id: 'c9-fc2',
          termZh: '帕肅葉定律',
          termEn: "Poiseuille's Law",
          definition: '層流條件下圓管體積流率為 Q = πR⁴(P₂ − P₁) / (8ηL)，與管半徑的四次方 R⁴ 成正比。',
          example: '動脈半徑若因堆積縮窄一半，維持原血流量所需的壓差就會暴增為 16 倍。'
        }
      ],
      quizQuestions: [
        {
          id: 'c9-q1',
          question: '圓管內發生穩定的黏性層流時，橫截面上各處的流速分布形狀為何？',
          options: [
            { id: 'a', text: '全截面處處相等的平坦直線' },
            { id: 'b', text: '管壁處流速為零、管心處速度最大的拋物線剖面' },
            { id: 'c', text: '管壁處最快、管心最慢' },
            { id: 'd', text: '完全隨機跳動' }
          ],
          correctId: 'b',
          explanation: '黏性流體會附著在管壁上滿足無滑移條件（v = 0），越靠近管中心阻力越小，呈現拋物線速度分布。'
        },
        {
          id: 'c9-q2',
          question: '依帕肅葉定律，若管長 L、壓差 ΔP 與液體黏度 η 不變，但管子內半徑縮減為原本的一半（R/2），體積流率 Q 會變為原本的幾分之幾？',
          options: [
            { id: 'a', text: '1/2' },
            { id: 'b', text: '1/4' },
            { id: 'c', text: '1/8' },
            { id: 'd', text: '1/16' }
          ],
          correctId: 'd',
          explanation: 'Q 正比於 R⁴，因此 (1/2)⁴ = 1/16，顯示管徑微小縮窄會對流量或壓降造成極端劇烈的影響。'
        },
        {
          id: 'c9-q3',
          question: '升高溫度對一般「液體」與「氣體」的黏滯係數 η 分別有何影響？',
          options: [
            { id: 'a', text: '兩者皆降低' },
            { id: 'b', text: '兩者皆升高' },
            { id: 'c', text: '液體降低、氣體升高' },
            { id: 'd', text: '液體升高、氣體降低' }
          ],
          correctId: 'c',
          explanation: '液體升溫減弱分子間內聚力，流動更順暢（η 下降）；氣體升溫加劇分子熱運動與層間動量交換，反而使 η 上升。'
        }
      ],
      problems: [
        {
          id: 'c9-p1',
          label: '例題 11-9｜皮下注射針頭推力（進階）',
          question: '護理師使用截面積 A = 8.0 × 10⁻⁵ m² 的注射筒，在 3.0 s 內將 1.0 × 10⁻⁶ m³ 的藥液（η = 1.5 × 10⁻³ Pa·s）推入靜脈（靜脈表壓 P₁ = 1900 Pa）。針頭長 L = 0.025 m、內半徑 R = 4.0 × 10⁻⁴ m。求所需壓力差 P₂ − P₁ 與推桿施力 F。',
          solution: [
            '流率 Q = V / t = 1.0 × 10⁻⁶ / 3.0 = 3.33 × 10⁻⁷ m³/s。',
            '由帕肅葉式反解壓降：ΔP = 8ηLQ / (πR⁴) = 8(1.5×10⁻³)(0.025)(3.33×10⁻⁷) / (π × (4.0×10⁻⁴)⁴) ≈ 1.24 × 10³ Pa。',
            '針筒內總表壓 P₂ = 1900 + 1244 ≈ 3.14 × 10³ Pa。',
            '所需推桿施力 F = P₂ × A = 3144 × 8.0 × 10⁻⁵ ≈ 0.25 N。'
          ]
        }
      ]
    }
  ],
  reviewSectionId: 'ch11-review',
  reviewQuizQuestions: [
    {
      id: 'rev-q1',
      question: '同體積的黃金（19,300 kg/m³）與純水（1000 kg/m³），黃金的比重與質量分別是水的幾倍？',
      options: [
        { id: 'a', text: '比重 19.3，質量 19.3 倍' },
        { id: 'b', text: '比重 19,300，質量 19.3 倍' },
        { id: 'c', text: '比重 19.3，質量相同' },
        { id: 'd', text: '比重 1.93，質量 19.3 倍' }
      ],
      correctId: 'a',
      explanation: '比重 SG = ρ / 1000 = 19.3（無因次）；同體積下 m ∝ ρ，質量亦為 19.3 倍。'
    },
    {
      id: 'rev-q2',
      question: '大壩蓄水深度為 H 時，若在湖中築起一道不透水牆把湖面長度縮小成原來的 1/100（水深 H 不變），大壩承受的靜水推力會如何變化？',
      options: [
        { id: 'a', text: '降為 1/100' },
        { id: 'b', text: '降為 1/10' },
        { id: 'c', text: '完全不變' },
        { id: 'd', text: '略微上升' }
      ],
      correctId: 'c',
      explanation: '靜止水壓只與垂直深度 h 有關，只要水深不變，水壩面上每一點的壓力與總推力皆維持不變。'
    },
    {
      id: 'rev-q3',
      question: '已知標準大氣壓下水銀柱高約 0.76 m，若在高山上水銀氣壓計讀數降為 0.57 m，代表當時大氣壓約為標準大氣壓的幾倍？',
      options: [
        { id: 'a', text: '0.57 倍' },
        { id: 'b', text: '0.75 倍' },
        { id: 'c', text: '1.33 倍' },
        { id: 'd', text: '0.25 倍' }
      ],
      correctId: 'b',
      explanation: 'P_atm = ρgh 正比於液柱高，0.57 / 0.76 = 0.75 倍。'
    },
    {
      id: 'rev-q4',
      question: '等高液壓舉升機兩端面積比 A₂ / A₁ = 20。若忽略摩擦，在大活塞處獲得的機械功與小活塞輸入的機械功比值為何？',
      options: [
        { id: 'a', text: '20 : 1' },
        { id: 'b', text: '1 : 20' },
        { id: 'c', text: '1 : 1' },
        { id: 'd', text: '400 : 1' }
      ],
      correctId: 'c',
      explanation: '液壓機放大的是力而非能量，力放大 20 倍同時位移縮為 1/20，因此總功 F₁d₁ = F₂d₂（1 : 1）。'
    },
    {
      id: 'rev-q5',
      question: '一塊冰塊漂浮在剛好裝滿純水的玻璃杯中。當冰塊完全融化後（假設溫度不變），水會溢出嗎？',
      options: [
        { id: 'a', text: '會溢出很多' },
        { id: 'b', text: '水位明顯下降' },
        { id: 'c', text: '剛好維持滿杯不溢出' },
        { id: 'd', text: '視冰塊形狀而定' }
      ],
      correctId: 'c',
      explanation: '冰塊漂浮時排開的水重剛好等於冰塊本身重量，融化後化成的液態水體積剛好填滿原本排開的空間，因此水位不變。'
    },
    {
      id: 'rev-q6',
      question: '比較「體積相同」的實心木球（浮）與實心鐵球（沉）在同一個裝滿水的桶子中，兩者所受的向上浮力誰較大？',
      options: [
        { id: 'a', text: '木球較大' },
        { id: 'b', text: '鐵球較大' },
        { id: 'c', text: '兩者完全一樣大' },
        { id: 'd', text: '鐵球沉底所以沒有浮力' }
      ],
      correctId: 'b',
      explanation: '浮力 F_B = ρ_water V_disp g。鐵球完全浸沒排開全部體積，木球只排開部分體積，因此鐵球浮力較大。'
    },
    {
      id: 'rev-q7',
      question: '噴泉向上噴出的水柱在上升過程中會變粗，而水龍頭流下的水柱在下降時會變細。這可用下列哪一組原理完美解釋？',
      options: [
        { id: 'a', text: '帕斯卡原理 + 浮力' },
        { id: 'b', text: '重力加減速 + 連續方程式 Q = Av' },
        { id: 'c', text: '帕肅葉定律 + 表面張力' },
        { id: 'd', text: '理想氣體定律 + 黏性力' }
      ],
      correctId: 'b',
      explanation: '上升時重力減速使 v 減小，由連續方程式 Q = Av 截面積 A 必須變大（變粗）；下降加速時 v 變大則 A 變小（變細）。'
    },
    {
      id: 'rev-q8',
      question: '同一個開放水箱內，於水深 h₁ = 2 m 與 h₂ = 8 m 處各開一小孔。依托里拆利定理，兩處剛噴出水的速率比 v₁ : v₂ 為何？',
      options: [
        { id: 'a', text: '1 : 4' },
        { id: 'b', text: '1 : 2' },
        { id: 'c', text: '1 : √2' },
        { id: 'd', text: '2 : 1' }
      ],
      correctId: 'b',
      explanation: 'v = √(2gh) 正比於 √h，因此 v₁ / v₂ = √(2/8) = 1/2。'
    },
    {
      id: 'rev-q9',
      question: '若一輛小轎車與一輛大貨車在高速公路並排行駛且車距極近，從流體力學角度判斷會發生什麼現象？',
      options: [
        { id: 'a', text: '兩車被推得越來越遠' },
        { id: 'b', text: '兩車之間的狹窄通道氣流較快、壓力較低，會產生互相靠近的吸力' },
        { id: 'c', text: '只有大貨車會受到推力' },
        { id: 'd', text: '不受氣流影響' }
      ],
      correctId: 'b',
      explanation: '兩車間狹窄處相對流速增加造成壓力降低，外側大氣壓將兩車彼此推近（危險的伯努利效應）。'
    },
    {
      id: 'rev-q10',
      question: '某段醫院輸液軟管長度 L 與壓差 ΔP 不變，但誤換成內半徑只有原本 0.8 倍的細管（層流）。體積流率大約會降為原本的幾倍？',
      options: [
        { id: 'a', text: '0.80 倍' },
        { id: 'b', text: '0.64 倍' },
        { id: 'c', text: '0.51 倍' },
        { id: 'd', text: '0.41 倍' }
      ],
      correctId: 'd',
      explanation: '依帕肅葉定律 Q ∝ R⁴，0.8⁴ = 0.4096 ≈ 0.41 倍，流速對管徑變化極為敏感。'
    }
  ]
}
