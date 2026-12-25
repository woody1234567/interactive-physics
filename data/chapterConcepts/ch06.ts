import type { ChapterConceptMap } from './types'

export const CH06_CONCEPT_MAP: ChapterConceptMap = {
  chapterNumber: 6,
  chapterKey: 'ch06',
  partLabel: 'Part I · 力學與運動定律 (Mechanics) · Chapter 6',
  titleZh: '功與能量',
  subtitleEn: 'Work and Energy',
  introStory:
    '遊樂園的雲霄飛車從百公尺高丘俯衝而下時，車廂速度在數秒內飆破百公里。從拉動行李箱、複合弓蓄力、跑車加速到火箭升空，「功」與「能量」提供了一套不必追蹤每一瞬間加速度，就能精準預測運動結果與系統轉換效率的強大語言。',
  groups: [
    {
      id: 'g1-work-ke',
      labelZh: '功與動能基礎',
      labelEn: 'Work & Kinetic Energy',
      descriptionZh: '認識定力做功的夾角投影、淨功如何改變動能，以及變力做功的面積幾何意義。',
      color: 'indigo'
    },
    {
      id: 'g2-pe-conservation',
      labelZh: '位能與力學能守恆',
      labelEn: 'Potential Energy & Conservation',
      descriptionZh: '區分保守力與非保守力，掌握零位面選取與力學能守恆及其修正方程式。',
      color: 'amber'
    },
    {
      id: 'g3-power-total-energy',
      labelZh: '功率與能量總覽',
      labelEn: 'Power & General Energy Conservation',
      descriptionZh: '衡量能量轉換的快慢（功率與馬力），並串聯熱能、化學能與質能等價的廣義守恆觀點。',
      color: 'emerald'
    }
  ],
  concepts: [
    {
      slug: 'c1-work-constant-force',
      badge: '6-1',
      groupId: 'g1-work-ke',
      titleZh: '定力所做的功',
      titleEn: 'Work Done by a Constant Force',
      summaryZh: '透過拉箱角度分解理解 W = (F cos θ)s，分辨正功、零功與負功的物理意義。',
      estimatedMinutes: 7,
      learnSectionId: 'ch06-c1-learn',
      practiceSectionId: 'ch06-c1-practice',
      flashcards: [
        {
          id: 'ch06-c1-fc1',
          termZh: '功（定力）',
          termEn: 'Work (Constant Force)',
          definition: '當定力作用於物體並使其產生位移時，沿位移方向的分力與位移大小的乘積：W = (F cos θ)s，單位為焦耳（J = N·m）。',
          example: '以 45.0 N 的力仰角 50.0° 拉行李箱前進 75.0 m，所做之功約為 2170 J。'
        },
        {
          id: 'ch06-c1-fc2',
          termZh: '零功條件',
          termEn: 'Zero-Work Conditions',
          definition: '只要滿足下列任一條件，定力所做的功便為零：位移 s = 0、力 F = 0，或力與位移互相垂直（θ = 90°）。',
          example: '雙手用力推牆但牆不動（s = 0），或平穩端著托盤等速水平行走（托力垂直位移），對物體皆做零功。'
        },
        {
          id: 'ch06-c1-fc3',
          termZh: '負功',
          termEn: 'Negative Work',
          definition: '當力與位移夾角介於 90° 與 180° 之間時，平行分力與運動方向相反，該力做負功並從物體移走能量。',
          example: '等速放下舉重槓鈴時，雙手向上托力與向下位移夾角 180°，對槓鈴做負功。'
        }
      ],
      quizQuestions: [
        {
          id: 'ch06-c1-q1',
          question: '以 45.0 N 的定力、與水平位移夾角 50.0° 拉動輪式行李箱前進 75.0 m，此拉力所做的功最接近多少？',
          options: [
            { id: 'a', text: '1450 J' },
            { id: 'b', text: '2170 J' },
            { id: 'c', text: '2590 J' },
            { id: 'd', text: '3375 J' }
          ],
          correctId: 'b',
          explanation: 'W = (F cos θ)s = 45.0 × cos 50.0° × 75.0 ≈ 2169 J ≈ 2170 J。'
        },
        {
          id: 'ch06-c1-q2',
          question: '下列哪一種情況中，所述之力對物體所做的功一定為零？',
          options: [
            { id: 'a', text: '貨箱放在加速前進的卡車車斗上，靜摩擦力使它跟著前進' },
            { id: 'b', text: '運動員等速放下槓鈴時，雙手對槓鈴施加的向上支持力' },
            { id: 'c', text: '人造衛星沿正圓形軌道繞地球運轉時，地球重力對衛星的作用' },
            { id: 'd', text: '滑行中的冰壺逐漸停下時，冰面對冰壺的動摩擦力' }
          ],
          correctId: 'c',
          explanation: '正圓形軌道上重力恆指向地心，處處垂直衛星瞬時位移方向（θ = 90°），因此重力做零功。'
        },
        {
          id: 'ch06-c1-q3',
          question: '健身者以 710 N 的力將槓鈴等速向上舉高 0.65 m，再等速放回原處。整趟上下來回中，雙手對槓鈴所做的淨功是多少？',
          options: [
            { id: 'a', text: '+923 J' },
            { id: 'b', text: '+462 J' },
            { id: 'c', text: '0 J' },
            { id: 'd', text: '−462 J' }
          ],
          correctId: 'c',
          explanation: '上舉時 θ = 0° 做功 +461.5 J；下放時 θ = 180° 做功 −461.5 J；總淨功相加為 0 J。'
        }
      ],
      problems: [
        {
          id: 'ch06-c1-p1',
          label: '加速卡車上的貨箱：靜摩擦力也能做正功嗎？',
          question: '一個質量 120 kg 的貨箱平放在卡車車斗上，卡車以 1.5 m/s² 的等加速度向前行駛了 65 m，過程中貨箱相對車斗沒有滑動。求靜摩擦力對貨箱所做的功。',
          solution: [
            '提示：先由牛頓第二定律找出提供貨箱加速度的水平力，再判斷它與位移的夾角。',
            '步驟 1：貨箱沒有打滑，代表水平方向唯一推動它加速的力是靜摩擦力 fₛ。',
            '步驟 2：fₛ = m × a = 120 kg × 1.5 m/s² = 180 N，方向與卡車前進位移相同（θ = 0°）。',
            '步驟 3：W = (fₛ cos 0°) × s = 180 N × 65 m = 1.17 × 10⁴ J ≈ 1.2 × 10⁴ J。'
          ]
        }
      ]
    },
    {
      slug: 'c2-work-energy-theorem',
      badge: '6-2',
      groupId: 'g1-work-ke',
      titleZh: '功—能定理與動能',
      titleEn: 'Work–Energy Theorem & Kinetic Energy',
      summaryZh: '理解淨外力所做的功如何直接轉化為物體動能變化 W_net = ΔKE。',
      estimatedMinutes: 8,
      learnSectionId: 'ch06-c2-learn',
      practiceSectionId: 'ch06-c2-practice',
      flashcards: [
        {
          id: 'ch06-c2-fc1',
          termZh: '動能',
          termEn: 'Kinetic Energy (KE)',
          definition: '物體因運動而具有的純量能量：KE = ½mv²，恆為非負值，SI 單位為焦耳（J）。',
          example: '若速率變為原來的 2 倍，動能會變成原來的 4 倍。'
        },
        {
          id: 'ch06-c2-fc2',
          termZh: '功—能定理',
          termEn: 'Work–Energy Theorem',
          definition: '作用在質點上的「淨外力」所做的總功，等於質點動能的變化量：W_net = KE_f − KE₀ = ½mv_f² − ½mv₀²。',
          example: '當淨功為正時速率增加；淨功為負時速率減小；淨功為零時速率維持不變。'
        }
      ],
      quizQuestions: [
        {
          id: 'ch06-c2-q1',
          question: '一艘質量 474 kg 的太空探測器初速 275 m/s，離子推進器提供 0.056 N 的穩定淨推力並持續加速 2.42 × 10⁹ m。末速最接近多少？',
          options: [
            { id: 'a', text: '520 m/s' },
            { id: 'b', text: '640 m/s' },
            { id: 'c', text: '805 m/s' },
            { id: 'd', text: '1080 m/s' }
          ],
          correctId: 'c',
          explanation: 'W = Fs = 0.056 × 2.42×10⁹ = 1.355×10⁸ J；KE₀ = ½(474)(275²) = 1.792×10⁷ J；KE_f = 1.534×10⁸ J，故 v_f = √(2KE_f/m) ≈ 805 m/s。'
        },
        {
          id: 'ch06-c2-q2',
          question: '某物體原本的動能是 100 J，若將其運動速率提高為原來的 3 倍，新的動能是多少？',
          options: [
            { id: 'a', text: '200 J' },
            { id: 'b', text: '300 J' },
            { id: 'c', text: '600 J' },
            { id: 'd', text: '900 J' }
          ],
          correctId: 'd',
          explanation: '動能與速率平方成正比（KE ∝ v²），速率 ×3 時動能 ×3² = ×9，即 900 J。'
        },
        {
          id: 'ch06-c2-q3',
          question: '繞地球運轉的人造衛星改在「橢圓軌道」運行，當它從遠地點朝近地點靠近的過程中，地球重力對衛星做什麼功？速率如何變化？',
          options: [
            { id: 'a', text: '做正功，速率增加' },
            { id: 'b', text: '做負功，速率減小' },
            { id: 'c', text: '做零功，速率不變' },
            { id: 'd', text: '做正功，速率不變' }
          ],
          correctId: 'a',
          explanation: '靠近地心時重力與速度方向夾角小於 90°，具有沿速度前進的分量，因此做正功並使動能與速率增加。'
        }
      ],
      problems: [
        {
          id: 'ch06-c2-p1',
          label: '下坡滑雪的末速估算',
          question: '一位質量 58 kg 的滑雪者從坡角 25° 的雪坡滑行 57 m，初速為 3.6 m/s。若整段受到的平均動摩擦力為 71 N，重力加速度取 g = 9.80 m/s²，求滑行結束時的速率。',
          solution: [
            '提示：先求沿斜坡方向的淨力（重力分力 − 摩擦力），再套用功—能定理。',
            '步驟 1：沿坡重力分力 mg sin 25° = 58 × 9.80 × sin 25° ≈ 240.2 N。',
            '步驟 2：淨力 F_net = 240.2 − 71 = 169.2 N，淨功 W_net = 169.2 × 57 ≈ 9646 J。',
            '步驟 3：KE₀ = ½ × 58 × 3.6² ≈ 376 J，故 KE_f = 376 + 9646 = 10022 J。',
            '步驟 4：v_f = √(2 × 10022 / 58) ≈ 18.6 m/s（約 19 m/s）。'
          ]
        }
      ]
    },
    {
      slug: 'c3-work-variable-force',
      badge: '6-3',
      groupId: 'g1-work-ke',
      titleZh: '變力所做的功',
      titleEn: 'Work Done by a Variable Force',
      summaryZh: '當施力大小隨位置改變時，以 F cos θ–s 圖形下的有號面積（黎曼和逼近）求總功。',
      estimatedMinutes: 7,
      learnSectionId: 'ch06-c3-learn',
      practiceSectionId: 'ch06-c3-practice',
      flashcards: [
        {
          id: 'ch06-c3-fc1',
          termZh: '變力做功的幾何意義',
          termEn: 'Work as Area Under Force–Displacement Curve',
          definition: '把位移切成許多極小段 Δs，將每段視為定力近似後加總 W ≈ Σ(F cos θ)ᵢ Δsᵢ，即為 F cos θ–s 曲線下的有號面積。',
          example: '線性彈簧 F(s) = ks 的曲線為直角三角形，面積即 ½ks²。'
        },
        {
          id: 'ch06-c3-fc2',
          termZh: '複合弓減力效應',
          termEn: 'Compound Bow Let-Off',
          definition: '複合弓透過偏心滑輪設計，讓拉力在拉開中段達到高峰後於滿弓前大幅下降，方便射手穩定瞄準同時維持高儲能（大面積）。',
          example: '若峰值 180 N、滿弓降至 108 N，整個拉弓 0.50 m 的曲線下面積仍高達約 60.5 J。'
        }
      ],
      quizQuestions: [
        {
          id: 'ch06-c3-q1',
          question: '一條理想彈簧遵守 F(s) = ks，若彈簧常數 k = 250 N/m，將它從自然長度拉長 0.40 m 需要做多少功？',
          options: [
            { id: 'a', text: '10 J' },
            { id: 'b', text: '20 J' },
            { id: 'c', text: '40 J' },
            { id: 'd', text: '100 J' }
          ],
          correctId: 'b',
          explanation: '曲線下面積為三角形：W = ½ × s × (ks) = ½ × 250 × 0.40² = 20 J。'
        },
        {
          id: 'ch06-c3-q2',
          question: '在 F cos θ–s 圖形中，若某段區間的曲線落在橫軸下方（F cos θ < 0），這段區域的面積代表什麼意義？',
          options: [
            { id: 'a', text: '此力在這段位移中做負功' },
            { id: 'b', text: '此力在這段位移中做零功' },
            { id: 'c', text: '代表位移變成負的，與功的正負無關' },
            { id: 'd', text: '代表能量憑空消失' }
          ],
          correctId: 'a',
          explanation: '縱軸為沿位移方向的分力，落在橫軸下方代表力與位移反向，因此該區間面積為負功。'
        },
        {
          id: 'ch06-c3-q3',
          question: '使用矩形近似（黎曼和）估算變力做功時，如何讓估算值更接近真實總功？',
          options: [
            { id: 'a', text: '將區間切成越少、越寬的矩形' },
            { id: 'b', text: '只計算曲線最高點對應的那一個矩形' },
            { id: 'c', text: '增加切分數量 N，讓每小段位移 Δs 越小' },
            { id: 'd', text: '把所有負區間改成正值再相加' }
          ],
          correctId: 'c',
          explanation: '隨著 Δs 趨近於零（切分數量 N 增加），矩形面積總和會收斂至精確的曲線下有號面積。'
        }
      ],
      problems: [
        {
          id: 'ch06-c3-p1',
          label: '複合弓能量與箭矢初速估算',
          question: '一把複合弓拉滿 0.500 m 時，F–s 曲線下的總面積為 60.5 J。若放箭時有 80% 的儲存能量轉換為一支質量 0.025 kg 箭矢的動能，求箭矢離弦瞬間的速率。',
          solution: [
            '提示：將有效轉換的能量設為 KE = ½mv²，反解速率 v。',
            '步驟 1：有效動能 KE = 0.80 × 60.5 J = 48.4 J。',
            '步驟 2：½ m v² = 48.4 ⇒ v² = (2 × 48.4) / 0.025 = 3872 (m/s)²。',
            '步驟 3：v = √3872 ≈ 62.2 m/s（約時速 224 km/h）。'
          ]
        }
      ]
    },
    {
      slug: 'c4-gravitational-potential-energy',
      badge: '6-4',
      groupId: 'g2-pe-conservation',
      titleZh: '重力位能與零位面',
      titleEn: 'Gravitational Potential Energy',
      summaryZh: '體會 PE = mgh 屬於「物體＋地球」系統，且零位面任選不影響 ΔPE 與重力功。',
      estimatedMinutes: 6,
      learnSectionId: 'ch06-c4-learn',
      practiceSectionId: 'ch06-c4-practice',
      flashcards: [
        {
          id: 'ch06-c4-fc1',
          termZh: '重力位能',
          termEn: 'Gravitational Potential Energy (PE)',
          definition: '近地表物體因與地球之間的相對高度而儲存的能量：PE = mgh，單位為焦耳（J）。',
          example: '質量 2.0 kg 的書本放在比桌面高 1.5 m 的書架上，相對於桌面的重力位能為 29.4 J。'
        },
        {
          id: 'ch06-c4-fc2',
          termZh: '重力做功',
          termEn: 'Work Done by Gravity',
          definition: 'W_gravity = mg(h₀ − h_f) = −ΔPE，只取決於起點與終點的垂直高度差，與中間路徑形狀無關。',
          example: '物體往下降落時 h₀ > h_f，重力做正功、重力位能減少。'
        }
      ],
      quizQuestions: [
        {
          id: 'ch06-c4-q1',
          question: '將一個 2.0 kg 的球從離地 10 m 處移到離地 3 m 處，若我們把「零位面 h = 0」從地面改設在離地 5 m 的陽台，下列何者會改變？',
          options: [
            { id: 'a', text: '起點與終點各自的 PE 數值' },
            { id: 'b', text: '重力位能變化量 ΔPE' },
            { id: 'c', text: '重力對球所做的功 W_gravity' },
            { id: 'd', text: '以上三者全部都會改變' }
          ],
          correctId: 'a',
          explanation: 'PE = mgh 會因零位面平移而同時加減同一個常數，但 ΔPE 與 W_gravity 只看高度差 (h₀ − h_f)，始終不變。'
        },
        {
          id: 'ch06-c4-q2',
          question: '一位體操選手在彈跳床上方 h₀ = 1.20 m 處向上彈起，最後到達最高點 h_f = 4.80 m（瞬時速率為 0）。若忽略空氣阻力（g = 9.80 m/s²），起跳瞬間速率為多少？',
          options: [
            { id: 'a', text: '4.85 m/s' },
            { id: 'b', text: '6.86 m/s' },
            { id: 'c', text: '8.40 m/s' },
            { id: 'd', text: '9.70 m/s' }
          ],
          correctId: 'c',
          explanation: '由 ½mv₀² = mg(h_f − h₀) 得 v₀ = √[2 × 9.80 × (4.80 − 1.20)] = √70.56 = 8.40 m/s。'
        },
        {
          id: 'ch06-c4-q3',
          question: '把同一塊磚頭從 1 樓搬到 4 樓，分別走「直線樓梯」與「繞遠路斜坡」。兩種搬法中重力所做的功關係為何？',
          options: [
            { id: 'a', text: '繞遠路斜坡較多（因距離較長）' },
            { id: 'b', text: '直線樓梯較多（因坡度較陡）' },
            { id: 'c', text: '兩者完全相同，且皆為負功' },
            { id: 'd', text: '兩者完全相同，且皆為正功' }
          ],
          correctId: 'c',
          explanation: '重力是保守力，做功只取決於垂直高度差。向上搬移時 h_f > h₀，故兩條路徑的重力功相等且為負值。'
        }
      ],
      problems: [
        {
          id: 'ch06-c4-p1',
          label: '比較不同零位面下的重力位能',
          question: '質量 5.0 kg 的盆栽放置在離地面 6.0 m 的窗台（g = 9.80 m/s²）。分別以 (a) 地面、(b) 窗台本身、(c) 離地 10.0 m 的屋頂作為零位面，求盆栽的重力位能。',
          solution: [
            '提示：使用 PE = mg(h − h_ref)，注意高度位於零位面以下時 PE 為負值。',
            '步驟 1 (a) 以地面為零位面：PE = 5.0 × 9.80 × (6.0 − 0) = +294 J。',
            '步驟 2 (b) 以窗台為零位面：PE = 5.0 × 9.80 × (6.0 − 6.0) = 0 J。',
            '步驟 3 (c) 以屋頂為零位面：PE = 5.0 × 9.80 × (6.0 − 10.0) = −196 J。',
            '物理意義：負位能只是代表物體低於所選定的參考高度，不代表任何異常。'
          ]
        }
      ]
    },
    {
      slug: 'c5-conservative-nonconservative',
      badge: '6-5',
      groupId: 'g2-pe-conservation',
      titleZh: '保守力與非保守力',
      titleEn: 'Conservative vs. Nonconservative Forces',
      summaryZh: '比較路徑無關的保守力與路徑相關的摩擦阻力，理解為何摩擦會讓閉合迴圈淨耗能。',
      estimatedMinutes: 6,
      learnSectionId: 'ch06-c5-learn',
      practiceSectionId: 'ch06-c5-practice',
      flashcards: [
        {
          id: 'ch06-c5-fc1',
          termZh: '保守力',
          termEn: 'Conservative Force',
          definition: '做功只取決於起點與終點而與路徑無關（等價於沿任意閉合路徑的總功為零）的力，只有保守力能定義位能。',
          example: '重力、理想彈簧的彈力與靜電力皆屬於保守力。'
        },
        {
          id: 'ch06-c5-fc2',
          termZh: '非保守力',
          termEn: 'Nonconservative Force',
          definition: '做功與實際經過的路徑長短有關，無法定義對應位能的力，例如摩擦力、空氣阻力、推進力、張力與正向力。',
          example: '推箱子沿長方形桌面走一圈回到起點，動摩擦力做負功並把機械能轉為熱能。'
        }
      ],
      quizQuestions: [
        {
          id: 'ch06-c5-q1',
          question: '下列哪一組力「全部」都屬於保守力？',
          options: [
            { id: 'a', text: '重力、動摩擦力、彈簧彈力' },
            { id: 'b', text: '重力、彈簧彈力、電力' },
            { id: 'c', text: '繩子張力、正向力、空氣阻力' },
            { id: 'd', text: '火箭推力、靜摩擦力、重力' }
          ],
          correctId: 'b',
          explanation: '力學與基礎電磁學中三大典型保守力為重力、理想彈簧彈力與靜電力。'
        },
        {
          id: 'ch06-c5-q2',
          question: '單擺擺錘在空中擺動時，繩子的張力是非保守力。為什麼在忽略空氣阻力下，單擺的總力學能仍然守恆？',
          options: [
            { id: 'a', text: '因為張力隨時都與重力抵銷' },
            { id: 'b', text: '因為張力是保守力的一種特例' },
            { id: 'c', text: '因為張力處處垂直擺錘位移，所做的功 W_T = 0' },
            { id: 'd', text: '因為擺錘質量可以約掉' }
          ],
          correctId: 'c',
          explanation: '力學能守恆的條件是「W_nc = 0」，而非「不能有非保守力」。張力永遠垂直切線方向位移，不做功。'
        },
        {
          id: 'ch06-c5-q3',
          question: '把一個書包沿水平粗糙桌面從 A 推到 B，再原路推回 A。若單程摩擦力大小恆為 12 N、AB 距離為 3.0 m，這趟來回的摩擦功是多少？',
          options: [
            { id: 'a', text: '0 J' },
            { id: 'b', text: '−36 J' },
            { id: 'c', text: '−72 J' },
            { id: 'd', text: '+72 J' }
          ],
          correctId: 'c',
          explanation: '摩擦力永遠反向於瞬時位移，去程做功 −36 J、回程再做功 −36 J，閉合總功為 −72 J。'
        }
      ],
      problems: [
        {
          id: 'ch06-c5-p1',
          label: '兩條路徑的重力功與摩擦功對照',
          question: '一個 4.0 kg 的包裹從離地 2.0 m 的高台滑降至地面，路徑 A 為長度 5.0 m 的短斜坡、路徑 B 為長度 8.0 m 的緩斜坡。假設兩斜坡所受平均動摩擦力皆為 6.0 N（g = 9.80 m/s²），分別計算兩條路徑的重力功與摩擦功。',
          solution: [
            '提示：重力只看高度差 2.0 m；動摩擦力沿整個路徑都與位移反向。',
            '步驟 1：兩條路徑的重力功完全相同：W_g = 4.0 × 9.80 × (2.0 − 0) = +78.4 J。',
            '步驟 2：路徑 A 摩擦功：W_fA = −6.0 × 5.0 = −30.0 J；總功 = +48.4 J。',
            '步驟 3：路徑 B 摩擦功：W_fB = −6.0 × 8.0 = −48.0 J；總功 = +30.4 J。',
            '結論：保守力（重力）與路徑無關；非保守力（摩擦）走得越遠耗能越多。'
          ]
        }
      ]
    },
    {
      slug: 'c6-mechanical-energy-conservation',
      badge: '6-6',
      groupId: 'g2-pe-conservation',
      titleZh: '力學能守恆與非保守力修正',
      titleEn: 'Mechanical Energy Conservation & Nonconservative Work',
      summaryZh: '透過雲霄飛車與煙火火箭動態能量條圖，掌握 E_f = E₀ 與 W_nc = E_f − E₀。',
      estimatedMinutes: 8,
      learnSectionId: 'ch06-c6-learn',
      practiceSectionId: 'ch06-c6-practice',
      flashcards: [
        {
          id: 'ch06-c6-fc1',
          termZh: '總力學能',
          termEn: 'Total Mechanical Energy (E)',
          definition: '系統動能與位能的總和：E = KE + PE。當非保守力總功 W_nc = 0 時，E 在整個運動過程中維持不變。',
          example: '理想無摩擦的雲霄飛車下降時，減少的重力位能全部轉為增加的動能。'
        },
        {
          id: 'ch06-c6-fc2',
          termZh: '廣義功能關係（含非保守力）',
          termEn: 'Work–Energy Theorem with Nonconservative Forces',
          definition: 'W_nc = (KE_f − KE₀) + (PE_f − PE₀) = E_f − E₀。阻力做負功會降低 E；推進力做正功會增加 E。',
          example: '實際雲霄飛車受空氣阻力影響，抵達谷底時的總力學能比頂端少去 |W_nc|。'
        }
      ],
      quizQuestions: [
        {
          id: 'ch06-c6-q1',
          question: '雲霄飛車在頂端以 6.0 m/s 經過，垂直俯衝 127 m 後抵達谷底（忽略摩擦阻力，g = 9.80 m/s²），谷底速率最接近多少？',
          options: [
            { id: 'a', text: '35.4 m/s' },
            { id: 'b', text: '45.0 m/s' },
            { id: 'c', text: '50.3 m/s' },
            { id: 'd', text: '61.2 m/s' }
          ],
          correctId: 'c',
          explanation: '由 ½mv_f² = ½mv₀² + mgΔh，消去質量得 v_f = √(6.0² + 2×9.80×127) = √2525.2 ≈ 50.3 m/s。'
        },
        {
          id: 'ch06-c6-q2',
          question: '承上題，若一位質量 55.0 kg 的乘客在真實谷底測得速率只有 45.0 m/s，非保守力（空氣阻力與軌道摩擦）總共做了多少功？',
          options: [
            { id: 'a', text: '−1.38 × 10⁴ J' },
            { id: 'b', text: '−6.90 × 10³ J' },
            { id: 'c', text: '+1.38 × 10⁴ J' },
            { id: 'd', text: '0 J' }
          ],
          correctId: 'a',
          explanation: 'W_nc = E_f − E₀ = ½(55)(45² − 6²) − 55(9.80)(127) ≈ 54698 − 68453 ≈ −1.38×10⁴ J。'
        },
        {
          id: 'ch06-c6-q3',
          question: '兩顆材質相同但質量為 1 kg 與 4 kg 的球，同時從同一個光滑彎曲滑道頂端靜止滑下，誰會以較快的速度抵達底部？',
          options: [
            { id: 'a', text: '4 kg 的球，因為重力比較大' },
            { id: 'b', text: '1 kg 的球，因為慣性比較小' },
            { id: 'c', text: '兩顆球抵達底部的速率完全相同' },
            { id: 'd', text: '無法判斷，需視軌道曲線而定' }
          ],
          correctId: 'c',
          explanation: '無摩擦時 mgh = ½mv²，質量 m 左右兩邊消去，末速僅由垂直高度差決定（v = √2gh）。'
        }
      ],
      problems: [
        {
          id: 'ch06-c6-p1',
          label: '煙火火箭升空：非保守力做正功',
          question: '一枚質量 0.20 kg 的煙火火箭從地面靜止點燃升空，推進器在上升 29 m 的過程中提供 W_nc = +425 J 的推進功（已扣除空氣阻力）。求火箭在高度 29 m 處的速率（g = 9.80 m/s²）。',
          solution: [
            '提示：使用 W_nc = (KE_f − KE₀) + (PE_f − PE₀)，注意起點 KE₀ = 0 且 PE₀ = 0。',
            '步驟 1：終點重力位能 PE_f = 0.20 × 9.80 × 29 ≈ 56.8 J。',
            '步驟 2：KE_f = W_nc − PE_f = 425 − 56.8 = 368.2 J。',
            '步驟 3：v_f = √(2 × 368.2 / 0.20) = √3682 ≈ 60.7 m/s（約 61 m/s）。'
          ]
        }
      ]
    },
    {
      slug: 'c7-power-and-energy-conservation',
      badge: '6-7',
      groupId: 'g3-power-total-energy',
      titleZh: '功率與廣義能量守恆',
      titleEn: 'Power & General Conservation of Energy',
      summaryZh: '用 P = W/t = Fv 比較能量轉換速率，並連結熱能、化學能與質能等價概念。',
      estimatedMinutes: 7,
      learnSectionId: 'ch06-c7-learn',
      practiceSectionId: 'ch06-c7-practice',
      flashcards: [
        {
          id: 'ch06-c7-fc1',
          termZh: '平均功率',
          termEn: 'Average Power (P)',
          definition: '單位時間內所做的功或轉換的能量：P = W/t = ΔE/t；定力與位移同向時亦可寫成 P = Fv。SI 單位為瓦特（W = J/s）。',
          example: '1 馬力（hp）≈ 745.7 W。兩台做相同功的引擎，時間減半者功率加倍。'
        },
        {
          id: 'ch06-c7-fc2',
          termZh: '廣義能量守恆與質能等價',
          termEn: 'Conservation of Energy & E₀ = mc²',
          definition: '能量既不能無中生有，也不會憑空消滅，只會從一種形式轉為另一種形式（動能、位能、熱能、化學能、電能或靜止質量能量 E₀ = mc²）。',
          example: '汽車引擎燃燒汽油時，只有部分化學能成為動能，其餘主要轉為廢熱。'
        }
      ],
      quizQuestions: [
        {
          id: 'ch06-c7-q1',
          question: '兩台重量相同的汽車都從靜止加速到 100 km/h，跑車只需要 4 秒，一般轎車需要 8 秒。比較兩者在這段加速過程中的平均輸出功率：',
          options: [
            { id: 'a', text: '兩者做的總功相同，跑車平均功率是一般轎車的 2 倍' },
            { id: 'b', text: '跑車做的總功是 2 倍，平均功率是 4 倍' },
            { id: 'c', text: '兩者時間不同，但平均功率相同' },
            { id: 'd', text: '一般轎車功率較高，因為持續時間較長' }
          ],
          correctId: 'a',
          explanation: '質量與末速相同代表 ΔKE = W 相同；功率 P = W/t 與時間成反比，因此時間減半時功率變為 2 倍。'
        },
        {
          id: 'ch06-c7-q2',
          question: '一台電動捲揚機以 500 N 的定力將重物等速鉛直吊起，速率為 2.0 m/s。它對重物的輸出功率是多少（1 hp ≈ 745.7 W）？',
          options: [
            { id: 'a', text: '250 W（約 0.34 hp）' },
            { id: 'b', text: '500 W（約 0.67 hp）' },
            { id: 'c', text: '1000 W（約 1.34 hp）' },
            { id: 'd', text: '2000 W（約 2.68 hp）' }
          ],
          correctId: 'c',
          explanation: 'P = Fv = 500 × 2.0 = 1000 W ≈ 1000 / 745.7 ≈ 1.34 hp。'
        },
        {
          id: 'ch06-c7-q3',
          question: '一個質量 65 kg 的登山者吃下約 1.0 × 10⁶ J（約 250 大卡）的能量棒，若只有 50% 能有效轉換為爬升重力位能（g = 9.80 m/s²），約可爬升多少高度？',
          options: [
            { id: 'a', text: '約 390 m' },
            { id: 'b', text: '約 785 m' },
            { id: 'c', text: '約 1570 m' },
            { id: 'd', text: '約 3140 m' }
          ],
          correctId: 'b',
          explanation: '有效位能 = 0.50 × 1.0×10⁶ = 5.0×10⁵ J；Δh = 5.0×10⁵ / (65 × 9.80) ≈ 785 m。'
        }
      ],
      problems: [
        {
          id: 'ch06-c7-p1',
          label: '慢跑消耗相當於幾顆燈泡？',
          question: '人體以 15 km/h 慢跑時，總代謝功率約為 1150 W。假設一顆舊式白熾燈泡功率為 75 W，且慢跑持續了 20 分鐘，請問總消耗能量相當於多少焦耳？約等於同時點亮幾顆 75 W 燈泡？',
          solution: [
            '提示：將時間換算成秒後使用 ΔE = P × t，並以功率比估算燈泡數量。',
            '步驟 1：時間 t = 20 min × 60 s/min = 1200 s。',
            '步驟 2：總代謝能量 ΔE = 1150 W × 1200 s = 1.38 × 10⁶ J（約 330 大卡）。',
            '步驟 3：等效燈泡數 = 1150 / 75 ≈ 15.3 顆燈泡。'
          ]
        }
      ]
    }
  ],
  reviewSectionId: 'ch06-review',
  reviewQuizQuestions: [
    {
      id: 'ch06-rev-q1',
      question: '定力 F 與物體位移 s 夾角為 θ，下列哪個角度會使 F 對物體做最大的負功？',
      options: [
        { id: 'a', text: '0°' },
        { id: 'b', text: '90°' },
        { id: 'c', text: '135°' },
        { id: 'd', text: '180°' }
      ],
      correctId: 'd',
      explanation: 'cos 180° = −1，得到最大負功 W = −Fs。'
    },
    {
      id: 'ch06-rev-q2',
      question: '對一個正在運動的質點而言，若其所受的「淨外力總功」為零，則下列敘述何者必定正確？',
      options: [
        { id: 'a', text: '物體一定靜止不動' },
        { id: 'b', text: '物體的速率維持不變' },
        { id: 'c', text: '物體的加速度方向必為零且不能轉彎' },
        { id: 'd', text: '物體不受任何外力' }
      ],
      correctId: 'b',
      explanation: '由功—能定理 W_net = ΔKE = 0 可知速率不變；等速圓周運動即是 W_net = 0 但持續轉彎的例子。'
    },
    {
      id: 'ch06-rev-q3',
      question: '一輛質量 1000 kg 的汽車煞車減速，車速從 20 m/s 降到 10 m/s，這段過程中淨外力對汽車所做的功是多少？',
      options: [
        { id: 'a', text: '−5.0 × 10⁴ J' },
        { id: 'b', text: '−1.0 × 10⁵ J' },
        { id: 'c', text: '−1.5 × 10⁵ J' },
        { id: 'd', text: '−2.0 × 10⁵ J' }
      ],
      correctId: 'c',
      explanation: 'W_net = ½m(v_f² − v₀²) = ½(1000)(100 − 400) = −1.5×10⁵ J。'
    },
    {
      id: 'ch06-rev-q4',
      question: '在變力 F(s)–s 圖形中，若 F 從 s = 0 到 s = 4 m 由 0 N 線性增加到 30 N，接著從 4 m 到 6 m 維持 30 N 不變，總共做了多少功？',
      options: [
        { id: 'a', text: '60 J' },
        { id: 'b', text: '90 J' },
        { id: 'c', text: '120 J' },
        { id: 'd', text: '180 J' }
      ],
      correctId: 'c',
      explanation: '三角形面積 ½(4)(30) = 60 J，加上矩形面積 (2)(30) = 60 J，總面積 = 120 J。'
    },
    {
      id: 'ch06-rev-q5',
      question: '關於重力位能 PE = mgh 的敘述，下列何者「錯誤」？',
      options: [
        { id: 'a', text: '重力位能是「物體與地球」所組成的系統屬性' },
        { id: 'b', text: '選擇不同零位面會改變 ΔPE 的大小' },
        { id: 'c', text: '若物體低於零位面，PE 可以是負值' },
        { id: 'd', text: '重力位能的 SI 單位與動能、功相同，皆為焦耳（J）' }
      ],
      correctId: 'b',
      explanation: '改變零位面只會讓 PE_0 與 PE_f 同時位移相同常數，兩者的差值 ΔPE 完全不變。'
    },
    {
      id: 'ch06-rev-q6',
      question: '以下哪一項特徵可以用來嚴格判別某一個力是否為「保守力」？',
      options: [
        { id: 'a', text: '這個力的大小必須永遠維持不變' },
        { id: 'b', text: '這個力對物體永遠只做正功' },
        { id: 'c', text: '物體沿任意閉合路徑走一圈回到起點時，該力所做的總功為零' },
        { id: 'd', text: '這個力一定不能與其他力同時存在' }
      ],
      correctId: 'c',
      explanation: '沿任意閉合路徑總功為零，等價於兩點間做功與路徑無關，正是保守力的核心定義。'
    },
    {
      id: 'ch06-rev-q7',
      question: '一個小球從離地高 H 處靜止自由落下（忽略空氣阻力）。當它落到哪一個高度時，它的動能剛好等於重力位能？',
      options: [
        { id: 'a', text: '0.25 H' },
        { id: 'b', text: '0.50 H' },
        { id: 'c', text: '0.71 H' },
        { id: 'd', text: '0.75 H' }
      ],
      correctId: 'b',
      explanation: '總能量 E = mgH；當 KE = PE 時，各占總能量的一半，故 mgh = ½mgH ⇒ h = 0.50 H。'
    },
    {
      id: 'ch06-rev-q8',
      question: '若將一個箱子沿水平面拖行時，阻力（非保守力）做了 −120 J 的功，而箱子高度不變。這代表箱子的動能變化 ΔKE 為多少？',
      options: [
        { id: 'a', text: '0 J' },
        { id: 'b', text: '−120 J' },
        { id: 'c', text: '+120 J' },
        { id: 'd', text: '−240 J' }
      ],
      correctId: 'b',
      explanation: '高度不變故 ΔPE = 0；由 W_nc = ΔKE + ΔPE 得 ΔKE = W_nc = −120 J。'
    },
    {
      id: 'ch06-rev-q9',
      question: '一台馬達在 5.0 秒內穩定將物體做了 1.5 × 10⁴ J 的功，它的平均輸出功率最接近多少？',
      options: [
        { id: 'a', text: '750 W（約 1 hp）' },
        { id: 'b', text: '1500 W（約 2 hp）' },
        { id: 'c', text: '3000 W（約 4 hp）' },
        { id: 'd', text: '7.5 × 10⁴ W（約 100 hp）' }
      ],
      correctId: 'c',
      explanation: 'P = W/t = 15000 / 5.0 = 3000 W ≈ 3000 / 745.7 ≈ 4.02 hp。'
    },
    {
      id: 'ch06-rev-q10',
      question: '在包含熱能、化學能與質能轉換的廣義物理觀點下，下列哪一個敘述最符合「能量守恆定律」？',
      options: [
        { id: 'a', text: '只要有摩擦力，宇宙總能量就會逐漸減少' },
        { id: 'b', text: '能量無法創造或消滅，只能從一種形式轉換成另一種形式' },
        { id: 'c', text: '動能與重力位能之和在所有情況下永遠保持不變' },
        { id: 'd', text: '功的單位是瓦特，能量單位是焦耳' }
      ],
      correctId: 'b',
      explanation: '摩擦力只是將機械能轉為熱能，力學能雖減少但宇宙總能量始終守恆。'
    }
  ]
}
