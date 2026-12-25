import type { ChapterConceptMap } from './types'

export const CH04_CONCEPT_MAP: ChapterConceptMap = {
  chapterNumber: 4,
  chapterKey: 'ch04',
  partLabel: 'Part I · 力學與運動定律 (Mechanics) · Chapter 4',
  titleZh: '力與牛頓運動定律',
  subtitleEn: "Forces and Newton's Laws of Motion",
  introStory:
    '太空總署將火星探測車安全降落在火星表面時，必須精準平衡火箭反推力、纜繩張力、大氣阻力與火星重力。本章從運動學跨入力學核心：先建立慣性與牛頓三大定律，再認識萬有引力、正向力、摩擦力與張力，最後學會畫出清晰的自由體圖，同時破解靜力平衡與加速系統！',
  groups: [
    {
      id: 'g1-newtons-laws',
      labelZh: '力、質量與牛頓三大定律',
      labelEn: "Newton's Three Laws of Motion",
      descriptionZh: '理解慣性參考座標系、ΣF⃗ = ma⃗ 的向量本質，以及作用力與反作用力必定成對出現。',
      color: 'indigo'
    },
    {
      id: 'g2-common-forces',
      labelZh: '萬有引力與常見接觸力',
      labelEn: 'Gravity, Normal, Friction & Tension',
      descriptionZh: '區分質量與重量、解析電梯視重變化、掌握靜／動摩擦轉換與理想滑輪張力傳遞。',
      color: 'amber'
    },
    {
      id: 'g3-applications',
      labelZh: '自由體圖、靜力平衡與加速系統',
      labelEn: 'Equilibrium & Nonequilibrium Systems',
      descriptionZh: '將座標軸對齊運動方向，拆解吊掛系統、定速飛行以及斜面滑輪連接體。',
      color: 'emerald'
    }
  ],
  concepts: [
    {
      slug: 'c1-inertia-first-law',
      badge: '4-1',
      groupId: 'g1-newtons-laws',
      titleZh: '力、慣性與牛頓第一定律',
      titleEn: "Force, Inertia & Newton's First Law",
      summaryZh: '體會「沒有淨力就維持等速」的慣性本質，並認識汽車安全帶鎖定機構與慣性參考系。',
      estimatedMinutes: 6,
      learnSectionId: 'ch04-c1-learn',
      practiceSectionId: 'ch04-c1-practice',
      flashcards: [
        {
          id: 'c1-fc1',
          termZh: '牛頓第一定律（慣性定律）',
          termEn: "Newton's First Law",
          definition: '若物體不受淨外力作用，靜者恆靜、動者恆沿直線做等速度運動。淨力是「改變」速度的原因，而非維持速度的原因。',
          example: '理想無摩擦冰面上的冰球被擊出後，不需要任何推力也能永遠等速滑行。'
        },
        {
          id: 'c1-fc2',
          termZh: '慣性與質量',
          termEn: 'Inertia & Mass',
          definition: '慣性是物體抵抗速度改變的自然傾向；質量（SI 單位 kg）正是慣性大小的定量衡量，為純量。',
          example: '同樣大小的推力很難讓貨運列車加速，卻能輕鬆推動腳踏車。'
        },
        {
          id: 'c1-fc3',
          termZh: '慣性參考座標系',
          termEn: 'Inertial Reference Frame',
          definition: '加速度為零（靜止或等速直線運動）、牛頓運動定律成立的觀察座標系。加速中的車廂屬於非慣性座標系。',
          example: '車子急加速時乘客感覺被往後壓在椅背上，其實是身體的慣性想維持原本較慢的速度。'
        }
      ],
      quizQuestions: [
        {
          id: 'c1-q1',
          question: '關於「急煞時人往前傾 (A)」與「急加速時人往後仰壓住椅背 (B)」，哪一項可以用牛頓第一定律（慣性）解釋？',
          options: [
            { id: 'a', text: '兩者都可以' },
            { id: 'b', text: '只有 A 可以' },
            { id: 'c', text: '只有 B 可以' },
            { id: 'd', text: '兩者都不行' }
          ],
          correctId: 'a',
          explanation: '兩者皆來自乘客身體維持原本速度狀態的慣性：急煞時身體想繼續往前；急加速時身體想留在原地。'
        },
        {
          id: 'c1-q2',
          question: '一個物體正以等速度直線前進。下列哪一種受力情況「絕對不可能」發生？',
          options: [
            { id: 'a', text: '沒有任何力作用在它身上' },
            { id: 'b', text: '只有單一一個非零外力作用在它身上' },
            { id: 'c', text: '同時有兩個力作用在它身上' },
            { id: 'd', text: '同時有三個力作用在它身上' }
          ],
          correctId: 'b',
          explanation: '等速度代表淨外力 ΣF⃗ = 0。單一非零外力不可能被其他力抵消，必定產生加速度。'
        },
        {
          id: 'c1-q3',
          question: '汽車在平直道路維持 30 m/s 等速前進時仍需消耗汽油，這與牛頓第一定律是否矛盾？',
          options: [
            { id: 'a', text: '矛盾，等速應該完全不需要引擎施力' },
            { id: 'b', text: '不矛盾，引擎推力用來抵消摩擦與空氣阻力，使淨外力維持為零' },
            { id: 'c', text: '不矛盾，因為質量越大就需要越大推力維持等速' },
            { id: 'd', text: '只有在加速階段牛頓第一定律才成立' }
          ],
          correctId: 'b',
          explanation: '現實路面有滾動摩擦與風阻，引擎提供的推力剛好抵消這些阻力，讓總合力 ΣF⃗ = 0 才得以等速前進。'
        }
      ],
      problems: [
        {
          id: 'c1-p1',
          label: '例題 4-1｜咖啡杯滑動與露營車加速判讀（基礎）',
          question: '一杯咖啡放在露營車桌上。突然間，杯子相對於車內地板「往車尾方向」滑動。請列舉露營車可能的兩種運動狀態變化並說明理由。',
          solution: [
            '咖啡杯因慣性傾向維持原本速度，它往車尾滑代表車子正在「往前加速」。',
            '情況一：露營車從靜止突然向前加速。',
            '情況二：露營車原本前進中，駕駛突然再踩油門加速。',
            '情況三：露營車原本倒車（向後）中，駕駛突然踩煞車（加速度方向向前）。'
          ]
        }
      ]
    },
    {
      slug: 'c2-second-law-1d',
      badge: '4-2',
      groupId: 'g1-newtons-laws',
      titleZh: '牛頓第二定律與自由體圖入門',
      titleEn: "Newton's Second Law & Free-Body Diagrams",
      summaryZh: '透過一維受力沙盒，觀察合力 ΣF⃗ 與質量 m 如何共同決定加速度 a = ΣF/m。',
      estimatedMinutes: 7,
      learnSectionId: 'ch04-c2-learn',
      practiceSectionId: 'ch04-c2-practice',
      flashcards: [
        {
          id: 'c2-fc1',
          termZh: '牛頓第二定律',
          termEn: "Newton's Second Law (ΣF⃗ = ma⃗)",
          definition: '物體獲得的加速度與所受淨外力成正比、與質量成反比，且方向必與淨外力相同。SI 單位：1 N = 1 kg·m/s²。',
          example: '合力 110 N 作用在 1850 kg 汽車上，產生約 0.059 m/s² 的同向加速度。'
        },
        {
          id: 'c2-fc2',
          termZh: '自由體圖',
          termEn: 'Free-Body Diagram (FBD)',
          definition: '只畫出「研究對象本身」以及「外界作用在它身上的外力」向量圖，不包含它施予別人的力或內部力。',
          example: '推車問題中只畫推力與地面阻力，不畫車子推回手的力。'
        }
      ],
      quizQuestions: [
        {
          id: 'c2-q1',
          question: '一個物體所受的淨外力為零，下列哪一項敘述「一定正確」？',
          options: [
            { id: 'a', text: '物體一定靜止不動' },
            { id: 'b', text: '物體一定正在移動' },
            { id: 'c', text: '物體可能靜止，也可能等速度直線運動' },
            { id: 'd', text: '物體的速度一定在穩定改變' }
          ],
          correctId: 'c',
          explanation: 'ΣF⃗ = 0 只代表加速度 a⃗ = 0，亦即速度不變——可能是維持靜止（v=0），也可能是等速度前進。'
        },
        {
          id: 'c2-q2',
          question: '下列哪一種操作「不會」讓物體的加速度大小變為原本的兩倍？',
          options: [
            { id: 'a', text: '淨外力變為兩倍，質量不變' },
            { id: 'b', text: '所有作用力都變為兩倍，質量不變' },
            { id: 'c', text: '淨外力與質量同時都變為兩倍' },
            { id: 'd', text: '淨外力不變，質量減為一半' }
          ],
          correctId: 'c',
          explanation: 'a = ΣF / m。若分子與分母同時乘以 2，加速度大小維持原樣不變！'
        },
        {
          id: 'c2-q3',
          question: '個案 A 物體以 9.80 m/s 等速垂直下降；個案 B 物體以 9.80 m/s² 加速度垂直下落。哪一個有非零淨外力？',
          options: [
            { id: 'a', text: '兩者都有' },
            { id: 'b', text: '兩者都沒有' },
            { id: 'c', text: '只有 A 有' },
            { id: 'd', text: '只有 B 有' }
          ],
          correctId: 'd',
          explanation: 'A 等速（a = 0）代表空氣阻力與重力抵消，淨外力為 0；B 有加速度，必有非零淨外力。'
        }
      ],
      problems: [
        {
          id: 'c2-p1',
          label: '例題 4-2｜兩人合力推動拋錨汽車（基礎）',
          question: '一輛拋錨汽車質量為 1850 kg，兩人同向分別施力 275 N 與 395 N，路面摩擦阻力反向施力 560 N。求汽車的淨外力與加速度。',
          solution: [
            '設推力方向為 +x：ΣF = +275 + 395 − 560 = +110 N。',
            '由牛頓第二定律：a = ΣF / m = +110 / 1850 ≈ +0.059 m/s²（方向與推力相同）。'
          ]
        }
      ]
    },
    {
      slug: 'c3-second-law-2d',
      badge: '4-3',
      groupId: 'g1-newtons-laws',
      titleZh: '二維合力分解與運動預測',
      titleEn: "Vector Nature of Newton's Second Law",
      summaryZh: '把多個斜向力拆成 ΣFₓ = maₓ 與 ΣFᵧ = maᵧ，即時算出加速度方向與後續漂移軌跡。',
      estimatedMinutes: 7,
      learnSectionId: 'ch04-c3-learn',
      practiceSectionId: 'ch04-c3-practice',
      flashcards: [
        {
          id: 'c3-fc1',
          termZh: '牛頓第二定律分量形式',
          termEn: 'Component Form of ΣF⃗ = ma⃗',
          definition: '二維平面上合力與加速度各拆為正交分量：ΣFₓ = maₓ 且 ΣFᵧ = maᵧ，分別獨立計算。',
          example: '划槳向東施力 17 N、風向東偏北 67° 施力 15 N，分別加總 x、y 分量即可得加速度分量。'
        },
        {
          id: 'c3-fc2',
          termZh: '加速度與淨力同向',
          termEn: 'Direction of Acceleration',
          definition: '物體的加速度向量永遠嚴格指向「淨外力 ΣF⃗」的方向，但不一定與「速度 v⃗」方向相同。',
          example: '向東漂流的木筏若受到東北方淨風力，會獲得東北方加速度而漸漸轉向。'
        }
      ],
      quizQuestions: [
        {
          id: 'c3-q1',
          question: '兩個力同時作用在 27 kg 的物體上：一個 12 N 向南、一個 17 N 向西。它的加速度大小約是多少？',
          options: [
            { id: 'a', text: '0.19 m/s²' },
            { id: 'b', text: '0.77 m/s²' },
            { id: 'c', text: '1.07 m/s²' },
            { id: 'd', text: '2.90 m/s²' }
          ],
          correctId: 'b',
          explanation: '兩力互相垂直，合力大小 ΣF = √(12² + 17²) = √433 ≈ 20.8 N；a = 20.8 / 27 ≈ 0.77 m/s²。'
        },
        {
          id: 'c3-q2',
          question: '同時有兩個或多個力作用在一個物體上，它就「一定」會產生加速度嗎？',
          options: [
            { id: 'a', text: '一定會，只要有力就會加速' },
            { id: 'b', text: '不一定，若向量合力 ΣF⃗ = 0 則加速度為 0' },
            { id: 'c', text: '只有三個力才能互相抵消' },
            { id: 'd', text: '只有垂直的兩力才能抵消' }
          ],
          correctId: 'b',
          explanation: '只要各力在 x 與 y 方向的向量和同時為 0，物體就不會加速。'
        },
        {
          id: 'c3-q3',
          question: '在二維問題中套用牛頓第二定律時，為何常先選好座標軸再做分量拆解？',
          options: [
            { id: 'a', text: '因為力的大小會隨座標軸旋轉改變' },
            { id: 'b', text: '因為純量分量 ΣFₓ、ΣFᵧ 可直接用正負數加減，不必畫複雜幾何圖' },
            { id: 'c', text: '因為牛頓第二定律只有在直角座標才成立' },
            { id: 'd', text: '為了讓質量變成向量' }
          ],
          correctId: 'b',
          explanation: '分解到正交軸上後，就能把二維向量相加化簡為兩組獨立的一維代數加減運算。'
        }
      ],
      problems: [
        {
          id: 'c3-p1',
          label: '例題 4-3｜風力與划槳共同推動木筏（進階）',
          question: '木筏（含人總重 1300 kg）受向東划槳力 17 N，以及東偏北 67° 的風力 15 N（忽略水阻）。求加速度分量 aₓ 與 aᵧ。',
          solution: [
            'ΣFₓ = 17 + 15 cos 67° ≈ 17 + 5.86 = 22.86 N。',
            'ΣFᵧ = 0 + 15 sin 67° ≈ 13.81 N。',
            'aₓ = 22.86 / 1300 ≈ +0.018 m/s²；aᵧ = 13.81 / 1300 ≈ +0.011 m/s²。'
          ]
        }
      ]
    },
    {
      slug: 'c4-third-law',
      badge: '4-4',
      groupId: 'g1-newtons-laws',
      titleZh: '牛頓第三定律：作用與反作用力',
      titleEn: "Newton's Third Law: Action–Reaction Pairs",
      summaryZh: '理解成對出現的力「等大、反向、作用在不同物體上」，為何不會互相抵消？',
      estimatedMinutes: 6,
      learnSectionId: 'ch04-c4-learn',
      practiceSectionId: 'ch04-c4-practice',
      flashcards: [
        {
          id: 'c4-fc1',
          termZh: '牛頓第三定律',
          termEn: "Newton's Third Law",
          definition: 'A 對 B 施力時，B 必定同時對 A 施一個大小相等、方向相反的反作用力。兩力永遠成對出現，作用在「不同」物體上。',
          example: '太空人推太空船 +36 N，太空船同時反推太空人 −36 N。'
        },
        {
          id: 'c4-fc2',
          termZh: '同力不同加速度',
          termEn: 'Equal Forces, Different Accelerations',
          definition: '雖然作用力與反作用力大小完全相等，但因為分別作用在質量不同的兩個物體上，產生的加速度大小與質量成反比。',
          example: '父親與小女孩在冰上互推，兩人受一樣大的力，但質量較小的小女孩滑開的加速度更大。'
        }
      ],
      quizQuestions: [
        {
          id: 'c4-q1',
          question: '休旅車撞上靜止不動的機車。關於撞擊瞬間兩車各自承受的撞擊力，下列何者正確？',
          options: [
            { id: 'a', text: '休旅車較重，所以機車承受的力比較大' },
            { id: 'b', text: '機車靜止，所以休旅車承受的力比較大' },
            { id: 'c', text: '兩車承受的撞擊力大小完全相等、方向相反' },
            { id: 'd', text: '取決於兩車顏色與材質' }
          ],
          correctId: 'c',
          explanation: '依牛頓第三定律，兩者互施的作用力與反作用力永遠等大反向；只是機車質量小，加速度變化劇烈得多！'
        },
        {
          id: 'c4-q2',
          question: '兩位溜冰者各自拉著同一條輕繩互拉，保羅的加速度大小是湯姆的 1.25 倍。保羅與湯姆的質量比 (m_保羅 / m_湯姆) 是多少？',
          options: [
            { id: 'a', text: '1.25' },
            { id: 'b', text: '0.80' },
            { id: 'c', text: '0.67' },
            { id: 'd', text: '0.50' }
          ],
          correctId: 'b',
          explanation: '兩人受力大小 F 相等，m_保羅·a_保羅 = m_湯姆·a_湯姆，因此 m_保羅 / m_湯姆 = 1 / 1.25 = 0.80。'
        },
        {
          id: 'c4-q3',
          question: '既然作用力與反作用力大小相等、方向相反，為什麼兩者「不會」互相抵消讓物體永遠不會動？',
          options: [
            { id: 'a', text: '因為反作用力會慢一秒才出現' },
            { id: 'b', text: '因為這兩個力作用在「不同」的兩個物體上' },
            { id: 'c', text: '因為作用力總是略大於反作用力' },
            { id: 'd', text: '因為牛頓第三定律只在靜止時成立' }
          ],
          correctId: 'b',
          explanation: '只有作用在「同一個物體」上的兩個等大反向力才能彼此抵消；作用與反作用力分屬不同受體，各自產生獨立加速度。'
        }
      ],
      problems: [
        {
          id: 'c4-p1',
          label: '例題 4-4｜太空人推開太空船的加速度比（基礎）',
          question: '太空人質量 92 kg，太空船質量 11,000 kg。太空人用手推太空船施力 +36 N。求兩者各自的加速度。',
          solution: [
            '太空船受力 +36 N：a_S = +36 / 11,000 ≈ +0.0033 m/s²。',
            '太空人受反作用力 −36 N：a_A = −36 / 92 ≈ −0.39 m/s²。',
            '兩人受力大小完全相等，但太空人質量小得多，故退開的加速度超過太空船 100 倍！'
          ]
        }
      ]
    },
    {
      slug: 'c5-universal-gravitation',
      badge: '4-5',
      groupId: 'g2-common-forces',
      titleZh: '萬有引力與質量／重量之別',
      titleEn: 'Universal Gravitation & Weight',
      summaryZh: '探索平方反比定律 F = Gm₁m₂/r²，並分清恆定不變的「質量」與隨高度星球改變的「重量」。',
      estimatedMinutes: 7,
      learnSectionId: 'ch04-c5-learn',
      practiceSectionId: 'ch04-c5-practice',
      flashcards: [
        {
          id: 'c5-fc1',
          termZh: '萬有引力定律',
          termEn: "Newton's Law of Universal Gravitation",
          definition: '任何兩質點之間存在吸引力 F = G·m₁m₂ / r²，其中 G = 6.674 × 10⁻¹¹ N·m²/kg²，r 為兩均勻球體「球心距離」。',
          example: '把距離 r 拉遠為 2 倍，萬有引力會迅速縮小為原來的 1/4。'
        },
        {
          id: 'c5-fc2',
          termZh: '質量 vs. 重量',
          termEn: 'Mass vs. Weight',
          definition: '質量（kg）是物體的內在慣性，到哪裡都不變；重量 W = mg（N）是星球對物體的萬有引力，隨所在地與高度改變。',
          example: '月球探測車在月球上的重量只有地球的 1/6，但推它產生相同加速度所需的淨力卻跟地球一樣！'
        }
      ],
      quizQuestions: [
        {
          id: 'c5-q1',
          question: '一個物體從海平面被搬運到高山山頂時，下列哪一個物理量會改變？',
          options: [
            { id: 'a', text: '只有質量改變' },
            { id: 'b', text: '只有重量改變（略微變小）' },
            { id: 'c', text: '質量與重量都會改變' },
            { id: 'd', text: '兩者都完全不變' }
          ],
          correctId: 'b',
          explanation: '質量是內在屬性不變；山頂距離地心 r 略大，g 略小，因此重量 W = GmM_E/r² 略微減輕。'
        },
        {
          id: 'c5-q2',
          question: '另一星系有顆行星，質量是地球的 2 倍，半徑是地球的 3 倍。你在這顆行星上的重量會是地球重量的幾倍？',
          options: [
            { id: 'a', text: '2/3 ≈ 0.667 倍' },
            { id: 'b', text: '2/9 ≈ 0.222 倍' },
            { id: 'c', text: '2 倍' },
            { id: 'd', text: '4/9 ≈ 0.444 倍' }
          ],
          correctId: 'b',
          explanation: 'W ∝ M / R²。質量變 2 倍、半徑平方變 9 倍，因此重量為 2/9 ≈ 0.222 倍。'
        },
        {
          id: 'c5-q3',
          question: '月球漫遊車在月球上重量只有地球的 1/6。若想讓漫遊車在月球平地與地球平地產生「相同的加速度」，所需淨力如何比較？',
          options: [
            { id: 'a', text: '只需地球的 1/6' },
            { id: 'b', text: '與地球完全相同' },
            { id: 'c', text: '需要地球的 6 倍' },
            { id: 'd', text: '無法比較' }
          ],
          correctId: 'b',
          explanation: 'ΣF = ma 只取決於「質量 m」，與重量無關。漫遊車質量不變，故產生同加速度所需的淨力完全相同。'
        }
      ],
      problems: [
        {
          id: 'c5-p1',
          label: '例題 4-5｜哈伯太空望遠鏡在軌重量（進階）',
          question: '哈伯太空望遠鏡質量 11,600 kg，地球半徑 R_E = 6.38 × 10⁶ m，質量 M_E = 5.98 × 10²⁴ kg。求它在 (a) 地面 與 (b) 離地 598 km 軌道上的重量。',
          solution: [
            '(a) 地面 r = 6.38 × 10⁶ m：W = G·M_E·m / r² ≈ 1.14 × 10⁵ N。',
            '(b) 軌道 r = 6.38 × 10⁶ + 0.598 × 10⁶ = 6.98 × 10⁶ m：W ≈ 0.950 × 10⁵ N。',
            '注意：在軌道上望遠鏡仍有地面約 83% 的真實重量，並不是「零重力」！'
          ]
        }
      ]
    },
    {
      slug: 'c6-normal-apparent-weight',
      badge: '4-6',
      groupId: 'g2-common-forces',
      titleZh: '正向力與電梯視重變化',
      titleEn: 'Normal Force & Apparent Weight',
      summaryZh: '體會正向力 F_N 不一定等於 mg，並用電梯加速模擬破解超重、變輕與失重現象。',
      estimatedMinutes: 7,
      learnSectionId: 'ch04-c6-learn',
      practiceSectionId: 'ch04-c6-practice',
      flashcards: [
        {
          id: 'c6-fc1',
          termZh: '正向力',
          termEn: 'Normal Force (F_N)',
          definition: '接觸面施加在物體上、方向「垂直於接觸面」的分力，反映兩物體彼此擠壓的程度，不一定等於重量 mg。',
          example: '用手往下壓桌面上的書本，桌面正向力會大於書本重量；往上提繩則會使正向力變小。'
        },
        {
          id: 'c6-fc2',
          termZh: '視重',
          termEn: 'Apparent Weight',
          definition: '物體壓在體重計上的讀數，大小等於正向力 F_N = mg + ma（向上加速 a > 0；自由落體 a = −g 時視重為 0）。',
          example: '電梯向上啟動加速或向下煞車減速時，加速度都向上，體重計讀數都會大於真實體重。'
        }
      ],
      quizQuestions: [
        {
          id: 'c6-q1',
          question: '電梯內乘客的體重計讀數（視重）「大於」他的真實體重，代表電梯正在做什麼運動？',
          options: [
            { id: 'a', text: '向上等速上升' },
            { id: 'b', text: '向上加速，或向下減速' },
            { id: 'c', text: '向上減速，或向下加速' },
            { id: 'd', text: '自由落體' }
          ],
          correctId: 'b',
          explanation: 'F_N = mg + ma > mg 必須滿足加速度向上（a > 0），這對應「向上變快」或「向下煞車變慢」。'
        },
        {
          id: 'c6-q2',
          question: '一個 10 kg 的行李箱放在電梯內的體重計上（實重 98 N）。當體重計讀到 75 N 時，電梯加速度方向為何？',
          options: [
            { id: 'a', text: '向上' },
            { id: 'b', text: '向下' },
            { id: 'c', text: '為零' },
            { id: 'd', text: '無法判斷' }
          ],
          correctId: 'b',
          explanation: '視重 75 N < 實重 98 N，代表 F_N − mg < 0，因此加速度方向朝下。'
        },
        {
          id: 'c6-q3',
          question: '若把一疊實重 165 N 的書放在電梯體重計上，讀數正好也是 165 N。單憑這個讀數能否區分電梯是靜止還是以 2 m/s 等速上升？',
          options: [
            { id: 'a', text: '可以，等速上升會略重' },
            { id: 'b', text: '可以，等速上升會略輕' },
            { id: 'c', text: '無法區分，兩者加速度皆為零' },
            { id: 'd', text: '只有在真空才無法區分' }
          ],
          correctId: 'c',
          explanation: '靜止與等速直線運動都滿足 a = 0，正向力皆等於 mg = 165 N，單靠體重計無法分辨。'
        }
      ],
      problems: [
        {
          id: 'c6-p1',
          label: '例題 4-6｜電梯加速時的體重計讀數（基礎）',
          question: '一位實重 700 N（質量約 71.4 kg）的乘客站在電梯體重計上。求電梯以 (a) +2.0 m/s² 向上加速、(b) −2.0 m/s² 向下加速、(c) 鋼纜斷裂自由落體時的視重。',
          solution: [
            '套用視重公式 F_N = mg + ma：',
            '(a) 向上加速：700 + 71.4 × 2.0 ≈ 843 N（超重感）。',
            '(b) 向下加速：700 + 71.4 × (−2.0) ≈ 557 N（變輕感）。',
            '(c) 自由落體（a = −9.8 m/s²）：700 − 700 = 0 N（完全失重）。'
          ]
        }
      ]
    },
    {
      slug: 'c7-static-kinetic-friction',
      badge: '4-7',
      groupId: 'g2-common-forces',
      titleZh: '靜摩擦力與動摩擦力',
      titleEn: 'Static & Kinetic Frictional Forces',
      summaryZh: '切換不同材質表面並推動木箱，觀察靜摩擦「自動匹配外力」直到突圍滑動降為動摩擦。',
      estimatedMinutes: 8,
      learnSectionId: 'ch04-c7-learn',
      practiceSectionId: 'ch04-c7-practice',
      flashcards: [
        {
          id: 'c7-fc1',
          termZh: '最大靜摩擦力',
          termEn: 'Maximum Static Friction (f_s,max)',
          definition: '物體未滑動時，靜摩擦力 fₛ 自動抵消外力，可取 0 到上限 f_s,max = μₛ F_N 之間的任意值。',
          example: '一旦水平推力超過 μₛ F_N，物體就會「破冰」開始滑動。'
        },
        {
          id: 'c7-fc2',
          termZh: '動摩擦力',
          termEn: 'Kinetic Friction (fₖ)',
          definition: '兩接觸面發生相對滑動時的阻力 fₖ = μₖ F_N。對大多數乾燥表面，μₖ < μₛ，因此維持滑動比起步更容易。',
          example: '乾橡膠在水泥地 μₛ ≈ 1.0、μₖ ≈ 0.8；冰面摩擦係數極小。'
        }
      ],
      quizQuestions: [
        {
          id: 'c7-q1',
          question: '某木箱與地面間的摩擦係數滿足 μₛ = 1.4 μₖ。下列哪一項敘述正確？',
          options: [
            { id: 'a', text: '靜摩擦力永遠是動摩擦力的 1.4 倍' },
            { id: 'b', text: '動摩擦力永遠是靜摩擦力的 1.4 倍' },
            { id: 'c', text: '「最大」靜摩擦力是動摩擦力的 1.4 倍' },
            { id: 'd', text: '接觸面積越大，摩擦力越大' }
          ],
          correctId: 'c',
          explanation: '靜摩擦力可從 0 到 μₛF_N 變化；只有到達上限 f_s,max = μₛF_N 時，才固定為動摩擦 μₖF_N 的 1.4 倍。'
        },
        {
          id: 'c7-q2',
          question: '想在有摩擦力的平地上以等速度移動一具沉重雪橇（斜向施力角度 θ 固定）。「斜向上拉」與「斜向下推」，哪個省力？',
          options: [
            { id: 'a', text: '斜向上拉比較省力（正向力變小、摩擦變小）' },
            { id: 'b', text: '斜向下推比較省力' },
            { id: 'c', text: '兩者完全一樣' },
            { id: 'd', text: '取決於雪橇顏色' }
          ],
          correctId: 'a',
          explanation: '斜向上拉的垂直分力會幫忙分擔重量，降低地面正向力 F_N，連帶縮小摩擦力 fₖ = μₖF_N，因此更省力！'
        },
        {
          id: 'c7-q3',
          question: '把一個紙箱放在電梯地板上，分別在 (a) 靜止、(b) 向上加速、(c) 向下加速 時推動它開始滑動。所需最大推力由小到大排序為何？',
          options: [
            { id: 'a', text: '(a) < (b) < (c)' },
            { id: 'b', text: '(c) < (a) < (b)' },
            { id: 'c', text: '(b) < (a) < (c)' },
            { id: 'd', text: '三者相同' }
          ],
          correctId: 'b',
          explanation: '起步推力 f_s,max = μₛF_N。向下加速時 F_N 最小，向上加速時 F_N 最大，因此順序為 (c) < (a) < (b)。'
        }
      ],
      problems: [
        {
          id: 'c7-p1',
          label: '例題 4-7｜滑雪者被拖纜拉動的啟動臨界力（基礎）',
          question: '一位 59 kg 的滑雪者靜止站在水平雪地上，雪板與雪地的靜摩擦係數 μₛ = 0.14。求拖纜在不讓她移動的情況下能施加的最大水平拉力。',
          solution: [
            '垂直方向平衡：F_N = mg = 59 × 9.80 = 578.2 N。',
            '最大靜摩擦力：f_s,max = μₛ F_N = 0.14 × 578.2 ≈ 81 N。',
            '因此拖纜拉力超過 81 N 時，滑雪者才會開始往前加速滑動。'
          ]
        }
      ]
    },
    {
      slug: 'c8-tension-and-pulleys',
      badge: '4-8',
      groupId: 'g2-common-forces',
      titleZh: '張力傳遞與無質量理想滑輪',
      titleEn: 'Tension Force & Ideal Pulleys',
      summaryZh: '破解拔河與綁樹繩張力的經典迷思，並觀察多段滑輪繩索如何倍增向上拉力。',
      estimatedMinutes: 6,
      learnSectionId: 'ch04-c8-learn',
      practiceSectionId: 'ch04-c8-practice',
      flashcards: [
        {
          id: 'c8-fc1',
          termZh: '張力',
          termEn: 'Tension (T)',
          definition: '繩索或纜繩內部處處存在的拉伸力，對兩端連接的物體皆沿繩索方向施以拉力。',
          example: '兩隊各用 500 N 僵持拔河時，繩內張力是 500 N（不是 1000 N！）。'
        },
        {
          id: 'c8-fc2',
          termZh: '理想無質量繩與滑輪',
          termEn: 'Massless Rope & Frictionless Pulley',
          definition: '當繩索質量與滑輪摩擦可忽略時，同一條連續繩索繞過滑輪後，整條繩子上的張力大小處處相等。',
          example: '洗窗工人的吊籃系統若由 3 段向上繩段共同支撐，只要拉出 540 N 即可產生 3 × 540 = 1620 N 的總升力！'
        }
      ],
      quizQuestions: [
        {
          id: 'c8-q1',
          question: '五人對五人拔河勢均力敵僵持中（每人拉力 F）。若把同一條繩子一端綁在樹上，十人同側一起拉（每人仍施力 F），哪種情況繩子張力較大？',
          options: [
            { id: 'a', text: '五對五拔河較大' },
            { id: 'b', text: '十人拉綁樹的繩子較大（變為兩倍）' },
            { id: 'c', text: '兩種情況張力一樣大' },
            { id: 'd', text: '綁樹那條張力為零' }
          ],
          correctId: 'b',
          explanation: '五對五僵持時繩內張力為 5F；十人同向拉綁樹的繩子時，樹幹反拉 10F，繩內張力變為 10F（兩倍）！'
        },
        {
          id: 'c8-q2',
          question: '關於理想無質量繩索繞過無摩擦定滑輪的敘述，下列何者正確？',
          options: [
            { id: 'a', text: '滑輪兩側的繩子張力必然不相等' },
            { id: 'b', text: '滑輪只改變力的方向，整條繩上張力大小維持不變' },
            { id: 'c', text: '滑輪會讓張力加倍' },
            { id: 'd', text: '繩子越長張力越大' }
          ],
          correctId: 'b',
          explanation: '理想滑輪與輕繩不會消耗施力，因此張力大小原封不動地傳遞到另一端。'
        },
        {
          id: 'c8-q3',
          question: '一位雜技演員原本靜止吊在垂直繩上，接著開始用手「加速往上爬」。往上加速爬時，繩子的張力如何變化？',
          options: [
            { id: 'a', text: '比靜止吊著時更小' },
            { id: 'b', text: '與靜止吊著時相同' },
            { id: 'c', text: '比靜止吊著時更大' },
            { id: 'd', text: '瞬間歸零' }
          ],
          correctId: 'c',
          explanation: '向上加速代表 ΣFᵧ = T − mg = ma > 0，因此 T = mg + ma 大於靜止時的 mg。'
        }
      ],
      problems: [
        {
          id: 'c8-p1',
          label: '例題 4-8｜洗窗吊籃的滑輪省力加速（進階）',
          question: '洗窗工人與吊籃總質量 155 kg，他向下拉繩施力 540 N，而同一條繩子共以 3 段平行向上拉住吊籃系統（忽略繩與滑輪質量）。求吊籃的向上加速度。',
          solution: [
            '總重量 W = mg = 155 × 9.80 = 1519 N。',
            '向上共有 3 段張力 T = 540 N，總升力 = 3 × 540 = 1620 N。',
            '由 ΣFᵧ = maᵧ：aᵧ = (1620 − 1519) / 155 ≈ +0.65 m/s²。'
          ]
        }
      ]
    },
    {
      slug: 'c9-static-equilibrium',
      badge: '4-9',
      groupId: 'g3-applications',
      titleZh: '平衡應用：ΣFₓ = 0 與 ΣFᵧ = 0',
      titleEn: 'Equilibrium Applications',
      summaryZh: '調整對稱吊繩角度與噴射機爬升推力，即時驗證所有方向力分量相加歸零。',
      estimatedMinutes: 7,
      learnSectionId: 'ch04-c9-learn',
      practiceSectionId: 'ch04-c9-practice',
      flashcards: [
        {
          id: 'c9-fc1',
          termZh: '力學平衡條件',
          termEn: 'Condition of Equilibrium',
          definition: '物體加速度為零（靜止或等速度直線運動）即為平衡狀態，滿足 ΣFₓ = 0 且 ΣFᵧ = 0。',
          example: '斜向 30° 等速直線爬升的噴射機雖然在飛，但加速度為 0，仍然處於平衡狀態！'
        },
        {
          id: 'c9-fc2',
          termZh: '水平拉繩極限',
          termEn: 'Impossible Horizontal Cable',
          definition: '當重物掛在繩中央時，對稱張力 T = W / (2 sinθ)。若想把繩子拉到完全水平（θ → 0°），張力 T 會趨近無窮大！',
          example: '無論兩個人拉得多用力，曬衣繩掛上濕衣服後都一定會稍微下垂。'
        }
      ],
      quizQuestions: [
        {
          id: 'c9-q1',
          question: '一架噴射機以「固定速率沿直線斜向上 30°」飛行。下列敘述何者正確？',
          options: [
            { id: 'a', text: '它正在往上飛，所以一定不處於平衡狀態' },
            { id: 'b', text: '它處於平衡狀態，因為速度的大小與方向都沒變（a⃗ = 0）' },
            { id: 'c', text: '它處於平衡狀態，所以引擎推力必為零' },
            { id: 'd', text: '它的重量與升力必須大小相等' }
          ],
          correctId: 'b',
          explanation: '平衡的唯一判準是 a⃗ = 0。只要等速直線飛行，即使在爬升，合力仍為 0。'
        },
        {
          id: 'c9-q2',
          question: '把一個重物掛在繩索正中央，兩端往左右拉以保持平衡。請問能否將繩索拉到「完全水平（不帶任何下垂角度）」？',
          options: [
            { id: 'a', text: '可以，只要兩端拉力各等於重物一半' },
            { id: 'b', text: '可以，只要使用超強鋼索拉出兩倍重量' },
            { id: 'c', text: '不可能，若完全水平將沒有任何向上分力抵消重力' },
            { id: 'd', text: '只有在真空環境才可以' }
          ],
          correctId: 'c',
          explanation: '由 T = W / (2 sinθ)，當 θ → 0° 時 sinθ → 0，必須有無限大的張力才能平衡垂直重力，物理上做不到。'
        },
        {
          id: 'c9-q3',
          question: '跳傘員張開降落傘後，在最後階段以等速度垂直下降（無側風）。下列敘述何者正確？',
          options: [
            { id: 'a', text: '處於平衡狀態，因向下重力與向上傘阻力大小相等抵消' },
            { id: 'b', text: '不處於平衡狀態，因為他仍在移動' },
            { id: 'c', text: '處於平衡狀態，因為已經沒有重力作用' },
            { id: 'd', text: '他正在向上加速' }
          ],
          correctId: 'a',
          explanation: '等速下降時 a = 0，重力與空氣阻力剛好等大反向抵消。'
        }
      ],
      problems: [
        {
          id: 'c9-p1',
          label: '例題 4-9｜等速斜向上飛行的噴射機受力（基礎）',
          question: '噴射機重量 W = 86,500 N，沿仰角 30.0° 直線等速爬升，引擎沿機身前推 T = 103,000 N。以平行航向為 +x、垂直機翼為 +y，求空氣阻力 R 與升力 L。',
          solution: [
            '重量在旋轉座標軸上的分量：Wₓ = −W sin 30.0° = −43,250 N；Wᵧ = −W cos 30.0° ≈ −74,911 N。',
            '由 ΣFₓ = 0：T − R − W sin 30.0° = 0 → R = 103,000 − 43,250 = 59,750 N。',
            '由 ΣFᵧ = 0：L − W cos 30.0° = 0 → L ≈ 74,900 N。'
          ]
        }
      ]
    },
    {
      slug: 'c10-nonequilibrium-systems',
      badge: '4-10',
      groupId: 'g3-applications',
      titleZh: '非平衡加速與斜面連接體系統',
      titleEn: 'Nonequilibrium & Connected Systems',
      summaryZh: '分別為斜面滑塊與垂吊重物畫出自由體圖，聯立求解共同加速度 a 與繩張力 T。',
      estimatedMinutes: 8,
      learnSectionId: 'ch04-c10-learn',
      practiceSectionId: 'ch04-c10-practice',
      flashcards: [
        {
          id: 'c10-fc1',
          termZh: '連接體共同加速度',
          termEn: 'Shared System Acceleration',
          definition: '用繃緊輕繩或拖桿相連的兩個物體，在沿各自座標軸前進時擁有相同大小的加速度 a，且繩內張力大小相等。',
          example: '斜面滑塊往右上滑動的加速度大小，等於垂吊重物往下落的加速度大小。'
        },
        {
          id: 'c10-fc2',
          termZh: '系統解題兩步法',
          termEn: 'Two-Equation Strategy',
          definition: '分別為每個物體建立獨立自由體圖與 ΣF = ma 方程式，兩式相加即可消去張力 T 求出加速度 a，再代回求 T。',
          example: '無摩擦斜面上：a = (m₂g − m₁g sinθ) / (m₁ + m₂)。'
        }
      ],
      quizQuestions: [
        {
          id: 'c10-q1',
          question: '兩箱子 m₁、m₂（m₂ > m₁）在無摩擦水平面相貼。以相同水平推力 F 從左推向 m₁（情況 A）與從左推向 m₂（情況 B），哪種情況兩箱之間的接觸力較大？',
          options: [
            { id: 'a', text: '情況 A（推小箱推大箱）接觸力較大' },
            { id: 'b', text: '情況 B（推大箱推小箱）接觸力較大' },
            { id: 'c', text: '兩種情況接觸力一樣大' },
            { id: 'd', text: '接觸力必等於 F' }
          ],
          correctId: 'a',
          explanation: '兩情況整體加速度 a = F/(m₁+m₂) 相同。接觸力只需要推動「前面那箱」：情況 A 推較重的 m₂，因此接觸力 m₂a 較大！'
        },
        {
          id: 'c10-q2',
          question: '在卡車拖著拖車加速前進時，如果只想求出「拖桿內部的張力 T」，應該採取哪種做法？',
          options: [
            { id: 'a', text: '把卡車與拖車合起來當成單一物體列式' },
            { id: 'b', text: '必須分開畫至少其中一輛車的自由體圖，把張力變成外力' },
            { id: 'c', text: '直接把推進力除以 2' },
            { id: 'd', text: '假設張力等於零' }
          ],
          correctId: 'b',
          explanation: '若視為整體，張力成為內力會互相抵消而消失；必須獨立分析拖車（或卡車）才能把張力顯現出來求解。'
        },
        {
          id: 'c10-q3',
          question: '斜面滑塊 m₁ 經無摩擦滑輪連著垂吊重物 m₂（m₁ 在傾角 θ 的無摩擦斜面上）。在什麼條件下系統會處於平衡不滑動？',
          options: [
            { id: 'a', text: 'm₁ = m₂' },
            { id: 'b', text: 'm₂ = m₁ sinθ' },
            { id: 'c', text: 'm₂ = m₁ cosθ' },
            { id: 'd', text: '永遠不可能平衡' }
          ],
          correctId: 'b',
          explanation: '當垂吊重量 m₂g 剛好等於滑塊沿斜面下滑分力 m₁g sinθ 時，合力為零，加速度 a = 0。'
        }
      ],
      problems: [
        {
          id: 'c10-p1',
          label: '例題 4-10｜無摩擦斜面滑輪連接體（進階）',
          question: '滑塊 m₁ = 8.00 kg 位於無摩擦 30.0° 斜面上，以輕繩經理想滑輪連接垂吊重物 m₂ = 22.0 kg。求系統的加速度 a 與繩張力 T。',
          solution: [
            '滑塊沿斜面：T − m₁g sin 30.0° = m₁a（向上為正）。',
            '垂吊重物鉛直向下：m₂g − T = m₂a。',
            '兩式相加消去 T：a = (m₂ − m₁ sin 30.0°)g / (m₁ + m₂) = (22.0 − 4.00)(9.80) / 30.0 ≈ 5.88 m/s²。',
            '代回求張力：T = m₂(g − a) = 22.0 × (9.80 − 5.88) ≈ 86.2 N。'
          ]
        }
      ]
    }
  ],
  reviewSectionId: 'ch04-review',
  reviewQuizQuestions: [
    {
      id: 'rev-q1',
      question: '一個箱子以等速度在水平地面滑行，若此時撤去所有水平力（包含摩擦力），箱子會怎麼運動？',
      options: [
        { id: 'a', text: '立刻停住' },
        { id: 'b', text: '逐漸減速直到停下' },
        { id: 'c', text: '永遠維持原本速度直線前進' },
        { id: 'd', text: '慢慢加速' }
      ],
      correctId: 'c',
      explanation: '依據牛頓第一定律，不受淨外力時物體將永遠保持原本的速度大小與方向。'
    },
    {
      id: 'rev-q2',
      question: '一輛汽車質量 1500 kg，從靜止開始在淨外力 3000 N 推動下前進。它的加速度是多少？',
      options: [
        { id: 'a', text: '0.5 m/s²' },
        { id: 'b', text: '2.0 m/s²' },
        { id: 'c', text: '4.5 m/s²' },
        { id: 'd', text: '9.8 m/s²' }
      ],
      correctId: 'b',
      explanation: '由 ΣF = ma 得 a = 3000 / 1500 = 2.0 m/s²。'
    },
    {
      id: 'rev-q3',
      question: '一位母親在無摩擦冰面上推開體重只有她一半的女兒。關於兩人受力與加速度，何者正確？',
      options: [
        { id: 'a', text: '女兒受力較大，加速度相同' },
        { id: 'b', text: '兩人受力等大反向，但女兒的加速度大小是母親的兩倍' },
        { id: 'c', text: '母親受力較大，女兒加速度較大' },
        { id: 'd', text: '兩人受力與加速度都相同' }
      ],
      correctId: 'b',
      explanation: '作用與反作用力必等大反向；女兒質量為母親一半，故 a = F/m 加速度大小變為兩倍。'
    },
    {
      id: 'rev-q4',
      question: '在地球表面重 784 N 的物體（g = 9.80 m/s²），如果把它帶到重力只有地球 38% 的水星上，它的「質量」是多少？',
      options: [
        { id: 'a', text: '30.4 kg' },
        { id: 'b', text: '80.0 kg' },
        { id: 'c', text: '211 kg' },
        { id: 'd', text: '298 kg' }
      ],
      correctId: 'b',
      explanation: '地球上 m = W/g = 784 / 9.80 = 80.0 kg；質量不隨星球改變，在水星上依然是 80.0 kg。'
    },
    {
      id: 'rev-q5',
      question: '自然界目前公認的三種基本作用力不包含下列哪一項？',
      options: [
        { id: 'a', text: '重力' },
        { id: 'b', text: '強核力' },
        { id: 'c', text: '電弱力（含電磁力與弱核力）' },
        { id: 'd', text: '摩擦力' }
      ],
      correctId: 'd',
      explanation: '摩擦力、正向力與張力都源自原子分子間的電磁交互作用，屬於非基本力。'
    },
    {
      id: 'rev-q6',
      question: '你站在電梯裡的體重計上（實重 600 N），電梯原本等速上升，接著開始減速停下。減速期間體重計讀數如何？',
      options: [
        { id: 'a', text: '大於 600 N' },
        { id: 'b', text: '小於 600 N' },
        { id: 'c', text: '維持 600 N' },
        { id: 'd', text: '瞬間變成 0 N' }
      ],
      correctId: 'b',
      explanation: '向上減速代表加速度朝下（a < 0），因此視重 F_N = mg + ma < 600 N。'
    },
    {
      id: 'rev-q7',
      question: '一輛雪橇以初速 4.0 m/s 在水平雪地上滑行減速直到停下（μₖ = 0.050）。這段滑行停止距離是否與雪橇總質量有關？',
      options: [
        { id: 'a', text: '越重滑越遠' },
        { id: 'b', text: '越輕滑越遠' },
        { id: 'c', text: '無關，質量 m 會在加速度公式中約分消掉' },
        { id: 'd', text: '取決於接觸面積' }
      ],
      correctId: 'c',
      explanation: 'a = −fₖ/m = −μₖmg/m = −μₖg，質量 m 被消掉，因此停止距離 x = v₀²/(2μₖg) ≈ 16 m 與質量無關！'
    },
    {
      id: 'rev-q8',
      question: '三個相同箱子用相同大小的力 F 推動或拉動（A 水平推、B 斜向上拉、C 斜向下推）。它們滑行時的動摩擦力由小到大排序為何？',
      options: [
        { id: 'a', text: 'B < A < C' },
        { id: 'b', text: 'C < A < B' },
        { id: 'c', text: 'A < B < C' },
        { id: 'd', text: '三者相同' }
      ],
      correctId: 'a',
      explanation: '斜向上拉（B）減輕正向力 F_N 最小；水平推（A）中等；斜向下推（C）加重 F_N 最大。故動摩擦力 B < A < C。'
    },
    {
      id: 'rev-q9',
      question: '兩個完全相同的箱子用輕繩連在一起，施以水平力 176 N 拉動前箱，兩箱在有摩擦的地板上「等速前進」。連結兩箱的繩子張力 T 是多少？',
      options: [
        { id: 'a', text: '176 N' },
        { id: 'b', text: '88 N' },
        { id: 'c', text: '44 N' },
        { id: 'd', text: '0 N' }
      ],
      correctId: 'b',
      explanation: '等速代表總外力 176 N 剛好抵消兩箱相同的摩擦力（各 88 N）。對後箱而言，張力 T 必須抵消它自己的 88 N 摩擦，故 T = 88 N。'
    },
    {
      id: 'rev-q10',
      question: '下列哪一種情況的物體「一定不處於」力學平衡狀態？',
      options: [
        { id: 'a', text: '靜止在桌面的書本' },
        { id: 'b', text: '等速度直線上升的熱氣球' },
        { id: 'c', text: '剛從懸崖丟出且忽略空氣阻力的石頭' },
        { id: 'd', text: '張開降落傘後等速下落的跳傘員' }
      ],
      correctId: 'c',
      explanation: '下落的石頭只受向下重力作用，加速度為 g ≠ 0，因此並不處於平衡狀態。'
    }
  ]
}
