import type { ChapterConceptMap } from './types'

export const CH09_CONCEPT_MAP: ChapterConceptMap = {
  chapterNumber: 9,
  chapterKey: 'ch09',
  partLabel: 'Part II · 轉動與簡諧運動 (Rotation & Oscillations) · Chapter 9',
  titleZh: '轉動動力學',
  subtitleEn: 'Rotational Dynamics',
  introStory:
    '為什麼高聳的塔式起重機必須在後方掛著巨大配重塊？為什麼滑冰選手收起手臂就能瞬間加速旋轉？而實心球、圓柱與空心圓環從斜坡頂端同時滾下時，又是誰最先抵達終點？「力矩、轉動慣量與角動量」揭開了剛體旋轉世界背後的全部法則。',
  groups: [
    {
      id: 'g1-torque-equilibrium',
      labelZh: '力矩與靜力平衡',
      labelEn: 'Torque & Equilibrium',
      descriptionZh: '掌握力臂與力矩定義、剛體三平衡條件，以及重心位置與過彎翻覆穩定度。',
      color: 'indigo'
    },
    {
      id: 'g2-inertia-dynamics',
      labelZh: '轉動慣量與動力學',
      labelEn: 'Inertia & Rotational Dynamics',
      descriptionZh: '理解質量分布如何決定轉動慣量 I，並套用轉動版牛頓第二定律 Στ = Iα。',
      color: 'amber'
    },
    {
      id: 'g3-energy-ang-momentum',
      labelZh: '轉動能量與角動量守恆',
      labelEn: 'Energy & Angular Momentum',
      descriptionZh: '破解滾動競速之謎，並探索角動量守恆下的旋轉加速與克卜勒等面積定律。',
      color: 'emerald'
    }
  ],
  concepts: [
    {
      slug: 'c1-torque-and-lever-arm',
      badge: '9-1',
      groupId: 'g1-torque-equilibrium',
      titleZh: '力矩與力臂',
      titleEn: 'Torque & Lever Arm',
      summaryZh: '從推門把與阿基里斯腱直覺理解 τ = Fℓ，並區分逆時針 (+) 與順時針 (−) 力矩。',
      estimatedMinutes: 6,
      learnSectionId: 'ch09-c1-learn',
      practiceSectionId: 'ch09-c1-practice',
      flashcards: [
        {
          id: 'ch09-c1-fc1',
          termZh: '力矩',
          termEn: 'Torque (τ)',
          definition: '衡量施力讓物體繞軸轉動的能力：τ = Fℓ，單位為 N·m。逆時針轉動趨勢約定為正（+），順時針為負（−）。',
          example: '推門把（遠離門軸且垂直門板）能得到最大的力臂 ℓ 與最省力的力矩。'
        },
        {
          id: 'ch09-c1-fc2',
          termZh: '力臂',
          termEn: 'Lever Arm (ℓ)',
          definition: '從轉軸到「力的作用線」之間的垂直距離：ℓ = r sin θ。當作用線通過轉軸時 ℓ = 0，力矩為零。',
          example: '對準門軸用力推門，就算力氣再大，力矩依然為 0，門不會轉動。'
        }
      ],
      quizQuestions: [
        {
          id: 'ch09-c1-q1',
          question: '以 55 N 的力推一扇寬 0.80 m 的門，下列哪種推法產生的力矩最大？',
          options: [
            { id: 'a', text: '在門緣（0.80 m）處垂直於門面推' },
            { id: 'b', text: '在門緣（0.80 m）處斜向 30° 推' },
            { id: 'c', text: '在距門軸 0.40 m 處垂直於門面推' },
            { id: 'd', text: '沿門板方向對準門軸推' }
          ],
          correctId: 'a',
          explanation: '垂直於門面且距門軸最遠時力臂 ℓ = 0.80 m 最大，力矩 τ = 55 × 0.80 = 44 N·m。'
        },
        {
          id: 'ch09-c1-q2',
          question: '阿基里斯腱以 720 N 的力拉動腳跟，作用點距踝關節 r = 0.036 m，力與 r 夾角約為 35°（力臂 ℓ = r sin 35°）。產生之順時針力矩量值約為何？',
          options: [
            { id: 'a', text: '14.9 N·m' },
            { id: 'b', text: '21.2 N·m' },
            { id: 'c', text: '25.9 N·m' },
            { id: 'd', text: '44.0 N·m' }
          ],
          correctId: 'a',
          explanation: 'τ = 720 × 0.036 × sin 35° ≈ 14.9 N·m。'
        },
        {
          id: 'ch09-c1-q3',
          question: '當作用力的作用線正好通過轉軸時，此力產生的力矩是多少？',
          options: [
            { id: 'a', text: '等於力 F 的大小' },
            { id: 'b', text: '等於 0 N·m' },
            { id: 'c', text: '趨近無限大' },
            { id: 'd', text: '等於 F²' }
          ],
          correctId: 'b',
          explanation: '作用線過轉軸時垂直距離（力臂）ℓ = 0，故 τ = F × 0 = 0。'
        }
      ],
      problems: [
        {
          id: 'ch09-c1-p1',
          label: '比較不同推門位置的力矩',
          question: '對同一扇門施加 55 N 的垂直推力，分別在距門軸 (a) 0.80 m、(b) 0.60 m、(c) 0 m（門軸上）施力，求三者的力矩。',
          solution: [
            '提示：直接代入 τ = Fℓ。',
            '步驟 1 (a)：τ = 55 × 0.80 = 44 N·m。',
            '步驟 2 (b)：τ = 55 × 0.60 = 33 N·m。',
            '步驟 3 (c)：τ = 55 × 0 = 0 N·m。'
          ]
        }
      ]
    },
    {
      slug: 'c2-rigid-body-equilibrium',
      badge: '9-2',
      groupId: 'g1-torque-equilibrium',
      titleZh: '剛體平衡',
      titleEn: 'Rigid-Body Equilibrium',
      summaryZh: '運用 ΣF_x = 0、ΣF_y = 0 與 Στ = 0 求解跳水板支點反力與靠牆梯子的靜摩擦力。',
      estimatedMinutes: 7,
      learnSectionId: 'ch09-c2-learn',
      practiceSectionId: 'ch09-c2-practice',
      flashcards: [
        {
          id: 'ch09-c2-fc1',
          termZh: '剛體平衡三條件',
          termEn: 'Conditions for Rigid-Body Equilibrium',
          definition: '系統線加速度與角加速度皆為零：ΣF_x = 0、ΣF_y = 0、Στ = 0。注意「等速移動＋等角速度轉動」也屬於平衡！',
          example: '塔式起重機吊起貨物靜止懸空時，配重力矩與貨物力矩相互抵銷。'
        },
        {
          id: 'ch09-c2-fc2',
          termZh: '任意選取轉軸技巧',
          termEn: 'Strategic Pivot Choice',
          definition: '平衡剛體對「空間中任意一點」的淨力矩皆為零；實戰中常把轉軸選在未知力最多交會處，以消去未知項。',
          example: '算靠牆梯子時，常選梯腳接觸地面處當轉軸，一次消去地面正向力與摩擦力。'
        }
      ],
      quizQuestions: [
        {
          id: 'ch09-c2-q1',
          question: '跳水板左端以螺栓固定（提供下拉力 F₁），距左端 1.40 m 處有支點（上推力 F₂），體重 530 N 的跳水員站在距左端 3.90 m 處。忽略板重時，支點推力 F₂ 最接近多少？',
          options: [
            { id: 'a', text: '530 N' },
            { id: 'b', text: '946 N' },
            { id: 'c', text: '1480 N' },
            { id: 'd', text: '2070 N' }
          ],
          correctId: 'c',
          explanation: '以左端螺栓為轉軸：F₂ × 1.40 = 530 × 3.90 ⇒ F₂ ≈ 1476 N（約 1480 N，遠大於跳水員體重！）。'
        },
        {
          id: 'ch09-c2-q2',
          question: '關於「剛體處於平衡狀態」，下列敘述何者正確？',
          options: [
            { id: 'a', text: '剛體絕對必須靜止不動' },
            { id: 'b', text: '只要合力為零，剛體一定平衡（不需管力矩）' },
            { id: 'c', text: '合力與淨力矩皆為零；允許等速平移或等角速度旋轉' },
            { id: 'd', text: '不能有任何摩擦力存在' }
          ],
          correctId: 'c',
          explanation: '平衡條件是 a = 0 與 α = 0，例如等速滾動的腳踏車輪即處於動態平衡。'
        },
        {
          id: 'ch09-c2-q3',
          question: '計算靠牆梯子的靜力平衡時，把「轉軸」改選在梯子頂端靠牆處，計算出來的牆面推力會如何？',
          options: [
            { id: 'a', text: '變大一倍' },
            { id: 'b', text: '變小一半' },
            { id: 'c', text: '完全不變' },
            { id: 'd', text: '變成負值' }
          ],
          correctId: 'c',
          explanation: '平衡剛體對任意轉軸的淨力矩皆為零，實際物理受力不隨解題所選轉軸而改變。'
        }
      ],
      problems: [
        {
          id: 'ch09-c2-p1',
          label: '消防員爬上靠牆梯子',
          question: '一支長 8.00 m、重 355 N 的均勻梯子（重心在中點）斜靠在光滑無摩擦的垂直牆面，與水平地面夾角 50.0°。一位重 875 N 的消防員爬到距梯腳 6.30 m 處時，求光滑牆面的水平推力 P 與地面靜摩擦力。',
          solution: [
            '提示：以梯腳為轉軸列出 Στ = 0，注意牆面垂直高度為 8.00 sin 50°。',
            '步驟 1：Στ = 0 ⇒ P × (8.00 sin 50.0°) = 355(4.00 cos 50.0°) + 875(6.30 cos 50.0°)。',
            '步驟 2：P = [(1420 + 5512.5) × cos 50°] / (8.00 × sin 50°) ≈ 727 N。',
            '步驟 3：由 ΣF_x = 0 得地面靜摩擦力 fₛ = P ≈ 727 N。'
          ]
        }
      ]
    },
    {
      slug: 'c3-center-of-gravity-and-stability',
      badge: '9-3',
      groupId: 'g1-torque-equilibrium',
      titleZh: '重心與翻覆穩定度',
      titleEn: 'Center of Gravity & Stability',
      summaryZh: '計算一維重心位置，並透過 SUV 靜態穩定因子 SSF = d/(2h) 理解過彎側翻極限。',
      estimatedMinutes: 6,
      learnSectionId: 'ch09-c3-learn',
      practiceSectionId: 'ch09-c3-practice',
      flashcards: [
        {
          id: 'ch09-c3-fc1',
          termZh: '重心',
          termEn: 'Center of Gravity (cg)',
          definition: '計算總重力產生的力矩時，可視為整個物體重量集中作用的位置。在均勻重力場中重心與質心重合，且不一定在物體材料內部（如光碟片中央孔洞）。',
          example: '貨機載貨過於靠後，重心跑到主輪後方時，整個機頭會往後翹起坐倒在停機坪上。'
        },
        {
          id: 'ch09-c3-fc2',
          termZh: '靜態穩定因子',
          termEn: 'Static Stability Factor (SSF)',
          definition: 'SSF = d / (2h)，其中 d 為左右輪距、h 為重心離地高度。車輛過彎不側翻的理論極限車速為 v_max = √(r g × SSF)。',
          example: '低底盤、寬輪距的跑車 SSF 高，極難翻車；高重心的 SUV 則較易在急轉彎時側翻。'
        }
      ],
      quizQuestions: [
        {
          id: 'ch09-c3-q1',
          question: '手臂由上臂（17 N, x = 0.13 m）、前臂（11 N, x = 0.38 m）與手掌（4.2 N, x = 0.61 m）組成，整隻手臂重心位置 x_cg 最接近多少？',
          options: [
            { id: 'a', text: '0.19 m' },
            { id: 'b', text: '0.28 m' },
            { id: 'c', text: '0.37 m' },
            { id: 'd', text: '0.45 m' }
          ],
          correctId: 'b',
          explanation: 'x_cg = (17×0.13 + 11×0.38 + 4.2×0.61) / (17 + 11 + 4.2) = 8.952 / 32.2 ≈ 0.28 m。'
        },
        {
          id: 'ch09-c3-q2',
          question: '一輛輪距 d = 1.7 m、重心高 h = 0.94 m 的 SUV 以半徑 r = 16 m 轉彎（g = 9.80 m/s²），假設輪胎抓地力足夠不打滑，開始側翻的臨界速率最接近多少？',
          options: [
            { id: 'a', text: '6.5 m/s' },
            { id: 'b', text: '11.9 m/s' },
            { id: 'c', text: '18.2 m/s' },
            { id: 'd', text: '25.0 m/s' }
          ],
          correctId: 'b',
          explanation: 'SSF = 1.7 / (2×0.94) ≈ 0.904；v_max = √(16 × 9.80 × 0.904) ≈ 11.9 m/s。'
        },
        {
          id: 'ch09-c3-q3',
          question: '若想大幅提升一輛高重心車輛過彎時的抗側翻穩定度，下列哪一項設計最有效？',
          options: [
            { id: 'a', text: '單純把車重增加一倍，保持輪距與重心高度不變' },
            { id: 'b', text: '加寬輪距 d 並降低重心高度 h' },
            { id: 'c', text: '縮窄輪距並提高重心' },
            { id: 'd', text: '把輪胎塗成紅色' }
          ],
          correctId: 'b',
          explanation: 'v_max = √(rg × d/(2h)) 與車重無關，加寬 d 與降低 h 能直接提高 SSF。'
        }
      ],
      problems: [
        {
          id: 'ch09-c3-p1',
          label: '比較跑車與 SUV 的過彎防翻上限',
          question: '一輛跑車輪距 d = 2.0 m、重心高度 h = 0.45 m，在半徑 r = 16 m 的彎道（g = 9.80 m/s²）上理論防翻極限速率為何？相較於前述 SUV（11.9 m/s）高出多少？',
          solution: [
            '提示：先算跑車 SSF = d/(2h)，再算 v_max。',
            '步驟 1：跑車 SSF = 2.0 / (2 × 0.45) ≈ 2.22。',
            '步驟 2：v_max = √(16 × 9.80 × 2.22) ≈ 18.7 m/s。',
            '步驟 3：比 SUV 的 11.9 m/s 高出約 6.8 m/s（約 24 km/h）！'
          ]
        }
      ]
    },
    {
      slug: 'c4-moment-of-inertia',
      badge: '9-4',
      groupId: 'g2-inertia-dynamics',
      titleZh: '轉動慣量與轉軸',
      titleEn: 'Moment of Inertia',
      summaryZh: '透過 I = Σmr² 與常見幾何形狀對照，體會質量離軸越遠越難啟動或停下旋轉。',
      estimatedMinutes: 7,
      learnSectionId: 'ch09-c4-learn',
      practiceSectionId: 'ch09-c4-practice',
      flashcards: [
        {
          id: 'ch09-c4-fc1',
          termZh: '轉動慣量',
          termEn: 'Moment of Inertia (I)',
          definition: '衡量剛體抵抗轉動狀態改變的慣性大小：I = Σmᵢrᵢ²，SI 單位為 kg·m²。不僅取決於總質量，更取決於質量相對「轉軸」的距離平方。',
          example: '同質量的圓環（MR²）比實心圓盤（½MR²）轉動慣量大一倍，因此更難加速旋轉。'
        },
        {
          id: 'ch09-c4-fc2',
          termZh: '同一剛體有多個 I',
          termEn: 'Axis Dependence of I',
          definition: '物體的質量 m 只有唯一數值，但轉動慣量 I 會隨著你選的轉軸位置改變而改變！',
          example: '細長桿繞中心旋轉 I = ¹⁄₁₂ML²，但改繞一端旋轉則暴增 4 倍變成 ⅓ML²。'
        }
      ],
      quizQuestions: [
        {
          id: 'ch09-c4-q1',
          question: '兩個質量各為 M 的小球固定在長度 L 的無質量細桿兩端。把轉軸從「桿的正中央」改移到「其中一顆球上」，轉動慣量 I 會變成原本的幾倍？',
          options: [
            { id: 'a', text: '0.5 倍' },
            { id: 'b', text: '1 倍（不變）' },
            { id: 'c', text: '2 倍' },
            { id: 'd', text: '4 倍' }
          ],
          correctId: 'c',
          explanation: '軸過中央時 I = 2×M(L/2)² = ½ML²；軸過一端時 I = M(0)² + M(L)² = ML²，變為 2 倍。'
        },
        {
          id: 'ch09-c4-q2',
          question: '弓箭手喜歡在弓身前方加裝一支長長的「穩定桿（Bow Stabilizer）」，主要物理目的是什麼？',
          options: [
            { id: 'a', text: '讓弓變輕比較好舉' },
            { id: 'b', text: '把質量往遠處延伸以大幅提高轉動慣量 I，減少微小抖動力矩造成的偏轉' },
            { id: 'c', text: '提高箭矢本身的速度' },
            { id: 'd', text: '降低風阻' }
          ],
          correctId: 'b',
          explanation: '由 α = τ/I 可知，提高轉動慣量 I 能讓放箭時微小干擾力矩造成的角偏轉 α 大幅縮小。'
        },
        {
          id: 'ch09-c4-q3',
          question: '質量 M 與半徑 R 皆相同的下列四種剛體（轉軸皆過幾何中心），哪一個的轉動慣量「最大」？',
          options: [
            { id: 'a', text: '實心球（⅖MR²）' },
            { id: 'b', text: '實心圓盤（½MR²）' },
            { id: 'c', text: '薄壁空心球殼（⅔MR²）' },
            { id: 'd', text: '薄壁圓環（MR²）' }
          ],
          correctId: 'd',
          explanation: '薄壁圓環把全部質量都放在最遠的半徑 R 處，故係數 1 最大。'
        }
      ],
      problems: [
        {
          id: 'ch09-c4-p1',
          label: '比較球棒的兩種揮法',
          question: '將一根質量 1.2 kg、長 0.90 m 的均勻細桿分別以 (a) 中心為軸、(b) 一端為軸旋轉，求兩種情況的轉動慣量 I。',
          solution: [
            '提示：中心 I = ¹⁄₁₂ML²；一端 I = ⅓ML²。',
            '步驟 1 (a)：I_center = (1/12) × 1.2 × 0.90² = 0.081 kg·m²。',
            '步驟 2 (b)：I_end = (1/3) × 1.2 × 0.90² = 0.324 kg·m²（是中心的 4 倍！）。'
          ]
        }
      ]
    },
    {
      slug: 'c5-rotational-newtons-second-law',
      badge: '9-5',
      groupId: 'g2-inertia-dynamics',
      titleZh: '轉動牛頓第二定律',
      titleEn: "Rotational Newton's Second Law",
      summaryZh: '連結力矩、轉動慣量與角加速度 Στ = Iα，並熟記轉動與平移物理量的完整對照表。',
      estimatedMinutes: 6,
      learnSectionId: 'ch09-c5-learn',
      practiceSectionId: 'ch09-c5-practice',
      flashcards: [
        {
          id: 'ch09-c5-fc1',
          termZh: '轉動牛頓第二定律',
          termEn: 'Στ = Iα',
          definition: '作用在剛體上的淨外力矩等於轉動慣量乘以角加速度：Στ = Iα（α 的單位必須使用 rad/s²）。',
          example: '就像 ΣF = ma，力矩 τ 扮演推力角色，轉動慣量 I 扮演質量角色。'
        },
        {
          id: 'ch09-c5-fc2',
          termZh: '轉動與平移核心類比',
          termEn: 'Rotational–Translational Analogues',
          definition: 'F ↔ τ、m ↔ I、a ↔ α、v ↔ ω、s ↔ θ、mv ↔ Iω、½mv² ↔ ½Iω²。',
          example: '輪椅的大推輪圈就是加大力臂 r，以同樣的手推力創造更大力矩加速前進。'
        }
      ],
      quizQuestions: [
        {
          id: 'ch09-c5-q1',
          question: '一片轉動慣量 I = 1.41 × 10⁻³ kg·m² 的電鋸鋸片，從靜止在 240 rev 內等角加速至 80.0 rev/s（α ≈ 83.8 rad/s²）。馬達需施加的平均淨力矩約為何？',
          options: [
            { id: 'a', text: '0.019 N·m' },
            { id: 'b', text: '0.118 N·m' },
            { id: 'c', text: '1.18 N·m' },
            { id: 'd', text: '11.8 N·m' }
          ],
          correctId: 'b',
          explanation: 'Στ = Iα = (1.41×10⁻³) × 83.78 ≈ 0.118 N·m。'
        },
        {
          id: 'ch09-c5-q2',
          question: '套用 Στ = Iα 時，角加速度 α 必須採用哪一種單位？',
          options: [
            { id: 'a', text: 'rev/s²' },
            { id: 'b', text: 'deg/s²' },
            { id: 'c', text: 'rad/s²' },
            { id: 'd', text: 'rpm/s' }
          ],
          correctId: 'c',
          explanation: '因 τ = Iα 由 a_T = rα 推導而來，必須使用弧度制 rad/s²。'
        },
        {
          id: 'ch09-c5-q3',
          question: '對兩個轉動慣量分別為 I₁ = 2 kg·m² 與 I₂ = 8 kg·m² 的飛輪施加「相同的淨力矩 τ = 16 N·m」，它們的角加速度比 α₁ : α₂ 為何？',
          options: [
            { id: 'a', text: '1 : 4' },
            { id: 'b', text: '1 : 1' },
            { id: 'c', text: '4 : 1' },
            { id: 'd', text: '16 : 1' }
          ],
          correctId: 'c',
          explanation: 'α = τ/I 與 I 成反比，α₁ = 8 rad/s²，α₂ = 2 rad/s²，比例為 4 : 1。'
        }
      ],
      problems: [
        {
          id: 'ch09-c5-p1',
          label: '飛輪加速所需時間',
          question: '一個轉動慣量為 0.50 kg·m² 的均勻飛輪受到 4.0 N·m 的淨力矩作用，從靜止開始加速到 ω = 24 rad/s 需要幾秒？',
          solution: [
            '提示：先用 α = τ/I 求角加速度，再用 t = ω/α。',
            '步驟 1：α = 4.0 / 0.50 = 8.0 rad/s²。',
            '步驟 2：t = 24 / 8.0 = 3.0 s。'
          ]
        }
      ]
    },
    {
      slug: 'c6-rotational-work-and-energy',
      badge: '9-6',
      groupId: 'g3-energy-ang-momentum',
      titleZh: '轉動功、動能與滾動競速',
      titleEn: 'Rotational Work & Rolling Race',
      summaryZh: '從 E = ½mv² + ½Iω² + mgh 揭開斜面滾動競速的勝負關鍵：形狀係數 c = I/(mr²)。',
      estimatedMinutes: 7,
      learnSectionId: 'ch09-c6-learn',
      practiceSectionId: 'ch09-c6-practice',
      flashcards: [
        {
          id: 'ch09-c6-fc1',
          termZh: '轉動動能',
          termEn: 'Rotational Kinetic Energy (KE_R)',
          definition: '物體因繞軸旋轉而具有的能量：KE_R = ½Iω²（ω 須為 rad/s），單位焦耳（J）。',
          example: '純滾動的物體同時擁有平移動能 ½mv² 與轉動動能 ½Iω²。'
        },
        {
          id: 'ch09-c6-fc2',
          termZh: '滾動競速排行',
          termEn: 'Rolling Race Ranking',
          definition: '無滑動滾下斜面時末速 v_f = √[2gh / (1 + c)]，其中 c = I/(mr²)。與質量、半徑無關！形狀係數 c 越小越快。',
          example: '名次順序：無摩擦滑塊 (c=0) > 實心球 (0.4) > 實心圓柱 (0.5) > 空心球殼 (0.67) > 圓環 (1.0)。'
        }
      ],
      quizQuestions: [
        {
          id: 'ch09-c6-q1',
          question: '把下列四個剛體從同一光滑斜坡頂端同時靜止釋放（皆無滑動滾動），誰最先到達坡底？',
          options: [
            { id: 'a', text: '薄壁圓環（I = MR²）' },
            { id: 'b', text: '空心球殼（I = ⅔MR²）' },
            { id: 'c', text: '實心圓柱（I = ½MR²）' },
            { id: 'd', text: '實心球（I = ⅖MR²）' }
          ],
          correctId: 'd',
          explanation: '實心球的係數 c = 2/5 = 0.4 最小，分配給轉動的位能最少、轉為前進平移速度最多，因此最快抵達。'
        },
        {
          id: 'ch09-c6-q2',
          question: '兩個都是實心球，甲球質量 10 kg、乙球質量 1 kg（大小任意），同時從同坡頂無滑動滾下，誰比較快抵達終點？',
          options: [
            { id: 'a', text: '甲球（10 kg）較快' },
            { id: 'b', text: '乙球（1 kg）較快' },
            { id: 'c', text: '兩球同時抵達（末速與質量、半徑無關）' },
            { id: 'd', text: '無法比較' }
          ],
          correctId: 'c',
          explanation: 'v_f = √[2gh / (1 + c)] 中的質量 m 與半徑 r 全部消去，只取決於形狀係數 c 與高度 h。'
        },
        {
          id: 'ch09-c6-q3',
          question: '一個薄壁圓環（c = 1）無滑動滾下斜面到坡底時，原本的重力位能 mgh 有多少百分比變成了轉動動能 ½Iω²？',
          options: [
            { id: 'a', text: '0%' },
            { id: 'b', text: '28.6%' },
            { id: 'c', text: '33.3%' },
            { id: 'd', text: '50%' }
          ],
          correctId: 'd',
          explanation: '轉動動能比例 = c / (1 + c) = 1 / 2 = 50%（另一半 50% 為平移動能）。'
        }
      ],
      problems: [
        {
          id: 'ch09-c6-p1',
          label: '比較空心圓柱與實心圓柱的坡底速率',
          question: '一個薄壁空心圓柱（c = 1）與一個實心圓柱（c = ½）同時從高 h₀ = 3.0 m 的斜坡頂端無滑動滾下（g = 9.80 m/s²），分別計算兩者抵達坡底的線速度 v_f。',
          solution: [
            '提示：代入 v_f = √[2gh₀ / (1 + c)]。',
            '步驟 1：空心圓柱：v_f = √(9.80 × 3.0) = √29.4 ≈ 5.42 m/s。',
            '步驟 2：實心圓柱：v_f = √(4 × 9.80 × 3.0 / 3) = √39.2 ≈ 6.26 m/s（明顯較快）。'
          ]
        }
      ]
    },
    {
      slug: 'c7-angular-momentum-conservation',
      badge: '9-7',
      groupId: 'g3-energy-ang-momentum',
      titleZh: '角動量守恆',
      titleEn: 'Conservation of Angular Momentum',
      summaryZh: '理解 L = Iω 在零外力矩下守恆，破解滑冰收手加速與衛星橢圓軌道速率變化。',
      estimatedMinutes: 7,
      learnSectionId: 'ch09-c7-learn',
      practiceSectionId: 'ch09-c7-practice',
      flashcards: [
        {
          id: 'ch09-c7-fc1',
          termZh: '角動量守恆定律',
          termEn: 'Conservation of Angular Momentum',
          definition: '當系統承受的淨外力矩為零時，系統總角動量 L = Iω 維持恆定：I_f ω_f = I₀ ω₀。',
          example: '滑冰選手收起手臂時 I 變小，角速度 ω 便自動等比例暴增。'
        },
        {
          id: 'ch09-c7-fc2',
          termZh: '克卜勒第二定律（等面積定律）',
          termEn: "Kepler's Second Law",
          definition: '行星或衛星受重力（永遠指向中心、力矩為零）運行時，角動量守恆使 r_A v_A = r_P v_P，故相等時間內掃過的軌道面積相同。',
          example: '衛星越靠近地球（近地點 r 小），飛行速率 v 就越快！'
        }
      ],
      quizQuestions: [
        {
          id: 'ch09-c7-q1',
          question: '花式滑冰選手旋轉時把手收向胸口，轉動慣量從 I₀ = 4.0 kg·m² 縮小到 I_f = 1.0 kg·m²（忽略冰面摩擦）。若原本 ω₀ = 2.0 rad/s，收手後的 ω_f 與轉動動能 KE_R 如何變化？',
          options: [
            { id: 'a', text: 'ω_f = 8.0 rad/s，KE_R 維持不變' },
            { id: 'b', text: 'ω_f = 8.0 rad/s，KE_R 變為原本 4 倍（因肌肉做內力正功）' },
            { id: 'c', text: 'ω_f = 4.0 rad/s，KE_R 變為原本 2 倍' },
            { id: 'd', text: 'ω_f = 0.5 rad/s，KE_R 減少' }
          ],
          correctId: 'b',
          explanation: 'L = Iω = 8 守恆 ⇒ ω_f = 8 rad/s；但 KE_R = L²/(2I) 從 8 J 增加到 32 J（4 倍），多出的能量來自選手收手時克服離心趨勢做的正功！'
        },
        {
          id: 'ch09-c7-q2',
          question: '人造衛星沿橢圓軌道繞地球飛行，近地點距地心 r_P = 8.37×10⁶ m、速率 v_P = 8450 m/s；遠地點距地心 r_A = 25.1×10⁶ m（約 3 倍遠）。遠地點速率 v_A 最接近多少？',
          options: [
            { id: 'a', text: '2820 m/s' },
            { id: 'b', text: '8450 m/s' },
            { id: 'c', text: '14600 m/s' },
            { id: 'd', text: '25350 m/s' }
          ],
          correctId: 'a',
          explanation: '重力通過地心所以 τ = 0，角動量守恆 r_A v_A = r_P v_P ⇒ v_A = (8.37/25.1) × 8450 ≈ 2820 m/s。'
        },
        {
          id: 'ch09-c7-q3',
          question: '為什麼行星或衛星在橢圓軌道上繞著太陽／地球旋轉時，角動量會守恆？',
          options: [
            { id: 'a', text: '因為衛星速率永遠固定' },
            { id: 'b', text: '因為萬有引力作用線永遠通過中心天體（轉軸），力臂 ℓ = 0 故淨力矩為零' },
            { id: 'c', text: '因為宇宙沒有重力' },
            { id: 'd', text: '因為地球是平的' }
          ],
          correctId: 'b',
          explanation: '重力屬有心力，對地心/日心的力矩 τ = 0，故角動量嚴格守恆。'
        }
      ],
      problems: [
        {
          id: 'ch09-c7-p1',
          label: '跳水選手抱膝空翻加速',
          question: '一位跳水選手離板直體時轉動慣量 I₀ = 18 kg·m²、角速度 ω₀ = 1.5 rad/s。在空中抱膝蜷縮後轉動慣量降為 I_f = 4.5 kg·m²，忽略空氣阻力，求抱膝後的角速度與這時增加的轉動動能。',
          solution: [
            '提示：用 I₀ω₀ = I_fω_f 求 ω_f，再分別算 KE₀ 與 KE_f。',
            '步驟 1：ω_f = (18 × 1.5) / 4.5 = 6.0 rad/s（加速為 4 倍！）。',
            '步驟 2：KE₀ = ½(18)(1.5²) = 20.25 J；KE_f = ½(4.5)(6.0²) = 81.0 J。',
            '步驟 3：轉動動能增加了 81.0 − 20.25 = 60.75 J（來自選手抱膝肌肉做的正功）。'
          ]
        }
      ]
    }
  ],
  reviewSectionId: 'ch09-review',
  reviewQuizQuestions: [
    {
      id: 'ch09-rev-q1',
      question: '塔式起重機後方配重塊的關鍵設計原理是什麼？',
      options: [
        { id: 'a', text: '配重塊的重量一定要等於吊起的貨物重量' },
        { id: 'b', text: '配重塊產生的反方向力矩必須平衡貨物力矩' },
        { id: 'c', text: '配重塊越大吊臂越快' },
        { id: 'd', text: '配重塊是用來減少風阻的' }
      ],
      correctId: 'b',
      explanation: '平衡關鍵在於兩側力矩 Fℓ 抵銷，配重臂較短故配重塊通常比貨物更重。'
    },
    {
      id: 'ch09-rev-q2',
      question: '用一把扳手轉動生鏽螺絲帽，下列哪種施力方式力矩最大？',
      options: [
        { id: 'a', text: '握住扳手最末端並垂直於柄身施力' },
        { id: 'b', text: '握住扳手中央垂直施力' },
        { id: 'c', text: '握住扳手末端但沿柄身方向往螺絲推' },
        { id: 'd', text: '握住扳手末端以 30° 斜角施力' }
      ],
      correctId: 'a',
      explanation: '末端垂直施力時力臂 ℓ = r 最大，力矩 τ = Fr 也最大。'
    },
    {
      id: 'ch09-rev-q3',
      question: '剛體保持平衡時，必須同時滿足哪組條件？',
      options: [
        { id: 'a', text: 'ΣF_x = 0，ΣF_y = 0，Στ = 0' },
        { id: 'b', text: '只要 ΣF = 0 即可' },
        { id: 'c', text: '只要 Στ = 0 即可' },
        { id: 'd', text: 'KE = 0' }
      ],
      correctId: 'a',
      explanation: '合力為零確保不產生線加速度，淨力矩為零確保不產生角加速度。'
    },
    {
      id: 'ch09-rev-q4',
      question: '下列哪一種物體的重心（cg）有可能完全落在物體材料「外面」的空氣中？',
      options: [
        { id: 'a', text: '實心鐵球' },
        { id: 'b', text: '實心正立方體木塊' },
        { id: 'c', text: '甜甜圈或光碟片（圓心孔洞處）' },
        { id: 'd', text: '均勻長尺' }
      ],
      correctId: 'c',
      explanation: '中空或彎曲的對稱物體（如光碟片、迴力鏢）的重心可以位於材料之外的空間點。'
    },
    {
      id: 'ch09-rev-q5',
      question: '兩輛過彎半徑相同的車，甲車輪距較寬且底盤較低，乙車輪距較窄且底盤高。誰的抗側翻極限車速較高？',
      options: [
        { id: 'a', text: '甲車' },
        { id: 'b', text: '乙車' },
        { id: 'c', text: '兩者相同' },
        { id: 'd', text: '只取決於車色與重量' }
      ],
      correctId: 'a',
      explanation: '靜態穩定因子 SSF = d/(2h) 越大，防翻極限速率 v_max = √(rg×SSF) 越高。'
    },
    {
      id: 'ch09-rev-q6',
      question: '物體的轉動慣量 I（SI 單位 kg·m²）主要取決於什麼？',
      options: [
        { id: 'a', text: '只有物體的總質量' },
        { id: 'b', text: '物體的顏色與材質硬度' },
        { id: 'c', text: '總質量以及質量相對於「轉軸」的分布距離平方' },
        { id: 'd', text: '目前旋轉的角速度大小' }
      ],
      correctId: 'c',
      explanation: 'I = Σmᵢrᵢ²，質量離軸越遠貢獻越大，與角速度無關。'
    },
    {
      id: 'ch09-rev-q7',
      question: '一個飛輪轉動慣量 I = 2.0 kg·m²，受到 6.0 N·m 的淨外力矩作用，其角加速度 α 為多少？',
      options: [
        { id: 'a', text: '0.33 rad/s²' },
        { id: 'b', text: '3.0 rad/s²' },
        { id: 'c', text: '8.0 rad/s²' },
        { id: 'd', text: '12 rad/s²' }
      ],
      correctId: 'b',
      explanation: 'α = Στ / I = 6.0 / 2.0 = 3.0 rad/s²。'
    },
    {
      id: 'ch09-rev-q8',
      question: '將實心球（c = 2/5）、實心圓柱（c = 1/2）、圓環（c = 1）與無摩擦方塊（c = 0）同時從同一斜坡頂靜止釋放，抵達坡底的先後順序為何？',
      options: [
        { id: 'a', text: '圓環 → 實心圓柱 → 實心球 → 方塊' },
        { id: 'b', text: '方塊 → 實心球 → 實心圓柱 → 圓環' },
        { id: 'c', text: '實心球 → 方塊 → 圓環 → 實心圓柱' },
        { id: 'd', text: '全部同時抵達' }
      ],
      correctId: 'b',
      explanation: 'c 越小分配到平移動能的比例越高、滾動速度越快：0 < 0.4 < 0.5 < 1。'
    },
    {
      id: 'ch09-rev-q9',
      question: '孤立系統的角動量 L = Iω 守恆時，若系統內部肌肉做正功使 I 縮小為原來的一半，下列何者正確？',
      options: [
        { id: 'a', text: 'ω 減半，轉動動能不變' },
        { id: 'b', text: 'ω 加倍，轉動動能也加倍' },
        { id: 'c', text: 'ω 加倍，轉動動能不變' },
        { id: 'd', text: 'ω 不變，轉動動能減半' }
      ],
      correctId: 'b',
      explanation: 'L = Iω 守恆故 I 減半時 ω 加倍；KE_R = L²/(2I) 也隨之變為 2 倍。'
    },
    {
      id: 'ch09-rev-q10',
      question: '關於繞太陽運轉的行星，下列哪一項敘述符合克卜勒第二定律（等面積定律）？',
      options: [
        { id: 'a', text: '行星在遠日點飛行最快' },
        { id: 'b', text: '行星在近日點飛行最快，因為 r 變小且角動量守恆' },
        { id: 'c', text: '行星整年繞日速率完全相同' },
        { id: 'd', text: '行星距離太陽越遠，角動量越大' }
      ],
      correctId: 'b',
      explanation: '太陽重力力矩為零，角動量守恆 r·v = const，因此近日點 r 最小、速率 v 最快。'
    }
  ]
}
