import type { ChapterConceptMap } from './types'

export const CH15_CONCEPT_MAP: ChapterConceptMap = {
  chapterNumber: 15,
  chapterKey: 'ch15',
  partLabel: 'Part III · 流體與熱力學 (Fluids & Thermodynamics) · Chapter 15',
  titleZh: '熱力學',
  subtitleEn: 'Thermodynamics',
  introStory:
    '從煉鋼廠滾燙的熔融鋼水、汽車引擎推動活塞，到熱氣球在冷空氣中緩緩升空——熱能如何轉化為驅動世界的機械功？又為什麼大自然禁止「100% 不排廢熱的永動機」，並且規定時間永遠朝著無序度增加的方向流逝？本章用四大熱力學定律串連起整座宇宙的能量法則。',
  groups: [
    {
      id: 'g1-first-law',
      labelZh: '熱力學基礎與第一定律',
      labelEn: 'Foundations & the First Law',
      descriptionZh: '建立系統與環境、第零定律、ΔU = Q − W 正負號慣例，並操作四大過程 P–V 圖與比熱容。',
      color: 'indigo'
    },
    {
      id: 'g2-second-law-engines',
      labelZh: '第二定律、熱機與冷暖設備',
      labelEn: 'Second Law, Engines & Heat Pumps',
      descriptionZh: '解析熱機效率、卡諾理論上限、冰箱／冷氣機／熱泵性能係數 COP 與熱污染必然性。',
      color: 'amber'
    },
    {
      id: 'g3-entropy-third-law',
      labelZh: '熵、不可逆性與第三定律',
      labelEn: 'Entropy & the Third Law',
      descriptionZh: '量化宇宙熵增與不可用能量，理解有序／無序方向性與絕對零度不可達的第三定律。',
      color: 'emerald'
    }
  ],
  concepts: [
    {
      slug: 'c1-systems-zeroth-first-law',
      badge: '15-1',
      groupId: 'g1-first-law',
      titleZh: '系統、第零定律與熱力學第一定律',
      titleEn: 'Systems, Zeroth & First Law',
      summaryZh: '操控能量記帳活塞盒中的 Q 與 W 正負方向，驗證 ΔU = Q − W 與狀態函數的路徑無關性。',
      estimatedMinutes: 7,
      learnSectionId: 'ch15-c1-learn',
      practiceSectionId: 'ch15-c1-practice',
      flashcards: [
        {
          id: 'c1-fc1',
          termZh: '熱力學第一定律',
          termEn: 'First Law of Thermodynamics',
          definition: 'ΔU = Q − W。Q > 0 為系統吸熱、Q < 0 放熱；W > 0 為系統對外膨脹作功、W < 0 為外界壓縮作功。',
          example: '系統吸熱 +1500 J 並對外作功 +2200 J 時，內能改變 ΔU = −700 J。'
        },
        {
          id: 'c1-fc2',
          termZh: '狀態函數與第零定律',
          termEn: 'State Function & Zeroth Law',
          definition: '第零定律：若 A、B 分別與 C 熱平衡，則 A、B 彼此熱平衡。內能 U 是狀態函數（只看初末狀態），Q 與 W 則與路徑有關。',
          example: '溫度計就是扮演那個用來確認兩物體是否處於熱平衡的第三系統 C。'
        }
      ],
      quizQuestions: [
        {
          id: 'c1-q1',
          question: '一密閉氣體系統吸收了 1500 J 的熱量，同時「外界對氣體作功」2200 J。依 ΔU = Q − W 慣例，系統內能變化 ΔU 為多少？',
          options: [
            { id: 'a', text: '−700 J' },
            { id: 'b', text: '+700 J' },
            { id: 'c', text: '+3700 J' },
            { id: 'd', text: '−3700 J' }
          ],
          correctId: 'c',
          explanation: '外界對系統作功代表 W = −2200 J，因此 ΔU = (+1500) − (−2200) = +3700 J。'
        },
        {
          id: 'c1-q2',
          question: '理想氣體經由兩條「完全不同」的路徑從狀態 i 到達狀態 f。哪一個物理量在兩條路徑下必定完全相同？',
          options: [
            { id: 'a', text: '熱量 Q' },
            { id: 'b', text: '作功 W' },
            { id: 'c', text: '內能變化 ΔU' },
            { id: 'd', text: '三者皆不相同' }
          ],
          correctId: 'c',
          explanation: '內能 U 是狀態函數，僅取決於初末狀態；Q 與 W 則是路徑函數。'
        },
        {
          id: 'c1-q3',
          question: '什麼樣的容器壁稱作「絕熱壁（Adiabatic wall）」？',
          options: [
            { id: 'a', text: '完全阻擋熱量穿透（Q = 0）的邊界' },
            { id: 'b', text: '容易傳導熱量的金屬壁' },
            { id: 'c', text: '可以自由讓氣體漏出的網子' },
            { id: 'd', text: '溫度永遠是 0 K 的牆' }
          ],
          correctId: 'a',
          explanation: '絕熱壁不允許熱交換（Q = 0）；相對的，允許熱自由通過的稱為透熱壁（Diathermal wall）。'
        }
      ],
      problems: [
        {
          id: 'c1-p1',
          label: '例題 15-1｜不同路徑下的 ΔU, Q, W（基礎）',
          question: '3.0 mol 單原子理想氣體從 540 K 降溫至 350 K。路徑一中系統吸熱 Q₁ = +5500 J；路徑二中吸熱 Q₂ = +1500 J。求 ΔU 以及兩條路徑各自對外作功 W₁ 與 W₂。',
          solution: [
            '兩路徑初末溫度相同：ΔU = (3/2)(3.0)(8.31)(350 − 540) ≈ −7105 J。',
            '由 W = Q − ΔU：路徑一 W₁ = 5500 − (−7105) ≈ +12,605 J；路徑二 W₂ = 1500 − (−7105) ≈ +8605 J。'
          ]
        }
      ]
    },
    {
      slug: 'c2-thermal-processes-pv',
      badge: '15-2',
      groupId: 'g1-first-law',
      titleZh: '四大熱力學過程與 P–V 圖作功',
      titleEn: 'Thermal Processes & P–V Work',
      summaryZh: '切換等壓、等容、等溫與絕熱過程，檢視 P–V 圖曲線下面積與正負功方向。',
      estimatedMinutes: 7,
      learnSectionId: 'ch15-c2-learn',
      practiceSectionId: 'ch15-c2-practice',
      flashcards: [
        {
          id: 'c2-fc1',
          termZh: 'P–V 圖面積意義',
          termEn: 'Work as Area under P–V Curve',
          definition: '準靜態過程中系統作功 W 等於 P–V 曲線下面積；體積膨脹（向右）W > 0，壓縮（向左）W < 0。',
          example: '等容過程沒有面積（ΔV = 0），因此 W = 0 J，全部熱量都用於改變內能 ΔU = Q。'
        },
        {
          id: 'c2-fc2',
          termZh: '等壓過程',
          termEn: 'Isobaric Process',
          definition: '壓力保持恆定的過程，作功 W = PΔV = P(V_f − V_i)，適用固、液與氣體。',
          example: '常壓下液態水膨脹極微，W 幾乎可忽略；水蒸氣膨脹顯著，逾兩成熱量拿去作功。'
        }
      ],
      quizQuestions: [
        {
          id: 'c2-q1',
          question: '某一氣體在固定體積的堅硬鋼瓶內被加熱（等容過程），吸收了 500 J 熱量。系統對外作功 W 與內能變化 ΔU 分別為何？',
          options: [
            { id: 'a', text: 'W = 500 J, ΔU = 0' },
            { id: 'b', text: 'W = 0 J, ΔU = +500 J' },
            { id: 'c', text: 'W = −500 J, ΔU = +1000 J' },
            { id: 'd', text: 'W = 0 J, ΔU = 0 J' }
          ],
          correctId: 'b',
          explanation: '體積不變則 P–V 圖下面積為零（W = 0），故 ΔU = Q = +500 J。'
        },
        {
          id: 'c2-q2',
          question: '理想氣體在「等壓」條件下膨脹並從外界吸收了 100 J 熱量。它增加的內能 ΔU 應該是多少？',
          options: [
            { id: 'a', text: '大於 100 J' },
            { id: 'b', text: '剛好 100 J' },
            { id: 'c', text: '小於 100 J（因為部分能量用於膨脹作功 W > 0）' },
            { id: 'd', text: '必定為 0 J' }
          ],
          correctId: 'c',
          explanation: '膨脹時 W = PΔV > 0，由 ΔU = Q − W 可知 ΔU < Q = 100 J。'
        },
        {
          id: 'c2-q3',
          question: '在 P–V 圖上進行一個順時針封閉循環後回到起點，整個循環的「淨作功 W_net」與「淨內能變化 ΔU_net」分別為何？',
          options: [
            { id: 'a', text: 'W_net > 0（圍住面積）, ΔU_net = 0' },
            { id: 'b', text: 'W_net < 0, ΔU_net = 0' },
            { id: 'c', text: 'W_net = 0, ΔU_net > 0' },
            { id: 'd', text: '兩者皆為 0' }
          ],
          correctId: 'a',
          explanation: '高壓膨脹路徑在上方（正功較大），低壓壓縮在下方（負功較小），淨功為正且等於封閉面積；回到原點故 ΔU = 0。'
        }
      ],
      problems: [
        {
          id: 'c2-p1',
          label: '例題 15-2｜液態水與水蒸氣等壓加熱對比（基礎）',
          question: '恆壓 P = 2.0 × 10⁵ Pa 下加熱 1.0 g 液態水與 1.0 g 水蒸氣各升溫 31 C°。液態水體積僅增 1.0 × 10⁻⁸ m³（Q = 130 J），水蒸氣體積增 7.1 × 10⁻⁵ m³（Q = 63 J）。分別求作功 W。',
          solution: [
            '液態水：W = (2.0×10⁵)(1.0×10⁻⁸) = 0.0020 J（幾乎全部變內能 ΔU ≈ 130 J）。',
            '水蒸氣：W = (2.0×10⁵)(7.1×10⁻⁵) = 14.2 J（約 22.5% 熱量用於推動外界作功！）。'
          ]
        }
      ]
    },
    {
      slug: 'c3-ideal-gas-isothermal-adiabatic',
      badge: '15-3',
      groupId: 'g1-first-law',
      titleZh: '理想氣體等溫與絕熱過程',
      titleEn: 'Isothermal & Adiabatic Processes',
      summaryZh: '疊加比較等溫線 PV = nRT 與更陡峭的絕熱曲線 PV^γ = const，並探索絕熱自由膨脹。',
      estimatedMinutes: 7,
      learnSectionId: 'ch15-c3-learn',
      practiceSectionId: 'ch15-c3-practice',
      flashcards: [
        {
          id: 'c3-fc1',
          termZh: '等溫過程作功',
          termEn: 'Isothermal Work',
          definition: '理想氣體等溫（T 固定）時 ΔU = 0，因此 Q = W = nRT ln(V_f / V_i)。',
          example: '2.0 mol 氬氣在 298 K 等溫膨脹為兩倍體積，作功與吸熱皆約為 +3433 J。'
        },
        {
          id: 'c3-fc2',
          termZh: '絕熱過程',
          termEn: 'Adiabatic Process',
          definition: '無熱交換（Q = 0），遵守 P_i V_i^γ = P_f V_f^γ，單原子理想氣體作功 W = (3/2)nR(T_i − T_f)。',
          example: '絕熱壓縮時溫度急升（柴油引擎免火星塞點火）；絕熱膨脹則溫度驟降（氣壓罐噴氣結霜）。'
        }
      ],
      quizQuestions: [
        {
          id: 'c3-q1',
          question: '從 P–V 圖上同一初狀態出發往右側「膨脹」至相同體積 V_f，絕熱曲線與等溫曲線相比如何？',
          options: [
            { id: 'a', text: '絕熱曲線較平坦、在等溫線上方' },
            { id: 'b', text: '絕熱曲線較陡峭、掉在等溫線下方（因溫度隨膨脹下降）' },
            { id: 'c', text: '兩條曲線完全重合' },
            { id: 'd', text: '絕熱曲線一定是水平線' }
          ],
          correctId: 'b',
          explanation: '因 γ > 1（例如 5/3 或 7/5），PV^γ = const 下降得比 PV = const 快，且膨脹耗用內能使溫度降低。'
        },
        {
          id: 'c3-q2',
          question: '柴油引擎在壓縮行程中「完全沒有」點火火星塞，卻能點燃噴入的燃油，主要利用哪一種過程？',
          options: [
            { id: 'a', text: '等溫膨脹' },
            { id: 'b', text: '快速絕熱壓縮（外界作功全轉化為內能使氣溫飆升）' },
            { id: 'c', text: '等容降溫' },
            { id: 'd', text: '熱輻射平衡' }
          ],
          correctId: 'b',
          explanation: '極短時間內壓縮接近絕熱（Q ≈ 0），W < 0 使 ΔU = −W > 0，溫度輕鬆超過數百 °C 自燃點。'
        },
        {
          id: 'c3-q3',
          question: '絕熱容器內有一理想氣體隔板，抽開隔板讓氣體向真空「絕熱自由膨脹」後，溫度 T 與內能 U 如何變化？',
          options: [
            { id: 'a', text: '兩者都大幅下降' },
            { id: 'b', text: 'Q = 0 且對真空不作功 W = 0，因此 ΔU = 0，理想氣體溫度不變' },
            { id: 'c', text: '溫度加倍' },
            { id: 'd', text: '內能歸零' }
          ],
          correctId: 'b',
          explanation: '向真空膨脹沒有阻力，W = 0；加上容器絕熱 Q = 0，故 ΔU = 0，理想氣體溫度維持 T_f = T_i。'
        }
      ],
      problems: [
        {
          id: 'c3-p1',
          label: '例題 15-3｜氬氣等溫膨脹作功（基礎）',
          question: '2.0 mol 氬氣在恆溫 T = 298 K 下從 0.025 m³ 準靜態等溫膨脹至 0.050 m³。求 ΔU、W 與 Q。',
          solution: [
            '等溫理想氣體 ΔU = 0 J。',
            'W = nRT ln(V_f / V_i) = (2.0)(8.31)(298) ln(2) ≈ +3.43 × 10³ J。',
            '由第一定律 Q = ΔU + W ≈ +3.43 × 10³ J（需吸熱 3433 J）。'
          ]
        }
      ]
    },
    {
      slug: 'c4-molar-specific-heats',
      badge: '15-4',
      groupId: 'g1-first-law',
      titleZh: '莫耳比熱容 C_P、C_V 與比熱比 γ',
      titleEn: 'Molar Specific Heat Capacities',
      summaryZh: '並排比較「等容」與「等壓」氣缸加熱分流，驗證 C_P − C_V = R 與單／雙原子 γ 値。',
      estimatedMinutes: 6,
      learnSectionId: 'ch15-c4-learn',
      practiceSectionId: 'ch15-c4-practice',
      flashcards: [
        {
          id: 'c4-fc1',
          termZh: '邁爾關係式',
          termEn: "Mayer's Relation",
          definition: '對任何理想氣體恆有 C_P − C_V = R（8.31 J/(mol·K)），因為等壓加熱需多付出推開活塞作功的能量。',
          example: '單原子氣體：C_V = (3/2)R、C_P = (5/2)R、γ = 5/3 ≈ 1.67。'
        },
        {
          id: 'c4-fc2',
          termZh: '雙原子比熱比',
          termEn: 'Diatomic γ = 7/5',
          definition: '中溫雙原子氣體（如 N₂、O₂）多了轉動自由度：C_V = (5/2)R、C_P = (7/2)R、γ = 7/5 = 1.40。',
          example: '同莫耳數下，等壓加熱比等容加熱需要多投入 nRΔT 的熱量才能上升同樣溫度。'
        }
      ],
      quizQuestions: [
        {
          id: 'c4-q1',
          question: '對同一份理想氣體分別進行「等容」與「等壓」加熱，輸入「完全相同的熱量 Q」。哪一種過程氣體升溫比較多？',
          options: [
            { id: 'a', text: '等壓過程' },
            { id: 'b', text: '等容過程（全部熱量都用於升高內能溫度，無能量流失於作功）' },
            { id: 'c', text: '兩者完全相等' },
            { id: 'd', text: '視氣體顏色而定' }
          ],
          correctId: 'b',
          explanation: 'C_V < C_P，因此相同 Q 下 ΔT_V = Q / (nC_V) 大於 ΔT_P = Q / (nC_P)。'
        },
        {
          id: 'c4-q2',
          question: '單原子理想氣體的定容莫耳比熱容 C_V、定壓莫耳比熱容 C_P 與比熱比 γ 分別為何？',
          options: [
            { id: 'a', text: 'C_V = (3/2)R, C_P = (5/2)R, γ = 5/3' },
            { id: 'b', text: 'C_V = (5/2)R, C_P = (7/2)R, γ = 7/5' },
            { id: 'c', text: 'C_V = R, C_P = 2R, γ = 2' },
            { id: 'd', text: 'C_V = (5/2)R, C_P = (3/2)R, γ = 3/5' }
          ],
          correctId: 'a',
          explanation: '單原子氣體僅有三個平動自由度，故 C_V = (3/2)R，加上作功項 R 得 C_P = (5/2)R。'
        },
        {
          id: 'c4-q3',
          question: '不論是單原子、雙原子或多原子理想氣體，C_P − C_V 的差值永遠等於什麼？',
          options: [
            { id: 'a', text: '0' },
            { id: 'b', text: '通用氣體常數 R（8.31 J/(mol·K)）' },
            { id: 'c', text: '(3/2)R' },
            { id: 'd', text: 'γ' }
          ],
          correctId: 'b',
          explanation: '等壓下 W = PΔV = nRΔT，換算每莫耳每度差值恆為 R。'
        }
      ],
      problems: [
        {
          id: 'c4-p1',
          label: '例題 15-4｜比較等容與等壓升溫 50 K 所需熱量（基礎）',
          question: '2.0 mol 單原子氦氣升溫 ΔT = 50 K，分別計算等容加熱 Q_V 與等壓加熱 Q_P 所需熱量。',
          solution: [
            'Q_V = n C_V ΔT = 2.0 × (1.5 × 8.31) × 50 ≈ 1247 J。',
            'Q_P = n C_P ΔT = 2.0 × (2.5 × 8.31) × 50 ≈ 2078 J（多出的 831 J 正好拿去作膨脹功 W = nRΔT）。'
          ]
        }
      ]
    },
    {
      slug: 'c5-second-law-heat-engines',
      badge: '15-5',
      groupId: 'g2-second-law-engines',
      titleZh: '熱力學第二定律與熱機效率',
      titleEn: 'Second Law & Heat Engines',
      summaryZh: '調整熱機能量流圖 |Q_H| = |W| + |Q_C|，即時檢驗是否違反第一或第二定律。',
      estimatedMinutes: 7,
      learnSectionId: 'ch15-c5-learn',
      practiceSectionId: 'ch15-c5-practice',
      flashcards: [
        {
          id: 'c5-fc1',
          termZh: '熱力學第二定律（熱流敘述）',
          termEn: 'Second Law (Heat Flow)',
          definition: '熱會自發從較高溫物體流向較低溫物體，但絕不會自發地從低溫流向高溫。',
          example: '冰塊放在熱咖啡裡會融化，熱咖啡絕不會自己變更燙而把冰凍得更冷。'
        },
        {
          id: 'c5-fc2',
          termZh: '熱機效率',
          termEn: 'Heat Engine Efficiency (e)',
          definition: 'e = |W| / |Q_H| = 1 − |Q_C| / |Q_H|，其中 |Q_H| = |W| + |Q_C|，實際上必小於 100%。',
          example: '一台效率 22% 的汽車引擎，每產出 2510 J 機械功，就必須排出 8900 J 廢熱。'
        }
      ],
      quizQuestions: [
        {
          id: 'c5-q1',
          question: '有人宣稱發明了一台熱機，能把從高溫熱庫吸來的 1000 J 熱量「100% 全部轉換」為 1000 J 機械功而不排出任何廢熱。這台機器違反了哪條定律？',
          options: [
            { id: 'a', text: '違反第一定律，不違反第二定律' },
            { id: 'b', text: '不違反第一定律（能量守恆），但違反熱力學第二定律' },
            { id: 'c', text: '兩條定律都符合' },
            { id: 'd', text: '兩條定律都違反' }
          ],
          correctId: 'b',
          explanation: '1000 = 1000 + 0 符合能量守恆（第一定律），但第二定律禁止循環熱機將熱量 100% 轉為功。'
        },
        {
          id: 'c5-q2',
          question: '一台熱機每循環從鍋爐吸熱 |Q_H| = 500 J，排出廢熱 |Q_C| = 400 J，對外作功 |W| = 100 J。其效率為何？',
          options: [
            { id: 'a', text: '20%' },
            { id: 'b', text: '25%' },
            { id: 'c', text: '80%' },
            { id: 'd', text: '100%' }
          ],
          correctId: 'a',
          explanation: 'e = |W| / |Q_H| = 100 / 500 = 0.20 = 20%。'
        },
        {
          id: 'c5-q3',
          question: '火力與核能發電廠為何總是必須建造在海邊或河邊並排放大量溫熱冷卻水（熱污染）？',
          options: [
            { id: 'a', text: '工程設計不夠努力，未來可完全零排熱' },
            { id: 'b', text: '受第二定律限制，任何熱機都必須將部分廢熱 |Q_C| 排入低溫環境熱庫' },
            { id: 'c', text: '純粹為了清潔機器' },
            { id: 'd', text: '因為水比較重' }
          ],
          correctId: 'b',
          explanation: '熱污染是熱力學第二定律的必然結果；唯有提高效率才能減少每單位發電量的排熱。'
        }
      ],
      problems: [
        {
          id: 'c5-p1',
          label: '例題 15-5｜汽車引擎廢熱計算（基礎）',
          question: '某汽車引擎效率 e = 22.0%，單一循環對外作功 |W| = 2510 J。求此循環吸入熱量 |Q_H| 與排出廢熱 |Q_C|。',
          solution: [
            '由 e = |W| / |Q_H| 解出 |Q_H| = 2510 / 0.220 ≈ 1.14 × 10⁴ J。',
            '由 |Q_H| = |W| + |Q_C| 得 |Q_C| = 11,409 − 2510 ≈ 8.90 × 10³ J。'
          ]
        }
      ]
    },
    {
      slug: 'c6-carnot-engine',
      badge: '15-6',
      groupId: 'g2-second-law-engines',
      titleZh: '可逆過程、卡諾原理與卡諾熱機',
      titleEn: "Carnot's Principle & Carnot Engine",
      summaryZh: '操控 T_H 與 T_C 體驗 e_Carnot = 1 − T_C / T_H（K 溫標警示）與海洋溫差發電極限。',
      estimatedMinutes: 7,
      learnSectionId: 'ch15-c6-learn',
      practiceSectionId: 'ch15-c6-practice',
      flashcards: [
        {
          id: 'c6-fc1',
          termZh: '卡諾效率上限',
          termEn: 'Carnot Efficiency',
          definition: '工作於 T_H 與 T_C 之間的所有熱機中，可逆的卡諾熱機效率最高：e_Carnot = 1 − T_C / T_H（必用克氏溫標 K！）。',
          example: '熱帶表層海水 298.2 K 與深海 280.2 K 的海洋溫差發電，理論極限僅約 6.0%。'
        },
        {
          id: 'c6-fc2',
          termZh: '升降溫靈敏度',
          termEn: 'T_C vs. T_H Sensitivity',
          definition: '想提高卡諾效率，「降低 T_C 10 K」永遠比「等幅提高 T_H 10 K」帶來更大的效率提升。',
          example: '若誤把攝氏溫度 25 °C / 7 °C 代入 1 − T_C/T_H，會荒謬地算出 72% 而不是真正的 6%！'
        }
      ],
      quizQuestions: [
        {
          id: 'c6-q1',
          question: '海洋溫差發電（OTEC）利用熱帶表層海水 25.0 °C（298.2 K）與深海 7.0 °C（280.2 K）發電，其卡諾最高理論效率約為多少？',
          options: [
            { id: 'a', text: '72%' },
            { id: 'b', text: '6.0%' },
            { id: 'c', text: '18%' },
            { id: 'd', text: '50%' }
          ],
          correctId: 'b',
          explanation: '必須用克氏溫標：e = 1 − 280.2 / 298.2 ≈ 0.060 = 6.0%。'
        },
        {
          id: 'c6-q2',
          question: '兩台卡諾熱機原本皆操作於 T_H = 600 K 與 T_C = 300 K。甲機把 T_H 提高 100 K，乙機把 T_C 降低 100 K，誰的效率提高更多？',
          options: [
            { id: 'a', text: '甲機' },
            { id: 'b', text: '乙機（降低低溫端 T_C 效果更顯著）' },
            { id: 'c', text: '兩者完全相等' },
            { id: 'd', text: '效率都不變' }
          ],
          correctId: 'b',
          explanation: '甲機 1 − 300/700 ≈ 57.1%；乙機 1 − 200/600 ≈ 66.7%，降低 T_C 明顯更有效。'
        },
        {
          id: 'c6-q3',
          question: '如果一台實際引擎（含摩擦與熱漏）的溫差 T_H − T_C 非常大，而一台卡諾熱機溫差非常小，實際引擎的效率「可能」高於該卡諾熱機嗎？',
          options: [
            { id: 'a', text: '絕不可能，卡諾效率永遠大於所有機器' },
            { id: 'b', text: '可能！卡諾定理只在「相同高低溫熱庫」之間成立' },
            { id: 'c', text: '只有在真空才可能' },
            { id: 'd', text: '兩者必定相同' }
          ],
          correctId: 'b',
          explanation: '不同溫差下比較效率時，大溫差的實際熱機效率完全可能高於極小溫差的卡諾熱機。'
        }
      ],
      problems: [
        {
          id: 'c6-p1',
          label: '例題 15-6｜驗證卡諾誤用攝氏的錯誤（基礎）',
          question: '某地熱發電廠高溫熱源 505 K、低溫散熱 323 K。求 (a) 正確卡諾效率上限，(b) 若誤用攝氏溫度 (232 °C / 50 °C) 代入會得出多少？',
          solution: [
            '(a) 正確：e = 1 − 323 / 505 ≈ 36.0%。',
            '(b) 誤用攝氏：1 − 50 / 232 ≈ 78.4%，高估超過兩倍，完全錯誤！'
          ]
        }
      ]
    },
    {
      slug: 'c7-refrigerators-heat-pumps',
      badge: '15-7',
      groupId: 'g2-second-law-engines',
      titleZh: '冰箱、冷氣機與熱泵性能係數 COP',
      titleEn: 'Refrigerators, AC & Heat Pumps',
      summaryZh: '切換冰箱、冷氣、熱泵與「開冰箱門降溫」五種模式，即時比較 COP 與房間淨熱流。',
      estimatedMinutes: 7,
      learnSectionId: 'ch15-c7-learn',
      practiceSectionId: 'ch15-c7-practice',
      flashcards: [
        {
          id: 'c7-fc1',
          termZh: '冰箱與冷氣機 COP',
          termEn: 'COP_ref',
          definition: 'COP_ref = |Q_C| / |W|，卡諾極限為 T_C / (T_H − T_C)。商用冰箱與冷氣約在 2–6 之間。',
          example: '把熱從低溫處搬到高溫處一定要耗費電功 |W|，且總排熱 |Q_H| = |Q_C| + |W|。'
        },
        {
          id: 'c7-fc2',
          termZh: '熱泵 COP',
          termEn: 'COP_hp',
          definition: 'COP_hp = |Q_H| / |W|，卡諾極限為 T_H / (T_H − T_C)，必大於 1（且同循環下 COP_hp = COP_ref + 1）。',
          example: '1000 J 電能交給電熱絲只得 1000 J 熱，交給 COP = 4 的熱泵卻能搬進 4000 J 暖氣！'
        }
      ],
      quizQuestions: [
        {
          id: 'c7-q1',
          question: '夏天太熱，有人把「冰箱門打開」或把整台「窗型冷氣機搬進密閉房間中間」運轉，房內平均溫度會如何變化？',
          options: [
            { id: 'a', text: '大幅下降變得涼爽' },
            { id: 'b', text: '完全不變' },
            { id: 'c', text: '反而持續上升（淨增熱等於消耗的電功 |W|）' },
            { id: 'd', text: '先升後降' }
          ],
          correctId: 'c',
          explanation: '整台機器留在密閉屋內時，它排出的熱 |Q_H| = |Q_C| + |W| 大於吸走的熱 |Q_C|，淨結果是對房間加熱 |W|！'
        },
        {
          id: 'c7-q2',
          question: '為什麼冬天用熱泵（冷暖氣機暖氣模式）取暖，理論上永遠比傳統電阻電暖爐更省電？',
          options: [
            { id: 'a', text: '因為熱泵直接創造能量' },
            { id: 'b', text: '熱泵除了將電功 |W| 轉熱外，還從室外搬進 |Q_C|，因此 COP_hp = |Q_H|/|W| 必大於 1' },
            { id: 'c', text: '電暖爐違反第一定律' },
            { id: 'd', text: '室外空氣沒有內能' }
          ],
          correctId: 'b',
          explanation: '電暖爐最多 1 J 電換 1 J 熱（COP = 1）；熱泵搬運外界免費熱能，COP 通常可達 3–4。'
        },
        {
          id: 'c7-q3',
          question: '同一台卡諾循環機器反向運轉當熱泵使用時，如果冷凍模式 COP_ref = 3.5，則熱泵模式 COP_hp 為多少？',
          options: [
            { id: 'a', text: '2.5' },
            { id: 'b', text: '3.5' },
            { id: 'c', text: '4.5' },
            { id: 'd', text: '7.0' }
          ],
          correctId: 'c',
          explanation: 'COP_hp = |Q_H|/|W| = (|Q_C| + |W|)/|W| = COP_ref + 1 = 4.5。'
        }
      ],
      problems: [
        {
          id: 'c7-p1',
          label: '例題 15-7｜臥室地板開冷氣淨增熱（基礎）',
          question: '一台 COP_ref = 2.0 的移動式冷氣整機放在密閉臥室中央運轉，從前方吸走熱量 |Q_C| = 7.6 × 10⁴ J。求消耗電功 |W| 與房間淨增加的熱量。',
          solution: [
            '|W| = |Q_C| / COP_ref = 7.6 × 10⁴ / 2.0 = 3.8 × 10⁴ J。',
            '背面排出 |Q_H| = |Q_C| + |W| = 1.14 × 10⁵ J，故房間淨增熱 = 1.14×10⁵ − 7.6×10⁴ = +3.8 × 10⁴ J（恰等於電功 |W|）。'
          ]
        }
      ]
    },
    {
      slug: 'c8-entropy-second-law',
      badge: '15-8',
      groupId: 'g3-entropy-third-law',
      titleZh: '熵、宇宙熵增與不可用能量',
      titleEn: 'Entropy & Unavailable Energy',
      summaryZh: '量化熱流經過金屬棒產生的宇宙熵增 ΔS_univ 與永久損失的作功能力 T₀ΔS_univ。',
      estimatedMinutes: 7,
      learnSectionId: 'ch15-c8-learn',
      practiceSectionId: 'ch15-c8-practice',
      flashcards: [
        {
          id: 'c8-fc1',
          termZh: '熵與第二定律',
          termEn: 'Entropy (ΔS)',
          definition: 'ΔS = (Q / T)_R（SI 單位 J/K，T 必用 K）。任何不可逆過程皆使宇宙總熵增加 ΔS_universe > 0；可逆過程則為 0。',
          example: '1200 J 熱從 650 K 流至 350 K，宇宙總熵增加 −1200/650 + 1200/350 ≈ +1.58 J/K。'
        },
        {
          id: 'c8-fc2',
          termZh: '不可用能量',
          termEn: 'Unavailable Energy',
          definition: 'W_unavailable = T₀ ΔS_universe，代表不可逆過程中「永久失去、再也轉不回機械功」的能量。',
          example: '雖然熱流總能量一焦耳也沒少，但品質下降造成了無法挽回的作功損失。'
        }
      ],
      quizQuestions: [
        {
          id: 'c8-q1',
          question: '1200 J 的熱量透過銅棒自發從 650 K 熱庫流到 350 K 冷庫。這個不可逆過程讓宇宙總熵 ΔS_univ 如何變化？',
          options: [
            { id: 'a', text: '維持為 0' },
            { id: 'b', text: '減少 1.58 J/K' },
            { id: 'c', text: '增加約 +1.58 J/K' },
            { id: 'd', text: '變成負無窮' }
          ],
          correctId: 'c',
          explanation: 'ΔS_univ = −1200/650 + 1200/350 = −1.846 + 3.429 ≈ +1.58 J/K > 0。'
        },
        {
          id: 'c8-q2',
          question: '某局部系統（例如結冰中的水或成長中的生物）本身的熵減少了 ΔS_sys = −5.0 J/K。依熱力學第二定律，外界環境的熵變化 ΔS_env 必須滿足？',
          options: [
            { id: 'a', text: 'ΔS_env ≤ −5.0 J/K' },
            { id: 'b', text: 'ΔS_env = 0 J/K' },
            { id: 'c', text: 'ΔS_env ≥ +5.0 J/K（使宇宙總熵不減）' },
            { id: 'd', text: '不需要限制' }
          ],
          correctId: 'c',
          explanation: '第二定律允許局部熵減，但條件是環境必須付出更大或相等的熵增，確保 ΔS_univ ≥ 0。'
        },
        {
          id: 'c8-q3',
          question: '熱量從高溫端不可逆地流至低溫端後，總能量守恆不變，但物理上究竟「損失」了什麼？',
          options: [
            { id: 'a', text: '品質／可用於作功的能量（W_unavailable = T₀ΔS_univ）' },
            { id: 'b', text: '質量消失' },
            { id: 'c', text: '原子數量減少' },
            { id: 'd', text: '什麼都沒有損失' }
          ],
          correctId: 'a',
          explanation: '溫差被抹平使能量變得更分散低質，損失的最大理論作功恰好等於最冷熱庫溫度乘以宇宙熵增。'
        }
      ],
      problems: [
        {
          id: 'c8-p1',
          label: '例題 15-8｜計算銅棒熱傳導損失的可用功（進階）',
          question: '最低溫環境熱庫為 T₀ = 150 K。若 1200 J 熱量直接從 650 K 經銅棒流到 350 K（ΔS_univ = +1.582 J/K），求永久損失的不可用功 W_unavailable。',
          solution: [
            '法一：直接套用 W_unavailable = T₀ ΔS_univ = 150 × 1.582 ≈ 237 J。',
            '法二驗證：在 650 K 卡諾功 1200(1 − 150/650) = 923 J；降至 350 K 後只剩 1200(1 − 150/350) = 686 J，差值 923 − 686 = 237 J，完全吻合！'
          ]
        }
      ]
    },
    {
      slug: 'c9-disorder-third-law',
      badge: '15-9',
      groupId: 'g3-entropy-third-law',
      titleZh: '有序與無序、相變熵與熱力學第三定律',
      titleEn: 'Disorder, Phase Entropy & Third Law',
      summaryZh: '比較固液氣相變熵增 ΔS = mL/T 與混合熵增，並檢視逼近 0 K 的第三定律漸近階梯。',
      estimatedMinutes: 6,
      learnSectionId: 'ch15-c9-learn',
      practiceSectionId: 'ch15-c9-practice',
      flashcards: [
        {
          id: 'c9-fc1',
          termZh: '有序與無序（時間之箭）',
          termEn: 'Order vs. Disorder',
          definition: '孤立系統總是自發朝向較無序、微觀狀態數較多的方向演化（熵增加），定義出物理的「時間之箭」。',
          example: '爆開的爆米花、拌勻的沙拉、融化的冰塊都比原本具有更高的熵。'
        },
        {
          id: 'c9-fc2',
          termZh: '熱力學第三定律',
          termEn: 'Third Law of Thermodynamics',
          definition: '不可能透過有限的步驟將任何系統的溫度冷卻至絕對零度（0 K）。',
          example: '雖然卡諾效率隨 T_C → 0 K 趨近 100%，但第三定律保證永遠無法到達 0 K。'
        }
      ],
      quizQuestions: [
        {
          id: 'c9-q1',
          question: '比較等質量的同一物質在「固態、液態、氣態」三種狀態下的熵（S）大小排序為何？',
          options: [
            { id: 'a', text: '固態 > 液態 > 氣態' },
            { id: 'b', text: '氣態 > 液態 > 固態' },
            { id: 'c', text: '液態 > 氣態 > 固態' },
            { id: 'd', text: '三者相同' }
          ],
          correctId: 'b',
          explanation: '分子排列從規律晶格→流動→自由四處亂飛，無序度與熵依序大幅增加。'
        },
        {
          id: 'c9-q2',
          question: '在 273 K 下將 2.3 kg 的冰塊完全融化成 0 °C 液態水（熔化潛熱 L_f = 3.35 × 10⁵ J/kg），冰的熵變化量約為何？',
          options: [
            { id: 'a', text: '−2822 J/K' },
            { id: 'b', text: '+2822 J/K' },
            { id: 'c', text: '0 J/K' },
            { id: 'd', text: '+7.7 × 10⁵ J/K' }
          ],
          correctId: 'b',
          explanation: 'ΔS = mL_f / T = (2.3)(3.35×10⁵) / 273 ≈ +2822 J/K。'
        },
        {
          id: 'c9-q3',
          question: '熱力學第三定律最核心的物理陳述為何？',
          options: [
            { id: 'a', text: '能量既不能創生也不能消滅' },
            { id: 'b', text: '不可能在有限步驟內將任何系統冷卻至絕對零度 0 K' },
            { id: 'c', text: '所有熱機效率都等於 100%' },
            { id: 'd', text: '宇宙熵永遠減少' }
          ],
          correctId: 'b',
          explanation: '溫度越接近 0 K，每再降一半溫度所需的步驟與難度就越發極端，永遠只能無限逼近卻無法抵達。'
        }
      ],
      problems: [
        {
          id: 'c9-p1',
          label: '例題 15-9｜水沸騰的相變熵增（基礎）',
          question: '在 1 atm、373 K 下將 1.0 kg 的液態水完全汽化成水蒸氣（L_v = 2.26 × 10⁶ J/kg），求水的熵增加量 ΔS。',
          solution: [
            '等溫相變可逆路徑：ΔS = m L_v / T = (1.0)(2.26 × 10⁶) / 373 ≈ +6.06 × 10³ J/K。',
            '遠大於熔化熵增（約 1227 J/K），顯示氣體的無序程度遠高於液體。'
          ]
        }
      ]
    }
  ],
  reviewSectionId: 'ch15-review',
  reviewQuizQuestions: [
    {
      id: 'rev-q1',
      question: '關於熱力學第一定律 ΔU = Q − W，若氣體放熱 400 J 且被外界壓縮作功 600 J，ΔU 為何？',
      options: [
        { id: 'a', text: '−1000 J' },
        { id: 'b', text: '+200 J' },
        { id: 'c', text: '−200 J' },
        { id: 'd', text: '+1000 J' }
      ],
      correctId: 'b',
      explanation: '放熱 Q = −400 J、被壓縮 W = −600 J，ΔU = (−400) − (−600) = +200 J。'
    },
    {
      id: 'rev-q2',
      question: '下列哪一個熱力學過程中，系統的「對外作功 W 必為零」？',
      options: [
        { id: 'a', text: '等壓膨脹' },
        { id: 'b', text: '等溫膨脹' },
        { id: 'c', text: '等容加熱' },
        { id: 'd', text: '絕熱壓縮' }
      ],
      correctId: 'c',
      explanation: '體積完全不變（ΔV = 0）時沒有 P–V 面積，作功 W 必為 0。'
    },
    {
      id: 'rev-q3',
      question: '絕熱壓縮一團理想氣體時，若不發生熱交換（Q = 0），氣體溫度會如何變化？',
      options: [
        { id: 'a', text: '上升（W < 0 ⇒ ΔU > 0）' },
        { id: 'b', text: '下降' },
        { id: 'c', text: '不變' },
        { id: 'd', text: '先降後升' }
      ],
      correctId: 'a',
      explanation: '外界輸入的壓縮功全部轉為氣體內能，使溫度升高。'
    },
    {
      id: 'rev-q4',
      question: '下列哪一種氣體的絕熱曲線 PV^γ = const 下降得「更陡峭」？',
      options: [
        { id: 'a', text: '單原子氣體（γ = 5/3 ≈ 1.67）' },
        { id: 'b', text: '雙原子氣體（γ = 7/5 = 1.40）' },
        { id: 'c', text: '兩者完全相同' },
        { id: 'd', text: '都比等溫線平坦' }
      ],
      correctId: 'a',
      explanation: 'γ 越大，膨脹時壓力隨體積下降的斜率就越陡峭。'
    },
    {
      id: 'rev-q5',
      question: '一台熱機聲稱 |Q_H| = 500 J、|W| = 300 J、|Q_C| = 300 J，它違反了哪一條定律？',
      options: [
        { id: 'a', text: '違反第一定律（300 + 300 ≠ 500）' },
        { id: 'b', text: '違反第二定律' },
        { id: 'c', text: '完全合法' },
        { id: 'd', text: '違反第零定律' }
      ],
      correctId: 'a',
      explanation: '輸入 500 J 卻輸出 600 J 總能量，直接違反能量守恆（第一定律）。'
    },
    {
      id: 'rev-q6',
      question: '一座運作於 800 K 與 200 K 之間的卡諾熱機，理論最高效率為多少？',
      options: [
        { id: 'a', text: '25%' },
        { id: 'b', text: '50%' },
        { id: 'c', text: '75%' },
        { id: 'd', text: '100%' }
      ],
      correctId: 'c',
      explanation: 'e_Carnot = 1 − 200 / 800 = 0.75 = 75%。'
    },
    {
      id: 'rev-q7',
      question: '對於同一台理想的卡諾熱機／熱泵，當效率為 e_Carnot = 0.25 時，它反向運轉作為熱泵的 COP_hp 等於多少？',
      options: [
        { id: 'a', text: '0.25' },
        { id: 'b', text: '3.0' },
        { id: 'c', text: '4.0（= 1 / e_Carnot）' },
        { id: 'd', text: '5.0' }
      ],
      correctId: 'c',
      explanation: 'COP_hp = T_H / (T_H − T_C) = 1 / e_Carnot = 1 / 0.25 = 4.0。'
    },
    {
      id: 'rev-q8',
      question: '將一杯冷水與一杯熱水在絕熱保溫杯中混合達熱平衡，整個系統的「內能 U」與「熵 S」變化為何？',
      options: [
        { id: 'a', text: 'U 不變、S 增加' },
        { id: 'b', text: 'U 增加、S 不變' },
        { id: 'c', text: 'U 減少、S 減少' },
        { id: 'd', text: '兩者都不變' }
      ],
      correctId: 'a',
      explanation: '絕熱無功故 U 守恆；但混合屬於不可逆自發過程，總熵必定增加。'
    },
    {
      id: 'rev-q9',
      question: '同一批木材經歷三種狀態：(A) 堆散的木料、(B) 蓋好的木屋、(C) 燒成灰燼與散逸氣體。熵的大小排序為何？',
      options: [
        { id: 'a', text: 'C > A > B' },
        { id: 'b', text: 'B > A > C' },
        { id: 'c', text: 'A > B > C' },
        { id: 'd', text: 'C > B > A' }
      ],
      correctId: 'a',
      explanation: '蓋好的木屋最有序（熵最低）；散堆木料次之；燒成灰與氣體最無序（熵最高）。'
    },
    {
      id: 'rev-q10',
      question: '如果有人提出「將低溫端降至剛好 0 K，就能打造 100% 效率的卡諾熱機」，哪一條定律宣告這個想法永遠無法實現？',
      options: [
        { id: 'a', text: '熱力學第零定律' },
        { id: 'b', text: '熱力學第一定律' },
        { id: 'c', text: '熱力學第三定律' },
        { id: 'd', text: '波以耳定律' }
      ],
      correctId: 'c',
      explanation: '熱力學第三定律明確指出不可能在有限步驟內將系統冷卻至絕對零度 0 K。'
    }
  ]
}
