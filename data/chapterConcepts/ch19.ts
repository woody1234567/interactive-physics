import type { ChapterConceptMap } from './types'

export const CH19_CONCEPT_MAP: ChapterConceptMap = {
  chapterNumber: 19,
  chapterKey: 'ch19',
  partLabel: 'Part V · 電磁學與交流電路 (Electromagnetism & Circuits) · Chapter 19',
  titleZh: '電位能與電位',
  subtitleEn: 'Electric Potential Energy and the Electric Potential',
  introStory:
    '為什麼醫院能靠貼在頭皮與胸口的電極，讀取大腦思考與心臟跳動的微弱電壓？為什麼相機閃光燈與除顫器能在千分之一秒內釋放巨大能量？答案就在「電位能」與「電壓（電位差）」——它讓我們把複雜的向量力學問題，化簡成輕鬆直覺的純量能量地形圖。',
  groups: [
    {
      id: 'g1-potential-energy',
      labelZh: '電位能、電位差與能量守恆',
      labelEn: 'Electric Potential Energy & Voltage',
      descriptionZh: '透過重力類比建立 EPE 與 V = EPE/q₀ 的差異，並進行點電荷純量疊加與電子伏特換算。',
      color: 'indigo'
    },
    {
      id: 'g2-equipotentials-capacitors',
      labelZh: '等位面與電容器',
      labelEn: 'Equipotential Surfaces & Capacitors',
      descriptionZh: '掌握等位面與電場正交的梯度關係，分析介電質對電容的影響與電場儲能密度。',
      color: 'amber'
    },
    {
      id: 'g3-biomedical-potentials',
      labelZh: '生醫電位應用',
      labelEn: 'Biomedical Electric Potentials',
      descriptionZh: '探索神經細胞膜動作電位的去極化波形，以及 ECG、EEG 與 ERG 臨床診斷波形。',
      color: 'emerald'
    }
  ],
  concepts: [
    {
      slug: 'c1-electric-potential-diff',
      badge: '19-1',
      groupId: 'g1-potential-energy',
      titleZh: '電位能、電位差與電子伏特',
      titleEn: 'Potential Difference & Electron Volt',
      summaryZh: '並排類比重力場與勻強電場，計算做功 W_AB、ΔV = −W_AB/q₀、eV 換算與加速末速率。',
      estimatedMinutes: 7,
      learnSectionId: 'ch19-c1-learn',
      practiceSectionId: 'ch19-c1-practice',
      flashcards: [
        {
          id: 'ch19-c1-fc1',
          termZh: '電位（電壓）',
          termEn: 'Electric Potential (V)',
          definition: '單位正測試電荷所擁有的電位能：V = EPE / q₀，SI 單位為焦耳/庫侖，即伏特（V）。',
          example: '正電荷會自發從高電位滑向低電位；負電荷則會從低電位加速往高電位。'
        },
        {
          id: 'ch19-c1-fc2',
          termZh: '電子伏特',
          termEn: 'Electron Volt (eV)',
          definition: '一個基本電荷 e 通過 1 V 電位差所獲得或失去的能量：1 eV = 1.60 × 10⁻¹⁹ J。',
          example: '電子經 100 V 加速後獲得 100 eV = 1.60 × 10⁻¹⁷ J 的動能。'
        }
      ],
      quizQuestions: [
        {
          id: 'ch19-c1-q1',
          question: '兩個不同電量 q₁ ≠ q₂ 的電荷，分別放在空間中「電位 V 相同」的兩點。請問它們的電位能 EPE 是否相同？',
          options: [
            { id: 'a', text: '一定相同，因為兩點電位相同' },
            { id: 'b', text: '一定相同，因為電位就是電位能的別名' },
            { id: 'c', text: '不一定相同，因為 EPE = qV 同時取決於電荷量 q 與電位 V' },
            { id: 'd', text: '正電荷的電位能恆為零' }
          ],
          correctId: 'c',
          explanation: 'V 是「每庫侖」的能量（J/C），而 EPE = qV 是「該顆電荷」的總能量（J）。'
        },
        {
          id: 'ch19-c1-q2',
          question: '一顆質子（+e）從高電位 A 靜止加速到低電位 B；另一顆電子（−e）從低電位 B 靜止加速到高電位 A。兩者電位能的變化量 Δ(EPE) 如何比較？',
          options: [
            { id: 'a', text: '完全相同（皆為負值，大小 e|ΔV|）' },
            { id: 'b', text: '質子改變較大，因為質子較重' },
            { id: 'c', text: '電子改變較大，因為電子跑比較快' },
            { id: 'd', text: '電子電位能上升、質子下降' }
          ],
          correctId: 'a',
          explanation: '兩者電荷量值皆為 e 且都順著電力自發加速，因此 Δ(EPE) 都是 −e|ΔV|，只是較輕的電子最後速度大很多！'
        },
        {
          id: 'ch19-c1-q3',
          question: '將一個自由電子從靜止狀態置於勻強電場中，它會自發朝哪個方向加速運動？',
          options: [
            { id: 'a', text: '由高電位朝向低電位' },
            { id: 'b', text: '由低電位朝向高電位' },
            { id: 'c', text: '沿著等位面橫向移動' },
            { id: 'd', text: '維持靜止不動' }
          ],
          correctId: 'b',
          explanation: '負電荷逆著電場方向受力，因此會從低電位往高電位加速（如此才能使 qΔV < 0，位能下降轉換成動能）。'
        }
      ],
      problems: [
        {
          id: 'ch19-c1-p1',
          label: '由能量守恆求質子加速後的末速率',
          question: '一顆質子（q = +1.60 × 10⁻¹⁹ C, m = 1.67 × 10⁻²⁷ kg）在電位 V_A = +100 V 處由靜止釋放，飛到電位 V_B = 0 V 處。求其末速率 v_B。',
          solution: [
            '提示：無非保守力時，½mv_B² = −q(V_B − V_A) = qΔV。',
            '步驟 1：動能獲得 ΔKE = (1.60 × 10⁻¹⁹)(100) = 1.60 × 10⁻¹⁷ J（即 100 eV）。',
            '步驟 2：v_B = √(2 × 1.60×10⁻¹⁷ / 1.67×10⁻²⁷) ≈ 1.38 × 10⁵ m/s。'
          ]
        }
      ]
    },
    {
      slug: 'c2-point-charge-potential',
      badge: '19-2',
      groupId: 'g1-potential-energy',
      titleZh: '點電荷電位與組裝能量',
      titleEn: 'Potential Created by Point Charges',
      summaryZh: '利用純量代數和 V = Σ kq/r 找出零電位點，並計算從無窮遠組裝電荷系統所需的總功。',
      estimatedMinutes: 6,
      learnSectionId: 'ch19-c2-learn',
      practiceSectionId: 'ch19-c2-practice',
      flashcards: [
        {
          id: 'ch19-c2-fc1',
          termZh: '點電荷電位',
          termEn: 'Point Charge Potential',
          definition: '取無窮遠處為零電位參考點時，距離點電荷 q 為 r 處的電位為 V = kq / r（保留正負號！）。',
          example: '多個點電荷產生的總電位是純量代數和，不需要像電場一樣做向量分解！'
        },
        {
          id: 'ch19-c2-fc2',
          termZh: '電荷系統組裝能量',
          termEn: 'Assembly Potential Energy',
          definition: '將各電荷從無窮遠逐一搬運到指定位置所需的總外力功，等於每對電荷電位能 kq_iq_j/r_ij 之和。',
          example: '把 +1 μC 與 −1 μC 彼此拉近時，因異性相吸，總系統位能為負值。'
        }
      ],
      quizQuestions: [
        {
          id: 'ch19-c2-q1',
          question: '兩個等量異性點電荷 +q 與 −q 分別位於 x = −1 m 與 x = +1 m。關於它們連線正中點（原點 x = 0）的電場 E 與電位 V，何者正確？',
          options: [
            { id: 'a', text: 'E = 0 且 V = 0' },
            { id: 'b', text: 'E ≠ 0（向右），但 V = 0' },
            { id: 'c', text: 'E = 0，但 V ≠ 0' },
            { id: 'd', text: 'E ≠ 0 且 V ≠ 0' }
          ],
          correctId: 'b',
          explanation: '兩者對原點的電場向量皆指向右側故相加不為零；但電位為純量，(+kq/1) + (−kq/1) = 0！'
        },
        {
          id: 'ch19-c2-q2',
          question: '計算多顆點電荷在某點產生的總電位 V 時，下列哪一項做法最正確？',
          options: [
            { id: 'a', text: '必須分解成 V_x 與 V_y 分量再畢氏定理相加' },
            { id: 'b', text: '直接保留每個 kq/r 的正負號做純量代數相加' },
            { id: 'c', text: '全部取絕對值相加' },
            { id: 'd', text: '只計算離觀察點最近那顆電荷' }
          ],
          correctId: 'b',
          explanation: '電位是純量而非向量，只需將每一項 kq_i/r_i（含 q 正負號）直接相加即可。'
        },
        {
          id: 'ch19-c2-q3',
          question: '將兩顆帶同性正電（皆為 +q）的電荷從無窮遠拉近到相距 d，我們對系統做的功與系統電位能變化如何？',
          options: [
            { id: 'a', text: '需做正功，系統電位能為正值 +kq²/d' },
            { id: 'b', text: '需做負功，系統電位能為負值' },
            { id: 'c', text: '不需做功' },
            { id: 'd', text: '電位能隨距離縮短而減少' }
          ],
          correctId: 'a',
          explanation: '同性相斥，必須對抗斥力做正功將兩者壓近，儲存為正電位能 U = +kq²/d。'
        }
      ],
      problems: [
        {
          id: 'ch19-c2-p1',
          label: '兩顆電荷在第三點產生的總電位',
          question: 'q₁ = +4.0 μC 位於原點 (0, 0)，q₂ = −2.0 μC 位於 (0.40 m, 0)。求點 P (0, 0.30 m) 處的總電位 V。',
          solution: [
            '提示：先算距離 r₁ = 0.30 m 與 r₂ = √(0.40² + 0.30²) = 0.50 m。',
            '步驟 1：V₁ = (8.99 × 10⁹)(4.0 × 10⁻⁶) / 0.30 ≈ +1.20 × 10⁵ V。',
            '步驟 2：V₂ = (8.99 × 10⁹)(−2.0 × 10⁻⁶) / 0.50 ≈ −3.60 × 10⁴ V。',
            '步驟 3：V_P = V₁ + V₂ ≈ +8.4 × 10⁴ V。'
          ]
        }
      ]
    },
    {
      slug: 'c3-equipotential-surfaces',
      badge: '19-3',
      groupId: 'g2-equipotentials-capacitors',
      titleZh: '等位面與電場梯度關係',
      titleEn: 'Equipotential Surfaces & Electric Field',
      summaryZh: '連結登山等高線直覺，驗證電力線必垂直等位面且指向電位降低方向：E = −ΔV/Δs。',
      estimatedMinutes: 6,
      learnSectionId: 'ch19-c3-learn',
      practiceSectionId: 'ch19-c3-practice',
      flashcards: [
        {
          id: 'ch19-c3-fc1',
          termZh: '等位面',
          termEn: 'Equipotential Surface',
          definition: '空間中所有點電位完全相等的曲面。沿著同一等位面移動任何電荷，靜電力所做的功恆為零。',
          example: '孤立點電荷周圍的等位面是一組同心球面；勻強電場的等位面則是平行平面。'
        },
        {
          id: 'ch19-c3-fc2',
          termZh: '電位梯度公式',
          termEn: 'Electric Field from Potential Gradient',
          definition: '電場垂直於等位面且指向電位遞減方向，大小 E = −ΔV / Δs（SI 單位也可寫為 V/m，等價於 N/C）。',
          example: '等位線畫得越密集的地方，代表 ΔV/Δs 越陡峭、電場越強！'
        }
      ],
      quizQuestions: [
        {
          id: 'ch19-c3-q1',
          question: '將一顆 +5 μC 的電荷沿著某條「100 V 的等位面」緩慢移動 3.0 m，請問靜電力對它做了多少功？',
          options: [
            { id: 'a', text: '+1.5 mJ' },
            { id: 'b', text: '−1.5 mJ' },
            { id: 'c', text: '0 J' },
            { id: 'd', text: '15 mJ' }
          ],
          correctId: 'c',
          explanation: '等位面上 ΔV = 0，因此 W = −qΔV = 0（同時靜電力永遠垂直位移方向）。'
        },
        {
          id: 'ch19-c3-q2',
          question: '一對相距 0.020 m 的平行金屬板之間維持 100 V 電位差，板間勻強電場的大小為何？',
          options: [
            { id: 'a', text: '2.0 V/m' },
            { id: 'b', text: '50 V/m' },
            { id: 'c', text: '5000 V/m' },
            { id: 'd', text: '100 V/m' }
          ],
          correctId: 'c',
          explanation: 'E = |ΔV / Δs| = 100 / 0.020 = 5000 V/m（等價於 5000 N/C）。'
        },
        {
          id: 'ch19-c3-q3',
          question: '如果等位面地圖上 A 區的等位線（每 10 V 畫一條）非常密集，B 區則非常稀疏，這代表什麼？',
          options: [
            { id: 'a', text: 'A 區電場較強' },
            { id: 'b', text: 'B 區電場較強' },
            { id: 'c', text: '兩區電場一樣強' },
            { id: 'd', text: 'A 區一定是負電位' }
          ],
          correctId: 'a',
          explanation: '相同 ΔV 對應較小距離 Δs 時，電位梯度 |ΔV/Δs| 越大，電場強度越大（如同等高線越密坡越陡）。'
        }
      ],
      problems: [
        {
          id: 'ch19-c3-p1',
          label: '由空氣擊穿電場估算火花最大距離',
          question: '乾燥空氣在電場達 3.0 × 10⁶ V/m 時會被擊穿產生火花。若冬天手指與門把間電位差為 12 kV（1.2 × 10⁴ V），兩者需靠近到多近才會跳出靜電火花？',
          solution: [
            '提示：使用 d = ΔV / E。',
            '步驟 1：d = (1.2 × 10⁴ V) / (3.0 × 10⁶ V/m) = 4.0 × 10⁻³ m = 4.0 mm。'
          ]
        }
      ]
    },
    {
      slug: 'c4-capacitors-dielectrics',
      badge: '19-4',
      groupId: 'g2-equipotentials-capacitors',
      titleZh: '電容器與介電質效應',
      titleEn: 'Capacitors & Dielectrics',
      summaryZh: '切換「接電池恆壓 V」與「斷電恆電荷 Q」，操作面積 A、間距 d 與介電常數 κ 觀察 C, q, V, E。',
      estimatedMinutes: 7,
      learnSectionId: 'ch19-c4-learn',
      practiceSectionId: 'ch19-c4-practice',
      flashcards: [
        {
          id: 'ch19-c4-fc1',
          termZh: '電容',
          termEn: 'Capacitance (C)',
          definition: '電容器每單位電壓可儲存的電荷量：C = q / V，SI 單位為法拉（F = C/V）。平行板電容 C = κε₀A / d。',
          example: '面積越大、間距越近或填入更高介電常數 κ 的絕緣材料，電容 C 越大。'
        },
        {
          id: 'ch19-c4-fc2',
          termZh: '介電質',
          termEn: 'Dielectric (κ)',
          definition: '夾在電容器兩極板間的絕緣材料，受極化後會削弱板間電場（E = E₀/κ），使電容倍增為 C = κC₀。',
          example: '電容式鍵盤按鍵壓下時板距 d 變小，電路偵測到 C 劇增即判定按鍵被按下。'
        }
      ],
      quizQuestions: [
        {
          id: 'ch19-c4-q1',
          question: '將一個空平行板電容器充電後「斷開電池」（電荷 q 固定），接著在兩板間插入一塊介電常數 κ > 1 的絕緣板。板間電位差 V 會如何變化？',
          options: [
            { id: 'a', text: '增大為 κ 倍' },
            { id: 'b', text: '減小為 1/κ 倍' },
            { id: 'c', text: '維持不變' },
            { id: 'd', text: '降為零' }
          ],
          correctId: 'b',
          explanation: '斷開電池後 q 固定，插入介電質使 C 增為 κC₀，由 V = q/C 可知 V 下降為原本的 1/κ 倍。'
        },
        {
          id: 'ch19-c4-q2',
          question: '承上題，若電容器「持續接著電池」（電壓 V 固定）時插入介電常數 κ > 1 的絕緣板，則電容 C 與板上電荷 q 會怎麼變？',
          options: [
            { id: 'a', text: 'C 增加、q 增加' },
            { id: 'b', text: 'C 增加、q 不變' },
            { id: 'c', text: 'C 不變、q 減少' },
            { id: 'd', text: '兩者皆不變' }
          ],
          correctId: 'a',
          explanation: 'C = κC₀ 增大；由於電池維持恆定電壓 V，由 q = CV 可知電池會額外送入更多電荷，q 同步增加！'
        },
        {
          id: 'ch19-c4-q3',
          question: '電容式鍵盤的每顆按鍵下都有一組微型平行板電容。當你按下按鍵使極板間距 d 縮小時，會發生什麼事？',
          options: [
            { id: 'a', text: '電容 C 明顯變小' },
            { id: 'b', text: '電容 C 明顯變大，晶片據此偵測到按鍵輸入' },
            { id: 'c', text: '電容 C 不變' },
            { id: 'd', text: '介電常數 κ 變成零' }
          ],
          correctId: 'b',
          explanation: '由 C = κε₀A/d，按壓使間距 d 從 5 mm 縮至 0.15 mm，電容驟增超過 30 倍！'
        }
      ],
      problems: [
        {
          id: 'ch19-c4-p1',
          label: '電容式鍵盤的電容變化計算',
          question: '某電容式按鍵面積 A = 9.50 × 10⁻⁵ m²，填有 κ = 3.50 的介電質。未按時 d₁ = 5.00 mm，按下後 d₂ = 0.150 mm。求按下前後的電容差 ΔC（pF）。',
          solution: [
            '提示：代入 C = κε₀A / d（1 pF = 10⁻¹² F）。',
            '步驟 1：未按時 C₁ = (3.50)(8.85×10⁻¹²)(9.50×10⁻⁵) / (5.00×10⁻³) ≈ 0.589 pF。',
            '步驟 2：按下後 C₂ = (3.50)(8.85×10⁻¹²)(9.50×10⁻⁵) / (0.150×10⁻³) ≈ 19.6 pF。',
            '步驟 3：ΔC = 19.6 − 0.589 ≈ 19.0 pF。'
          ]
        }
      ]
    },
    {
      slug: 'c5-capacitor-energy',
      badge: '19-5',
      groupId: 'g2-equipotentials-capacitors',
      titleZh: '電容器儲能與能量密度',
      titleEn: 'Energy Storage in a Capacitor',
      summaryZh: '從 q–V 充電三角形面積理解 U = ½qV = ½CV² = q²/2C，並探索能量密度 u = ½κε₀E²。',
      estimatedMinutes: 6,
      learnSectionId: 'ch19-c5-learn',
      practiceSectionId: 'ch19-c5-practice',
      flashcards: [
        {
          id: 'ch19-c5-fc1',
          termZh: '電容器儲存能量',
          termEn: 'Capacitor Stored Energy',
          definition: '充電過程中平均電壓為最終電壓的一半，因此總儲能 Energy = ½qV = ½CV² = q²/(2C)。',
          example: '急救用除顫器把電容充電至上千伏特，並在數毫秒內放電讓心臟恢復規律跳動。'
        },
        {
          id: 'ch19-c5-fc2',
          termZh: '電場能量密度',
          termEn: 'Electric Field Energy Density',
          definition: '儲存在電場中的單位體積能量：u = Energy / Volume = ½κε₀E²，單位為 J/m³。',
          example: '即使沒有兩片金屬板，空間中存在電場 E 之處就儲存著能量。'
        }
      ],
      quizQuestions: [
        {
          id: 'ch19-c5-q1',
          question: '若把同一顆電容器的充電電壓從 V 提高到 2V，它內部儲存的電位能會變為原本的幾倍？',
          options: [
            { id: 'a', text: '2 倍' },
            { id: 'b', text: '4 倍' },
            { id: 'c', text: '√2 倍' },
            { id: 'd', text: '1/2 倍' }
          ],
          correctId: 'b',
          explanation: '由 Energy = ½CV²，儲能正比於電壓平方，電壓加倍則儲能變成 4 倍。'
        },
        {
          id: 'ch19-c5-q2',
          question: '為什麼將電容器充電至電荷 q 與電壓 V 時，儲存的能量是 ½qV 而不是 qV？',
          options: [
            { id: 'a', text: '因為有一半能量一定會散失成熱' },
            { id: 'b', text: '因為電壓從 0 隨電荷線性上升到 V，過程中的平均電壓只有 ½V' },
            { id: 'c', text: '因為只有一塊極板帶電' },
            { id: 'd', text: '只是單位定義上的係數' }
          ],
          correctId: 'b',
          explanation: 'q–V 圖上的做功為直線下方的三角形面積 ½ × q × V。'
        },
        {
          id: 'ch19-c5-q3',
          question: '一台平行板電容器充電後「斷開電池」（q 固定），接著把兩極板拉開變遠。儲存在電容器內的能量會如何變化？',
          options: [
            { id: 'a', text: '減少' },
            { id: 'b', text: '不變' },
            { id: 'c', text: '增加（因為你必須對抗兩板異性吸引力做正功）' },
            { id: 'd', text: '降為零' }
          ],
          correctId: 'c',
          explanation: 'q 固定時 U = q²/(2C)；拉開使 C 減小，因此 U 增加，這增加的能量正是你的手做功輸入的！'
        }
      ],
      problems: [
        {
          id: 'ch19-c5-p1',
          label: '急救除顫器儲能與平均功率計算',
          question: '一台心臟除顫器的電容 C = 64 μF，充電至 V = 2500 V 後於 2.0 ms 內放電。求 (a) 儲存能量與 (b) 放電期間的平均功率。',
          solution: [
            '提示：先用 U = ½CV²，再用 P = U / Δt。',
            '步驟 1：U = 0.5 × (64 × 10⁻⁶ F) × (2500 V)² = 200 J。',
            '步驟 2：P = 200 J / (2.0 × 10⁻³ s) = 1.0 × 10⁵ W（高達 100 kW！）。'
          ]
        }
      ]
    },
    {
      slug: 'c6-biomedical-potentials',
      badge: '19-6',
      groupId: 'g3-biomedical-potentials',
      titleZh: '神經動作電位與臨床電生理',
      titleEn: 'Biomedical Applications of Potentials',
      summaryZh: '追蹤神經膜 −70 mV → +30 mV 的離子動作電位波形，並辨識 ECG、EEG 與 ERG 臨床訊號。',
      estimatedMinutes: 6,
      learnSectionId: 'ch19-c6-learn',
      practiceSectionId: 'ch19-c6-practice',
      flashcards: [
        {
          id: 'ch19-c6-fc1',
          termZh: '動作電位',
          termEn: 'Action Potential',
          definition: '神經元受刺激後細胞膜通道開啟，Na⁺ 離子大量湧入使膜電位從靜止約 −70 mV 瞬間躍升至 +30 mV 再迅速回復的脈衝訊號。',
          example: '動作電位持續僅數毫秒，沿軸突以約 50 m/s 的速度傳遞感覺與運動指令。'
        },
        {
          id: 'ch19-c6-fc2',
          termZh: '臨床體表電位診斷',
          termEn: 'ECG / EEG / ERG',
          definition: '人體表面並非等位面，肌肉與神經離子活動產生 30–500 μV 微弱電位差，可記錄為心電圖（ECG）、腦波（EEG）與視網膜電圖（ERG）。',
          example: '心電圖上的 P、Q、R、S、T 波段分別對應心臟每次跳動不同腔室的電活動。'
        }
      ],
      quizQuestions: [
        {
          id: 'ch19-c6-q1',
          question: '神經元在靜止未傳遞訊號時，細胞膜內側相較於外側的「靜止膜電位」通常約為多少？',
          options: [
            { id: 'a', text: '+70 mV' },
            { id: 'b', text: '−70 mV' },
            { id: 'c', text: '0 mV' },
            { id: 'd', text: '−120 V' }
          ],
          correctId: 'b',
          explanation: '細胞膜選擇性通透導致內負外正，典型靜止膜電位介於 −40 至 −90 mV，通常約 −70 mV。'
        },
        {
          id: 'ch19-c6-q2',
          question: '在神經動作電位發生瞬間，讓膜電位從 −70 mV 急劇反轉至約 +30 mV 的直接原因為何？',
          options: [
            { id: 'a', text: '電子大量穿過細胞膜' },
            { id: 'b', text: '膜上閘門開啟，細胞外高濃度的正鈉離子（Na⁺）大量湧入細胞內' },
            { id: 'c', text: '細胞完全破裂' },
            { id: 'd', text: '外界磁場干擾' }
          ],
          correctId: 'b',
          explanation: 'Na⁺ 同時受到濃度差與內部負電吸引迅速內流去極化，使膜內短暫轉為 +30 mV。'
        },
        {
          id: 'ch19-c6-q3',
          question: '下列哪一項醫學檢查是把電極貼在「頭部」，用來量測大腦 α 節律等神經活動的電位差變化？',
          options: [
            { id: 'a', text: '心電圖（ECG / EKG）' },
            { id: 'b', text: '腦電圖（EEG）' },
            { id: 'c', text: '視網膜電圖（ERG）' },
            { id: 'd', text: '超音波成像' }
          ],
          correctId: 'b',
          explanation: 'EEG 量測大腦電位變化；ECG 量測心臟；ERG（含 A、B 波）則量測視網膜受閃光刺激的電位反應。'
        }
      ],
      problems: [
        {
          id: 'ch19-c6-p1',
          label: '估算神經細胞膜內的強烈電場',
          question: '細胞膜厚度僅約 d = 8.0 nm（8.0 × 10⁻⁹ m），靜止時膜電位差量值為 70 mV（0.070 V）。求細胞膜內部的平均電場強度 E。',
          solution: [
            '提示：利用勻強近似 E = |ΔV / d|。',
            '步驟 1：E = 0.070 V / (8.0 × 10⁻⁹ m) ≈ 8.75 × 10⁶ V/m！',
            '步驟 2：即使電壓只有 70 mV，因為膜極薄，內部電場竟高達近千萬 V/m（超過空氣擊穿電場！）。'
          ]
        }
      ]
    }
  ],
  reviewSectionId: 'ch19-review',
  reviewQuizQuestions: [
    {
      id: 'ch19-rev-q1',
      question: '一個 +2.0 μC 的電荷從電位 80 V 處移動到 30 V 處，靜電力對它做了多少功？',
      options: [
        { id: 'a', text: '+1.0 × 10⁻⁴ J' },
        { id: 'b', text: '−1.0 × 10⁻⁴ J' },
        { id: 'c', text: '+2.5 × 10⁻⁵ J' },
        { id: 'd', text: '0 J' }
      ],
      correctId: 'a',
      explanation: 'W_AB = −q(V_B − V_A) = −(2.0×10⁻⁶)(30 − 80) = +1.0×10⁻⁴ J。'
    },
    {
      id: 'ch19-rev-q2',
      question: '1 電子伏特（1 eV）等於多少焦耳？',
      options: [
        { id: 'a', text: '1.0 J' },
        { id: 'b', text: '1.60 × 10⁻¹⁹ J' },
        { id: 'c', text: '8.99 × 10⁹ J' },
        { id: 'd', text: '9.11 × 10⁻³¹ J' }
      ],
      correctId: 'b',
      explanation: '1 eV = e × 1 V = 1.60 × 10⁻¹⁹ C·V = 1.60 × 10⁻¹⁹ J。'
    },
    {
      id: 'ch19-rev-q3',
      question: '靜電力與萬有引力一樣屬於保守力，這意味著電荷從 A 移到 B 時，靜電力做的功如何？',
      options: [
        { id: 'a', text: '只取決於起點 A 與終點 B 的電位差，與路徑無關' },
        { id: 'b', text: '走越長的曲線做功越多' },
        { id: 'c', text: '恆等於零' },
        { id: 'd', text: '取決於移動速度' }
      ],
      correctId: 'a',
      explanation: '保守力做功與路徑無關，因此才得以定義僅與位置有關的電位能與電位。'
    },
    {
      id: 'ch19-rev-q4',
      question: '已知兩點 A、B 間相距 4.0 cm，且沿電場線方向從 A 到 B 電位由 120 V 降至 40 V，此處電場大小約為何？',
      options: [
        { id: 'a', text: '20 V/m' },
        { id: 'b', text: '200 V/m' },
        { id: 'c', text: '2000 V/m' },
        { id: 'd', text: '3200 V/m' }
      ],
      correctId: 'c',
      explanation: 'E = |ΔV/Δs| = 80 / 0.040 = 2000 V/m。'
    },
    {
      id: 'ch19-rev-q5',
      question: '關於等位面與電力線的幾何關係，下列何者正確？',
      options: [
        { id: 'a', text: '兩者處處平行' },
        { id: 'b', text: '兩者處處垂直，且電力線指向電位降低方向' },
        { id: 'c', text: '兩者夾 45°' },
        { id: 'd', text: '電力線指向電位升高方向' }
      ],
      correctId: 'b',
      explanation: 'E = −ΔV/Δs 代表電場指向電位下降最陡峭且垂直於等位面的方向。'
    },
    {
      id: 'ch19-rev-q6',
      question: '將一顆空平行板電容器的極板面積加倍、極板間距減半，同時填入 κ = 3 的介電質，電容 C 變為原本的幾倍？',
      options: [
        { id: 'a', text: '3 倍' },
        { id: 'b', text: '6 倍' },
        { id: 'c', text: '12 倍' },
        { id: 'd', text: '1.5 倍' }
      ],
      correctId: 'c',
      explanation: '由 C = κε₀A/d，倍率為 3 × 2 / 0.5 = 12 倍。'
    },
    {
      id: 'ch19-rev-q7',
      question: '一個 10 μF 的電容器充電至 20 V，請問它儲存了多少電荷 q 與多少能量 U？',
      options: [
        { id: 'a', text: '200 μC，2.0 mJ' },
        { id: 'b', text: '200 μC，4.0 mJ' },
        { id: 'c', text: '2.0 μC，2.0 mJ' },
        { id: 'd', text: '200 μC，0.2 mJ' }
      ],
      correctId: 'a',
      explanation: 'q = CV = 10×10⁻⁶ × 20 = 200 μC；U = ½CV² = 0.5 × 10×10⁻⁶ × 400 = 2.0 mJ。'
    },
    {
      id: 'ch19-rev-q8',
      question: '如果空間中某區域的電場強度 E 變為原本的 3 倍（同一介質 κ 不變），電場能量密度 u 會變為原本的幾倍？',
      options: [
        { id: 'a', text: '3 倍' },
        { id: 'b', text: '6 倍' },
        { id: 'c', text: '9 倍' },
        { id: 'd', text: '√3 倍' }
      ],
      correctId: 'c',
      explanation: 'u = ½κε₀E² 正比於電場平方，因此變為 3² = 9 倍。'
    },
    {
      id: 'ch19-rev-q9',
      question: '兩顆等電量正電荷 +q 分別位於等距兩端。若想計算其中點電位，正負符號如何處理？',
      options: [
        { id: 'a', text: '相互抵消為 0' },
        { id: 'b', text: '兩者純量相加為 2kq/r' },
        { id: 'c', text: '向量相加為 √2 kq/r' },
        { id: 'd', text: '必須知道測試電荷電量才能算' }
      ],
      correctId: 'b',
      explanation: '同號電位純量直接相加得 2kq/r（電場才會抵消為 0）。'
    },
    {
      id: 'ch19-rev-q10',
      question: '關於生醫電位應用，下列敘述何者錯誤？',
      options: [
        { id: 'a', text: '神經元動作電位由 Na⁺ 內流引發，從 −70 mV 升至約 +30 mV' },
        { id: 'b', text: '人體表面並非等位面，才能量測到微伏特級的生醫訊號' },
        { id: 'c', text: 'ECG 用來檢查視網膜受光刺激的反應' },
        { id: 'd', text: 'EEG 用來監測大腦電活動波形' }
      ],
      correctId: 'c',
      explanation: '檢查視網膜的是 ERG（視網膜電圖）；ECG（心電圖）則是量測心臟肌肉電活動。'
    }
  ]
}
