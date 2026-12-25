import type { ChapterConceptMap } from './types'

export const CH14_CONCEPT_MAP: ChapterConceptMap = {
  chapterNumber: 14,
  chapterKey: 'ch14',
  partLabel: 'Part III · 流體與熱力學 (Fluids & Thermodynamics) · Chapter 14',
  titleZh: '理想氣體定律與動力論',
  subtitleEn: 'The Ideal Gas Law and Kinetic Theory',
  introStory:
    '水肺潛水員背著壓縮空氣瓶下潛，如何算出在水深 10 公尺處最多能呼吸多久？室溫下的空氣分子跑得比音速還快，為什麼香水味還是要等好幾分鐘才會擴散到房間另一端？本章把肉眼可見的壓力與溫度，直接連結到數以億計的分子高速碰撞與隨機漫步。',
  groups: [
    {
      id: 'g1-moles-ideal-gas',
      labelZh: '微觀計數與氣體狀態',
      labelEn: 'Moles & the Ideal Gas Law',
      descriptionZh: '以莫耳與亞佛加厥數連結宏觀質量與微觀粒子數，並演練 PV = nRT、波以耳與查理定律。',
      color: 'indigo'
    },
    {
      id: 'g2-kinetic-theory',
      labelZh: '氣體動力論與能量',
      labelEn: 'Kinetic Theory & Energy',
      descriptionZh: '透過分子速率分布、彈性碰撞壓力與布朗運動，揭示溫度的微觀本質與內能公式。',
      color: 'amber'
    },
    {
      id: 'g3-diffusion',
      labelZh: '擴散與傳輸',
      labelEn: 'Diffusion & Transport',
      descriptionZh: '探索鋸齒狀碰撞路徑為何拖慢擴散速率，並以菲克定律分析經皮給藥與植物氣孔蒸散。',
      color: 'emerald'
    }
  ],
  concepts: [
    {
      slug: 'c1-mole-avogadro',
      badge: '14-1',
      groupId: 'g1-moles-ideal-gas',
      titleZh: '莫耳與亞佛加厥數',
      titleEn: "Mole & Avogadro's Number",
      summaryZh: '切換碳、水、氧氣與氧化鋁，即時換算質量、莫耳數 n、粒子數 N 與單粒子質量。',
      estimatedMinutes: 6,
      learnSectionId: 'ch14-c1-learn',
      practiceSectionId: 'ch14-c1-practice',
      flashcards: [
        {
          id: 'c1-fc1',
          termZh: '亞佛加厥數',
          termEn: "Avogadro's Number (N_A)",
          definition: '1 莫耳任何純物質所包含的粒子數：N_A = 6.022 × 10²³ mol⁻¹。',
          example: '1 mol 氫氣（2 g）與 1 mol 氧氣（32 g）含有一樣多的分子，只是氧分子比較重。'
        },
        {
          id: 'c1-fc2',
          termZh: '莫耳數換算',
          termEn: 'Mole Conversions',
          definition: 'n = N / N_A = m / M，其中 m 與莫耳質量 M 需使用相同單位（例如 g 與 g/mol）。',
          example: '44.5 克拉（8.90 g）純碳鑽石含有 0.741 mol，即 4.46 × 10²³ 個碳原子。'
        }
      ],
      quizQuestions: [
        {
          id: 'c1-q1',
          question: '比較 1.0 mol 的氫氣（H₂）與 1.0 mol 的氧氣（O₂），兩者的「分子總數」與「總質量」關係為何？',
          options: [
            { id: 'a', text: '分子數相同，O₂ 質量大得多' },
            { id: 'b', text: '質量相同，H₂ 分子數較多' },
            { id: 'c', text: '分子數與質量皆完全相同' },
            { id: 'd', text: 'O₂ 分子數較多且較重' }
          ],
          correctId: 'a',
          explanation: '1 mol 定義為 6.022×10²³ 個粒子，因此分子數相等；O₂ 莫耳質量 (32 g/mol) 為 H₂ (2 g/mol) 的 16 倍。'
        },
        {
          id: 'c1-q2',
          question: '將等質量的氬氣（Ar，約 40 u）與氖氣（Ne，約 20 u）混合在同一氣瓶中，哪一種原子的「數目」比較多？',
          options: [
            { id: 'a', text: '氬氣約為氖氣 2 倍' },
            { id: 'b', text: '氖氣約為氬氣 2 倍（佔總數約 2/3）' },
            { id: 'c', text: '兩者原子數一樣多' },
            { id: 'd', text: '無法判斷' }
          ],
          correctId: 'b',
          explanation: 'n = m / M，同質量時分子量越輕莫耳數越多，因此氖氣原子數約為氬氣的 2 倍。'
        },
        {
          id: 'c1-q3',
          question: '已知單一碳-12 原子的質量被精確定義為 12 u（1 u = 1.6605 × 10⁻²⁷ kg）。一顆 12 g 的純碳-12 約含有多少顆原子？',
          options: [
            { id: 'a', text: '12 顆' },
            { id: 'b', text: '1.66 × 10²³ 顆' },
            { id: 'c', text: '6.022 × 10²³ 顆' },
            { id: 'd', text: '7.22 × 10²⁴ 顆' }
          ],
          correctId: 'c',
          explanation: '12 g 的碳-12 正好是 1 mol，包含 N_A = 6.022 × 10²³ 顆碳原子。'
        }
      ],
      problems: [
        {
          id: 'c1-p1',
          label: '例題 14-1｜寶石中的原子數（基礎）',
          question: '著名的 Hope 鑽石重 44.5 克拉（1 克拉 = 0.200 g），主要成分為純碳（莫耳質量 12.011 g/mol）。求鑽石含有幾莫耳與幾顆碳原子？',
          solution: [
            '質量 m = 44.5 × 0.200 = 8.90 g。',
            '莫耳數 n = 8.90 / 12.011 ≈ 0.741 mol。',
            '原子數 N = n × N_A = 0.741 × 6.022 × 10²³ ≈ 4.46 × 10²³ 顆。'
          ]
        }
      ]
    },
    {
      slug: 'c2-ideal-gas-law',
      badge: '14-2',
      groupId: 'g1-moles-ideal-gas',
      titleZh: '理想氣體方程式與 STP',
      titleEn: 'Ideal Gas Law & STP',
      summaryZh: '操控活塞氣室中的 n、T（°C/K 雙讀數）與 V，即時解算絕對壓力 P 與 STP 標準體積。',
      estimatedMinutes: 7,
      learnSectionId: 'ch14-c2-learn',
      practiceSectionId: 'ch14-c2-practice',
      flashcards: [
        {
          id: 'c2-fc1',
          termZh: '理想氣體定律',
          termEn: 'Ideal Gas Law',
          definition: 'PV = nRT = NkT，其中 R = 8.31 J/(mol·K)，k = 1.38×10⁻²³ J/K。P 必為絕對壓力，T 必為克氏溫標 K。',
          example: '密封噴髮膠罐放在高溫車內時，V 與 n 固定，T 上升導致壓力 P 飆升有爆裂風險。'
        },
        {
          id: 'c2-fc2',
          termZh: '標準溫度與壓力 (STP)',
          termEn: 'Standard Temp. & Pressure',
          definition: 'T = 273.15 K (0 °C)、P = 1 atm (1.013×10⁵ Pa)。在此條件下 1 mol 任何理想氣體體積皆約為 22.4 L。',
          example: '同溫同壓同體積的氦氣球與氧氣球，裝有完全一樣多顆氣體分子！'
        }
      ],
      quizQuestions: [
        {
          id: 'c2-q1',
          question: '一個體積與莫耳數都固定的密封金屬氣瓶，從 35 °C 加熱到 70 °C，瓶內絕對壓力會變成原來的 2 倍嗎？',
          options: [
            { id: 'a', text: '會，因為溫度數值加倍了' },
            { id: 'b', text: '不會，必須用 K：343 / 308 ≈ 1.11 倍' },
            { id: 'c', text: '會減半' },
            { id: 'd', text: '完全不變' }
          ],
          correctId: 'b',
          explanation: '理想氣體定律中的 T 必為克氏溫標 K：35 °C = 308 K，70 °C = 343 K，壓力僅增加約 11%。'
        },
        {
          id: 'c2-q2',
          question: '在標準溫度與壓力（STP：0 °C，1 atm）下，1.0 mol 的氦氣與 1.0 mol 的二氧化碳各自佔有的體積約為何？',
          options: [
            { id: 'a', text: '氦氣 22.4 L，CO₂ 22.4 L（皆相同）' },
            { id: 'b', text: 'CO₂ 比氦氣大 11 倍' },
            { id: 'c', text: '氦氣比 CO₂ 大' },
            { id: 'd', text: '皆為 1.0 L' }
          ],
          correctId: 'a',
          explanation: '理想氣體忽略分子本身大小與分子間作用力，因此 1 mol 氣體在 STP 下體積一律約 22.4 L。'
        },
        {
          id: 'c2-q3',
          question: '三個體積與壓力都相同的氣瓶分別裝有「等質量」的 Ar (40 u)、Kr (84 u)、Xe (131 u)，哪一瓶溫度最高？',
          options: [
            { id: 'a', text: 'Ar' },
            { id: 'b', text: 'Kr' },
            { id: 'c', text: 'Xe（莫耳數 n 最小）' },
            { id: 'd', text: '三瓶溫度相等' }
          ],
          correctId: 'c',
          explanation: '由 T = PV / (nR)，PV 相同時 n 越小溫度越高；等質量下質量數最大的 Xe 莫耳數最少，因此溫度最高。'
        }
      ],
      problems: [
        {
          id: 'c2-p1',
          label: '例題 14-2｜肺泡內的氧分子數（基礎）',
          question: '一個球形肺泡半徑 r = 0.125 mm，內有體溫 T = 310 K、壓力 P = 1.00 × 10⁵ Pa 的空氣（氧氣占分子總數 14%）。估算單一肺泡內的氧分子數量。',
          solution: [
            '肺泡體積 V = (4/3)πr³ = (4/3)π(1.25 × 10⁻⁴)³ ≈ 8.18 × 10⁻¹² m³。',
            '空氣總分子數 N = PV / (kT) = (1.00×10⁵)(8.18×10⁻¹²) / (1.38×10⁻²³ × 310) ≈ 1.91 × 10¹⁴ 顆。',
            '氧分子數 = 0.14 × N ≈ 2.7 × 10¹³ 顆。'
          ]
        }
      ]
    },
    {
      slug: 'c3-boyle-charles-isotherms',
      badge: '14-3',
      groupId: 'g1-moles-ideal-gas',
      titleZh: '波以耳、查理定律與潛水氣瓶',
      titleEn: "Boyle's & Charles' Laws",
      summaryZh: '切換 P–V 等溫線與水肺潛水續航估算器，計算深度靜水壓與氣瓶可用呼吸時間。',
      estimatedMinutes: 7,
      learnSectionId: 'ch14-c3-learn',
      practiceSectionId: 'ch14-c3-practice',
      flashcards: [
        {
          id: 'c3-fc1',
          termZh: '波以耳定律',
          termEn: "Boyle's Law",
          definition: '定溫定莫耳數下壓力與體積成反比：P_i V_i = P_f V_f。在 P–V 圖上畫出雙曲線形式的「等溫線（Isotherm）」。',
          example: '溫度越高的等溫線越遠離座標原點，且不同溫度的等溫線絕不相交。'
        },
        {
          id: 'c3-fc2',
          termZh: '查理定律',
          termEn: "Charles' Law",
          definition: '定壓定莫耳數下氣體體積與絕對溫度成正比：V_i / T_i = V_f / T_f。',
          example: '把充氣氣球放進液態氮冷卻會大幅縮水，回溫後又會膨脹復原。'
        }
      ],
      quizQuestions: [
        {
          id: 'c3-q1',
          question: '將密閉高壓潛水氣瓶的空氣降壓供應給水肺潛水員（溫度固定）時，為何實際能吸到的空氣體積是「V_f − V_i」而不是全部 V_f？',
          options: [
            { id: 'a', text: '因為有一半變成液態' },
            { id: 'b', text: '當氣瓶內壓降到與外界水壓相同後，仍會殘留佔滿氣瓶體積 V_i 的氣體無法排出' },
            { id: 'c', text: '因為氮氣無法被壓縮' },
            { id: 'd', text: '公式少算了重力' }
          ],
          correctId: 'b',
          explanation: '壓力平衡時氣瓶本身不是真空，裡面仍保留著體積等於 V_i 的空氣。'
        },
        {
          id: 'c3-q2',
          question: '高空探測氦氣球在地面發射前總是刻意「不充飽」（看起來鬆鬆垮垮的），原因為何？',
          options: [
            { id: 'a', text: '為了省下氦氣錢' },
            { id: 'b', text: '高空外界氣壓極低，氣球內氣體會依波以耳定律大幅膨脹，充太飽會在半空爆裂' },
            { id: 'c', text: '高空重力變大' },
            { id: 'd', text: '氦氣遇冷會膨脹' }
          ],
          correctId: 'b',
          explanation: '隨高度上升外壓驟降，氣球體積膨脹數倍甚至數十倍，必須預留膨脹空間。'
        },
        {
          id: 'c3-q3',
          question: '一杯僅 20 cm 高的啤酒杯中，上升的氣泡體積會明顯越變越大，最主要的原因為何？',
          options: [
            { id: 'a', text: '20 cm 深度壓力減半' },
            { id: 'b', text: '上升過程中不斷吸附溶於酒中的 CO₂ 使氣泡內莫耳數 n 增加' },
            { id: 'c', text: '啤酒頂部溫度是 100 °C' },
            { id: 'd', text: '氣泡是真空的' }
          ],
          correctId: 'b',
          explanation: '僅靠壓力減半需要約 10.3 m 的杯深！20 cm 深度壓力變化不到 2%，氣泡變大主因是莫耳數 n 增加。'
        }
      ],
      problems: [
        {
          id: 'c3-p1',
          label: '例題 14-3｜水肺潛水氣瓶續航時間（進階）',
          question: '氣瓶容量 V_i = 0.0150 m³、初始絕對壓力 P_i = 2.02 × 10⁷ Pa。潛水員在海水（ρ = 1025 kg/m³）水深 10.0 m 處定溫呼吸（耗氣率 0.0300 m³/min，海平面氣壓 1.01 × 10⁵ Pa）。估算可停留時間。',
          solution: [
            '10.0 m 水深絕對壓 P_f = 1.01×10⁵ + (1025)(9.80)(10.0) = 2.015 × 10⁵ Pa。',
            '由波以耳定律 V_f = P_i V_i / P_f ≈ 1.504 m³。',
            '扣除瓶內殘留 V_i 後可用體積 = 1.504 − 0.015 = 1.489 m³。',
            '可停留時間 t = 1.489 / 0.0300 ≈ 49.6 分鐘。'
          ]
        }
      ]
    },
    {
      slug: 'c4-maxwell-rms-speed',
      badge: '14-4',
      groupId: 'g2-kinetic-theory',
      titleZh: '馬克士威速率分布與方均根速率',
      titleEn: 'Maxwell Speed Distribution',
      summaryZh: '切換 He、N₂、O₂、CO₂、Xe 與溫度 T，觀察分布曲線拉寬右移與 v_p < v̄ < v_rms 排序。',
      estimatedMinutes: 7,
      learnSectionId: 'ch14-c4-learn',
      practiceSectionId: 'ch14-c4-practice',
      flashcards: [
        {
          id: 'c4-fc1',
          termZh: '方均根速率',
          termEn: 'RMS Speed (v_rms)',
          definition: 'v_rms = √(3kT / m) = √(3RT / M_kg)，注意莫耳質量必須先換算成 SI 單位 kg/mol！',
          example: '293 K 室溫下氮氣 v_rms ≈ 511 m/s、氧氣 ≈ 478 m/s，皆高於空氣聲速 343 m/s。'
        },
        {
          id: 'c4-fc2',
          termZh: '同溫不同氣體速率',
          termEn: 'Mass Dependence of Speed',
          definition: '同一溫度下所有氣體分子的平均移動動能 ½mv_rms² = (3/2)kT 相等，因此越輕的分子跑得越快。',
          example: '氦原子質量遠小於氮氣，因此常溫下氦氣速率超過 1300 m/s，更容易從氣球微孔逃脫。'
        }
      ],
      quizQuestions: [
        {
          id: 'c4-q1',
          question: '室溫（293 K）的空氣中同時混有氮氣（N₂，28 u）與氧氣（O₂，32 u）。哪一種分子的「平均移動動能」與「方均根速率」較大？',
          options: [
            { id: 'a', text: '平均動能相等；N₂ 的 v_rms 較快' },
            { id: 'b', text: '平均動能相等；O₂ 的 v_rms 較快' },
            { id: 'c', text: 'O₂ 平均動能較大且較快' },
            { id: 'd', text: '兩者完全相等' }
          ],
          correctId: 'a',
          explanation: '平均動能只取決於溫度 T，兩者相同；質量較輕的 N₂ 速率必須較快才能維持相同動能。'
        },
        {
          id: 'c4-q2',
          question: '若想讓氦氣（He，4 u）與氬氣（Ar，40 u）擁有「完全相同」的方均根速率 v_rms，兩者的絕對溫度比 T_Ar / T_He 應該為何？',
          options: [
            { id: 'a', text: '1 : 1' },
            { id: 'b', text: '10 : 1（Ar 必須熱 10 倍）' },
            { id: 'c', text: '1 : 10' },
            { id: 'd', text: '√10 : 1' }
          ],
          correctId: 'b',
          explanation: 'v_rms = √(3RT / M)，要使 v_rms 相等須 T / M 相同，因此 Ar 溫度必須為 He 的 40 / 4 = 10 倍。'
        },
        {
          id: 'c4-q3',
          question: '把同一團氣體從 300 K 加熱到 1200 K，其方均根速率 v_rms 會變成原本的幾倍？',
          options: [
            { id: 'a', text: '1 倍' },
            { id: 'b', text: '2 倍' },
            { id: 'c', text: '4 倍' },
            { id: 'd', text: '16 倍' }
          ],
          correctId: 'b',
          explanation: 'v_rms ∝ √T，溫度變 4 倍使速率變為 √4 = 2 倍。'
        }
      ],
      problems: [
        {
          id: 'c4-p1',
          label: '例題 14-4｜比較均方速率與平均速率平方（基礎）',
          question: '假設有三個氣體分子的速率分別為 3 m/s、7 m/s 與 9 m/s。分別計算 (a) 速率平方的平均值 v²̄，與 (b) 平均速率的平方 (v̄)²，驗證兩者並不相等。',
          solution: [
            '(a) v²̄ = (3² + 7² + 9²) / 3 = (9 + 49 + 81) / 3 = 139 / 3 ≈ 46.3 m²/s²（v_rms ≈ 6.81 m/s）。',
            '(b) v̄ = (3 + 7 + 9) / 3 = 19 / 3 ≈ 6.33 m/s，(v̄)² ≈ 40.1 m²/s²。',
            '可見 v²̄ ≠ (v̄)²，且 v_rms 恆大於平均速率 v̄（速率完全相同時除外）。'
          ]
        }
      ]
    },
    {
      slug: 'c5-kinetic-pressure-temp',
      badge: '14-5',
      groupId: 'g2-kinetic-theory',
      titleZh: '碰撞壓力與溫度的微觀意義',
      titleEn: 'Kinetic Pressure & Temperature',
      summaryZh: '啟動 2D 彈性碰撞粒子箱動畫，即時比較壁面衝量模擬壓力與氣體動力論公式 PV = (2/3)N(KE)。',
      estimatedMinutes: 7,
      learnSectionId: 'ch14-c5-learn',
      practiceSectionId: 'ch14-c5-practice',
      flashcards: [
        {
          id: 'c5-fc1',
          termZh: '動力論壓力關係',
          termEn: 'Kinetic Theory Pressure',
          definition: '源自大量分子對器壁的彈性碰撞：PV = (2/3)N(½mv_rms²)，由此直接推得 ½mv_rms² = (3/2)kT。',
          example: '若分子撞牆改成非彈性碰撞，動量改變量減半，產生的壓力也會顯著變小。'
        },
        {
          id: 'c5-fc2',
          termZh: '單一分子有溫度嗎？',
          termEn: 'Temperature as Statistical Property',
          definition: '否！溫度是反映大量粒子達到熱平衡後「平均移動動能」的宏觀統計量，單一粒子只有動能與速度。',
          example: '一顆高速飛過的單獨分子，我們不會說它處於 500 K。'
        }
      ],
      quizQuestions: [
        {
          id: 'c5-q1',
          question: '單獨一顆在真空中飛行的氮氣分子，是否具有明確的「溫度」？',
          options: [
            { id: 'a', text: '有，可以直接用 ½mv² = (3/2)kT 定義' },
            { id: 'b', text: '沒有，溫度是描述大量粒子平衡統計平均動能的宏觀性質' },
            { id: 'c', text: '只有靜止的分子才有溫度' },
            { id: 'd', text: '只有在液態才有溫度' }
          ],
          correctId: 'b',
          explanation: '單一分子只有動能與速率，沒有熱平衡分布，因此溫度沒有定義。'
        },
        {
          id: 'c5-q2',
          question: '若氣體分子撞擊器壁改為「非彈性黏住」而非「完全彈性反彈」，相同速率與數量下壁面壓力會如何變化？',
          options: [
            { id: 'a', text: '變成兩倍' },
            { id: 'b', text: '明顯變小（動量變化量從 2mv 降為 mv）' },
            { id: 'c', text: '完全不變' },
            { id: 'd', text: '變為無限大' }
          ],
          correctId: 'b',
          explanation: '彈性反彈使壁面受到 2mv 的衝量，非彈性碰撞只有 mv，因此力與壓力都會降低。'
        },
        {
          id: 'c5-q3',
          question: '理想氣體體積縮小為原來的 1/4，同時壓力加倍（2P）。其分子的方均根速率 v_rms 會變成原來的幾倍？',
          options: [
            { id: 'a', text: '2 倍' },
            { id: 'b', text: '1 / √2 倍' },
            { id: 'c', text: '1 / 2 倍' },
            { id: 'd', text: '不變' }
          ],
          correctId: 'b',
          explanation: 'PV = nRT ⇒ T ∝ PV = 2 × (1/4) = 1/2；因 v_rms ∝ √T，速率變為 √(1/2) = 1/√2 倍。'
        }
      ],
      problems: [
        {
          id: 'c5-p1',
          label: '例題 14-5｜300 K 時單一分子的平均動能（基礎）',
          question: '計算室溫 T = 300 K 時，一個理想氣體分子的平均移動動能（k = 1.38 × 10⁻²³ J/K）。若改用 600 K，動能會變成多少？',
          solution: [
            '300 K：KE_avg = (3/2)kT = 1.5 × 1.38 × 10⁻²³ × 300 = 6.21 × 10⁻²¹ J。',
            '溫度加倍至 600 K 時，KE_avg 也直接加倍為 1.24 × 10⁻²⁰ J。'
          ]
        }
      ]
    },
    {
      slug: 'c6-internal-energy-brownian',
      badge: '14-6',
      groupId: 'g2-kinetic-theory',
      titleZh: '理想氣體內能與布朗運動',
      titleEn: 'Internal Energy & Brownian Motion',
      summaryZh: '比較單原子 (3/2 nRT) 與雙原子 (5/2 nRT) 內能，並觀察同溫下氣體分子與重煙粒速率差距。',
      estimatedMinutes: 6,
      learnSectionId: 'ch14-c6-learn',
      practiceSectionId: 'ch14-c6-practice',
      flashcards: [
        {
          id: 'c6-fc1',
          termZh: '單原子理想氣體內能',
          termEn: 'Monatomic Internal Energy',
          definition: 'U = (3/2)NkT = (3/2)nRT，僅取決於莫耳數與絕對溫度 T（雙原子氣體中溫近似為 (5/2)nRT）。',
          example: '理想氣體壓力加倍但體積減半時，PV 乘積不變，因此內能 U 完全不變。'
        },
        {
          id: 'c6-fc2',
          termZh: '布朗運動',
          termEn: 'Brownian Motion',
          definition: '懸浮在空氣或液體中的花粉、煙粒不斷被四周分子隨機撞擊而產生的抖動軌跡。',
          example: '煙粒雖也擁有 (3/2)kT 的平均動能，但因質量比分子大億倍以上，速率僅約數 mm/s。'
        }
      ],
      quizQuestions: [
        {
          id: 'c6-q1',
          question: '一團封閉的單原子理想氣體（氦氣），壓力變為 2 倍、同時體積縮小為 1/2，其內能 U 如何變化？',
          options: [
            { id: 'a', text: '變成 2 倍' },
            { id: 'b', text: '降為 1/2' },
            { id: 'c', text: '完全不變（因 PV = nRT 恆定）' },
            { id: 'd', text: '降為零' }
          ],
          correctId: 'c',
          explanation: 'U = (3/2)nRT = (3/2)PV。P×V 維持不變，代表溫度與內能皆完全不變。'
        },
        {
          id: 'c6-q2',
          question: '空氣中的煙霧微粒與周圍氧分子處於相同溫度下，為什麼在顯微鏡裡煙粒看起來移動得非常緩慢？',
          options: [
            { id: 'a', text: '煙粒沒有受到分子撞擊' },
            { id: 'b', text: '兩者平均動能相等，但煙粒質量龐大導致速率極小（v ∝ 1/√m）' },
            { id: 'c', text: '煙粒的溫度比較低' },
            { id: 'd', text: '重煙粒不受能量守恆限制' }
          ],
          correctId: 'b',
          explanation: '同溫下 ½mv_rms² 相同，微粒質量遠大於氣體分子，因此抖動速率極低。'
        },
        {
          id: 'c6-q3',
          question: '在相同莫耳數與溫度下，中溫雙原子氣體（如 N₂，含轉動動能）的內能與單原子氣體（如 He）相比如何？',
          options: [
            { id: 'a', text: '雙原子較大（5/2 nRT > 3/2 nRT）' },
            { id: 'b', text: '單原子較大' },
            { id: 'c', text: '兩者完全相同' },
            { id: 'd', text: '無法比較' }
          ],
          correctId: 'a',
          explanation: '雙原子氣體除了三個平動自由度，還具備兩個轉動自由度可儲存動能。'
        }
      ],
      problems: [
        {
          id: 'c6-p1',
          label: '例題 14-6｜熱氣球加熱後的內能（基礎）',
          question: '某單原子氦氣瓶含 2.0 mol 氦氣，溫度從 300 K 升高到 450 K。求內能變化量 ΔU（R = 8.31 J/(mol·K)）。',
          solution: [
            'ΔU = (3/2) n R ΔT = 1.5 × 2.0 × 8.31 × (450 − 300)。',
            'ΔU = 3.0 × 8.31 × 150 ≈ 3.74 × 10³ J（約 3.74 kJ）。'
          ]
        }
      ]
    },
    {
      slug: 'c7-diffusion-fick-law',
      badge: '14-7',
      groupId: 'g3-diffusion',
      titleZh: '隨機漫步與菲克擴散定律',
      titleEn: "Diffusion & Fick's Law",
      summaryZh: '切換葉片氣孔、香水與蔗糖擴散情境，量化 m = (DAΔC)t / L 並對照直線飛行時間。',
      estimatedMinutes: 7,
      learnSectionId: 'ch14-c7-learn',
      practiceSectionId: 'ch14-c7-practice',
      flashcards: [
        {
          id: 'c7-fc1',
          termZh: '菲克擴散定律',
          termEn: "Fick's Law of Diffusion",
          definition: 'm = (D A ΔC) t / L，其中 D 為擴散常數（m²/s），ΔC 為濃度差（kg/m³），結構完全類比於熱傳導公式！',
          example: '人體肺部擁有數億個極薄肺泡，就是為了同時把 A 放到極大、把 L 縮到極小以加速氧氣擴散。'
        },
        {
          id: 'c7-fc2',
          termZh: '擴散為何這麼慢？',
          termEn: 'Zigzag Random Walk',
          definition: '分子雖有數百 m/s 的高速，卻不停與其他分子碰撞折返，走鋸齒狀隨機漫步，穿透距離 L 所需時間約 t ≈ L² / (2D)。',
          example: '室內迅速聞到飯菜香其實主要靠「空氣對流」，而非單純分子擴散。'
        }
      ],
      quizQuestions: [
        {
          id: 'c7-q1',
          question: '室溫下香水分子的移動速率高達數百 m/s，但在完全靜止的空氣中擴散 1 m 卻極慢，最根本的原因為何？',
          options: [
            { id: 'a', text: '香水分子其實只有 0.1 mm/s' },
            { id: 'b', text: '分子不斷與空氣分子碰撞改變方向，走極曲折的鋸齒狀路徑（布朗隨機漫步）' },
            { id: 'c', text: '重力把香水分子釘死在原地' },
            { id: 'd', text: '空氣會吸收香水分子' }
          ],
          correctId: 'b',
          explanation: '每次碰撞平均間隔極短，大量折返抵消使得淨位移成長非常緩慢（t ∝ L²）。'
        },
        {
          id: 'c7-q2',
          question: '依菲克定律，生物的肺泡壁需要極「薄」（小 L），且肺泡數量要極「多」（大總面積 A），主要目的是？',
          options: [
            { id: 'a', text: '減輕體重' },
            { id: 'b', text: '最大化氧氣與二氧化碳的擴散速率 m/t = DAΔC/L' },
            { id: 'c', text: '阻擋水氣進入' },
            { id: 'd', text: '提高肺部溫度' }
          ],
          correctId: 'b',
          explanation: '擴散流率正比於 A / L，因此超大面積搭配極薄壁厚才能滿足人體耗氧需求。'
        },
        {
          id: 'c7-q3',
          question: '若單純依靠擴散穿透一層薄膜，當薄膜厚度 L 變為原來的 3 倍時，特徵穿透時間 t ≈ L² / (2D) 會變成原來的幾倍？',
          options: [
            { id: 'a', text: '3 倍' },
            { id: 'b', text: '6 倍' },
            { id: 'c', text: '9 倍' },
            { id: 'd', text: '1/3 倍' }
          ],
          correctId: 'c',
          explanation: '純擴散特徵時間與距離平方 L² 成正比，3² = 9 倍，解釋了為何擴散僅在微觀短距離高效。'
        }
      ],
      problems: [
        {
          id: 'c7-p1',
          label: '例題 14-7｜植物葉片氣孔水氣蒸散（進階）',
          question: '植物葉片單一氣孔擴散面積 A = 8.0 × 10⁻¹¹ m²、孔道長 L = 2.5 × 10⁻⁵ m、水氣在空氣中的擴散常數 D = 2.4 × 10⁻⁵ m²/s。若葉內外水氣濃度分別為 0.022 與 0.011 kg/m³，求 1 小時（3600 s）散失的水氣質量。',
          solution: [
            '濃度差 ΔC = 0.022 − 0.011 = 0.011 kg/m³。',
            'm = (DAΔC)t / L = (2.4×10⁻⁵)(8.0×10⁻¹¹)(0.011)(3600) / (2.5×10⁻⁵) ≈ 3.0 × 10⁻⁹ kg。',
            '單片葉子可擁有上百萬個氣孔，累積蒸散水量相當可觀！'
          ]
        }
      ]
    }
  ],
  reviewSectionId: 'ch14-review',
  reviewQuizQuestions: [
    {
      id: 'rev-q1',
      question: '1 mol 氧氣（O₂）與 1 mol 氦氣（He）在標準狀態 STP 下，何者分子數較多？',
      options: [
        { id: 'a', text: '氧氣' },
        { id: 'b', text: '氦氣' },
        { id: 'c', text: '一樣多（皆為 6.022×10²³）' },
        { id: 'd', text: '視容器形狀而定' }
      ],
      correctId: 'c',
      explanation: '莫耳直接定義粒子數目，1 mol 必含 N_A 個粒子。'
    },
    {
      id: 'rev-q2',
      question: '密封屋子裡的抽氣扇越抽越吃力，主要原因為何？',
      options: [
        { id: 'a', text: '室內氣體量減少使內壓下降，內外壓力差變大阻礙進一步抽氣' },
        { id: 'b', text: '空氣溫度升到 1000 K' },
        { id: 'c', text: '扇葉變重' },
        { id: 'd', text: '氧氣變輕' }
      ],
      correctId: 'a',
      explanation: '由 P = nRT/V，n 下降讓室內壓降低，外大氣壓形成越來越強的逆向壓差。'
    },
    {
      id: 'rev-q3',
      question: '若把理想氣體的溫度從 50 °C 加熱到 100 °C，分子平均移動動能會變為原來的幾倍？',
      options: [
        { id: 'a', text: '2 倍' },
        { id: 'b', text: '約 1.15 倍（373 / 323）' },
        { id: 'c', text: '4 倍' },
        { id: 'd', text: '不變' }
      ],
      correctId: 'b',
      explanation: '平均動能正比於絕對溫度 K：(100 + 273) / (50 + 273) = 373 / 323 ≈ 1.15 倍。'
    },
    {
      id: 'rev-q4',
      question: '在定溫條件下把某團理想氣體壓縮成原來體積的 1/3，壓力會變成原來的幾倍？',
      options: [
        { id: 'a', text: '1/3 倍' },
        { id: 'b', text: '3 倍' },
        { id: 'c', text: '9 倍' },
        { id: 'd', text: '不變' }
      ],
      correctId: 'b',
      explanation: '波以耳定律 P_i V_i = P_f V_f。'
    },
    {
      id: 'rev-q5',
      question: '在馬克士威速率分布曲線上，最可能速率 v_p、平均速率 v̄ 與方均根速率 v_rms 的大小順序為何？',
      options: [
        { id: 'a', text: 'v_p < v̄ < v_rms' },
        { id: 'b', text: 'v_rms < v̄ < v_p' },
        { id: 'c', text: 'v̄ < v_p < v_rms' },
        { id: 'd', text: '三者永遠相等' }
      ],
      correctId: 'a',
      explanation: '分布曲線右偏，故 v_p = √(2RT/M) < v̄ = √(8RT/πM) < v_rms = √(3RT/M)。'
    },
    {
      id: 'rev-q6',
      question: '同溫下比較 He、N₂、O₂、CO₂ 四種理想氣體分子，哪一種的方均根速率最快？',
      options: [
        { id: 'a', text: 'He（最輕）' },
        { id: 'b', text: 'N₂' },
        { id: 'c', text: 'O₂' },
        { id: 'd', text: 'CO₂（最重）' }
      ],
      correctId: 'a',
      explanation: '同溫下 v_rms ∝ 1/√M，莫耳質量最小的氦氣跑得最快。'
    },
    {
      id: 'rev-q7',
      question: '將一團單原子理想氣體的溫度從 300 K 降到 200 K，其內能 U 會減少為原來的幾分之幾？',
      options: [
        { id: 'a', text: '2/3' },
        { id: 'b', text: '4/9' },
        { id: 'c', text: '√(2/3)' },
        { id: 'd', text: '1/3' }
      ],
      correctId: 'a',
      explanation: 'U = (3/2)nRT 正比於絕對溫度 T，故降為 200/300 = 2/3。'
    },
    {
      id: 'rev-q8',
      question: '菲克擴散定律 m = (DAΔC)t / L 在數學結構上與哪一條熱學定律完全類比？',
      options: [
        { id: 'a', text: '史蒂芬-波茲曼輻射定律' },
        { id: 'b', text: '熱傳導定律 Q = (kAΔT)t / L' },
        { id: 'c', text: '線膨脹定律' },
        { id: 'd', text: '潛熱公式' }
      ],
      correctId: 'b',
      explanation: '兩者都是由梯度驅動的傳輸定律：Q↔m、k↔D、ΔT↔ΔC。'
    },
    {
      id: 'rev-q9',
      question: '若擴散通道 A 為 (L, 2A)、B 為 (2L, A)、C 為 (L, 6A)，三者相同 D、ΔC 下的擴散速率排序為何？',
      options: [
        { id: 'a', text: 'C > A > B' },
        { id: 'b', text: 'B > A > C' },
        { id: 'c', text: 'A > C > B' },
        { id: 'd', text: '三者相等' }
      ],
      correctId: 'a',
      explanation: '擴散速率正比於 A/L：C 為 6、A 為 2、B 為 0.5，故 C > A > B。'
    },
    {
      id: 'rev-q10',
      question: '比較同一種物質的分子在「氣體、液體、固體」三態中的擴散速率排序為何？',
      options: [
        { id: 'a', text: '固體 > 液體 > 氣體' },
        { id: 'b', text: '氣體 > 液體 > 固體' },
        { id: 'c', text: '液體 > 氣體 > 固體' },
        { id: 'd', text: '三者一樣快' }
      ],
      correctId: 'b',
      explanation: '氣體分子間距大、碰撞頻率遠低於液體與固體，因此擴散最快。'
    }
  ]
}
