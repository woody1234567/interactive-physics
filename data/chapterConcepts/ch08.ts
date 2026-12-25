import type { ChapterConceptMap } from './types'

export const CH08_CONCEPT_MAP: ChapterConceptMap = {
  chapterNumber: 8,
  chapterKey: 'ch08',
  partLabel: 'Part II · 轉動與簡諧運動 (Rotation & Oscillations) · Chapter 8',
  titleZh: '轉動運動學',
  subtitleEn: 'Rotational Kinematics',
  introStory:
    '從噴射客機的渦輪風扇、直升機旋翼到汽車輪胎與地球自轉，世界充滿了繞軸旋轉的物體。透過「角度、角速度、角加速度」這套對應直線運動的語言，我們只要三個簡單關係就能把旋轉快慢與邊緣線速度、向心加速度與無滑動滾動緊密串聯。',
  groups: [
    {
      id: 'g1-angular-kinematics',
      labelZh: '角度語言與轉動運動學',
      labelEn: 'Angular Language & Kinematics',
      descriptionZh: '建立弧度單位換算、角速度／角加速度正負號判斷，以及等角加速度四大公式。',
      color: 'indigo'
    },
    {
      id: 'g2-tangential-accel',
      labelZh: '切向運動與總加速度',
      labelEn: 'Tangential Motion & Total Acceleration',
      descriptionZh: '連結剛體角量與邊緣切向量，並合成非等速圓周運動的向心與切向加速度。',
      color: 'amber'
    },
    {
      id: 'g3-rolling-vectors',
      labelZh: '純滾動與向量方向',
      labelEn: 'Rolling Motion & Vector Direction',
      descriptionZh: '理解無滑動滾動條件 d = rθ、打滑差異，以及用右手定則判讀角速度向量方向。',
      color: 'emerald'
    }
  ],
  concepts: [
    {
      slug: 'c1-angular-displacement',
      badge: '8-1',
      groupId: 'g1-angular-kinematics',
      titleZh: '角位移與弧度',
      titleEn: 'Angular Displacement & Radians',
      summaryZh: '理解弧度 θ = s/r 的幾何意義，並熟練 deg、rev 與 rad 之間的轉換。',
      estimatedMinutes: 6,
      learnSectionId: 'ch08-c1-learn',
      practiceSectionId: 'ch08-c1-practice',
      flashcards: [
        {
          id: 'ch08-c1-fc1',
          termZh: '弧度（弳度）',
          termEn: 'Radian (rad)',
          definition: '弧長 s 與半徑 r 的比值：θ = s/r。1 圈（1 rev）= 360° = 2π rad，1 rad ≈ 57.3°。',
          example: '同步衛星軌道半徑 4.23×10⁷ m，夾角 2.00°（0.0349 rad）對應的軌道弧長約 1.48×10⁶ m。'
        },
        {
          id: 'ch08-c1-fc2',
          termZh: '角位移正負號',
          termEn: 'Sign Convention for Angular Displacement',
          definition: '通常約定逆時針轉動（CCW）為正（+），順時針轉動（CW）為負（−），選定後須全程一致。',
          example: '單槓選手順時針旋轉 2 圈，角位移為 −4π rad ≈ −12.6 rad。'
        }
      ],
      quizQuestions: [
        {
          id: 'ch08-c1-q1',
          question: '同步通訊衛星在半徑 r = 4.23 × 10⁷ m 的軌道上相隔 θ = 2.00°。兩顆衛星之間的軌道弧長 s 最接近多少？',
          options: [
            { id: 'a', text: '1.48 × 10⁶ m' },
            { id: 'b', text: '8.46 × 10⁷ m' },
            { id: 'c', text: '7.38 × 10⁵ m' },
            { id: 'd', text: '2.95 × 10⁶ m' }
          ],
          correctId: 'a',
          explanation: '必須先轉成弧度：θ = 2.00° × (2π / 360°) ≈ 0.0349 rad，再算 s = rθ ≈ 1.48×10⁶ m。'
        },
        {
          id: 'ch08-c1-q2',
          question: '為什麼月球直徑比太陽小了約 400 倍，但在日全食時卻能幾乎完美遮住太陽？',
          options: [
            { id: 'a', text: '因為大氣折射把月球放大了' },
            { id: 'b', text: '因為日地距離也約為地月距離的 400 倍，兩者視角 s/r 幾乎相同' },
            { id: 'c', text: '因為月球自轉非常快' },
            { id: 'd', text: '因為太陽在日食時體積會縮小' }
          ],
          correctId: 'b',
          explanation: '月球與太陽從地球看去的張角 θ ≈ D/r 皆約為 0.009 rad（約 0.5°），形成奇妙巧合。'
        },
        {
          id: 'ch08-c1-q3',
          question: '套用弧長公式 s = rθ 時，角度 θ 必須使用哪一種單位？',
          options: [
            { id: 'a', text: '度（deg）' },
            { id: 'b', text: '圈（rev）' },
            { id: 'c', text: '弧度（rad）' },
            { id: 'd', text: '以上任何單位都可以直接代入' }
          ],
          correctId: 'c',
          explanation: '弧度是無因次的比值定義 s/r，直接代入度或圈會導致結果差 57.3 倍或 2π 倍。'
        }
      ],
      problems: [
        {
          id: 'ch08-c1-p1',
          label: '比較月球與太陽的張角',
          question: '月球直徑 3.48 × 10⁶ m、距地球 3.85 × 10⁸ m；太陽直徑 1.39 × 10⁹ m、距地球 1.50 × 10¹¹ m。請分別以 rad 與 deg 計算兩者的張角（視角）。',
          solution: [
            '提示：利用小角度近似 θ ≈ 直徑 / 距離。',
            '步驟 1：月球 θ_moon ≈ 3.48×10⁶ / 3.85×10⁸ ≈ 9.04 × 10⁻³ rad ≈ 0.518°。',
            '步驟 2：太陽 θ_sun ≈ 1.39×10⁹ / 1.50×10¹¹ ≈ 9.27 × 10⁻³ rad ≈ 0.531°。',
            '結論：兩者張角極為接近，因此月球足以完全遮蔽太陽盤面。'
          ]
        }
      ]
    },
    {
      slug: 'c2-angular-velocity-acceleration',
      badge: '8-2',
      groupId: 'g1-angular-kinematics',
      titleZh: '角速度與角加速度',
      titleEn: 'Angular Velocity & Angular Acceleration',
      summaryZh: '理解平均／瞬時角速度與角加速度，並用「同號加速、異號減速」判斷轉動狀態。',
      estimatedMinutes: 6,
      learnSectionId: 'ch08-c2-learn',
      practiceSectionId: 'ch08-c2-practice',
      flashcards: [
        {
          id: 'ch08-c2-fc1',
          termZh: '角速度',
          termEn: 'Angular Velocity (ω)',
          definition: '單位時間內的角位移變化率：ω̄ = Δθ/Δt，SI 單位為 rad/s（工程上常用 rpm）。',
          example: '順時針轉動 2 圈耗時 1.90 s，平均角速度 ω̄ = −4π / 1.90 ≈ −6.61 rad/s。'
        },
        {
          id: 'ch08-c2-fc2',
          termZh: '加／減速正負號判準',
          termEn: 'Sign Rule for Angular Speeding/Slowing',
          definition: 'ω 與 α 同號代表轉速加快；異號代表轉速減慢。注意：α < 0 不一定代表減速！',
          example: '噴射機風扇順時針加速時 ω < 0 且 α < 0（兩者同號，越轉越快）。'
        }
      ],
      quizQuestions: [
        {
          id: 'ch08-c2-q1',
          question: '噴射引擎風扇葉片在 14 s 內從順時針 −110 rad/s 加速到順時針 −330 rad/s。它的平均角加速度 ᾱ 是多少？',
          options: [
            { id: 'a', text: '+15.7 rad/s²' },
            { id: 'b', text: '−15.7 rad/s²' },
            { id: 'c', text: '−31.4 rad/s²' },
            { id: 'd', text: '0 rad/s²' }
          ],
          correctId: 'b',
          explanation: 'ᾱ = (ω − ω₀) / Δt = (−330 − (−110)) / 14 = −220 / 14 ≈ −15.7 rad/s²。'
        },
        {
          id: 'ch08-c2-q2',
          question: '一個順時針旋轉的時鐘秒針（ω < 0）因為沒電而逐漸停下，停下過程中它的角加速度 α 正負號為何？',
          options: [
            { id: 'a', text: 'α < 0' },
            { id: 'b', text: 'α > 0' },
            { id: 'c', text: 'α = 0' },
            { id: 'd', text: '無法判斷' }
          ],
          correctId: 'b',
          explanation: '減速代表 α 與 ω 異號。因為 ω < 0，所以減速停下時 α 必為正（α > 0）。'
        },
        {
          id: 'ch08-c2-q3',
          question: '某旋轉圓盤的角加速度為 α = 0，這代表圓盤目前處於什麼狀態？',
          options: [
            { id: 'a', text: '一定完全靜止不動' },
            { id: 'b', text: '角速度維持常數（可能靜止，也可能等速旋轉）' },
            { id: 'c', text: '角位移一定是零' },
            { id: 'd', text: '圓盤邊緣的向心加速度一定是零' }
          ],
          correctId: 'b',
          explanation: 'α = 0 僅代表 ω 不再改變，因此可以是靜止（ω = 0）或等角速度轉動（ω = const）。'
        }
      ],
      problems: [
        {
          id: 'ch08-c2-p1',
          label: 'rpm 與 rad/s 的換算',
          question: '一台洗衣機脫水時轉速達到 1200 rpm（每分鐘 1200 轉），求其角速度 ω（單位：rad/s）。',
          solution: [
            '提示：先除以 60 轉成 rev/s，再乘以 2π rad/rev。',
            '步驟 1：1200 rpm ÷ 60 s/min = 20 rev/s。',
            '步驟 2：ω = 20 × 2π rad = 40π ≈ 125.7 rad/s。'
          ]
        }
      ]
    },
    {
      slug: 'c3-rotational-kinematics-equations',
      badge: '8-3',
      groupId: 'g1-angular-kinematics',
      titleZh: '等角加速度運動學',
      titleEn: 'Rotational Kinematics Equations',
      summaryZh: '類比直線等加速公式，靈活運用四大轉動運動學方程式（任一一致單位制皆適用）。',
      estimatedMinutes: 7,
      learnSectionId: 'ch08-c3-learn',
      practiceSectionId: 'ch08-c3-practice',
      flashcards: [
        {
          id: 'ch08-c3-fc1',
          termZh: '轉動運動學四式',
          termEn: 'Four Rotational Kinematics Equations',
          definition: '當 α 為常數時：① ω = ω₀ + αt ② θ = ½(ω₀ + ω)t ③ θ = ω₀t + ½αt² ④ ω² = ω₀² + 2αθ。',
          example: '只要公式中的 θ、ω、α 全部採用同一套單位（如全部用 rev 或全部用 rad），四式皆成立。'
        },
        {
          id: 'ch08-c3-fc2',
          termZh: '線性與轉動類比',
          termEn: 'Linear–Rotational Analogy',
          definition: '位移 x ↔ 角位移 θ；速度 v ↔ 角速度 ω；加速度 a ↔ 角加速度 α；時間 t 維持不變。',
          example: '學會一維等加速度公式，就幾乎自動學會了轉動運動學。'
        }
      ],
      quizQuestions: [
        {
          id: 'ch08-c3-q1',
          question: '果汁機刀片初角速度 ω₀ = +375 rad/s，按下高速鍵後以 α = +1740 rad/s² 等角加速旋轉了 θ = +44.0 rad，末角速度 ω 最接近多少？',
          options: [
            { id: 'a', text: '420 rad/s' },
            { id: 'b', text: '542 rad/s' },
            { id: 'c', text: '680 rad/s' },
            { id: 'd', text: '815 rad/s' }
          ],
          correctId: 'b',
          explanation: 'ω² = ω₀² + 2αθ = 375² + 2(1740)(44.0) = 293,745 ⇒ ω ≈ +542 rad/s。'
        },
        {
          id: 'ch08-c3-q2',
          question: '一個飛輪從靜止開始等角加速，經過時間 t 轉過了 1 圈。若維持相同角加速度繼續加速，到時間 2t 時總共轉過幾圈？',
          options: [
            { id: 'a', text: '2 圈' },
            { id: 'b', text: '3 圈' },
            { id: 'c', text: '4 圈' },
            { id: 'd', text: '8 圈' }
          ],
          correctId: 'c',
          explanation: 'θ = ½αt² 與時間平方成正比，t 加倍時總角位移變為 2² = 4 倍（4 圈）。'
        },
        {
          id: 'ch08-c3-q3',
          question: '使用 ω = ω₀ + αt 這條方程式時，是否「一定」要把所有角量都換算成 rad？',
          options: [
            { id: 'a', text: '是，否則一定錯誤' },
            { id: 'b', text: '否，只要 ω、ω₀ 與 α 使用一致的角度單位（例如全部用 rev）即可' },
            { id: 'c', text: '只要 α 改成 deg/s² 就不能用' },
            { id: 'd', text: '必須換算成 rpm' }
          ],
          correctId: 'b',
          explanation: '純轉動運動學四式不含半徑 r，只要單位一致即可直接運算。'
        }
      ],
      problems: [
        {
          id: 'ch08-c3-p1',
          label: '噴射機加速期間共轉了多少弧度？',
          question: '接續噴射引擎範例：ω₀ = −110 rad/s、ω = −330 rad/s、加速時間 t = 14 s（假設等角加速度），求這 14 秒內風扇葉片總共轉過的角位移 θ（並換算成圈數）。',
          solution: [
            '提示：使用 θ = ½(ω₀ + ω)t 最快，不用重複計算 α。',
            '步驟 1：θ = ½(−110 + (−330)) × 14 = (−220)(14) = −3080 rad。',
            '步驟 2：換算成圈數：−3080 / (2π) ≈ −490 圈（順時針 490 圈）。'
          ]
        }
      ]
    },
    {
      slug: 'c4-angular-tangential-variables',
      badge: '8-4',
      groupId: 'g2-tangential-accel',
      titleZh: '角量與切向量的連結',
      titleEn: 'Angular & Tangential Variables',
      summaryZh: '理解剛體上各點 ω、α 相同，但切向速率 v_T = rω 與切向加速度 a_T = rα 與半徑成正比。',
      estimatedMinutes: 6,
      learnSectionId: 'ch08-c4-learn',
      practiceSectionId: 'ch08-c4-practice',
      flashcards: [
        {
          id: 'ch08-c4-fc1',
          termZh: '切向速度與切向加速度',
          termEn: 'Tangential Velocity & Acceleration',
          definition: '剛體繞軸轉動時，距轉軸半徑 r 處的切向速率為 v_T = rω、切向加速度為 a_T = rα（ω、α 必須使用 rad）。',
          example: '溜冰甩鞭特技中，最外側隊員半徑 r 最大，因此需要滑行最快的速度。'
        },
        {
          id: 'ch08-c4-fc2',
          termZh: '剛體共用角量',
          termEn: 'Shared Angular Variables',
          definition: '在同一剛體上，無論距離轉軸遠近（除了 r = 0 處切向量歸零），所有質點都具有完全相同的角位移 θ、角速度 ω 與角加速度 α。',
          example: '黑膠唱片上內圈與外圈的螞蟻，每秒轉過的角度完全一樣。'
        }
      ],
      quizQuestions: [
        {
          id: 'ch08-c4-q1',
          question: '直升機旋翼以 ω = 6.50 rev/s（≈ 40.8 rad/s）旋轉，葉片上 r₁ = 3.00 m 與 r₂ = 6.70 m 兩點的切向速率分別約為多少？',
          options: [
            { id: 'a', text: '19.5 m/s 與 43.6 m/s' },
            { id: 'b', text: '122 m/s 與 274 m/s' },
            { id: 'c', text: '274 m/s 與 274 m/s' },
            { id: 'd', text: '60 m/s 與 134 m/s' }
          ],
          correctId: 'b',
          explanation: '必須先轉成 rad/s：ω = 6.50×2π ≈ 40.84 rad/s。v_T1 = 3.00×40.84 ≈ 122.5 m/s；v_T2 = 6.70×40.84 ≈ 273.6 m/s。'
        },
        {
          id: 'ch08-c4-q2',
          question: '黑膠唱片穩定轉動時，停在唱片邊緣的螞蟻與停在靠近圓心一半半徑處的螞蟻，兩者的角速度 ω 與切向速率 v_T 關係為何？',
          options: [
            { id: 'a', text: 'ω 相同，邊緣螞蟻的 v_T 是內側的 2 倍' },
            { id: 'b', text: 'v_T 相同，邊緣螞蟻的 ω 是內側的 2 倍' },
            { id: 'c', text: '兩者 ω 與 v_T 都完全相同' },
            { id: 'd', text: '內側螞蟻的 ω 與 v_T 都比較大' }
          ],
          correctId: 'a',
          explanation: '剛體上所有點共用同一個 ω，而 v_T = rω 與半徑 r 成正比。'
        },
        {
          id: 'ch08-c4-q3',
          question: '在旋轉木馬的正中心轉軸上（r = 0），哪一項物理量仍然不等於零？',
          options: [
            { id: 'a', text: '切向速率 v_T' },
            { id: 'b', text: '切向加速度 a_T' },
            { id: 'c', text: '向心加速度 a_c' },
            { id: 'd', text: '整個剛體的角速度 ω' }
          ],
          correctId: 'd',
          explanation: '當 r = 0 時，v_T、a_T 與 a_c 全部歸零，但剛體本身仍在以角速度 ω 旋轉。'
        }
      ],
      problems: [
        {
          id: 'ch08-c4-p1',
          label: '比較直升機葉片兩點的切向加速度',
          question: '一具直升機旋翼以 α = 1.30 rev/s² 等角加速啟動，求葉片距軸 r₁ = 3.00 m 與 r₂ = 6.70 m 兩點的切向加速度 a_T。',
          solution: [
            '提示：先將 α 換成 rad/s²，再分別乘以 r₁ 與 r₂。',
            '步驟 1：α = 1.30 × 2π ≈ 8.168 rad/s²。',
            '步驟 2：a_T1 = 3.00 × 8.168 ≈ 24.5 m/s²；a_T2 = 6.70 × 8.168 ≈ 54.7 m/s²。'
          ]
        }
      ]
    },
    {
      slug: 'c5-centripetal-total-acceleration',
      badge: '8-5',
      groupId: 'g2-tangential-accel',
      titleZh: '向心加速度與總加速度',
      titleEn: 'Centripetal & Total Acceleration',
      summaryZh: '合成垂直的向心加速度 a_c = rω² 與切向加速度 a_T = rα，掌握非等速圓周運動。',
      estimatedMinutes: 7,
      learnSectionId: 'ch08-c5-learn',
      practiceSectionId: 'ch08-c5-practice',
      flashcards: [
        {
          id: 'ch08-c5-fc1',
          termZh: '向心加速度',
          termEn: 'Centripetal Acceleration (a_c)',
          definition: '改變速度「方向」的加速度，永遠指向圓心：a_c = v_T²/r = rω²。',
          example: '即使轉速恆定（α = 0、a_T = 0），只要 ω ≠ 0，a_c 依然不為零。'
        },
        {
          id: 'ch08-c5-fc2',
          termZh: '非等速圓周總加速度',
          termEn: 'Total Acceleration Magnitude & Angle',
          definition: '因 a⃗_c ⊥ a⃗_T，總加速度量值為 a = √(a_c² + a_T²)，與半徑方向夾角 φ = tan⁻¹(a_T / a_c)。',
          example: '擲鐵餅加速旋轉時，鐵餅同時具有指向圓心的 a_c 與沿切線前進的 a_T。'
        }
      ],
      quizQuestions: [
        {
          id: 'ch08-c5-q1',
          question: '擲鐵餅選手在半徑 r = 0.810 m 的圓周上於 0.270 s 內從靜止加速至 ω = 15.0 rad/s。該瞬間鐵餅的向心加速度 a_c 與切向加速度 a_T 分別為何？',
          options: [
            { id: 'a', text: 'a_c = 182 m/s²，a_T = 45.0 m/s²' },
            { id: 'b', text: 'a_c = 45.0 m/s²，a_T = 182 m/s²' },
            { id: 'c', text: 'a_c = 12.2 m/s²，a_T = 45.0 m/s²' },
            { id: 'd', text: 'a_c = 182 m/s²，a_T = 0 m/s²' }
          ],
          correctId: 'a',
          explanation: 'a_c = rω² = 0.810×15² = 182.25 m/s²；α = 15/0.27 = 55.56 rad/s²，a_T = rα = 45.0 m/s²。'
        },
        {
          id: 'ch08-c5-q2',
          question: '一個物體從靜止開始沿圓周軌道做「等角加速度 α > 0」旋轉。若時間從 t 變成 2t，向心加速度 a_c 會變成原本的幾倍？',
          options: [
            { id: 'a', text: '1 倍（不變）' },
            { id: 'b', text: '2 倍' },
            { id: 'c', text: '4 倍' },
            { id: 'd', text: '8 倍' }
          ],
          correctId: 'c',
          explanation: 'ω = αt，故 a_c = rω² = rα²t² ∝ t²；時間加倍時 a_c 變為 4 倍！'
        },
        {
          id: 'ch08-c5-q3',
          question: '做「等速率」圓周運動的摩天輪座艙，其向心加速度 a_c 與切向加速度 a_T 分別為何？',
          options: [
            { id: 'a', text: 'a_c = 0，a_T = 0' },
            { id: 'b', text: 'a_c ≠ 0，a_T = 0' },
            { id: 'c', text: 'a_c = 0，a_T ≠ 0' },
            { id: 'd', text: '兩者皆不等於 0' }
          ],
          correctId: 'b',
          explanation: '等速率代表 α = 0 故 a_T = 0，但速度方向不斷改變，所以 a_c = rω² ≠ 0。'
        }
      ],
      problems: [
        {
          id: 'ch08-c5-p1',
          label: '求總加速度大小與方向角',
          question: '承擲鐵餅範例（a_c = 182.25 m/s²、a_T = 45.0 m/s²），計算總加速度量值 a 與它相對於指向圓心徑向線的夾角 φ。',
          solution: [
            '提示：利用畢氏定理與 arctan(a_T / a_c)。',
            '步驟 1：a = √(182.25² + 45.0²) = √(33215 + 2025) ≈ 187.7 m/s²（約 188 m/s²）。',
            '步驟 2：φ = tan⁻¹(45.0 / 182.25) ≈ 13.9°。'
          ]
        }
      ]
    },
    {
      slug: 'c6-rolling-motion',
      badge: '8-6',
      groupId: 'g3-rolling-vectors',
      titleZh: '無滑動滾動運動',
      titleEn: 'Rolling Motion',
      summaryZh: '從輪胎展開軌跡證明 d = s = rθ，連結輪軸速度 v = rω、加速度 a = rα 與打滑差異。',
      estimatedMinutes: 7,
      learnSectionId: 'ch08-c6-learn',
      practiceSectionId: 'ch08-c6-practice',
      flashcards: [
        {
          id: 'ch08-c6-fc1',
          termZh: '純滾動條件',
          termEn: 'Rolling Without Slipping',
          definition: '輪胎無打滑滾動時，前進距離等於輪緣展開弧長 d = s = rθ，輪軸線速度 v = rω、線加速度 a = rα（須使用 rad）。',
          example: '直線賽車起步輪胎冒煙空轉屬於打滑，此時 v < rω。'
        },
        {
          id: 'ch08-c6-fc2',
          termZh: '換大輪胎與車速表誤差',
          termEn: 'Tire Size & Speedometer Error',
          definition: '車速表通常量測輪軸轉速 ω。若改裝半徑較大的輪胎，實際前進速度 v = rω 會比儀表顯示更快！',
          example: '輪胎半徑增加 10% 時，在相同轉速 ω 下實際車速也會快 10%。'
        }
      ],
      quizQuestions: [
        {
          id: 'ch08-c6-q1',
          question: '一輛汽車輪胎半徑 r = 0.300 m，從初速 20.0 m/s 以 1.50 m/s² 等加速行駛 8.00 s（無打滑）。這段期間每個輪胎轉過的總角位移 θ 約為多少？',
          options: [
            { id: 'a', text: '208 rad' },
            { id: 'b', text: '416 rad' },
            { id: 'c', text: '693 rad' },
            { id: 'd', text: '1040 rad' }
          ],
          correctId: 'c',
          explanation: '前進距離 d = v₀t + ½at² = 20(8) + ½(1.5)(64) = 208 m；θ = d / r = 208 / 0.300 ≈ 693 rad。'
        },
        {
          id: 'ch08-c6-q2',
          question: '車主把原廠半徑 0.30 m 的輪胎改裝成半徑 0.33 m（增加 10%），當車速表（依輪軸轉速 ω 推算）顯示 100 km/h 時，實際車速約是多少？',
          options: [
            { id: 'a', text: '90 km/h' },
            { id: 'b', text: '100 km/h' },
            { id: 'c', text: '110 km/h' },
            { id: 'd', text: '121 km/h' }
          ],
          correctId: 'c',
          explanation: '實際線速度 v = rω，轉速相同而半徑增加 10%，因此實際車速約為 110 km/h。'
        },
        {
          id: 'ch08-c6-q3',
          question: '經典硬幣滾動悖論：拿一枚半徑為 r 的硬幣，繞著另一枚固定不動的相同半徑硬幣外緣「無滑動滾動整整一圈」回到起點，它自己總共自轉了幾圈？',
          options: [
            { id: 'a', text: '1 圈' },
            { id: 'b', text: '1.5 圈' },
            { id: 'c', text: '2 圈' },
            { id: 'd', text: 'π 圈' }
          ],
          correctId: 'c',
          explanation: '移動硬幣圓心的軌跡半徑為 2r，總路程 d = 2π(2r) = 4πr，故 θ = d/r = 4π rad = 2 圈！'
        }
      ],
      problems: [
        {
          id: 'ch08-c6-p1',
          label: '機車加速與輪胎角加速度',
          question: '一輛輪胎半徑 r = 0.280 m 的機車從靜止出發，在 9.00 s 內無滑動加速到 22.0 m/s。求車身線加速度 a 與輪胎角加速度 α。',
          solution: [
            '提示：先算 a = (v − v₀)/t，再由純滾動公式 α = a/r 求解。',
            '步驟 1：a = (22.0 − 0) / 9.00 ≈ 2.44 m/s²。',
            '步驟 2：α = a / r = 2.444 / 0.280 ≈ 8.73 rad/s²。'
          ]
        }
      ]
    },
    {
      slug: 'c7-angular-vectors-rhr',
      badge: '8-7',
      groupId: 'g3-rolling-vectors',
      titleZh: '角向量與右手定則',
      titleEn: 'Angular Vectors & Right-Hand Rule',
      summaryZh: '學會用右手四指順著轉向比出大拇指，判定角速度 ω⃗ 與角加速度 α⃗ 的軸向向量。',
      estimatedMinutes: 5,
      learnSectionId: 'ch08-c7-learn',
      practiceSectionId: 'ch08-c7-practice',
      flashcards: [
        {
          id: 'ch08-c7-fc1',
          termZh: '右手定則',
          termEn: 'Right-Hand Rule (RHR)',
          definition: '右手四指順著剛體旋轉方向彎曲，伸直的大拇指所指方向即為角速度向量 ω⃗ 的方向（沿轉軸）。',
          example: '從紙面上方看逆時針旋轉時，ω⃗ 垂直射出紙面（記為 ⊙）；順時針則垂直射入紙面（記為 ⊗）。'
        },
        {
          id: 'ch08-c7-fc2',
          termZh: 'α⃗ 與 ω⃗ 的方向關係',
          termEn: 'Direction of α⃗ vs ω⃗',
          definition: '加速旋轉時 α⃗ 與 ω⃗ 同向；減速旋轉時 α⃗ 與 ω⃗ 反向。',
          example: '圓盤順時針旋轉且逐漸煞停，ω⃗ 朝紙面內（⊗），而 α⃗ 朝紙面外（⊙）。'
        }
      ],
      quizQuestions: [
        {
          id: 'ch08-c7-q1',
          question: '從正上方俯視一座逆時針（CCW）旋轉的唱片，依右手定則，角速度向量 ω⃗ 指向何方？',
          options: [
            { id: 'a', text: '沿切線方向水平向右' },
            { id: 'b', text: '指向唱片圓心' },
            { id: 'c', text: '垂直唱片向上（朝向觀察者 ⊙）' },
            { id: 'd', text: '垂直唱片向下（遠離觀察者 ⊗）' }
          ],
          correctId: 'c',
          explanation: '右手四指逆時針彎曲時，大拇指朝上指出紙面（⊙）。'
        },
        {
          id: 'ch08-c7-q2',
          question: '一個水平轉盤從上方看呈順時針旋轉，並且正在加速越轉越快。ω⃗ 與 α⃗ 的方向分別為何？',
          options: [
            { id: 'a', text: '兩者都垂直向下（⊗）' },
            { id: 'b', text: 'ω⃗ 向下（⊗），α⃗ 向上（⊙）' },
            { id: 'c', text: 'ω⃗ 向上（⊙），α⃗ 向下（⊗）' },
            { id: 'd', text: '兩者都垂直向上（⊙）' }
          ],
          correctId: 'a',
          explanation: '順時針故 ω⃗ 向下（⊗）；正在加速代表 α⃗ 與 ω⃗ 同向，因此 α⃗ 也向下（⊗）。'
        },
        {
          id: 'ch08-c7-q3',
          question: '關於角速度向量 ω⃗ 的物理敘述，下列何者正確？',
          options: [
            { id: 'a', text: '旋轉輪胎上一定有某個質點正沿著 ω⃗ 方向平移' },
            { id: 'b', text: 'ω⃗ 是用來完整描述旋轉方向與轉軸的軸向量，沿轉軸指向' },
            { id: 'c', text: 'ω⃗ 的方向與切向速度 v⃗_T 平行' },
            { id: 'd', text: 'ω⃗ 沒有方向性' }
          ],
          correctId: 'b',
          explanation: '剛體固定軸旋轉時，沒有任何質點沿轉軸方向移動；ω⃗ 垂直於旋轉平面並沿轉軸指向。'
        }
      ],
      problems: [
        {
          id: 'ch08-c7-p1',
          label: '汽車往前開時，輪胎的角速度向量指向哪裡？',
          question: '當你坐在車內面向前方行駛，從駕駛座往右看右側前輪，輪胎正順時針轉動。請問輪胎的角速度向量 ω⃗ 指向車身的左邊還是右邊？若此時踩煞車減速，角加速度向量 α⃗ 又指向哪邊？',
          solution: [
            '提示：用右手四指順著右側輪胎順時針轉向彎曲。',
            '步驟 1：從右側看輪胎順時針轉，右手四指彎曲後大拇指指向車身「左側」（駕駛座左邊）。',
            '步驟 2：踩煞車減速時 α⃗ 與 ω⃗ 反向，故 α⃗ 指向車身「右側」。'
          ]
        }
      ]
    }
  ],
  reviewSectionId: 'ch08-review',
  reviewQuizQuestions: [
    {
      id: 'ch08-rev-q1',
      question: '下列角度換算何者正確？',
      options: [
        { id: 'a', text: '1 rev = 180° = π rad' },
        { id: 'b', text: '1 rev = 360° = 2π rad' },
        { id: 'c', text: '1 rad ≈ 180°' },
        { id: 'd', text: '2 rev = 2π rad' }
      ],
      correctId: 'b',
      explanation: '完整旋轉一圈為 360° = 2π rad；1 rad ≈ 57.3°。'
    },
    {
      id: 'ch08-rev-q2',
      question: '下列哪一組公式「必須」先把角度、角速度或角加速度換算成 rad？',
      options: [
        { id: 'a', text: 'ω = ω₀ + αt' },
        { id: 'b', text: 'ω² = ω₀² + 2αθ' },
        { id: 'c', text: 's = rθ、v_T = rω、a_T = rα' },
        { id: 'd', text: 'θ = ½(ω₀ + ω)t' }
      ],
      correctId: 'c',
      explanation: '所有將「角量」連結到「線量（弧長、切向速度、加速度）」的公式皆依弧度定義推導，必用 rad。'
    },
    {
      id: 'ch08-rev-q3',
      question: '某物體 ω = −8.0 rad/s、α = +2.0 rad/s²，它目前的運動狀態為何？',
      options: [
        { id: 'a', text: '逆時針加速' },
        { id: 'b', text: '順時針加速' },
        { id: 'c', text: '順時針減速' },
        { id: 'd', text: '逆時針減速' }
      ],
      correctId: 'c',
      explanation: 'ω < 0 代表順時針轉動；α 與 ω 異號代表正在減速。'
    },
    {
      id: 'ch08-rev-q4',
      question: '旋轉木馬外圈的馬距離中心 4 m，內圈的馬距離中心 2 m。木馬轉動時，外圈與內圈的角速度比及切向速率比分別為何？',
      options: [
        { id: 'a', text: 'ω 比 1:1，v_T 比 2:1' },
        { id: 'b', text: 'ω 比 2:1，v_T 比 2:1' },
        { id: 'c', text: 'ω 比 1:1，v_T 比 1:1' },
        { id: 'd', text: 'ω 比 1:2，v_T 比 1:1' }
      ],
      correctId: 'a',
      explanation: '同一剛體上 ω 處處相同，而 v_T = rω 與 r 成正比。'
    },
    {
      id: 'ch08-rev-q5',
      question: '在非等速圓周運動中，向心加速度 a_c 與切向加速度 a_T 的夾角一定是幾度？',
      options: [
        { id: 'a', text: '0°' },
        { id: 'b', text: '45°' },
        { id: 'c', text: '90°' },
        { id: 'd', text: '180°' }
      ],
      correctId: 'c',
      explanation: 'a_c 沿半徑指向圓心，a_T 沿圓周切線方向，兩者永遠互相垂直（90°）。'
    },
    {
      id: 'ch08-rev-q6',
      question: '某點在半徑 1.0 m 的圓周上從靜止開始等角加速，當 a_c = 2 a_T 時，它轉過了多少弧度？',
      options: [
        { id: 'a', text: '0.5 rad' },
        { id: 'b', text: '1.0 rad' },
        { id: 'c', text: '2.0 rad' },
        { id: 'd', text: 'π rad' }
      ],
      correctId: 'b',
      explanation: '由 ω² = 2αθ 得 a_c/a_T = ω²/α = 2θ；當 a_c = 2a_T 時 2θ = 2 ⇒ θ = 1.0 rad。'
    },
    {
      id: 'ch08-rev-q7',
      question: '無滑動滾動輪胎（半徑 r = 0.50 m）的中心速率為 10 m/s，則輪胎的角速度 ω 為多少？',
      options: [
        { id: 'a', text: '5 rad/s' },
        { id: 'b', text: '10 rad/s' },
        { id: 'c', text: '20 rad/s' },
        { id: 'd', text: '40 rad/s' }
      ],
      correctId: 'c',
      explanation: 'v = rω ⇒ ω = 10 / 0.50 = 20 rad/s。'
    },
    {
      id: 'ch08-rev-q8',
      question: '汽車在泥濘路面上輪胎劇烈空轉（打滑）但車身幾乎沒前進，這時車輪中心線速度 v 與 rω 的關係為何？',
      options: [
        { id: 'a', text: 'v = rω' },
        { id: 'b', text: 'v < rω' },
        { id: 'c', text: 'v > rω' },
        { id: 'd', text: '兩者無法比較' }
      ],
      correctId: 'b',
      explanation: '打滑空轉時輪緣切向速度 rω 遠大於車身實際前進速度 v。'
    },
    {
      id: 'ch08-rev-q9',
      question: '一輛時鐘指針（時針、分針、秒針）正常走動時，依右手定則，三根針的角速度向量 ω⃗ 全部指向鐘面的哪一側？',
      options: [
        { id: 'a', text: '射出鐘面朝向觀察者（⊙）' },
        { id: 'b', text: '射入鐘面遠離觀察者（⊗）' },
        { id: 'c', text: '沿 12 點鐘方向' },
        { id: 'd', text: '沿 3 點鐘方向' }
      ],
      correctId: 'b',
      explanation: '三根指針皆順時針旋轉，右手四指順時針彎曲時大拇指射入鐘面（⊗）。'
    },
    {
      id: 'ch08-rev-q10',
      question: '風扇在 4.0 s 內從 ω₀ = 20 rad/s 等角減速到完全停下（ω = 0），它這 4 秒總共轉過幾弧度？',
      options: [
        { id: 'a', text: '20 rad' },
        { id: 'b', text: '40 rad' },
        { id: 'c', text: '60 rad' },
        { id: 'd', text: '80 rad' }
      ],
      correctId: 'b',
      explanation: 'θ = ½(ω₀ + ω)t = ½(20 + 0)(4.0) = 40 rad。'
    }
  ]
}
