import type { ChapterConceptMap } from './types'

export const CH01_CONCEPT_MAP: ChapterConceptMap = {
  chapterNumber: 1,
  chapterKey: 'ch01',
  partLabel: 'Part I · 力學與運動定律 (Mechanics) · Chapter 1',
  titleZh: '緒論與數學概念',
  subtitleEn: 'Introduction and Mathematical Concepts',
  introStory:
    '從手機導航、醫學影像到太空探測器軌道，背後都建立在同一套精密的物理語言之上。開始探索運動、力與電磁現象之前，我們先備齊四項核心工具：統一的 SI 單位與換算技巧、檢查公式的因次分析、直角三角形的三角函數，以及描述方向不可或缺的向量運算。',
  groups: [
    {
      id: 'g1-units-dimensions',
      labelZh: '物理量、單位與因次分析',
      labelEn: 'Units & Dimensional Analysis',
      descriptionZh: '建立全球統一的量測標準、十進位前綴、因子消去換算與公式物理體檢表。',
      color: 'indigo'
    },
    {
      id: 'g2-trig-vectors',
      labelZh: '三角函數與向量幾何',
      labelEn: 'Trigonometry & Vector Geometry',
      descriptionZh: '運用邊角比例與畢氏定理，並清楚區分「只有大小」的純量與「含方向」的向量。',
      color: 'amber'
    },
    {
      id: 'g3-vector-operations',
      labelZh: '向量運算與分量合成',
      labelEn: 'Vector Operations & Components',
      descriptionZh: '從頭尾相接幾何作圖進階到正交分解、座標軸旋轉與多向量分量合成法。',
      color: 'emerald'
    }
  ],
  concepts: [
    {
      slug: 'c1-units-and-prefixes',
      badge: '1-1',
      groupId: 'g1-units-dimensions',
      titleZh: '物理的本質、SI 單位制與十進位前綴',
      titleEn: 'Units, Systems & Metric Prefixes',
      summaryZh: '認識 SI、CGS 與 BE 三大單位制，並用 10 的冪次前綴橫跨從質子到行星軌道的尺度。',
      estimatedMinutes: 7,
      learnSectionId: 'ch01-c1-learn',
      practiceSectionId: 'ch01-c1-practice',
      flashcards: [
        {
          id: 'c1-fc1',
          termZh: '國際單位制（SI 基本單位）',
          termEn: 'SI Base Units',
          definition: '國際公認的物理量測標準系統，力學中最核心的三個基本單位為長度公尺（m）、質量公斤（kg）與時間秒（s）。',
          example: '現代以真空中光速 299,792,458 m/s 定義 1 m，並以銫-133 原子鐘振盪定義 1 s。'
        },
        {
          id: 'c1-fc2',
          termZh: '衍生單位',
          termEn: 'Derived Units',
          definition: '由基本單位依物理定律組合而成的單位，用來表達速度、加速度、力與能量等複合量。',
          example: '力的單位牛頓（N）即為 kg·m/s²；能量的單位焦耳（J）即為 kg·m²/s²。'
        },
        {
          id: 'c1-fc3',
          termZh: '十進位前綴',
          termEn: 'Metric Prefixes',
          definition: '代表 10 的整數次方倍率的縮寫符號，方便簡潔地書寫極大或極小的量測值。',
          example: '1 km = 10³ m、1 mm = 10⁻³ m、1 μm = 10⁻⁶ m、1 nm = 10⁻⁹ m。'
        }
      ],
      quizQuestions: [
        {
          id: 'c1-q1',
          question: '在國際單位制（SI）、CGS 制與英制工程制（BE）中，哪一個基本量的單位在三套系統裡完全相同？',
          options: [
            { id: 'a', text: '長度' },
            { id: 'b', text: '質量' },
            { id: 'c', text: '時間' },
            { id: 'd', text: '力' }
          ],
          correctId: 'c',
          explanation: '長度分別為 m、cm、ft；質量分別為 kg、g、sl（slug）；只有時間在三套單位制中皆使用秒（s）。'
        },
        {
          id: 'c1-q2',
          question: '現代科學對「1 公尺（m）」的標準定義是依據哪一個自然常數或現象？',
          options: [
            { id: 'a', text: '地球北極到赤道距離的千萬分之一' },
            { id: 'b', text: '光在真空中 1/299,792,458 秒內行進的距離' },
            { id: 'c', text: '鉑銥合金標準尺在 25°C 時的兩刻線距離' },
            { id: 'd', text: '地球自轉一週的八萬六千四百分之一' }
          ],
          correctId: 'b',
          explanation: '由於光速是精確的宇宙常數 c = 299,792,458 m/s，現代將公尺定義為光在真空中行進 1/299,792,458 秒的距離，既準確又可重現。'
        },
        {
          id: 'c1-q3',
          question: '若某晶圓製程的閘極寬度為 5 nm，換算成公尺應為多少？',
          options: [
            { id: 'a', text: '5 × 10⁻⁶ m' },
            { id: 'b', text: '5 × 10⁻⁹ m' },
            { id: 'c', text: '5 × 10⁻¹² m' },
            { id: 'd', text: '5 × 10⁻³ m' }
          ],
          correctId: 'b',
          explanation: '前綴 nano（奈，符號 n）代表 10⁻⁹，因此 5 nm = 5 × 10⁻⁹ m。'
        }
      ],
      problems: [
        {
          id: 'c1-p1',
          label: '習題 1-1：衍生單位拆解與前綴換算',
          question: '一個質量 m = 2.0 kg 的物體以加速度 a = 3.0 m/s² 加速，其受力 F = ma 為 6.0 N。請說明牛頓（N）如何由 SI 基本單位組成，並將 6.0 km 與 6.0 μm 分別換算為公尺（m）。',
          solution: [
            '1. 依 F = ma，代入基本單位：N = (kg) × (m/s²) = kg·m/s²，因此牛頓是由三個基本單位組合而成的衍生單位。',
            '2. 前綴 k（kilo）代表 10³，故 6.0 km = 6.0 × 10³ m = 6,000 m。',
            '3. 前綴 μ（micro）代表 10⁻⁶，故 6.0 μm = 6.0 × 10⁻⁶ m。'
          ]
        }
      ]
    },
    {
      slug: 'c2-unit-conversion',
      badge: '1-2',
      groupId: 'g1-units-dimensions',
      titleZh: '單位換算：乘以「1」的代數藝術',
      titleEn: 'Unit Conversion & Factor-Label Method',
      summaryZh: '把單位當作代數因子，透過乘上等值於 1 的比值讓舊單位精準對消，並避免面積／體積換算漏平方。',
      estimatedMinutes: 8,
      learnSectionId: 'ch01-c2-learn',
      practiceSectionId: 'ch01-c2-practice',
      flashcards: [
        {
          id: 'c2-fc1',
          termZh: '單位因子消去法',
          termEn: 'Factor-Label Method',
          definition: '將等值關係寫成數值等於 1 的分數（例如 3.281 ft / 1 m = 1），像代數變數般相乘並消去不需要的單位。',
          example: '979.0 m × (3.281 ft / 1 m) = 3,212 ft（m 在分子分母對消）。'
        },
        {
          id: 'c2-fc2',
          termZh: '同單位加減原則',
          termEn: 'Unit Compatibility in Addition',
          definition: '唯有單位完全相同的物理量才能直接相加或相減；面積或體積換算時，長度換算因子必須同步平方或立方。',
          example: '不能直接把 12 miles 與 32 km 相加；1 m² = (3.281 ft)² ≈ 10.76 ft²。'
        }
      ],
      quizQuestions: [
        {
          id: 'c2-q1',
          question: '已知 1 m = 3.281 ft，若要將 50.0 m 換算成英尺（ft），應該乘上下列哪一個比值？',
          options: [
            { id: 'a', text: '1 m / 3.281 ft' },
            { id: 'b', text: '3.281 ft / 1 m' },
            { id: 'c', text: '3.281 m / 1 ft' },
            { id: 'd', text: '1 ft / 3.281 m' }
          ],
          correctId: 'b',
          explanation: '要把分子的 m 消去並保留 ft，應將 1 m 放在分母、3.281 ft 放在分子，即 50.0 m × (3.281 ft / 1 m) = 164 ft。'
        },
        {
          id: 'c2-q2',
          question: '某公寓地板面積為 1,330 ft²（已知 1 m = 3.281 ft），換算成平方公尺（m²）約為多少？',
          options: [
            { id: 'a', text: '405 m²' },
            { id: 'b', text: '124 m²' },
            { id: 'c', text: '4,364 m²' },
            { id: 'd', text: '14,317 m²' }
          ],
          correctId: 'b',
          explanation: '面積需要平方換算因子：1,330 ft² × (1 m / 3.281 ft)² = 1,330 / 10.765 ≈ 123.5 m² ≈ 124 m²。'
        },
        {
          id: 'c2-q3',
          question: '下列哪一種運算操作在物理上是「合法且有意義」的？',
          options: [
            { id: 'a', text: '12 miles + 32 km（未換算直接相加）' },
            { id: 'b', text: '5.0 m + 3.0 s' },
            { id: 'c', text: '6.0 m ÷ 2.0 s' },
            { id: 'd', text: '10 kg − 4 N' }
          ],
          correctId: 'c',
          explanation: '不同單位的量不能直接相加或相減，但可以相乘或相除形成新的衍生量：6.0 m ÷ 2.0 s = 3.0 m/s（速率）。'
        }
      ],
      problems: [
        {
          id: 'c2-p1',
          label: '習題 1-2：多步驟速率換算（mi/h → m/s）',
          question: '環法自由車賽選手在平路衝刺時速可達 34.0 mi/h。已知 1 mi = 5,280 ft、1 m = 3.281 ft、1 h = 3,600 s，請用消去法求此速率相當於多少 m/s 與 km/h（1 mi ≈ 1.609 km）？',
          solution: [
            '1. 換算為 km/h：34.0 mi/h × (1.609 km / 1 mi) = 54.7 km/h。',
            '2. 換算為 m/s：34.0 mi/h × (5,280 ft / 1 mi) × (1 m / 3.281 ft) × (1 h / 3,600 s)。',
            '3. 分子 = 34.0 × 5,280 = 179,520；分母 = 3.281 × 3,600 = 11,811.6。',
            '4. 相除得速率 ≈ 15.2 m/s（驗證：54.7 km/h ÷ 3.6 ≈ 15.2 m/s，完全吻合）。'
          ]
        },
        {
          id: 'c2-p2',
          label: '習題 1-3：英制 BMI 常數的由來',
          question: '身體質量指數定義為 BMI = (質量 kg) / (身高 m)²。請利用 1 kg = 2.205 lb、1 m = 3.281 ft、1 ft = 12 in.，推導以磅（lb）與英吋（in.）計算時的換算係數，並算出體重 180 lb、身高 71 in. 的 BMI。',
          solution: [
            '1. 質量換算：m(kg) = W(lb) × (1 kg / 2.205 lb)。',
            '2. 身高換算：h(m) = H(in.) × (1 ft / 12 in.) × (1 m / 3.281 ft)。',
            '3. 代入 BMI 定義並整理係數：(1 / 2.205) × (12)² × (3.281)² ≈ 703.0 kg·in.²/(lb·m²)。',
            '4. 代入 180 lb 與 71 in.：BMI = 703.0 × 180 / 71² ≈ 25.1 kg/m²（略高於正常上限 24.9）。'
          ]
        }
      ]
    },
    {
      slug: 'c3-dimensional-analysis',
      badge: '1-3',
      groupId: 'g1-units-dimensions',
      titleZh: '因次分析：檢查公式的物理體檢表',
      titleEn: 'Dimensional Analysis',
      summaryZh: '用長度 [L]、質量 [M]、時間 [T] 三個基本因次檢驗公式兩側是否一致，甚至能反推未知次方。',
      estimatedMinutes: 7,
      learnSectionId: 'ch01-c3-learn',
      practiceSectionId: 'ch01-c3-practice',
      flashcards: [
        {
          id: 'c3-fc1',
          termZh: '物理因次',
          termEn: 'Dimension',
          definition: '代表物理量的本質類別而非特定單位；常見力學基本因次為長度 [L]、質量 [M] 與時間 [T]。',
          example: '不論用 m/s 還是 mi/h 表示，速率的因次永遠是 [L]/[T]。'
        },
        {
          id: 'c3-fc2',
          termZh: '因次分析的限制',
          termEn: 'Limits of Dimensional Analysis',
          definition: '可以立刻抓出不合理的公式或決定變數次方，但無法辨識無因次的純數字係數（如 ½、2π）。',
          example: 'x = ½vt 與 x = 5vt 通過相同因次檢驗，需靠物理推導確定係數是 ½。'
        }
      ],
      quizQuestions: [
        {
          id: 'c3-q1',
          question: '已知位移 x 為 [L]、速度 v 為 [L]/[T]、加速度 a 為 [L]/[T]²、時間 t 為 [T]。下列哪一條公式在因次上「不正確」？',
          options: [
            { id: 'a', text: 'x = v t + ½ a t²' },
            { id: 'b', text: 'v = a t' },
            { id: 'c', text: 'v = a t + ½ a t³' },
            { id: 'd', text: 't = √(2x / a)' }
          ],
          correctId: 'c',
          explanation: '在 v = at + ½at³ 中，第二項 at³ 的因次為 ([L]/[T]²)·[T]³ = [L][T]，與速度 [L]/[T] 不一致。'
        },
        {
          id: 'c3-q2',
          question: '兩個物理量具有相同的「因次」（例如都是 [L]），它們是否一定可以直接相加（如 6 + 3 = 9）？',
          options: [
            { id: 'a', text: '是，同因次一定可以直接數值相加' },
            { id: 'b', text: '否，若單位不同（如公尺與英尺）必須先換算成同一單位' },
            { id: 'c', text: '只有質量可以，長度不行' },
            { id: 'd', text: '只有純量可以，向量一律不能相加' }
          ],
          correctId: 'b',
          explanation: '「同因次」代表物理本質相同，但若單位分別是 6 m 與 3 ft，直接相加會得到錯誤結果，必須先統一單位。'
        },
        {
          id: 'c3-q3',
          question: '單擺或彈簧振盪週期公式為 T = 2π√(m / k)，其中 T 為 [T]、m 為 [M]。彈性常數 k 的因次應為何？',
          options: [
            { id: 'a', text: '[M]·[T]²' },
            { id: 'b', text: '[M] / [T]²' },
            { id: 'c', text: '[M]·[L] / [T]²' },
            { id: 'd', text: '[L] / [T]²' }
          ],
          correctId: 'b',
          explanation: '兩邊平方得 [T]² = [M] / [k]，移項得 [k] = [M] / [T]²（對應 SI 單位 N/m = kg/s²）。'
        }
      ],
      problems: [
        {
          id: 'c3-p1',
          label: '習題 1-4：用因次分析決定針筒流量公式的次方 n',
          question: '液體通過細管的體積流率 Q（因次 [L]³/[T]）可寫為 Q = π Rⁿ (P₂ − P₁) / (8 η L)。已知管半徑 R 與長度 L 皆為 [L]，壓力差 P₂ − P₁ 為 [M]/([L][T]²)，黏滯係數 η 為 [M]/([L][T])，π 與 8 無因次。求整數 n。',
          solution: [
            '1. 寫出右側因次：[L]ⁿ × ([M]/([L][T]²)) ÷ (([M]/([L][T])) × [L])。',
            '2. 分子分母的 [M] 對消；時間因次為 [T]⁻² ÷ [T]⁻¹ = [T]⁻¹，符合 Q 的 [T]⁻¹。',
            '3. 長度因次為 [L]ⁿ × [L]⁻¹ ÷ ([L]⁻¹ × [L]) = [L]ⁿ⁻¹。',
            '4. 令右側長度因次等於左側 [L]³：n − 1 = 3 ⇒ n = 4（這正是著名的泊肅葉定律中半徑四次方關係！）。'
          ]
        }
      ]
    },
    {
      slug: 'c4-trigonometry-right-triangle',
      badge: '1-4',
      groupId: 'g2-trig-vectors',
      titleZh: '直角三角形三角函數與畢氏定理',
      titleEn: 'Trigonometry & Pythagorean Theorem',
      summaryZh: '用 sin、cos、tan 與反三角函數連結角度與邊長比例，並透過畢氏定理快速檢核任意直角三角形。',
      estimatedMinutes: 8,
      learnSectionId: 'ch01-c4-learn',
      practiceSectionId: 'ch01-c4-practice',
      flashcards: [
        {
          id: 'c4-fc1',
          termZh: '正弦／餘弦／正切',
          termEn: 'sin θ, cos θ, tan θ',
          definition: '對直角三角形的銳角 θ：sin θ = 對邊/斜邊（hₒ/h）、cos θ = 鄰邊/斜邊（hₐ/h）、tan θ = 對邊/鄰邊（hₒ/hₐ）。',
          example: '三者皆為長度比值，因此沒有單位；使用前必須先選定參考角 θ 才能區分對邊與鄰邊。'
        },
        {
          id: 'c4-fc2',
          termZh: '反三角函數',
          termEn: 'Inverse Trigonometric Functions',
          definition: '已知兩邊長時用來反求角度：θ = sin⁻¹(hₒ/h) = cos⁻¹(hₐ/h) = tan⁻¹(hₒ/hₐ)。',
          example: '注意上標 −1 代表反函數（arctan），並不是 1/tan 的倒數！'
        },
        {
          id: 'c4-fc3',
          termZh: '畢氏定理',
          termEn: 'Pythagorean Theorem',
          definition: '直角三角形斜邊的平方等於兩股平方和：h² = hₒ² + hₐ²。',
          example: '可用於已知兩邊求第三邊，或用來檢查三角函數計算的兩股是否正確還原斜邊。'
        }
      ],
      quizQuestions: [
        {
          id: 'c4-q1',
          question: '陽光與地面夾角 θ = 50.0° 時，一棟大樓在地面投下長 67.2 m 的影子。該大樓高度最接近多少？（tan 50.0° ≈ 1.192）',
          options: [
            { id: 'a', text: '51.5 m' },
            { id: 'b', text: '56.4 m' },
            { id: 'c', text: '80.1 m' },
            { id: 'd', text: '104.5 m' }
          ],
          correctId: 'c',
          explanation: '樓高為 50.0° 的對邊 hₒ，影長為鄰邊 hₐ = 67.2 m。故 hₒ = hₐ tan 50.0° = 67.2 × 1.192 ≈ 80.1 m。'
        },
        {
          id: 'c4-q2',
          question: '下列關於數學符號 tan⁻¹(x) 的敘述何者正確？',
          options: [
            { id: 'a', text: '它等於 1 / tan(x)' },
            { id: 'b', text: '它代表「正切值為 x 的那個角度」' },
            { id: 'c', text: '它的結果具有長度單位 m' },
            { id: 'd', text: '只能用在斜邊等於 1 的三角形' }
          ],
          correctId: 'b',
          explanation: '反三角函數 tan⁻¹(hₒ/hₐ)（也可寫作 arctan）用來求得正切值等於 hₒ/hₐ 的角度 θ，而不是倒數 1/tan。'
        },
        {
          id: 'c4-q3',
          question: '一條公路標示「坡度 12.0%」，代表水平前進 100.0 m 會垂直上升 12.0 m。公路與水平面的夾角約為何？（tan⁻¹(0.12) ≈ 6.84°）',
          options: [
            { id: 'a', text: '6.84°' },
            { id: 'b', text: '12.0°' },
            { id: 'c', text: '8.33°' },
            { id: 'd', text: '83.2°' }
          ],
          correctId: 'a',
          explanation: '由 tan θ = 垂直上升 / 水平距離 = 12.0 / 100.0 = 0.120，得 θ = tan⁻¹(0.120) ≈ 6.84°。'
        }
      ],
      problems: [
        {
          id: 'c4-p1',
          label: '習題 1-5：湖底坡度與海平面地平線視距',
          question: '(a) 救生員從岸邊筆直划出 14.0 m 測得水深 2.25 m，假設湖底傾斜角 θ 固定，求 θ 與離岸 22.0 m 處的水深。(b) 一位人眼離海面 h = 1.6 m 的觀察者，已知地球半徑 R = 6.38 × 10⁶ m，視線與海平線相切成直角，求他到地平線的直線距離 d。',
          solution: [
            '1. (a) θ = tan⁻¹(2.25 / 14.0) ≈ 9.13°。',
            '2. 離岸 22.0 m 處：d_lake = 22.0 × tan(9.13°) ≈ 3.54 m（確實大於 2.25 m）。',
            '3. (b) 由地心、眼睛與地平線切點構成直角三角形：(R + h)² = R² + d² ⇒ d = √(2Rh + h²)。',
            '4. 代入 R = 6.38 × 10⁶ m、h = 1.6 m：d ≈ √(2.0416 × 10⁷) ≈ 4.52 × 10³ m ≈ 4.52 km。'
          ]
        }
      ]
    },
    {
      slug: 'c5-scalars-and-vectors',
      badge: '1-5',
      groupId: 'g2-trig-vectors',
      titleZh: '純量、向量與負號的真正意義',
      titleEn: 'Scalars, Vectors & Direction',
      summaryZh: '辨識只描述大小的純量與同時具備大小與方向的向量，並釐清「負溫度」與「反向向量」的差異。',
      estimatedMinutes: 6,
      learnSectionId: 'ch01-c5-learn',
      practiceSectionId: 'ch01-c5-practice',
      flashcards: [
        {
          id: 'c5-fc1',
          termZh: '純量',
          termEn: 'Scalar Quantity',
          definition: '只需單一數值與單位即可完整描述其大小的物理量，沒有空間方向性，但有時可以是負數。',
          example: '體積（50 m³）、時間（11.3 s）、質量（85 kg）、溫度（+20°C 或 −20°C）。'
        },
        {
          id: 'c5-fc2',
          termZh: '向量',
          termEn: 'Vector Quantity',
          definition: '必須同時指定「大小（恆非負）」與「物理方向」才能完整描述的量，常以粗體加箭頭（如 A⃗）表示。',
          example: '位移（2 km，東偏北 30°）、速度、力（450 N，向東）。'
        }
      ],
      quizQuestions: [
        {
          id: 'c5-q1',
          question: '冬天氣溫 −20°C 與夏天氣溫 +20°C 都有正負號。這代表溫度是向量嗎？',
          options: [
            { id: 'a', text: '是，因為有正負號代表相反方向' },
            { id: 'b', text: '否，溫度計上的正負號只表示低於或高於 0°C，沒有空間方向' },
            { id: 'c', text: '是，在攝氏溫標下是向量，在克氏溫標下才是純量' },
            { id: 'd', text: '無法判斷，必須知道風向' }
          ],
          correctId: 'b',
          explanation: '物理向量的方向是指東、西、上、下等空間方向。溫度的正負只是數值相對於零點的高低，因此溫度仍是純量。'
        },
        {
          id: 'c5-q2',
          question: '下列哪一則描述最完整地表達了一個「向量」？',
          options: [
            { id: 'a', text: '我沿著海灘走了 2 km' },
            { id: 'b', text: '我從高處落下，撞到水面時的速率是 17 m/s' },
            { id: 'c', text: '我沿著海灘向正北走了 2 km' },
            { id: 'd', text: '我的銀行帳戶顯示 −25 元' }
          ],
          correctId: 'c',
          explanation: '只有選項 (c) 同時給出了大小（2 km）與明確的空間方向（正北），是一個位移向量。'
        },
        {
          id: 'c5-q3',
          question: '若力向量 F⃗ 表示「向東推車 450 N」，則向量 −F⃗ 的物理意義為何？',
          options: [
            { id: 'a', text: '向東推車，大小為 −450 N' },
            { id: 'b', text: '向西推車，大小為 −450 N' },
            { id: 'c', text: '向西推車，大小為 450 N' },
            { id: 'd', text: '沒有任何推力' }
          ],
          correctId: 'c',
          explanation: '把向量乘以 −1 會「反轉方向」，但向量的大小（magnitude）永遠是非負值，因此 −F⃗ 為「向西推車 450 N」。'
        }
      ],
      problems: [
        {
          id: 'c5-p1',
          label: '習題 1-6：判斷符號表示與位移描述完整性',
          question: '某汽車從起點出發「移動了 2 km」。(a) 若只給這個資訊，車子最終可能的位置構成什麼幾何圖形？(b) 說明書寫 A⃗ = 750 m（正東）與 A = 750 m 在符號意義上有何不同。',
          solution: [
            '1. (a) 若只知距離 2 km 而不知方向，車子終點可能落在以起點為圓心、半徑 2 km 的整個圓周上，資訊不完整。',
            '2. (b) A⃗（帶箭頭）代表位移向量，包含大小與「正東」方向；A（不帶箭頭的斜體）只代表此向量的大小 750 m，屬於純量。'
          ]
        }
      ]
    },
    {
      slug: 'c6-graphical-vector-ops',
      badge: '1-6',
      groupId: 'g3-vector-operations',
      titleZh: '向量加減法：頭尾相接幾何法',
      titleEn: 'Graphical Vector Addition & Subtraction',
      summaryZh: '用箭頭頭尾相接求出合向量 R⃗，把減法轉寫為 A⃗ + (−B⃗)，並掌握合向量大小的極值範圍。',
      estimatedMinutes: 8,
      learnSectionId: 'ch01-c6-learn',
      practiceSectionId: 'ch01-c6-practice',
      flashcards: [
        {
          id: 'c6-fc1',
          termZh: '頭尾相接法與合向量',
          termEn: 'Tail-to-Head & Resultant Vector',
          definition: '將第二個向量的尾端接在第一個向量的箭頭上，從最初起點指向最後終點的箭頭即為合向量 R⃗。',
          example: '只有同方向共線時才滿足 R = A + B；垂直時改用畢氏定理 R = √(A² + B²)。'
        },
        {
          id: 'c6-fc2',
          termZh: '向量減法',
          termEn: 'Vector Subtraction',
          definition: '減去一個向量等同加上它的反向向量：A⃗ − B⃗ = A⃗ + (−B⃗)。',
          example: '將 B⃗ 的方向旋轉 180° 變成 −B⃗，再與 A⃗ 頭尾相接即可求得差向量。'
        }
      ],
      quizQuestions: [
        {
          id: 'c6-q1',
          question: '兩個向量 A⃗ 與 B⃗ 的大小分別為 3 m 與 8 m，方向可以任意調整。合向量 R⃗ = A⃗ + B⃗ 的大小可能落在哪一個範圍？',
          options: [
            { id: 'a', text: '3 m ≤ R ≤ 8 m' },
            { id: 'b', text: '5 m ≤ R ≤ 11 m' },
            { id: 'c', text: '0 m ≤ R ≤ 11 m' },
            { id: 'd', text: '固定等於 √73 m ≈ 8.5 m' }
          ],
          correctId: 'b',
          explanation: '當兩向量同向時達最大值 A + B = 11 m；反向時達最小值 |A − B| = 5 m，故範圍為 5 m ≤ R ≤ 11 m。'
        },
        {
          id: 'c6-q2',
          question: '兩個「非零且互相垂直」的向量相加，其合向量有可能等於零向量嗎？',
          options: [
            { id: 'a', text: '可能，只要兩者大小相等' },
            { id: 'b', text: '可能，只要其中一個特別大' },
            { id: 'c', text: '不可能，因為 R = √(A² + B²) 必定大於 0' },
            { id: 'd', text: '要看是否使用 SI 單位' }
          ],
          correctId: 'c',
          explanation: '兩非零向量垂直時，A² > 0 且 B² > 0，因此斜邊 R = √(A² + B²) 必定嚴格大於零，絕不可能相互抵消。'
        },
        {
          id: 'c6-q3',
          question: '若 A⃗ + B⃗ = C⃗，且它們的大小滿足 A² + B² = C²（A、B 皆不為零），則 A⃗ 與 B⃗ 的夾角為何？',
          options: [
            { id: 'a', text: '0°（同向平行）' },
            { id: 'b', text: '90°（互相垂直）' },
            { id: 'c', text: '180°（反向平行）' },
            { id: 'd', text: '60°' }
          ],
          correctId: 'b',
          explanation: '大小符合畢氏定理 A² + B² = C²，代表三個向量構成直角三角形，因此 A⃗ 與 B⃗ 必互相垂直（90°）。'
        }
      ],
      problems: [
        {
          id: 'c6-p1',
          label: '習題 1-7：兩垂直推力的合成與反向比較',
          question: '兩名工人移動重箱：工人甲施力 A⃗ = 445 N（正西），工人乙施力 B⃗ = 325 N（正北）。(a) 求合力 A⃗ + B⃗ 的大小與方向（相對於正西）。(b) 若工人乙改推 −B⃗（正南），求 A⃗ − B⃗ 的大小與方向。',
          solution: [
            '1. (a) 兩力垂直，由畢氏定理：R = √(445² + 325²) = √303,650 ≈ 551 N。',
            '2. 方向：θ = tan⁻¹(325 / 445) ≈ 36.1°，即「西偏北 36.1°」。',
            '3. (b) 若改為 −B⃗（正南），大小不變仍為 √(445² + 325²) ≈ 551 N，方向翻轉為「西偏南 36.1°」。'
          ]
        }
      ]
    },
    {
      slug: 'c7-vector-components',
      badge: '1-7',
      groupId: 'g3-vector-operations',
      titleZh: '向量分解、單位向量與座標軸旋轉',
      titleEn: 'Vector Components & Unit Vectors',
      summaryZh: '將任意平面向量投影到正交座標軸，寫成 A⃗ = Aₓx̂ + Aᵧŷ，並體會旋轉軸系下分量改變而長度不變。',
      estimatedMinutes: 8,
      learnSectionId: 'ch01-c7-learn',
      practiceSectionId: 'ch01-c7-practice',
      flashcards: [
        {
          id: 'c7-fc1',
          termZh: '純量分量',
          termEn: 'Scalar Components (Aₓ, Aᵧ)',
          definition: '向量投影在 x、y 軸上的有正負號數值（含單位）：指向 +x/+y 為正，指向 −x/−y 為負。',
          example: '若向量長 175 m 且與 +x 軸夾 50.0°，則 Aₓ = 175 cos 50.0° ≈ +112 m，Aᵧ = 175 sin 50.0° ≈ +134 m。'
        },
        {
          id: 'c7-fc2',
          termZh: '單位向量',
          termEn: 'Unit Vectors (x̂, ŷ)',
          definition: '大小固定為 1、沒有因次與單位，專門標示座標軸正方向的向量。',
          example: 'A⃗ = (+8 m) x̂ + (−10 m) ŷ 表示 x 分量向正 x 軸 8 m，y 分量向負 y 軸 10 m。'
        },
        {
          id: 'c7-fc3',
          termZh: '向量相等與零向量條件',
          termEn: 'Vector Equality & Zero Vector',
          definition: '兩向量相等若且唯若它們的每一個對應分量都相等（Aₓ = Bₓ 且 Aᵧ = Bᵧ）；零向量必須每個分量皆為 0。',
          example: '向東 100 m 與向北 100 m 大小相同但分量不同，因此不是相等向量。'
        }
      ],
      quizQuestions: [
        {
          id: 'c7-q1',
          question: '一個力向量大小為 575 N，指向 +x 軸下方 36.0°（第四象限）。其純量分量 (Fₓ, Fᵧ) 的正負號與約略數值為何？',
          options: [
            { id: 'a', text: 'Fₓ = +465 N，Fᵧ = +338 N' },
            { id: 'b', text: 'Fₓ = +465 N，Fᵧ = −338 N' },
            { id: 'c', text: 'Fₓ = −465 N，Fᵧ = −338 N' },
            { id: 'd', text: 'Fₓ = +338 N，Fᵧ = −465 N' }
          ],
          correctId: 'b',
          explanation: '第四象限 x 為正、y 為負：Fₓ = +575 cos 36.0° ≈ +465 N，Fᵧ = −575 sin 36.0° ≈ −338 N。'
        },
        {
          id: 'c7-q2',
          question: '一個向量在原座標系 (x, y) 中的 x 分量為 0（例如完全指向 +y 軸）。如果將座標軸旋轉 30°，此向量在新座標系 x′ 軸的分量是否仍必為 0？',
          options: [
            { id: 'a', text: '是，分量的零值永遠不會改變' },
            { id: 'b', text: '否，座標軸旋轉後向量不再垂直於 x′ 軸，因此新 x′ 分量不為 0' },
            { id: 'c', text: '只有在旋轉 90° 時才不等於 0' },
            { id: 'd', text: '向量長度本身也會跟著縮小' }
          ],
          correctId: 'b',
          explanation: '分量的數值取決於向量與參考軸的相對角度；旋轉軸系會改變分量數值，但向量本身的總大小與實際方向維持不變。'
        },
        {
          id: 'c7-q3',
          question: '下列兩位位移向量何者彼此「相等」？\n① A⃗：100 m，東偏北 30°　② B⃗：100 m，西偏南 30°　③ C⃗：50 m，西偏南 30°　④ D⃗：100 m，北偏東 60°',
          options: [
            { id: 'a', text: 'A⃗ 與 B⃗' },
            { id: 'b', text: 'B⃗ 與 C⃗' },
            { id: 'c', text: 'A⃗ 與 D⃗' },
            { id: 'd', text: '四者皆不相等' }
          ],
          correctId: 'c',
          explanation: '「北偏東 60°」與「東偏北 30°」在幾何上是完全相同的方向，加上大小都是 100 m，因此 A⃗ = D⃗。'
        }
      ],
      problems: [
        {
          id: 'c7-p1',
          label: '習題 1-8：飛機爬升速度分解與座標軸旋轉',
          question: '(a) 一架飛機起飛時以 180 m/s 沿水平上方 34.0° 爬升，陽光直射正上方。求飛機影子在地面移動的速率（水平分量）。(b) 某向量 A⃗ 指向 −y 軸，大小 450 m。若座標軸逆時針旋轉 35.0°，求新軸系的分量 (Aₓ′, Aᵧ′) 並驗證總長度不變。',
          solution: [
            '1. (a) 地面影子速率即水平分量 vₓ = 180 × cos(34.0°) ≈ 149 m/s。',
            '2. (b) 原向量 (0, −450)，座標軸逆時針旋轉 θ = 35.0° 後：Aₓ′ = Aₓ cos θ + Aᵧ sin θ = −450 sin 35.0° ≈ −258 m。',
            '3. Aᵧ′ = −Aₓ sin θ + Aᵧ cos θ = −450 cos 35.0° ≈ −369 m。',
            '4. 驗證長度：√((−258)² + (−369)²) ≈ 450 m，與原長度完全相等！'
          ]
        }
      ]
    },
    {
      slug: 'c8-component-addition',
      badge: '1-8',
      groupId: 'g3-vector-operations',
      titleZh: '分量合成法：多向量精準加減',
      titleEn: 'Adding Vectors by Components',
      summaryZh: '先各自拆解成 x、y 分量並做代數加總，再用畢氏定理與反正切還原合向量的大小與正確象限方位角。',
      estimatedMinutes: 9,
      learnSectionId: 'ch01-c8-learn',
      practiceSectionId: 'ch01-c8-practice',
      flashcards: [
        {
          id: 'c8-fc1',
          termZh: '分量合成法四步驟',
          termEn: 'Component Addition Strategy',
          definition: '(1) 各向量拆解為含正負號的 x、y 分量 → (2) 分別加總 Rₓ = ΣAₓ、Rᵧ = ΣAᵧ → (3) 用畢氏定理求 R → (4) 依象限判斷方向角。',
          example: '不論要相加 2 個、4 個或 10 個向量，分量法都能維持高精度且不必仰賴尺規作圖。'
        },
        {
          id: 'c8-fc2',
          termZh: '象限角度修正',
          termEn: 'Quadrant Angle Check',
          definition: '計算機的 tan⁻¹(Rᵧ/Rₓ) 只會回傳 −90° 到 +90°（第一、四象限）；若 Rₓ < 0（第二、三象限），需加 180° 才會得到正確方位。',
          example: '若 Rₓ = −4 m、Rᵧ = +4 m，向量在第二象限，正確方向角為 135°（西偏北 45°），而非 −45°。'
        }
      ],
      quizQuestions: [
        {
          id: 'c8-q1',
          question: '已知向量 A⃗ 的分量為 (Aₓ = −4.9 m, Aᵧ = +3.4 m)，向量 B⃗ 的分量為 (Bₓ = +4.9 m, Bᵧ = +3.4 m)。合向量 R⃗ = A⃗ + B⃗ 的分量為何？',
          options: [
            { id: 'a', text: 'Rₓ = 0 m，Rᵧ = +6.8 m' },
            { id: 'b', text: 'Rₓ = +9.8 m，Rᵧ = 0 m' },
            { id: 'c', text: 'Rₓ = 0 m，Rᵧ = 0 m' },
            { id: 'd', text: 'Rₓ = −9.8 m，Rᵧ = +6.8 m' }
          ],
          correctId: 'a',
          explanation: 'Rₓ = Aₓ + Bₓ = −4.9 + 4.9 = 0 m；Rᵧ = Aᵧ + Bᵧ = 3.4 + 3.4 = +6.8 m，代表合向量完全指向正 y 軸。'
        },
        {
          id: 'c8-q2',
          question: '若合向量 R⃗ 的總分量為 Rₓ = −6.0 m、Rᵧ = −6.0 m，請問它位於哪一個象限，以及相對於 +x 軸逆時針的正確方向角為何？',
          options: [
            { id: 'a', text: '第一象限，45°' },
            { id: 'b', text: '第二象限，135°' },
            { id: 'c', text: '第三象限，225°' },
            { id: 'd', text: '第四象限，315°' }
          ],
          correctId: 'c',
          explanation: 'Rₓ 與 Rᵧ 皆為負，位於第三象限；tan⁻¹(−6 / −6) = 45°，需加上 180° 修正至第三象限得 225°（西偏南 45°）。'
        },
        {
          id: 'c8-q3',
          question: '若三個力 F₁⃗、F₂⃗、F₃⃗ 作用在同一物體上且合力為零（平衡狀態），則其分量必滿足什麼條件？',
          options: [
            { id: 'a', text: 'F₁ + F₂ + F₃ = 0' },
            { id: 'b', text: 'F₁ₓ + F₂ₓ + F₃ₓ = 0 且 F₁ᵧ + F₂ᵧ + F₃ᵧ = 0' },
            { id: 'c', text: '三個力的大小必須相等' },
            { id: 'd', text: '其中至少一個力必須指向 +x 軸' }
          ],
          correctId: 'b',
          explanation: '零向量等價於「每一個座標軸上的純量分量總和皆為零」，也就是 ΣFₓ = 0 與 ΣFᵧ = 0。'
        }
      ],
      problems: [
        {
          id: 'c8-p1',
          label: '習題 1-9：慢跑者兩段斜向位移合成',
          question: '一名慢跑者先往「北偏東 20.0°」跑 145 m（A⃗），再往「東偏南 35.0°」跑 105 m（B⃗）。設正東為 +x、正北為 +y，請用分量法求出總位移 C⃗ = A⃗ + B⃗ 的大小與方向角（東偏北幾度）。',
          solution: [
            '1. 分解 A⃗（與 +y 軸夾 20.0°）：Aₓ = 145 sin 20.0° ≈ +49.6 m，Aᵧ = 145 cos 20.0° ≈ +136.3 m。',
            '2. 分解 B⃗（在 +x 軸下方 35.0°）：Bₓ = 105 cos 35.0° ≈ +86.0 m，Bᵧ = −105 sin 35.0° ≈ −60.2 m。',
            '3. 加總分量：Cₓ = 49.6 + 86.0 = +135.6 m，Cᵧ = 136.3 − 60.2 = +76.1 m。',
            '4. 還原大小與方向：C = √(135.6² + 76.1²) ≈ 155 m；θ = tan⁻¹(76.1 / 135.6) ≈ 29.3°（東偏北 29.3°）。'
          ]
        },
        {
          id: 'c8-p2',
          label: '習題 1-10：三力平衡求第三力',
          question: '物體受三力平衡（合力為 0）：F₁⃗ 大小 21.0 N、方向為 +y 軸向左偏 30.0°（第二象限）；F₂⃗ 大小 15.0 N、指向 +x 軸。求第三力 F₃⃗ 的分量、大小與方向。',
          solution: [
            '1. 分解 F₁⃗：F₁ₓ = −21.0 sin 30.0° = −10.5 N，F₁ᵧ = +21.0 cos 30.0° ≈ +18.2 N。',
            '2. 分解 F₂⃗：F₂ₓ = +15.0 N，F₂ᵧ = 0 N。',
            '3. 由平衡條件 ΣFₓ = 0、ΣFᵧ = 0：F₃ₓ = −(−10.5 + 15.0) = −4.5 N，F₃ᵧ = −18.2 N。',
            '4. 大小：F₃ = √((−4.5)² + (−18.2)²) ≈ 18.7 N，位於第三象限；與 −x 軸夾角 tan⁻¹(18.2 / 4.5) ≈ 76.1°（西偏南 76.1°）。'
          ]
        }
      ]
    }
  ],
  reviewSectionId: 'ch01-review',
  reviewQuizQuestions: [
    {
      id: 'rev-q1',
      question: '下列哪一組單位全部屬於 SI 基本單位（Base Units）？',
      options: [
        { id: 'a', text: 'cm、g、s' },
        { id: 'b', text: 'm、kg、s' },
        { id: 'c', text: 'm、N、s' },
        { id: 'd', text: 'ft、sl、s' }
      ],
      correctId: 'b',
      explanation: 'SI 的三大力學基本單位為公尺（m）、公斤（kg）、秒（s）；牛頓（N）是衍生單位。'
    },
    {
      id: 'rev-q2',
      question: '將速度 20 m/s 換算成 km/h（1 km = 1,000 m，1 h = 3,600 s），結果為何？',
      options: [
        { id: 'a', text: '5.56 km/h' },
        { id: 'b', text: '36 km/h' },
        { id: 'c', text: '72 km/h' },
        { id: 'd', text: '120 km/h' }
      ],
      correctId: 'c',
      explanation: '20 (m/s) × (1 km / 1,000 m) × (3,600 s / 1 h) = 20 × 3.6 = 72 km/h。'
    },
    {
      id: 'rev-q3',
      question: '若公式寫成 v = ½ z x t²，已知 v 為 [L]/[T]、x 為 [L]、t 為 [T]，則變數 z 的因次必須為何？',
      options: [
        { id: 'a', text: '[T]⁻³' },
        { id: 'b', text: '[L]·[T]⁻²' },
        { id: 'c', text: '[T]⁻¹' },
        { id: 'd', text: '[L]⁻¹·[T]' }
      ],
      correctId: 'a',
      explanation: '由 [L]/[T] = [z]·[L]·[T]² 消去 [L] 後，得 [z] = [T]⁻¹ / [T]² = [T]⁻³。'
    },
    {
      id: 'rev-q4',
      question: '兩個城鎮東西相距 72.0 km、南北相距 35.0 km，若修建一條直線高速公路連接兩鎮，最短長度約為何？',
      options: [
        { id: 'a', text: '37.0 km' },
        { id: 'b', text: '80.1 km' },
        { id: 'c', text: '107.0 km' },
        { id: 'd', text: '62.9 km' }
      ],
      correctId: 'b',
      explanation: '由畢氏定理 √(72.0² + 35.0²) = √(5,184 + 1,225) = √6,409 ≈ 80.1 km。'
    },
    {
      id: 'rev-q5',
      question: '下列物理量中，哪一組「全部都是純量」？',
      options: [
        { id: 'a', text: '位移、速率、質量' },
        { id: 'b', text: '溫度、時間、體積' },
        { id: 'c', text: '力、加速度、能量' },
        { id: 'd', text: '速度、距離、質量' }
      ],
      correctId: 'b',
      explanation: '溫度、時間與體積都沒有空間方向性，皆屬於純量；位移、力、加速度、速度則是向量。'
    },
    {
      id: 'rev-q6',
      question: '將向量 A⃗ 乘以一個負數（例如 −1），會發生什麼改變？',
      options: [
        { id: 'a', text: '大小變為負值，方向不變' },
        { id: 'b', text: '大小不變，方向反轉 180°' },
        { id: 'c', text: '大小與方向皆歸零' },
        { id: 'd', text: '方向旋轉 90°' }
      ],
      correctId: 'b',
      explanation: '乘以 −1 會讓向量反轉 180°，但向量大小（arrow length）永遠保持非負且不變。'
    },
    {
      id: 'rev-q7',
      question: '已知向量 A⃗ 的大小為 10 m，且在某一座標系中的兩個純量分量滿足 Aₓ = +10 m、Aᵧ = 0 m。這代表什麼？',
      options: [
        { id: 'a', text: '該向量為零向量' },
        { id: 'b', text: '該向量完全沿 +x 軸方向' },
        { id: 'c', text: '該向量與 +x 軸夾 45°' },
        { id: 'd', text: '計算一定有誤，因為不可能有分量為 0' }
      ],
      correctId: 'b',
      explanation: '單一分量為零不代表向量為零；當 Aₓ = +10 m 且 Aᵧ = 0 m 時，向量恰完全沿 +x 軸方向。'
    },
    {
      id: 'rev-q8',
      question: '向量大小若增加為原來的 2 倍，但方向保持不變，它的 x 與 y 分量會如何變化？',
      options: [
        { id: 'a', text: '維持不變' },
        { id: 'b', text: '各自增加為原來的 √2 倍' },
        { id: 'c', text: '各自的大小都變為原來的 2 倍' },
        { id: 'd', text: '一個變 2 倍，另一個變 0' }
      ],
      correctId: 'c',
      explanation: '因為 Aₓ = A cos θ、Aᵧ = A sin θ，當夾角 θ 固定且 A 加倍時，兩個分量的大小都會等比例加倍。'
    },
    {
      id: 'rev-q9',
      question: '若使用計算機計算方向角時直接輸入 θ = tan⁻¹(Rᵧ / Rₓ)，在什麼情況下你「必須」自己加 180° 修正？',
      options: [
        { id: 'a', text: '當 Rᵧ < 0 且 Rₓ > 0（第四象限）' },
        { id: 'b', text: '當 Rₓ < 0（第二或第三象限）' },
        { id: 'c', text: '當 Rₓ > 0 且 Rᵧ > 0（第一象限）' },
        { id: 'd', text: '任何情況下都不需要修正' }
      ],
      correctId: 'b',
      explanation: '反正切的主值範圍只落在 −90° 到 +90°（右側兩象限）；一旦 Rₓ < 0（左側兩象限），必須加 180° 才能指到正確方向。'
    },
    {
      id: 'rev-q10',
      question: '某單位向量計算結果為 Aₓ = 80 m、Aᵧ = 60 m；另一向量 C⃗ 長度為 100 m、位於 +x 軸上方 36.9°（cos 36.9° ≈ 0.800，sin 36.9° ≈ 0.600）。這兩個向量有何關係？',
      options: [
        { id: 'a', text: '互相垂直' },
        { id: 'b', text: '彼此相等（A⃗ = C⃗）' },
        { id: 'c', text: '方向完全相反' },
        { id: 'd', text: '大小相等但方向不同' }
      ],
      correctId: 'b',
      explanation: 'Cₓ = 100 × 0.800 = 80 m，Cᵧ = 100 × 0.600 = 60 m，兩個分量完全相等，因此 A⃗ = C⃗。'
    }
  ]
}
