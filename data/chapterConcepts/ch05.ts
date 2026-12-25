import type { ChapterConceptMap } from './types'

export const CH05_CONCEPT_MAP: ChapterConceptMap = {
  chapterNumber: 5,
  chapterKey: 'ch05',
  partLabel: 'Part I · 力學與運動定律 (Mechanics) · Chapter 5',
  titleZh: '等速圓周運動動力學',
  subtitleEn: 'Dynamics of Uniform Circular Motion',
  introStory:
    '從高速過彎的賽車、繞地球運轉的 GPS 與同步衛星，到雲霄飛車與特技機車的 360° 垂直大迴環，只要物體沿著圓弧前進，即使「速率」完全不變，方向卻無時無刻都在改變！本章帶你揭開向心加速度與向心力的真正來源，理解傾斜彎道、視失重與旋轉太空站人造重力的設計原理。',
  groups: [
    {
      id: 'g1-circular-kinematics',
      labelZh: '等速圓周運動與向心本質',
      labelEn: 'Uniform Circular Motion & Centripetal Force',
      descriptionZh: '連結週期與線速率 v = 2πr/T，掌握指向圓心的向心加速度 a_c = v²/r 與向心力來源。',
      color: 'indigo'
    },
    {
      id: 'g2-curves-and-orbits',
      labelZh: '傾斜彎道與人造衛星軌道',
      labelEn: 'Banked Curves & Satellite Orbits',
      descriptionZh: '分析賽道傾角設計 tanθ = v²/(rg)，以及萬有引力如何維持衛星圓形軌道與地球同步。',
      color: 'amber'
    },
    {
      id: 'g3-weightlessness-vertical',
      labelZh: '視失重、人造重力與鉛直圓',
      labelEn: 'Weightlessness, Artificial Gravity & Vertical Loops',
      descriptionZh: '破解太空人「零重力」迷思、計算太空站旋轉人造重力，並求出垂直迴環最高點最小安全速率。',
      color: 'emerald'
    }
  ],
  concepts: [
    {
      slug: 'c1-uniform-circular-period',
      badge: '5-1',
      groupId: 'g1-circular-kinematics',
      titleZh: '等速圓周運動與週期速率關係',
      titleEn: 'Uniform Circular Motion & Period',
      summaryZh: '調整半徑 r 與轉速 RPM（週期 T），感受外圈線速度 v = 2πr/T 如何隨半徑線性放大。',
      estimatedMinutes: 6,
      learnSectionId: 'ch05-c1-learn',
      practiceSectionId: 'ch05-c1-practice',
      flashcards: [
        {
          id: 'c1-fc1',
          termZh: '等速圓周運動',
          termEn: 'Uniform Circular Motion',
          definition: '物體沿半徑固定 r 的圓形軌道以「固定速率」運動；速度大小不變，但方向每秒都在改變。',
          example: '旋轉中的模型飛機與穩定運轉的摩天輪座艙。'
        },
        {
          id: 'c1-fc2',
          termZh: '週期與速率公式',
          termEn: 'Period & Speed (v = 2πr / T)',
          definition: '週期 T 為繞完一整圈（周長 2πr）所需的時間（秒），線速率 v = 2πr / T。',
          example: '半徑 0.29 m 的輪胎每分鐘轉 830 圈（T ≈ 0.072 s），胎面邊緣速率約 25 m/s！'
        }
      ],
      quizQuestions: [
        {
          id: 'c1-q1',
          question: '一輛車沿圓形賽道以「固定速率」繞圈行駛。關於它的速度與加速度，下列何者正確？',
          options: [
            { id: 'a', text: '速度恆定，加速度為零' },
            { id: 'b', text: '速率恆定，但速度方向不斷改變，因此有加速度' },
            { id: 'c', text: '速率與速度都恆定，所以處於力學平衡' },
            { id: 'd', text: '只有在加速出彎時才有加速度' }
          ],
          correctId: 'b',
          explanation: '速度是向量，只要方向改變就代表速度改變，必定存在加速度（向心加速度）。'
        },
        {
          id: 'c1-q2',
          question: '若旋轉木馬維持固定週期 T，坐在「外圈（半徑 2r）」的乘客線速率是「內圈（半徑 r）」的幾倍？',
          options: [
            { id: 'a', text: '1/2 倍' },
            { id: 'b', text: '1 倍（相同）' },
            { id: 'c', text: '2 倍' },
            { id: 'd', text: '4 倍' }
          ],
          correctId: 'c',
          explanation: '由 v = 2πr / T，週期 T 相同時，線速率與半徑 r 成正比，故外圈速率是內圈的 2 倍。'
        },
        {
          id: 'c1-q3',
          question: '某轉盤轉速為 60 rpm（每分鐘 60 圈），它的旋轉週期 T 是多少秒？',
          options: [
            { id: 'a', text: '0.5 s' },
            { id: 'b', text: '1.0 s' },
            { id: 'c', text: '60 s' },
            { id: 'd', text: '3600 s' }
          ],
          correctId: 'b',
          explanation: '每分鐘 60 圈等於每秒 1 圈，因此繞一圈的週期 T = 60 / 60 = 1.0 s。'
        }
      ],
      problems: [
        {
          id: 'c1-p1',
          label: '例題 5-1｜輪胎平衡機的胎緣線速率（基礎）',
          question: '汽車輪胎半徑 r = 0.29 m，在平衡機上以 830 rpm（轉/分鐘）旋轉。求輪胎最外緣的線速率（m/s）。',
          solution: [
            '先求週期 T：T = 60 s / 830 ≈ 0.0723 s。',
            '代入 v = 2πr / T = 2π(0.29) / 0.0723 ≈ 25.2 m/s。'
          ]
        }
      ]
    },
    {
      slug: 'c2-centripetal-acceleration',
      badge: '5-2',
      groupId: 'g1-circular-kinematics',
      titleZh: '向心加速度與切線飛出直覺',
      titleEn: 'Centripetal Acceleration',
      summaryZh: '按下「剪斷牽線」親眼確認物體沿切線直線飛出，並比較急彎與緩彎的 a_c = v²/r。',
      estimatedMinutes: 7,
      learnSectionId: 'ch05-c2-learn',
      practiceSectionId: 'ch05-c2-practice',
      flashcards: [
        {
          id: 'c2-fc1',
          termZh: '向心加速度',
          termEn: 'Centripetal Acceleration (a_c)',
          definition: '維持等速圓周運動所需的加速度，大小為 a_c = v² / r，方向永遠指向圓心並隨物體位置不斷改變。',
          example: '同速率過彎時，半徑越小的急彎會產生越強烈的向心加速度。'
        },
        {
          id: 'c2-fc2',
          termZh: '切線飛出效應',
          termEn: 'Tangent Release Motion',
          definition: '一旦向心力突然消失（例如繩子斷裂），物體不會沿圓弧繼續轉彎，也不會往外飛，而是依慣性沿該點「切線方向」直線飛出。',
          example: '鏈球選手在目標方向的切線位置放手，鏈球才會筆直飛進目標區。'
        }
      ],
      quizQuestions: [
        {
          id: 'c2-q1',
          question: '用繩子拉著模型飛機在水平面做等速圓周飛行。如果繩子在瞬間突然斷裂，飛機會怎麼運動（忽略空氣阻力）？',
          options: [
            { id: 'a', text: '繼續沿原圓弧飛行' },
            { id: 'b', text: '沿斷裂點的半徑方向筆直往外飛' },
            { id: 'c', text: '沿斷裂點的切線方向筆直飛出' },
            { id: 'd', text: '立刻停在原地掉落' }
          ],
          correctId: 'c',
          explanation: '依牛頓第一定律，向心力消失後淨外力為零，飛機必維持斷裂瞬間的速度方向，即沿切線直線前進。'
        },
        {
          id: 'c2-q2',
          question: '兩輛車以相同速率 v 分別通過急彎 A（半徑 r）與緩彎 B（半徑 2r）。兩者的向心加速度大小關係為何？',
          options: [
            { id: 'a', text: 'A 是 B 的 2 倍' },
            { id: 'b', text: 'A 是 B 的 4 倍' },
            { id: 'c', text: '兩者相同' },
            { id: 'd', text: 'B 是 A 的 2 倍' }
          ],
          correctId: 'a',
          explanation: 'a_c = v² / r，速率相同時 a_c 與半徑 r 成反比，因此急彎 A 的向心加速度是緩彎 B 的 2 倍。'
        },
        {
          id: 'c2-q3',
          question: '分別站在地球「赤道」與「北極點」的兩個人，誰的向心加速度較大（僅考慮地球自轉）？',
          options: [
            { id: 'a', text: '北極點的人' },
            { id: 'b', text: '赤道上的人' },
            { id: 'c', text: '兩者相同' },
            { id: 'd', text: '兩者皆為零' }
          ],
          correctId: 'b',
          explanation: '赤道到地球自轉軸的距離最大，故線速率與向心加速度都最大；北極點位於自轉軸上，r = 0。'
        }
      ],
      problems: [
        {
          id: 'c2-p1',
          label: '例題 5-2｜奧運雪橇急彎與緩彎的 g 值比較（基礎）',
          question: '雙人雪橇以 34 m/s 通過兩個彎道，半徑分別為 33 m（緩彎）與 24 m（急彎）。求兩處的向心加速度大小，並換算為 g（9.80 m/s²）的倍數。',
          solution: [
            '緩彎（r = 33 m）：a_c = 34² / 33 ≈ 35.0 m/s² ≈ 3.6 g。',
            '急彎（r = 24 m）：a_c = 34² / 24 ≈ 48.2 m/s² ≈ 4.9 g。'
          ]
        }
      ]
    },
    {
      slug: 'c3-centripetal-force',
      badge: '5-3',
      groupId: 'g1-circular-kinematics',
      titleZh: '向心力來源與水平轉彎摩擦極限',
      titleEn: 'Centripetal Force & Unbanked Turns',
      summaryZh: '釐清向心力「不是新的一種力」，而是張力、摩擦力、正向力或重力的合力；測試結冰路面安全車速！',
      estimatedMinutes: 7,
      learnSectionId: 'ch05-c3-learn',
      practiceSectionId: 'ch05-c3-practice',
      flashcards: [
        {
          id: 'c3-fc1',
          termZh: '向心力',
          termEn: 'Centripetal Force (F_c)',
          definition: '維持圓周運動所需的「指向圓心的淨力」名稱：F_c = mv² / r。它並不是額外的新力，而是由繩張力、靜摩擦力、正向力或重力扮演。',
          example: '汽車在平地轉彎時，向心力完全由輪胎與路面之間的「靜摩擦力」提供。'
        },
        {
          id: 'c3-fc2',
          termZh: '水平彎道最大安全速率',
          termEn: 'Max Flat Turn Speed',
          definition: '由 μₛmg = mv²/r 可消去車重 m，得 v_max = √(μₛrg)。在相同輪胎條件下，小車與卡車的安全轉彎上限相同！',
          example: '半徑 51 m 的彎道在乾地（μₛ=0.95）可開約 22 m/s，結冰（μₛ=0.10）只剩 7.1 m/s。'
        }
      ],
      quizQuestions: [
        {
          id: 'c3-q1',
          question: '一輛車在平坦水平彎道上以等速轉彎不打滑。此時把車拉向圓心的「向心力」是由哪一種力提供的？',
          options: [
            { id: 'a', text: '引擎推力' },
            { id: 'b', text: '輪胎與路面間的靜摩擦力' },
            { id: 'c', text: '重力' },
            { id: 'd', text: '一種名為「離心力」的自然基本力' }
          ],
          correctId: 'b',
          explanation: '輪胎在徑向上沒有滑動，因此是由指向圓心的「靜摩擦力」充當向心力。'
        },
        {
          id: 'c3-q2',
          question: '一輛車在結冰的平坦圓彎上正好處於打滑邊緣。如果把車速「加倍」，不打滑所需的最小彎道半徑會變為原本的幾倍？',
          options: [
            { id: 'a', text: '2 倍' },
            { id: 'b', text: '4 倍' },
            { id: 'c', text: '√2 倍' },
            { id: 'd', text: '1/2 倍' }
          ],
          correctId: 'b',
          explanation: '由 v² = μₛrg 知 r = v² / (μₛg) ∝ v²。車速加倍，最小安全半徑必須放大 4 倍！'
        },
        {
          id: 'c3-q3',
          question: '兩輛車裝著相同材質輪胎，同時駛入結冰的水平圓彎。一輛是輕型小車，一輛是兩倍重的休旅車。誰比較不容易打滑？',
          options: [
            { id: 'a', text: '輕型小車比較安全' },
            { id: 'b', text: '較重的休旅車比較安全' },
            { id: 'c', text: '兩者的安全極限完全相同' },
            { id: 'd', text: '休旅車必然打滑' }
          ],
          correctId: 'c',
          explanation: 'v_max = √(μₛrg) 中質量 m 已經約分消掉，因此只要輪胎靜摩擦係數 μₛ 相同，安全車速與車重無關。'
        }
      ],
      problems: [
        {
          id: 'c3-p1',
          label: '例題 5-3｜乾地與結冰彎道的最大安全車速（基礎）',
          question: '水平圓彎半徑為 51 m。求在乾燥路面（μₛ = 0.95）與結冰路面（μₛ = 0.10）時，汽車不打滑的最大速率。',
          solution: [
            '令最大靜摩擦力提供向心力：μₛmg = mv²/r → v = √(μₛrg)。',
            '乾地：v = √(0.95 × 51 × 9.80) ≈ 21.8 m/s（約 78 km/h）。',
            '結冰：v = √(0.10 × 51 × 9.80) ≈ 7.1 m/s（約 25 km/h）。'
          ]
        }
      ]
    },
    {
      slug: 'c4-banked-curves',
      badge: '5-4',
      groupId: 'g2-curves-and-orbits',
      titleZh: '傾斜彎道與飛機傾斜轉彎',
      titleEn: 'Banked Curves',
      summaryZh: '傾斜路面讓正向力水平分量 F_N sinθ 取代摩擦力，找出完全不需摩擦力的設計速率 tanθ = v²/(rg)。',
      estimatedMinutes: 7,
      learnSectionId: 'ch05-c4-learn',
      practiceSectionId: 'ch05-c4-practice',
      flashcards: [
        {
          id: 'c4-fc1',
          termZh: '傾斜彎道公式',
          termEn: 'Banked Curve Equation',
          definition: '無摩擦傾斜彎道中，F_N sinθ = mv²/r 且 F_N cosθ = mg，相除消去 m 與 F_N 得 tanθ = v² / (rg)。',
          example: 'Daytona 賽道傾角 31°、半徑 316 m，就算路面完全結冰也能以 43 m/s 過彎。'
        },
        {
          id: 'c4-fc2',
          termZh: '飛機傾斜轉彎',
          termEn: 'Banked Airplane Turn',
          definition: '飛機轉彎時會刻意壓低單側機翼傾斜角度 θ，讓垂直機翼的升力 L 產生水平向心分力 L sinθ。',
          example: '飛行速率越快或轉彎半徑越小，機翼必須傾斜更大的角度。'
        }
      ],
      quizQuestions: [
        {
          id: 'c4-q1',
          question: '高速公路的彎道會刻意設計成「外側高、內側低」的傾斜路面，最主要的物理目的是什麼？',
          options: [
            { id: 'a', text: '讓路面更容易排水' },
            { id: 'b', text: '利用正向力的水平分量協助提供向心力，降低對摩擦力的依賴' },
            { id: 'c', text: '增加車重以提高阻力' },
            { id: 'd', text: '讓小車與卡車使用不同車速' }
          ],
          correctId: 'b',
          explanation: '斜面正向力的水平分量 F_N sinθ 指向圓心，能分擔甚至完全取代輪胎靜摩擦力來提供向心力。'
        },
        {
          id: 'c4-q2',
          question: '在一個「完全無摩擦」的傾斜彎道上，某設計車速 v₀ 恰好讓車子不上下滑動。如果車速比 v₀「更快」，車子會怎麼滑？',
          options: [
            { id: 'a', text: '往彎道內側下方滑' },
            { id: 'b', text: '往彎道外側上方滑出' },
            { id: 'c', text: '繼續留在原軌道' },
            { id: 'd', text: '立刻停住' }
          ],
          correctId: 'b',
          explanation: '車速過快需要更大的向心力，但無摩擦斜面的 F_N sinθ 不足以把它拉回圓心，車子會朝外側上方滑離。'
        },
        {
          id: 'c4-q3',
          question: '根據 tanθ = v² / (rg)，若彎道半徑固定、但想讓汽車不靠摩擦力的設計安全速率變大，傾斜角 θ 應該如何調整？',
          options: [
            { id: 'a', text: '變小' },
            { id: 'b', text: '變大（更陡峭）' },
            { id: 'c', text: '維持不變' },
            { id: 'd', text: '改為負角度' }
          ],
          correctId: 'b',
          explanation: '速率 v 越大，需要的 tanθ = v²/(rg) 越大，因此路面必須做得更陡峭。'
        }
      ],
      problems: [
        {
          id: 'c4-p1',
          label: '例題 5-4｜Daytona 傾斜賽道的無摩擦設計速率（基礎）',
          question: 'Daytona 賽道的彎道最大半徑 r = 316 m，傾角 θ = 31°。假設路面完全無摩擦，求賽車剛好不滑動所需的速率。',
          solution: [
            '由 tanθ = v² / (rg) 得 v = √(rg tanθ)。',
            'v = √(316 × 9.80 × tan 31°) ≈ √1861 ≈ 43.1 m/s（約 155 km/h）。'
          ]
        }
      ]
    },
    {
      slug: 'c5-circular-orbits',
      badge: '5-5',
      groupId: 'g2-curves-and-orbits',
      titleZh: '人造衛星軌道、克卜勒第三定律與同步衛星',
      titleEn: 'Satellites in Circular Orbits',
      summaryZh: '調整衛星高度，比較低軌太空望遠鏡與地球同步衛星的速率 v = √(GM/r) 與週期 T。',
      estimatedMinutes: 8,
      learnSectionId: 'ch05-c5-learn',
      practiceSectionId: 'ch05-c5-practice',
      flashcards: [
        {
          id: 'c5-fc1',
          termZh: '圓軌道衛星速率',
          termEn: 'Orbital Speed (v = √(GM/r))',
          definition: '萬有引力提供向心力：GmM/r² = mv²/r，得 v = √(GM/r)。與衛星質量 m 無關，軌道越低反而飛得越快！',
          example: '哈伯望遠鏡離地 598 km（r ≈ 6.98×10⁶ m），軌道速率高達 7.56 km/s。'
        },
        {
          id: 'c5-fc2',
          termZh: '同步衛星與克卜勒第三定律',
          termEn: 'Synchronous Satellite & T ∝ r^(3/2)',
          definition: '繞行週期 T = 2πr^(3/2) / √(GM)。同步衛星置於赤道上方約 35,900 km，週期恰為一天，從地面看宛如靜止懸在空中。',
          example: '衛星電視小耳朵只需固定朝向同步衛星所在方位即可穩定收訊。'
        }
      ],
      quizQuestions: [
        {
          id: 'c5-q1',
          question: '兩顆人造衛星繞著地球做圓形軌道飛行：A 在低軌（半徑 r），B 在高軌（半徑 2r）。誰的軌道速率比較快？',
          options: [
            { id: 'a', text: '低軌衛星 A 較快' },
            { id: 'b', text: '高軌衛星 B 較快' },
            { id: 'c', text: '兩者相同' },
            { id: 'd', text: '取決於衛星質量' }
          ],
          correctId: 'a',
          explanation: 'v = √(GM_E / r)，半徑越小引力越強、所需速率越大，因此低軌衛星 A 飛得比較快！'
        },
        {
          id: 'c5-q2',
          question: '承上題：如果兩顆衛星質量完全相同，B（半徑 2r）受到的向心力是 A（半徑 r）的幾分之幾？',
          options: [
            { id: 'a', text: '1/2' },
            { id: 'b', text: '1/4' },
            { id: 'c', text: '2 倍' },
            { id: 'd', text: '相同' }
          ],
          correctId: 'b',
          explanation: '衛星向心力就是萬有引力 F = GmM_E / r²，半徑加倍使引力與向心力縮小為 1/4。'
        },
        {
          id: 'c5-q3',
          question: '如果一顆同步衛星的質量增加為原本的 2 倍，想要維持「一天繞地球一圈」的同步軌道高度應該怎麼改？',
          options: [
            { id: 'a', text: '升高到原來的 2 倍' },
            { id: 'b', text: '降低到原來的一半' },
            { id: 'c', text: '完全不用改變高度' },
            { id: 'd', text: '必須離開赤道平面' }
          ],
          correctId: 'c',
          explanation: '週期公式 T = 2πr^(3/2) / √(GM_E) 完全不含衛星質量 m，所有同步衛星都在同一高度（離地約 35,900 km）！'
        }
      ],
      problems: [
        {
          id: 'c5-p1',
          label: '例題 5-5｜地球同步衛星的軌道高度（進階）',
          question: '同步衛星週期 T = 8.64 × 10⁴ s（1 天），G = 6.67 × 10⁻¹¹ N·m²/kg²，地球質量 M_E = 5.98 × 10²⁴ kg、半徑 R_E = 6.38 × 10⁶ m。求衛星離地高度 H。',
          solution: [
            '由 T = 2πr^(3/2)/√(GM_E) 解得 r = (T² G M_E / 4π²)^(1/3) ≈ 4.23 × 10⁷ m。',
            '離地高度 H = r − R_E = 4.23 × 10⁷ − 0.638 × 10⁷ ≈ 3.59 × 10⁷ m（約 35,900 km）。'
          ]
        }
      ]
    },
    {
      slug: 'c6-weightlessness-artificial-gravity',
      badge: '5-6',
      groupId: 'g3-weightlessness-vertical',
      titleZh: '視失重與旋轉太空站人造重力',
      titleEn: 'Apparent Weightlessness & Artificial Gravity',
      summaryZh: '體會「軌道太空人飄浮＝持續自由落體」，並設計旋轉太空站的半徑與轉速來模擬地球重力。',
      estimatedMinutes: 7,
      learnSectionId: 'ch05-c6-learn',
      practiceSectionId: 'ch05-c6-practice',
      flashcards: [
        {
          id: 'c6-fc1',
          termZh: '視失重',
          termEn: 'Apparent Weightlessness',
          definition: '軌道上的太空站與太空人同時以向心加速度 g_local 朝地心「自由落體」，彼此無法互相推壓，因此體重計讀數（視重）為 0 N。',
          example: '軌道上的太空人並非不受重力，而是與自由落體電梯中的乘客處於相同失重狀態。'
        },
        {
          id: 'c6-fc2',
          termZh: '旋轉太空站人造重力',
          termEn: 'Artificial Gravity (v = √(rg))',
          definition: '讓大型圓環太空站自轉，外壁地板對太空人腳底施以正向力提供向心力。令 v²/r = g 即可模擬地球 1g 的踩踏感。',
          example: '半徑 1700 m 的太空站只需讓外緣以約 130 m/s 旋轉，太空人就會感覺跟在地球上站立一樣重。'
        }
      ],
      quizQuestions: [
        {
          id: 'c6-q1',
          question: '軌道太空站裡的太空人之所以能飄浮在空中，真正的原因是什麼？',
          options: [
            { id: 'a', text: '那裡完全沒有地球重力' },
            { id: 'b', text: '太空人與太空站正以相同的加速度繞地球自由落體，視重為零' },
            { id: 'c', text: '太空站排斥地球重力' },
            { id: 'd', text: '因為太空裡沒有空氣浮力' }
          ],
          correctId: 'b',
          explanation: '在低軌高度地球重力依然超過地表的 80%，太空人飄浮是因為整座太空站都在持續朝地心墜落（圓周運動）。'
        },
        {
          id: 'c6-q2',
          question: '一個半徑為 r 的旋轉太空站，目前產生的向心加速度等於地球重力 g。若只改把太空站半徑加大為 4r（轉速 v 不變），人造重力會變成多少？',
          options: [
            { id: 'a', text: '4g' },
            { id: 'b', text: '2g' },
            { id: 'c', text: 'g/2' },
            { id: 'd', text: 'g/4' }
          ],
          correctId: 'd',
          explanation: 'a_c = v² / r，線速率 v 固定時，半徑放大 4 倍使人造重力縮小為 g/4。'
        },
        {
          id: 'c6-q3',
          question: '在旋轉太空站中，「人造重力」的腳底正向力是由什麼機制提供的？',
          options: [
            { id: 'a', text: '太空站中央黑洞的引力' },
            { id: 'b', text: '外壁地板推動腳底、指向轉軸圓心的向心力' },
            { id: 'c', text: '太空衣的磁力' },
            { id: 'd', text: '空氣壓力' }
          ],
          correctId: 'b',
          explanation: '太空人腳踩旋轉外壁，外壁持續推著他做圓周運動（指向轉軸），提供如同地面托住體重的正向力感覺。'
        }
      ],
      problems: [
        {
          id: 'c6-p1',
          label: '例題 5-6｜旋轉太空站模擬地球 1g 的速率（基礎）',
          question: '未來大型圓環太空站半徑 r = 1700 m。外壁應以多大的線速率旋轉，才能讓內部太空人腳底承受等於地球重力的正向力（g = 9.80 m/s²）？',
          solution: [
            '令正向力等於地球重量：F_c = mv²/r = mg → v = √(rg)。',
            'v = √(1700 × 9.80) = √16,660 ≈ 129 m/s（約 0.72 rpm，相當緩慢舒適）。'
          ]
        }
      ]
    },
    {
      slug: 'c7-vertical-circular-motion',
      badge: '5-7',
      groupId: 'g3-weightlessness-vertical',
      titleZh: '鉛直圓周運動與最高點最小速率',
      titleEn: 'Vertical Circular Motion',
      summaryZh: '追蹤特技機車在底部、側面、頂端四個位置的 mg 與 F_N 疊加，找出不脫軌臨界速度 v_min = √(rg)。',
      estimatedMinutes: 8,
      learnSectionId: 'ch05-c7-learn',
      practiceSectionId: 'ch05-c7-practice',
      flashcards: [
        {
          id: 'c7-fc1',
          termZh: '鉛直圓頂端與底部正向力',
          termEn: 'Normal Force in Vertical Loop',
          definition: '最低點：F_N − mg = mv²/r（反向對抗，F_N 最大）；最高點：F_N + mg = mv²/r（同向合力，F_N 最小）。',
          example: '雲霄飛車通過最低點時覺得身體最沉重，通過最高點時感覺最輕甚至快飄起來。'
        },
        {
          id: 'c7-fc2',
          termZh: '最高點最小安全速率',
          termEn: 'Minimum Speed at Top (v_min = √(rg))',
          definition: '在垂直圓環最高點令 F_N = 0（剛好只剩重力提供全部向心力），得臨界最小速率 v_min = √(rg)。低於此速將脫軌掉落。',
          example: '半徑 20 m 的迴環在頂點至少需要 √(20×9.8) = 14 m/s 才不會離開軌道。'
        }
      ],
      quizQuestions: [
        {
          id: 'c7-q1',
          question: '用繩子綁著石頭以「相同固定速率」分別在水平面與鉛直面甩成圓周運動。哪一種情況繩子「最容易斷」？',
          options: [
            { id: 'a', text: '水平圓周' },
            { id: 'b', text: '鉛直圓周的最高點' },
            { id: 'c', text: '鉛直圓周的最低點' },
            { id: 'd', text: '兩者完全一樣' }
          ],
          correctId: 'c',
          explanation: '在鉛直圓最低點，繩張力 T = mg + mv²/r 必須同時撐起重量與提供向心力，因此張力最大、最容易斷！'
        },
        {
          id: 'c7-q2',
          question: '極限滑雪者滑過凹陷谷底（圓弧半徑 r），假設向上為正。下列哪一條方程式正確描述谷底的受力關係？',
          options: [
            { id: 'a', text: 'F_N + mg = mv² / r' },
            { id: 'b', text: 'F_N − mg = mv² / r' },
            { id: 'c', text: 'F_N = mv² / r' },
            { id: 'd', text: '−mg = mv² / r' }
          ],
          correctId: 'b',
          explanation: '谷底圓心在正上方，向上為正向力 F_N、向下為重量 mg，因此淨向心力為 F_N − mg = mv² / r。'
        },
        {
          id: 'c7-q3',
          question: '特技機車通過半徑 45.0 m 的圓弧坡頂時，最高可開多快而不致於騰空飛離路面？',
          options: [
            { id: 'a', text: '14.0 m/s' },
            { id: 'b', text: '21.0 m/s' },
            { id: 'c', text: '44.1 m/s' },
            { id: 'd', text: '9.8 m/s' }
          ],
          correctId: 'b',
          explanation: '坡頂不飛離臨界條件為 F_N = 0：mg = mv²/r → v = √(rg) = √(45.0 × 9.80) = 21.0 m/s。'
        }
      ],
      problems: [
        {
          id: 'c7-p1',
          label: '例題 5-7｜垂直迴環頂端的座位正向力（基礎）',
          question: '雲霄飛車乘客實重 770 N（質量 78.6 kg），進入半徑 21 m 的垂直迴環。若在倒立的最高點座位正向力為 350 N，求此時飛車速率。',
          solution: [
            '最高點時重量與正向力皆指向圓心：F_N + mg = mv² / r。',
            '350 + 770 = 1120 N = 78.6 × v² / 21。',
            '解得 v = √(1120 × 21 / 78.6) ≈ 17.3 m/s。'
          ]
        }
      ]
    }
  ],
  reviewSectionId: 'ch05-review',
  reviewQuizQuestions: [
    {
      id: 'rev-q1',
      question: '兩輛汽車以完全相同的固定速率 v 行駛：A 在直線道路上，B 正在通過圓形彎道。關於兩車的加速度，下列何者正確？',
      options: [
        { id: 'a', text: '兩者加速度皆為零（因速率不變）' },
        { id: 'b', text: 'A 在加速，B 沒有' },
        { id: 'c', text: 'A 沒有加速度，B 有向心加速度' },
        { id: 'd', text: '兩者都有加速度' }
      ],
      correctId: 'c',
      explanation: 'A 的速度大小與方向皆不變，a = 0；B 的速度方向持續改變，必具有指向圓心的向心加速度。'
    },
    {
      id: 'rev-q2',
      question: '兩顆相同石頭綁在繩子上在光滑桌面以相同速率甩成圓周運動，繩 1 長度是繩 2 的 2 倍（r₁ = 2r₂）。張力 T₁ 與 T₂ 關係為何？',
      options: [
        { id: 'a', text: 'T₁ = 2T₂' },
        { id: 'b', text: 'T₁ = 4T₂' },
        { id: 'c', text: 'T₁ = ½T₂' },
        { id: 'd', text: 'T₁ = ¼T₂' }
      ],
      correctId: 'c',
      explanation: 'T = mv²/r。質量 m 與速率 v 相同時，張力與半徑成反比，故 T₁ = ½T₂。'
    },
    {
      id: 'rev-q3',
      question: '汽車高速左轉時，座椅若非常光滑，乘客會覺得自己被「往右側車門甩出去」。從地面觀察者看來，真正發生了什麼？',
      options: [
        { id: 'a', text: '有一股神祕的離心力把乘客往右推' },
        { id: 'b', text: '乘客因慣性沿原本的切線方向直線前進，而車身卻向左轉彎迎上乘客' },
        { id: 'c', text: '車門產生磁力把乘客吸過去' },
        { id: 'd', text: '重力方向突然改成向右' }
      ],
      correctId: 'b',
      explanation: '在沒有足夠靜摩擦力提供向心力時，乘客依牛頓第一定律繼續沿切線直線前進，直到撞上向左轉彎的車門獲得正向力（向心力）。'
    },
    {
      id: 'rev-q4',
      question: '在水平圓彎道上，把一枚硬幣放在旋轉唱片機的邊緣，與放在靠近轉軸中心相比，哪裡需要「更大」的向心力才能不滑飛？',
      options: [
        { id: 'a', text: '靠近中心處' },
        { id: 'b', text: '唱片外緣（半徑較大處）' },
        { id: 'c', text: '兩處一樣大' },
        { id: 'd', text: '轉軸正中心需要最大向心力' }
      ],
      correctId: 'b',
      explanation: '同一張轉盤週期 T 相同，F_c = 4π²mr / T² ∝ r，因此外緣處需要最大的靜摩擦力來提供向心力。'
    },
    {
      id: 'rev-q5',
      question: '一輛雲霄飛車在凹陷谷底（半徑 20.0 m）行駛時，乘客感覺座椅推她的力量「恰好是體重的 2 倍」。飛車此時的速率是多少？',
      options: [
        { id: 'a', text: '9.8 m/s' },
        { id: 'b', text: '14.0 m/s' },
        { id: 'c', text: '19.8 m/s' },
        { id: 'd', text: '28.0 m/s' }
      ],
      correctId: 'b',
      explanation: 'F_N − mg = 2mg − mg = mg = mv²/r → v = √(rg) = √(20.0 × 9.80) = 14.0 m/s。'
    },
    {
      id: 'rev-q6',
      question: '兩顆完全相同的衛星，軌道半徑分別為 r 與 2r。如果較快（低軌）那顆的週期是 T，高軌那顆的週期是幾倍 T？',
      options: [
        { id: 'a', text: '2T' },
        { id: 'b', text: '2√2 T（約 2.83T）' },
        { id: 'c', text: '4T' },
        { id: 'd', text: '8T' }
      ],
      correctId: 'b',
      explanation: '由克卜勒第三定律 T ∝ r^(3/2)，半徑變 2 倍時週期變為 2^(3/2) = 2√2 ≈ 2.83 倍。'
    },
    {
      id: 'rev-q7',
      question: '時鐘的秒針與分針長度完全相同。秒針尖端的向心加速度是分針尖端的幾倍？',
      options: [
        { id: 'a', text: '60 倍' },
        { id: 'b', text: '120 倍' },
        { id: 'c', text: '3600 倍' },
        { id: 'd', text: '12 倍' }
      ],
      correctId: 'c',
      explanation: 'a_c = 4π²r / T² ∝ 1/T²。分針週期是秒針的 60 倍，因此秒針向心加速度是分針的 60² = 3600 倍！'
    },
    {
      id: 'rev-q8',
      question: '一輛汽車以「固定速率」在無摩擦傾斜彎道過彎，分別在地球與月球（重力只有 1/6）上過相同半徑 r 的彎。哪裡的向心力較大？',
      options: [
        { id: 'a', text: '地球較大' },
        { id: 'b', text: '月球較大' },
        { id: 'c', text: '兩者完全相同' },
        { id: 'd', text: '月球上無法轉彎' }
      ],
      correctId: 'c',
      explanation: '所需向心力 F_c = mv² / r 與重力 g 無關！只要質量、速率與半徑相同，兩處所需的向心力大小完全一致（只是月球上的傾角必須做得更陡）。'
    },
    {
      id: 'rev-q9',
      question: '一個物體若進行「等速圓周運動」，它是否處於力學平衡狀態？',
      options: [
        { id: 'a', text: '是，因為速率不變' },
        { id: 'b', text: '是，因為繞一圈回到原點' },
        { id: 'c', text: '否，因為它有指向圓心的向心加速度，淨外力不為零' },
        { id: 'd', text: '只有半徑夠小時才平衡' }
      ],
      correctId: 'c',
      explanation: '等速圓周運動的速度方向不斷改變，a_c ≠ 0，因此絕不處於平衡狀態。'
    },
    {
      id: 'rev-q10',
      question: '在等速圓周運動中，如果將物體質量加倍、半徑不變、速率也加倍，它所需的向心力會變為原本的幾倍？',
      options: [
        { id: 'a', text: '2 倍' },
        { id: 'b', text: '4 倍' },
        { id: 'c', text: '6 倍' },
        { id: 'd', text: '8 倍' }
      ],
      correctId: 'd',
      explanation: 'F_c = mv² / r。質量乘以 2、速率平方乘以 2² = 4，總共變成 2 × 4 = 8 倍！'
    }
  ]
}
