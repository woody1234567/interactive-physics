import type { ChapterConceptMap } from './types'

export const CH18_CONCEPT_MAP: ChapterConceptMap = {
  chapterNumber: 18,
  chapterKey: 'ch18',
  partLabel: 'Part V · 電磁學與交流電路 (Electromagnetism & Circuits) · Chapter 18',
  titleZh: '電力與電場',
  subtitleEn: 'Electric Forces and Electric Fields',
  introStory:
    '冬天觸摸門把瞬間的靜電火花、閃電劃破夜空、影印機把碳粉吸附成清晰文字，全由原子尺度的「電荷」所驅動。本章將認識電荷守恆與感應起電，學會用庫侖定律計算靜電力疊加，再進一步描繪空間中的電場、電力線、法拉第籠靜電屏蔽與高斯定律。',
  groups: [
    {
      id: 'g1-charge-coulomb',
      labelZh: '電荷、起電與庫侖定律',
      labelEn: 'Electric Charge, Induction & Coulomb Law',
      descriptionZh: '理解電荷量子化與守恆、導體與絕緣體差異、接觸與感應起電，以及二維靜電力疊加。',
      color: 'indigo'
    },
    {
      id: 'g2-electric-field',
      labelZh: '電場與電力線視覺化',
      labelEn: 'Electric Fields & Field Lines',
      descriptionZh: '建立單位正測試電荷所定義的電場向量、平行板勻強電場與電力線密度地圖。',
      color: 'amber'
    },
    {
      id: 'g3-shielding-gauss-apps',
      labelZh: '靜電屏蔽、高斯定律與應用',
      labelEn: 'Shielding, Gauss Law & Applications',
      descriptionZh: '探討靜電平衡導體內部零電場、利用對稱高斯面簡化電場計算，並了解影印與噴墨原理。',
      color: 'emerald'
    }
  ],
  concepts: [
    {
      slug: 'c1-charge-quantization',
      badge: '18-1',
      groupId: 'g1-charge-coulomb',
      titleZh: '電荷本質、量子化與守恆',
      titleEn: 'Electric Charge, Quantization & Conservation',
      summaryZh: '透過電子轉移與導體接觸均分模擬，驗證 q = Ne 與孤立系統總電荷守恆。',
      estimatedMinutes: 6,
      learnSectionId: 'ch18-c1-learn',
      practiceSectionId: 'ch18-c1-practice',
      flashcards: [
        {
          id: 'ch18-c1-fc1',
          termZh: '基本電荷與量子化',
          termEn: 'Elementary Charge & Quantization',
          definition: '質子帶電 +e、電子帶電 −e（e = 1.60 × 10⁻¹⁹ C）。任何物體的淨電荷必為 e 的整數倍：q = Ne。',
          example: '1.00 C 的負電相當於多出約 6.25 × 10¹⁸ 個電子。'
        },
        {
          id: 'ch18-c1-fc2',
          termZh: '電荷守恆定律',
          termEn: 'Law of Conservation of Charge',
          definition: '任何物理過程中，孤立系統的淨電荷總和恆定不變；摩擦起電只是把電子從一物體轉移至另一物體。',
          example: '橡膠棒與毛皮摩擦時，毛皮失去幾個電子就帶幾個 +e，橡膠棒則帶等量 −e。'
        }
      ],
      quizQuestions: [
        {
          id: 'ch18-c1-q1',
          question: '1.00 C 的負電荷大約是由多少個多餘電子組成的？',
          options: [
            { id: 'a', text: '1.60 × 10⁻¹⁹ 個' },
            { id: 'b', text: '6.25 × 10¹⁸ 個' },
            { id: 'c', text: '3.00 × 10⁸ 個' },
            { id: 'd', text: '6.02 × 10²³ 個' }
          ],
          correctId: 'b',
          explanation: 'N = q / e = 1.00 / (1.60 × 10⁻¹⁹) = 6.25 × 10¹⁸ 個電子。'
        },
        {
          id: 'ch18-c1-q2',
          question: '兩顆完全相同的金屬球分別帶電 −8.0 μC 與 −2.0 μC。若將它們接觸後再分開，需從第一顆轉移多少電荷與電子數到第二顆才能使兩者帶電相等？',
          options: [
            { id: 'a', text: '3.0 μC（約 1.88 × 10¹³ 個電子）' },
            { id: 'b', text: '5.0 μC（約 3.13 × 10¹³ 個電子）' },
            { id: 'c', text: '6.0 μC（約 3.75 × 10¹³ 個電子）' },
            { id: 'd', text: '不需轉移' }
          ],
          correctId: 'a',
          explanation: '接觸均分後每顆帶 (−8.0 − 2.0)/2 = −5.0 μC，因此轉移了 3.0 μC，對應 N = 3.0×10⁻⁶ / 1.60×10⁻¹⁹ ≈ 1.88×10¹³ 個電子。'
        },
        {
          id: 'ch18-c1-q3',
          question: '三個帶電物體中，已知 A 與 B 互相吸引，A 與 C 也互相吸引。僅憑這兩項觀察，關於 B 與 C 之間的作用下列何者正確？',
          options: [
            { id: 'a', text: 'B 與 C 一定互相排斥' },
            { id: 'b', text: 'B 與 C 一定互相吸引' },
            { id: 'c', text: 'B 與 C 一定沒有作用力' },
            { id: 'd', text: '資訊不足，因 B 或 C 可能其中之一不帶電（感應吸引）' }
          ],
          correctId: 'd',
          explanation: '異性電荷相吸，但帶電體也會吸引不帶電的中性物體（靜電感應），因此無法單靠吸引判定 B、C 電性。'
        }
      ],
      problems: [
        {
          id: 'ch18-c1-p1',
          label: '四顆相同金屬球同時接觸均分',
          question: '四顆完全相同的金屬球分別帶電 +1.6 μC、+6.2 μC、−4.8 μC、−9.4 μC。將四球同時接觸後再分開，求 (a) 每顆球最終帶電量與 (b) 所含多餘電子數。',
          solution: [
            '提示：先求總電荷再平分給 4 顆球，接著用 N = |q| / e。',
            '步驟 1：總電荷 Q = +1.6 + 6.2 − 4.8 − 9.4 = −6.4 μC。',
            '步驟 2：均分後每顆球帶 q = −6.4 / 4 = −1.6 μC。',
            '步驟 3：多餘電子數 N = (1.6 × 10⁻⁶ C) / (1.60 × 10⁻¹⁹ C) = 1.0 × 10¹³ 個。'
          ]
        }
      ]
    },
    {
      slug: 'c2-conductors-induction',
      badge: '18-2',
      groupId: 'g1-charge-coulomb',
      titleZh: '導體、絕緣體與感應起電',
      titleEn: 'Conductors, Insulators & Induction',
      summaryZh: '分步操作不觸碰帶電棒即可使金屬球帶電的感應起電流程，理解自由電子移動。',
      estimatedMinutes: 6,
      learnSectionId: 'ch18-c2-learn',
      practiceSectionId: 'ch18-c2-practice',
      flashcards: [
        {
          id: 'ch18-c2-fc1',
          termZh: '導體與絕緣體',
          termEn: 'Conductors & Insulators',
          definition: '導體（如銅、鋁）含大量自由電子，電荷可輕易流動；絕緣體（如橡膠、玻璃）電子緊束於原子內不易移動。',
          example: '電線內部用銅導線傳送電流，外層包覆塑膠絕緣皮防止漏電。'
        },
        {
          id: 'ch18-c2-fc2',
          termZh: '感應起電',
          termEn: 'Charging by Induction',
          definition: '帶電體不直接碰觸導體，而是先靠近使電荷分離，再透過接地導走同性電荷、斷開接地後移開帶電體，使導體留下異性淨電荷。',
          example: '帶負電棒靠近金屬球並接地，電子會流向地球，斷開接地後金屬球便帶淨正電。'
        }
      ],
      quizQuestions: [
        {
          id: 'ch18-c2-q1',
          question: '用帶「負電」的硬橡膠棒靠近（但不碰觸）放在絕緣架上的中性金屬球，再用手短暫觸碰金屬球接地，最後該怎麼依序移除才能讓金屬球留下正淨電荷？',
          options: [
            { id: 'a', text: '先移開負電棒，再把手移開' },
            { id: 'b', text: '先把手移開（斷開接地），再移開負電棒' },
            { id: 'c', text: '兩者順序完全沒差' },
            { id: 'd', text: '必須持續觸碰負電棒' }
          ],
          correctId: 'b',
          explanation: '若先移開負電棒，地球上的電子會立即回流把金屬球恢復中性；必須先斷開接地鎖住電子流向，再移開棒子。'
        },
        {
          id: 'ch18-c2-q2',
          question: '兩顆相同的帶電金屬球原本一顆被正電棒吸引、一顆被正電棒排斥。將兩球碰觸後分開，發現兩球「都」被正電棒排斥，原本的電量條件為何？',
          options: [
            { id: 'a', text: '原本兩球都是正電' },
            { id: 'b', text: '原本一正一負，且負電量比正電量大' },
            { id: 'c', text: '原本一正一負，且正電量比負電量大' },
            { id: 'd', text: '原本兩球都是負電' }
          ],
          correctId: 'c',
          explanation: '接觸後總電荷必須為正才會兩球皆帶正電排斥正電棒，因此原本正電荷量值必大於負電荷量值。'
        },
        {
          id: 'ch18-c2-q3',
          question: '在感應起電的最後結果中，原本不帶電的金屬球所獲得的淨電荷與用來靠近的帶電棒相比如何？',
          options: [
            { id: 'a', text: '電性相同' },
            { id: 'b', text: '電性相反' },
            { id: 'c', text: '永遠保持電中性' },
            { id: 'd', text: '取決於金屬球大小而隨機決定' }
          ],
          correctId: 'b',
          explanation: '接觸起電得同性電荷；感應起電則透過接地排走同性電荷，最終留下與原帶電棒「異性」的淨電荷。'
        }
      ],
      problems: [
        {
          id: 'ch18-c2-p1',
          label: '判斷兩顆金屬球接觸後的電荷分配可能性',
          question: '三顆相同金屬球 A、B、C 原本只有一顆帶淨電 q。若可反覆讓任意兩顆接觸再分開，請檢查 (1) (q/2, q/4, q/4) 與 (2) (q/2, 3q/8, q/4) 哪一組「不可能」達成？並說明理由。',
          solution: [
            '提示：檢查總電荷是否等於 q，符合電荷守恆定律。',
            '步驟 1：(1) 總和 = 1/2 + 1/4 + 1/4 = 1 q（A 碰 B 得 1/2, 1/2；B 再碰 C 得 1/2, 1/4, 1/4），可行！',
            '步驟 2：(2) 總和 = 1/2 + 3/8 + 1/4 = 9/8 q ≠ 1 q，違反電荷守恆定律，因此不可能達成。'
          ]
        }
      ]
    },
    {
      slug: 'c3-coulomb-law',
      badge: '18-3',
      groupId: 'g1-charge-coulomb',
      titleZh: '庫侖定律與靜電力疊加',
      titleEn: "Coulomb's Law & Force Superposition",
      summaryZh: '操作點電荷量值與距離，即時分解靜電力向量 F = k|q₁||q₂|/r² 並合成二維淨力。',
      estimatedMinutes: 7,
      learnSectionId: 'ch18-c3-learn',
      practiceSectionId: 'ch18-c3-practice',
      flashcards: [
        {
          id: 'ch18-c3-fc1',
          termZh: '庫侖定律',
          termEn: "Coulomb's Law",
          definition: '兩靜止點電荷之間的電力大小 F = k|q₁||q₂| / r²（k = 8.99 × 10⁹ N·m²/C²），方向沿兩電荷連線：同性相斥、異性相吸。',
          example: '距離縮小為原本的一半，靜電力大小將暴增為 4 倍。'
        },
        {
          id: 'ch18-c3-fc2',
          termZh: '靜電力疊加原理',
          termEn: 'Superposition of Electric Forces',
          definition: '某一電荷所受的總靜電力，等於周圍所有其他點電荷單獨對它施加之靜電力的「向量和」。',
          example: '二維問題須先把各個分力投影至 x 與 y 軸，分別相加後再求合力量值與角度。'
        }
      ],
      quizQuestions: [
        {
          id: 'ch18-c3-q1',
          question: '將兩個點電荷之間的距離拉遠為原本的 3 倍，同時把其中一個電荷的電量加倍，兩者間的靜電力會變成原本的幾倍？',
          options: [
            { id: 'a', text: '2/3 倍' },
            { id: 'b', text: '2/9 倍' },
            { id: 'c', text: '6 倍' },
            { id: 'd', text: '9/2 倍' }
          ],
          correctId: 'b',
          explanation: '由 F = k|q₁||q₂|/r²，電量 ×2、距離平方 ×9，合力倍率為 2 / 9。'
        },
        {
          id: 'ch18-c3-q2',
          question: '三個電量量值相等的點電荷 A(+)、B(−)、C(−) 等距排成一直線（B 在正中間）。請問哪一顆電荷受到的淨靜電力最大？',
          options: [
            { id: 'a', text: 'A（左端正電）' },
            { id: 'b', text: 'B（中間負電）' },
            { id: 'c', text: 'C（右端負電）' },
            { id: 'd', text: '三者合力完全相同' }
          ],
          correctId: 'b',
          explanation: 'A 向右拉 B、C 向左推 B，兩股作用力同向右或同向左？等等：A(+) 吸引 B(−) 向左，C(−) 排斥 B(−) 也向左！兩股力完全同向相加（2F）；而 A 受到 B 吸右(F)、C 吸右(F/4) 合計 1.25F；C 受到 B 推右(F)、A 吸左(F/4) 合計 0.75F，故 B 最大！'
        },
        {
          id: 'ch18-c3-q3',
          question: '關於庫侖常數 k 與真空電容率 ε₀ 的關係，下列何者正確？',
          options: [
            { id: 'a', text: 'k = 4πε₀' },
            { id: 'b', text: 'k = 1 / (4πε₀)' },
            { id: 'c', text: 'k = ε₀ / (4π)' },
            { id: 'd', text: '兩者毫無關聯' }
          ],
          correctId: 'b',
          explanation: '真空電容率定義為 ε₀ = 8.85 × 10⁻¹² C²/(N·m²)，滿足 k = 1/(4πε₀) ≈ 8.99 × 10⁹ N·m²/C²。'
        }
      ],
      problems: [
        {
          id: 'ch18-c3-p1',
          label: '正負點電荷直線合力計算',
          question: 'x = 0 處固定 q₁ = +4.0 μC，x = 0.20 m 處固定 q₂ = −6.0 μC。求 q₂ 受到 q₁ 的靜電力大小與方向。',
          solution: [
            '提示：先算大小 F = k|q₁||q₂|/r²，再由正負號判斷吸引或排斥方向。',
            '步驟 1：F = (8.99 × 10⁹)(4.0 × 10⁻⁶)(6.0 × 10⁻⁶) / (0.20)² = 0.2158 / 0.040 ≈ 5.4 N。',
            '步驟 2：因 q₁ 與 q₂ 為異性電荷互相吸引，q₂ 受到指向左側（−x 方向）的 5.4 N 靜電力。'
          ]
        }
      ]
    },
    {
      slug: 'c4-electric-field',
      badge: '18-4',
      groupId: 'g2-electric-field',
      titleZh: '電場定義與平行板勻強電場',
      titleEn: 'Electric Field & Parallel Plates',
      summaryZh: '切換點電荷電場與平行板電容勻強電場，動態計算 E = F/q₀、E = k|q|/r² 與零電場點。',
      estimatedMinutes: 7,
      learnSectionId: 'ch18-c4-learn',
      practiceSectionId: 'ch18-c4-practice',
      flashcards: [
        {
          id: 'ch18-c4-fc1',
          termZh: '電場強度',
          termEn: 'Electric Field (E⃗)',
          definition: '空間某處微小正測試電荷 q₀ 所受電力除以 q₀：E⃗ = F⃗ / q₀，SI 單位為 N/C。方向定義為正電荷受力方向。',
          example: '電場由周圍的源頭電荷產生，與放入該處測試電荷的大小或正負無關。'
        },
        {
          id: 'ch18-c4-fc2',
          termZh: '平行板勻強電場',
          termEn: 'Uniform Field of Parallel Plates',
          definition: '兩片大而靠近、帶等量異性面電荷密度 σ 的平行金屬板之間，電場處處均勻且 E = σ / ε₀。',
          example: '影印機與噴墨偏轉板皆利用平行板產生方向與大小一致的電場控制粒子。'
        }
      ],
      quizQuestions: [
        {
          id: 'ch18-c4-q1',
          question: '正點電荷 q₁ 在距離 r₁ 處產生的電場大小為 E₁。若改換成另一個正點電荷 q₂，想在距離 r₂ = 2r₁ 處產生「相同大小」的電場 E₂ = E₁，q₂ 必須是多少？',
          options: [
            { id: 'a', text: '2q₁' },
            { id: 'b', text: '4q₁' },
            { id: 'c', text: 'q₁ / 2' },
            { id: 'd', text: 'q₁ / 4' }
          ],
          correctId: 'b',
          explanation: 'E = k|q|/r²；距離加倍使分母變成 4 倍，故電量必須增為 4 倍（4q₁）才能維持相同場強。'
        },
        {
          id: 'ch18-c4-q2',
          question: '直線上左側有一正電荷 +q，右側有一負電荷 −Q（量值 |Q| > |q|）。整條直線上「總電場為零」的那一點位於哪裡？',
          options: [
            { id: 'a', text: '在兩電荷正中點' },
            { id: 'b', text: '在負電荷右側' },
            { id: 'c', text: '在正電荷左側' },
            { id: 'd', text: '在兩電荷之間靠左' }
          ],
          correctId: 'c',
          explanation: '兩電荷之間電場同向右，不可能抵消；外側才會反向抵消，且必須更靠近量值較小的正電荷（即正電荷左側）。'
        },
        {
          id: 'ch18-c4-q3',
          question: '平行板電容器內部（遠離邊緣處）的勻強電場 E = σ / ε₀，若把兩板間距拉大一倍但電荷量不變，板間電場會怎麼變化？',
          options: [
            { id: 'a', text: '變為原本的一半' },
            { id: 'b', text: '變為原本的兩倍' },
            { id: 'c', text: '幾乎維持不變' },
            { id: 'd', text: '降為零' }
          ],
          correctId: 'c',
          explanation: '理想無限大平行板公式 E = σ/ε₀ 不含板間距 d，因此只要電荷面密度 σ 不變，電場大小維持不變。'
        }
      ],
      problems: [
        {
          id: 'ch18-c4-p1',
          label: '計算平行板電場與電子加速度',
          question: '一對平行板面積 A = 0.020 m²，各帶 ±8.85 × 10⁻⁹ C 電荷。(a) 求板間勻強電場 E。(b) 一個電子（e = 1.60 × 10⁻¹⁹ C, m = 9.11 × 10⁻³¹ kg）置於其中會獲得多大的加速度？',
          solution: [
            '提示：先算 σ = Q/A，再用 E = σ/ε₀ 與 a = eE/m。',
            '步驟 1：σ = (8.85 × 10⁻⁹) / 0.020 = 4.425 × 10⁻⁷ C/m²。',
            '步驟 2：E = σ / ε₀ = (4.425 × 10⁻⁷) / (8.85 × 10⁻¹²) = 5.0 × 10⁴ N/C。',
            '步驟 3：a = eE / m = (1.60 × 10⁻¹⁹)(5.0 × 10⁴) / (9.11 × 10⁻³¹) ≈ 8.8 × 10¹⁵ m/s²。'
          ]
        }
      ]
    },
    {
      slug: 'c5-electric-field-lines',
      badge: '18-5',
      groupId: 'g2-electric-field',
      titleZh: '電力線與等密度分布',
      titleEn: 'Electric Field Lines',
      summaryZh: '探索正負點電荷、電偶極與同性雙電荷的電力線地圖，掌握切線方向與疏密程度判讀。',
      estimatedMinutes: 6,
      learnSectionId: 'ch18-c5-learn',
      practiceSectionId: 'ch18-c5-practice',
      flashcards: [
        {
          id: 'ch18-c5-fc1',
          termZh: '電力線四大規則',
          termEn: 'Rules of Electric Field Lines',
          definition: '從正電荷出發、終止於負電荷；任一點切線即該處電場方向；線條越密集電場越強；電力線絕不相交。',
          example: '電偶極（+q 與 −q）附近的電力線會從正電荷彎曲連向負電荷。'
        },
        {
          id: 'ch18-c5-fc2',
          termZh: '電力線密度與場強',
          termEn: 'Field Line Density',
          definition: '單位垂直面積穿過的電力線條數正比於該區域的電場強度，因此條數越擁擠處電場越強。',
          example: '平行板電容內部電力線彼此平行且等距，表示處處為勻強電場。'
        }
      ],
      quizQuestions: [
        {
          id: 'ch18-c5-q1',
          question: '為什麼兩條不同的電力線「絕對不能」在空間中的任何一點相交？',
          options: [
            { id: 'a', text: '因為兩條線相交會破壞電荷守恆' },
            { id: 'b', text: '若相交，交點處將同時出現兩個不同的電場方向，違反唯一性' },
            { id: 'c', text: '因為電力線只能是直線' },
            { id: 'd', text: '其實在電偶極中心會相交' }
          ],
          correctId: 'b',
          explanation: '空間中任一點的淨電場向量只能有一個唯一方向（唯一切線），因此電力線絕不相交。'
        },
        {
          id: 'ch18-c5-q2',
          question: '觀察電力線分布圖時，要怎麼判斷空間中哪一區域的電場強度最大？',
          options: [
            { id: 'a', text: '電力線彎曲最平直處' },
            { id: 'b', text: '電力線條數最密集處' },
            { id: 'c', text: '離畫面邊緣最遠處' },
            { id: 'd', text: '電力線顏色最淺處' }
          ],
          correctId: 'b',
          explanation: '單位垂直面積穿過的電力線數量越多（越密集），代表該區域電場強度越強。'
        },
        {
          id: 'ch18-c5-q3',
          question: '如果一顆負電荷粒子（如電子）被靜止釋放在一條彎曲的電力線上，它下一瞬間受到的靜電力方向會指向哪裡？',
          options: [
            { id: 'a', text: '沿電力線切線且與箭頭同向' },
            { id: 'b', text: '沿電力線切線但與箭頭相反' },
            { id: 'c', text: '永遠垂直於電力線' },
            { id: 'd', text: '不受力' }
          ],
          correctId: 'b',
          explanation: '電場切線是正電荷受力方向，因此負電荷受力必沿切線「逆著」電力線箭頭方向。'
        }
      ],
      problems: [
        {
          id: 'ch18-c5-p1',
          label: '由電力線數量推算相對電量',
          question: '某組態中有兩顆電荷 A（發射出 16 條電力線）與 B（所有線中只有 8 條終止於 B，其餘射向無窮遠）。求 A、B 的電性與電量比 q_A : q_B。',
          solution: [
            '提示：電力線總條數正比於電量大小，出發為正、終止為負。',
            '步驟 1：線條從 A 出發故 q_A > 0；終止於 B 故 q_B < 0。',
            '步驟 2：電量比 |q_A| / |q_B| = 16 / 8 = 2，故 q_A / q_B = −2。'
          ]
        }
      ]
    },
    {
      slug: 'c6-conductor-shielding',
      badge: '18-6',
      groupId: 'g3-shielding-gauss-apps',
      titleZh: '靜電平衡導體與屏蔽效應',
      titleEn: 'Electric Field Inside a Conductor & Shielding',
      summaryZh: '理解為何多餘電荷只分布在導體外表面、內部電場恆為零，以及金屬車殼保護乘客的原理。',
      estimatedMinutes: 6,
      learnSectionId: 'ch18-c6-learn',
      practiceSectionId: 'ch18-c6-practice',
      flashcards: [
        {
          id: 'ch18-c6-fc1',
          termZh: '靜電平衡導體性質',
          termEn: 'Conductor in Electrostatic Equilibrium',
          definition: '達靜電平衡時：(1) 多餘淨電荷全部分布於導體外表面；(2) 導體材料內部處處 E = 0；(3) 外表面電力線必垂直於表面。',
          example: '即使將空心金屬盒置於強烈外加電場中，內部空腔電場依舊為零（法拉第籠）。'
        },
        {
          id: 'ch18-c6-fc2',
          termZh: '靜電屏蔽（法拉第籠）',
          termEn: 'Electrostatic Shielding',
          definition: '金屬外殼受外加電場感應後，表面電荷會自動重排以產生反向電場，完全抵消外殼內部的電場。',
          example: '精密儀器纜線常包覆金屬編織網，以及雷雨天待在密封金屬車廂內皆利用此原理。'
        }
      ],
      quizQuestions: [
        {
          id: 'ch18-c6-q1',
          question: '雷雨天汽車不幸被閃電直接擊中，為何坐在密封金屬車廂內的乘客通常不會被電擊？',
          options: [
            { id: 'a', text: '因為輪胎完全阻擋閃電' },
            { id: 'b', text: '因為金屬車體構成靜電屏蔽（法拉第籠），電荷只沿外表面流走，車內電場近似為零' },
            { id: 'c', text: '因為車窗玻璃吸收了電荷' },
            { id: 'd', text: '因為車內空氣不導電' }
          ],
          correctId: 'b',
          explanation: '靜電平衡時多餘電荷只留在導體外表面，內部電場接近零，保護內部人與電子設備。'
        },
        {
          id: 'ch18-c6-q2',
          question: '一顆實心銅球帶有 +5 μC 的淨電荷並達到靜電平衡，這些多餘正電荷會分布在哪裡？',
          options: [
            { id: 'a', text: '均勻分布於整顆銅球體積內部' },
            { id: 'b', text: '全部集中於銅球中心點' },
            { id: 'c', text: '全部均勻分布於銅球最外表面' },
            { id: 'd', text: '一半在中心、一半在表面' }
          ],
          correctId: 'c',
          explanation: '同性電荷互相排斥且導體內電荷可自由移動，最終會彼此推到最遠的「外表面」達到平衡。'
        },
        {
          id: 'ch18-c6-q3',
          question: '當導體達靜電平衡時，緊貼導體外表面處的電場向量方向必須如何？',
          options: [
            { id: 'a', text: '平行於導體表面' },
            { id: 'b', text: '垂直於導體表面' },
            { id: 'c', text: '與表面夾 45°' },
            { id: 'd', text: '必定為零' }
          ],
          correctId: 'b',
          explanation: '若存在平行表面的電場分量，自由電子就會繼續沿表面流動而無法達靜電平衡；故電場必處處垂直表面。'
        }
      ],
      problems: [
        {
          id: 'ch18-c6-p1',
          label: '空心金屬殼內放入點電荷的感應分布',
          question: '一個原本電中性的厚壁空心金屬球殼，在其空腔正中央懸空放入一個 +3.0 μC 的點電荷。求達靜電平衡後，(a) 金屬殼內表面、(b) 金屬殼外表面各自感應出多少電荷？',
          solution: [
            '提示：金屬殼材料內部 E = 0，因此包圍空腔的高斯面必須圍住淨電荷 0。',
            '步驟 1：為抵消中心的 +3.0 μC，內表面必須感應出 −3.0 μC。',
            '步驟 2：金屬殼原本電中性（淨電荷 0），故外表面必帶 +3.0 μC。'
          ]
        }
      ]
    },
    {
      slug: 'c7-gauss-law',
      badge: '18-7',
      groupId: 'g3-shielding-gauss-apps',
      titleZh: '電通量與高斯定律',
      titleEn: "Electric Flux & Gauss' Law",
      summaryZh: '調整面積法線夾角 φ 體會 Φ_E = EA cos φ，並切換球殼內外半徑與平行板高斯面驗證 Φ_E = Q/ε₀。',
      estimatedMinutes: 7,
      learnSectionId: 'ch18-c7-learn',
      practiceSectionId: 'ch18-c7-practice',
      flashcards: [
        {
          id: 'ch18-c7-fc1',
          termZh: '電通量',
          termEn: 'Electric Flux (Φ_E)',
          definition: '電場穿過某面積的衡量指標：Φ_E = Σ(E cos φ)ΔA，其中 φ 是電場與「面積法線」的夾角。單位為 N·m²/C。',
          example: '電場垂直穿過平面時 φ = 0° 通量最大（EA）；平行掠過平面時 φ = 90° 通量為 0。'
        },
        {
          id: 'ch18-c7-fc2',
          termZh: '高斯定律',
          termEn: "Gauss' Law",
          definition: '穿過任何封閉假想曲面（高斯面）的總淨電通量，等於曲面內部所包圍的淨電荷除以 ε₀：Φ_E = Q_enclosed / ε₀。',
          example: '薄球殼內部包圍淨電荷 Q = 0，故球殼內部電場處處為 0。'
        }
      ],
      quizQuestions: [
        {
          id: 'ch18-c7-q1',
          question: '一個封閉高斯曲面內只包圍著單一電荷 +q，如果我們把這個電荷在「曲面內部」從中央移到角落，穿過整個曲面的總電通量會如何變化？',
          options: [
            { id: 'a', text: '變大，因為靠近表面' },
            { id: 'b', text: '變小' },
            { id: 'c', text: '完全不變，仍為 q/ε₀' },
            { id: 'd', text: '變成負值' }
          ],
          correctId: 'c',
          explanation: '高斯定律指出總電通量只取決於包圍的淨電荷總量 Q，與電荷在內部的位置無關。'
        },
        {
          id: 'ch18-c7-q2',
          question: '一個立方體高斯面內同時包圍著 q₁ = +6.0 pC 與 q₂ = −2.0 pC，而曲面外面還有一個 q₃ = +100 pC。請問穿過此立方體的淨電通量取決於哪些電荷？',
          options: [
            { id: 'a', text: '只取決於 q₁ 與 q₂（淨電荷 +4.0 pC）' },
            { id: 'b', text: '三者都要算進去（+104 pC）' },
            { id: 'c', text: '只取決於 q₃' },
            { id: 'd', text: '總電通量恆為零' }
          ],
          correctId: 'a',
          explanation: '外部電荷 q₃ 射入多少電力線就會射出多少，對總淨電通量貢獻為 0；只有內部淨電荷 Q = +4.0 pC 決定 Φ_E。'
        },
        {
          id: 'ch18-c7-q3',
          question: '一個半徑 R = 0.50 m 的均勻帶電薄球殼總電荷為 +4.0 μC。距離球心 r = 0.25 m（殼內）處的電場大小為何？',
          options: [
            { id: 'a', text: '0 N/C' },
            { id: 'b', text: '5.75 × 10⁵ N/C' },
            { id: 'c', text: '1.44 × 10⁵ N/C' },
            { id: 'd', text: '2.88 × 10⁵ N/C' }
          ],
          correctId: 'a',
          explanation: 'r < R 時同心球形高斯面內部包圍淨電荷 Q = 0，由對稱性與高斯定律立即得到 E = 0。'
        }
      ],
      problems: [
        {
          id: 'ch18-c7-p1',
          label: '計算包圍雙電荷立方體的淨電通量',
          question: '立方體高斯面內部包含 q₁ = +6.0 × 10⁻¹² C 與 q₂ = −2.0 × 10⁻¹² C，求穿過立方體表面的淨電通量 Φ_E。',
          solution: [
            '提示：先求淨電荷 Q_enc = q₁ + q₂，再代入 Φ_E = Q_enc / ε₀。',
            '步驟 1：Q_enc = (+6.0 − 2.0) × 10⁻¹² C = +4.0 × 10⁻¹² C。',
            '步驟 2：Φ_E = (4.0 × 10⁻¹²) / (8.85 × 10⁻¹²) ≈ +0.45 N·m²/C。'
          ]
        }
      ]
    },
    {
      slug: 'c8-copiers-printers',
      badge: '18-8',
      groupId: 'g3-shielding-gauss-apps',
      titleZh: '靜電應用：影印機與噴墨印表機',
      titleEn: 'Copiers, Laser & Inkjet Printers',
      summaryZh: '分步操作靜電影印五階段，並模擬噴墨印表機充電電極與平行板偏轉墨滴的軌跡控制。',
      estimatedMinutes: 6,
      learnSectionId: 'ch18-c8-learn',
      practiceSectionId: 'ch18-c8-practice',
      flashcards: [
        {
          id: 'ch18-c8-fc1',
          termZh: '光導體（硒鼓）',
          termEn: 'Photoconductor (Selenium Drum)',
          definition: '在黑暗中為絕緣體可保留靜電，但受光照射後瞬間變為導體讓電荷流失的關鍵材料。',
          example: '影印時白底反光區會被中和，只有文字暗區保留正電荷以吸附帶負電的碳粉。'
        },
        {
          id: 'ch18-c8-fc2',
          termZh: '噴墨靜電偏轉控制',
          termEn: 'Electrostatic Inkjet Deflection',
          definition: '不需上墨的空白位置，印表機會幫墨滴充電並由平行板電場偏轉至回收槽；要印字時則關閉充電讓不帶電墨滴直射紙面。',
          example: '高速連續式噴墨頭每秒可射出約 15 萬顆直徑不到 10 μm 的墨滴。'
        }
      ],
      quizQuestions: [
        {
          id: 'ch18-c8-q1',
          question: '影印機硒鼓（塗有光導體硒層的鋁圓筒）在曝光階段中，原稿上「白色空白處」反射的光線照到鼓面時會發生什麼事？',
          options: [
            { id: 'a', text: '受光處變成絕緣體，鎖住正電荷' },
            { id: 'b', text: '受光處變成導體，鋁筒電子湧入中和該處正電荷' },
            { id: 'c', text: '受光處立刻吸滿碳粉' },
            { id: 'd', text: '受光處被高溫燒焦' }
          ],
          correctId: 'b',
          explanation: '光導體照光即導電，因此白底區電荷消失，只有文字暗區保留正電荷影像吸引負電碳粉。'
        },
        {
          id: 'ch18-c8-q2',
          question: '在靜電連續噴墨印表機中，為了把碳墨精準印到紙張上的「空白位置」（也就是不應該出現墨點的地方），墨滴必須怎麼控制？',
          options: [
            { id: 'a', text: '不給墨滴充電，讓它直接飛過偏轉板' },
            { id: 'b', text: '替墨滴充電，使它在平行偏轉板電場中彎折落入回收槽' },
            { id: 'c', text: '關閉整個印表機電源' },
            { id: 'd', text: '提高墨滴質量讓重力拉下' }
          ],
          correctId: 'b',
          explanation: '只有帶電的墨滴會被平行板電場偏轉進回收槽；不帶電的墨滴則沿直線飛往紙張形成文字。'
        },
        {
          id: 'ch18-c8-q3',
          question: '影印過程中，要把帶負電的碳粉從留有正電影像的硒鼓「轉移」到空白影印紙上，影印紙必須怎麼處理？',
          options: [
            { id: 'a', text: '充上比硒鼓影像「更強的正電荷」' },
            { id: 'b', text: '充上負電荷' },
            { id: 'c', text: '完全維持電中性' },
            { id: 'd', text: '先沾濕' }
          ],
          correctId: 'a',
          explanation: '必須給予紙張比鼓面更強的正電吸引力，才能把負電碳粉搶過來，最後再經熱壓滾筒定影。'
        }
      ],
      problems: [
        {
          id: 'ch18-c8-p1',
          label: '判斷雷射印表機掃描文字的邏輯',
          question: '雷射印表機以細雷射光快速掃描預先充滿正電的硒鼓。若要在紙上印出黑色的英文字母「A」，電腦應該在雷射光掃過「A 的筆畫處」時開啟還是關閉雷射？請說明理由。',
          solution: [
            '提示：對照光導體受光後的電性變化與碳粉（負電）吸附規則。',
            '步驟 1：雷射照射處會變為導體而失去正電荷，未來不會吸到負電碳粉（形成白底）。',
            '步驟 2：因此電腦必須在筆畫「A」的位置「關閉雷射」，保留正電荷影像以吸附黑色碳粉！'
          ]
        }
      ]
    }
  ],
  reviewSectionId: 'ch18-review',
  reviewQuizQuestions: [
    {
      id: 'ch18-rev-q1',
      question: '物體帶淨電 +3.2 × 10⁻¹⁸ C，代表它發生了什麼電子轉移？',
      options: [
        { id: 'a', text: '獲得了 20 個電子' },
        { id: 'b', text: '失去了 20 個電子' },
        { id: 'c', text: '失去了 2 個質子' },
        { id: 'd', text: '獲得了 2 個質子' }
      ],
      correctId: 'b',
      explanation: 'N = 3.2×10⁻¹⁸ / 1.60×10⁻¹⁹ = 20；帶正電代表失去 20 個電子。'
    },
    {
      id: 'ch18-rev-q2',
      question: '硬橡膠棒與毛皮摩擦後帶負電，關於「毛皮＋橡膠棒」整個系統的淨電荷變化，下列何者正確？',
      options: [
        { id: 'a', text: '增加負電' },
        { id: 'b', text: '增加正電' },
        { id: 'c', text: '總淨電荷仍保持零（守恆）' },
        { id: 'd', text: '取決於摩擦時間長短' }
      ],
      correctId: 'c',
      explanation: '摩擦只是轉移電子，沒有創造或消滅電荷，孤立系統總電荷恆守恆。'
    },
    {
      id: 'ch18-rev-q3',
      question: '兩點電荷 q₁ 與 q₂ 相距 r 時互斥力為 F。若兩者電量都加倍、距離也加倍，新電力為多少？',
      options: [
        { id: 'a', text: 'F' },
        { id: 'b', text: '2F' },
        { id: 'c', text: '4F' },
        { id: 'd', text: 'F/2' }
      ],
      correctId: 'a',
      explanation: '分子 (2×2 = 4) 與分母 (2² = 4) 恰好抵消，新電力仍為 F。'
    },
    {
      id: 'ch18-rev-q4',
      question: '空間某點的電場為 2000 N/C 向東。若在此點放入一個 −2.0 mC 的負電荷，它所受靜電力為何？',
      options: [
        { id: 'a', text: '4.0 N 向東' },
        { id: 'b', text: '4.0 N 向西' },
        { id: 'c', text: '1000 N 向東' },
        { id: 'd', text: '1000 N 向西' }
      ],
      correctId: 'b',
      explanation: 'F = |q|E = 0.002 × 2000 = 4.0 N；負電荷受力方向與電場相反，指向西。'
    },
    {
      id: 'ch18-rev-q5',
      question: '感應起電的關鍵步驟順序（目標：帶正電棒讓金屬球帶負電）何者正確？',
      options: [
        { id: 'a', text: '靠近 → 接地 → 斷開接地 → 移開棒子' },
        { id: 'b', text: '靠近 → 接地 → 移開棒子 → 斷開接地' },
        { id: 'c', text: '接地 → 移開棒子 → 靠近' },
        { id: 'd', text: '直接接觸金屬球即可' }
      ],
      correctId: 'a',
      explanation: '必須在帶電棒仍靠近吸引異性電荷時先斷開接地，最後再移開棒子。'
    },
    {
      id: 'ch18-rev-q6',
      question: '下列關於電力線的敘述，何者正確？',
      options: [
        { id: 'a', text: '從負電荷出發、終止於正電荷' },
        { id: 'b', text: '線條稀疏的地方電場較強' },
        { id: 'c', text: '電力線必垂直靜電平衡導體的外表面' },
        { id: 'd', text: '兩條電力線在場強為零處會交叉' }
      ],
      correctId: 'c',
      explanation: '靜電平衡導體表面無切向電場分量，因此電力線必處處垂直外表面。'
    },
    {
      id: 'ch18-rev-q7',
      question: '一個帶電 +10 μC 的實心金屬球達靜電平衡，球內距離球心 r = R/2 處的電場大小是多少？',
      options: [
        { id: 'a', text: '0 N/C' },
        { id: 'b', text: 'k(10 μC) / (R/2)²' },
        { id: 'c', text: 'k(5 μC) / R²' },
        { id: 'd', text: '無限大' }
      ],
      correctId: 'a',
      explanation: '所有靜電平衡導體材料內部電場恆為零。'
    },
    {
      id: 'ch18-rev-q8',
      question: '均勻電場 E = 300 N/C 垂直穿過面積 2.0 m² 的平板（法線夾角 φ = 0°），若將平板轉動至 φ = 60°，電通量變成多少？',
      options: [
        { id: 'a', text: '600 N·m²/C' },
        { id: 'b', text: '300 N·m²/C' },
        { id: 'c', text: '520 N·m²/C' },
        { id: 'd', text: '0 N·m²/C' }
      ],
      correctId: 'b',
      explanation: 'Φ = EA cos 60° = 300 × 2.0 × 0.5 = 300 N·m²/C。'
    },
    {
      id: 'ch18-rev-q9',
      question: '根據高斯定律，半徑 R 的均勻帶電薄球殼在外部（r > R）所產生的電場與下列何者相同？',
      options: [
        { id: 'a', text: '處處為零' },
        { id: 'b', text: '恆定不隨距離改變' },
        { id: 'c', text: '與所有電荷集中於球心的點電荷完全相同（kQ/r²）' },
        { id: 'd', text: '與 r 成正比' }
      ],
      correctId: 'c',
      explanation: '球對稱高斯面得到 E(4πr²) = Q/ε₀ ⇒ E = Q/(4πε₀r²) = kQ/r²。'
    },
    {
      id: 'ch18-rev-q10',
      question: '關於影印機與連續式噴墨印表機，何者敘述錯誤？',
      options: [
        { id: 'a', text: '硒在黑暗中是絕緣體，照光後變導體' },
        { id: 'b', text: '影印時碳粉靠靜電異性相吸附著於文字暗區' },
        { id: 'c', text: '噴墨印表機中，只有要落到紙上的墨滴才會被充電偏轉' },
        { id: 'd', text: '最後的定影步驟會加熱壓合碳粉至紙纖維' }
      ],
      correctId: 'c',
      explanation: '恰恰相反！要印在紙上的墨滴「不充電」直飛；不要印的地方才充電被平行板偏轉進回收槽。'
    }
  ]
}
