import type { ChapterConceptMap } from './types'

export const CH17_CONCEPT_MAP: ChapterConceptMap = {
  chapterNumber: 17,
  chapterKey: 'ch17',
  partLabel: 'Part IV · 波動與聲學 (Waves & Sound) · Chapter 17',
  titleZh: '線性疊加原理與干涉現象',
  subtitleEn: 'The Principle of Linear Superposition and Interference Phenomena',
  introStory:
    '為什麼抗噪耳機能把轟隆的飛機引擎聲「變不見」？為什麼小提琴與小號演奏同一個音高，聽起來卻截然不同？所有的秘密都源自一個簡潔卻威力無窮的法則——線性疊加原理：多道波同時交會時，總擾動就是各道波的代數總和。',
  groups: [
    {
      id: 'g1-superposition-diffraction',
      labelZh: '疊加原理、空間干涉與繞射',
      labelEn: 'Superposition, Interference & Diffraction',
      descriptionZh: '理解脈衝重疊相加、雙聲源同反相路徑差干涉，以及聲波遇開口時的繞射擴散角。',
      color: 'indigo'
    },
    {
      id: 'g2-beats-string-standing',
      labelZh: '拍頻與橫波駐波',
      labelEn: 'Beats & Transverse Standing Waves',
      descriptionZh: '探索相近頻率疊加產生的周期強弱拍頻，以及弦上固定兩端的駐波諧波與吉他琴格設計。',
      color: 'amber'
    },
    {
      id: 'g3-tube-standing-timbre',
      labelZh: '縱波駐波與複合音色',
      labelEn: 'Longitudinal Standing Waves & Timbre',
      descriptionZh: '比較兩端開口與一端封閉管柱的自然頻率系列，並透過泛音頻譜合成樂器音色。',
      color: 'emerald'
    }
  ],
  concepts: [
    {
      slug: 'c1-linear-superposition',
      badge: '17-1',
      groupId: 'g1-superposition-diffraction',
      titleZh: '線性疊加原理與脈衝會合',
      titleEn: 'The Principle of Linear Superposition',
      summaryZh: '模擬兩道同向或反向脈衝迎面相遇、重疊並分離的瞬間，驗證總位移等於各波位移之和。',
      estimatedMinutes: 6,
      learnSectionId: 'ch17-c1-learn',
      practiceSectionId: 'ch17-c1-practice',
      flashcards: [
        {
          id: 'ch17-c1-fc1',
          termZh: '線性疊加原理',
          termEn: 'Principle of Linear Superposition',
          definition: '當兩道以上的波同時存在於同一位置時，合成後的總擾動等於各別波在该處擾動的代數和。',
          example: '兩道等高且同向的脈衝完全重疊時，瞬間高度加倍；反向重疊時則瞬間相互抵消變平。'
        },
        {
          id: 'ch17-c1-fc2',
          termZh: '波形穿越不變性',
          termEn: 'Non-Destructive Crossing',
          definition: '兩道脈衝在重疊交會之後，會各自保留原有的形狀、大小與行進方向繼續前進。',
          example: '派對裡許多人同時說話，聲波交會後仍各自傳向不同聽者的耳朵而不會互相撞碎。'
        }
      ],
      quizQuestions: [
        {
          id: 'ch17-c1-q1',
          question: '一條彈簧上有一道高 +3 cm 的向上脈衝與一道 −3 cm 的向下脈衝迎面傳來。當兩者完全重疊的瞬間，彈簧該處呈現什麼形狀？',
          options: [
            { id: 'a', text: '高 +6 cm 的大波峰' },
            { id: 'b', text: '完全抵消成一條直線（高度 0）' },
            { id: 'c', text: '永遠靜止，能量消失' },
            { id: 'd', text: '立刻反彈各自往回跑' }
          ],
          correctId: 'b',
          explanation: '由線性疊加原理，(+3 cm) + (−3 cm) = 0 cm，重疊瞬間位移相互抵消；但下一刻兩波仍會保持原形繼續穿過彼此。'
        },
        {
          id: 'ch17-c1-q2',
          question: '線性疊加原理是否代表「兩道聲波交會時，聲音一定比單獨一道更大聲」？',
          options: [
            { id: 'a', text: '是，疊加就是把能量加倍' },
            { id: 'b', text: '不是，如果兩波位移正負相反，疊加後反而可能抵消變小聲' },
            { id: 'c', text: '只有在水中才會變小聲' },
            { id: 'd', text: '只有在頻率超過 10 kHz 時才適用' }
          ],
          correctId: 'b',
          explanation: '疊加是「代數和」而非絕對值和，因此同號增強、異號抵消。'
        },
        {
          id: 'ch17-c1-q3',
          question: '兩道脈衝完全重疊瞬間雖然彈簧看似靜止成直線，此時原本波的能量跑到哪裡去了？',
          options: [
            { id: 'a', text: '全部轉化為熱能散失' },
            { id: 'b', text: '轉換成彈簧各段質點的動能（正在快速運動）' },
            { id: 'c', text: '被周圍空氣吸收' },
            { id: 'd', text: '能量短暫違反守恆定律' }
          ],
          correctId: 'b',
          explanation: '完全抵消的瞬間雖然位移為零，但質點仍具速度與動能，能量守恆因此兩波才能隨即重新現身。'
        }
      ],
      problems: [
        {
          id: 'ch17-c1-p1',
          label: '反向行進正弦波的瞬間淨位移',
          question: '同一條弦上有兩列波 y₁ = (24.0 mm) sin(9.00πt − 1.25πx) 與 y₂ = (35.0 mm) sin(2.88πt + 0.400πx)（x 單位 m，t 單位 s）。求 t = 4.00 s 時，x = 2.00 m 處的合成位移。',
          solution: [
            '提示：分別計算 t = 4.00, x = 2.00 時兩波相位角（弧度），再直接相加 y₁ + y₂。',
            '步驟 1：y₁ 相位 = 36.0π − 2.50π = 33.5π rad ⇒ sin(33.5π) = −1 ⇒ y₁ = −24.0 mm。',
            '步驟 2：y₂ 相位 = 11.52π + 0.80π = 12.32π rad ⇒ sin(0.32π) ≈ +0.844 ⇒ y₂ ≈ +29.5 mm。',
            '步驟 3：淨位移 y_net = y₁ + y₂ ≈ −24.0 + 29.5 = +5.5 mm。'
          ]
        }
      ]
    },
    {
      slug: 'c2-sound-interference',
      badge: '17-2',
      groupId: 'g1-superposition-diffraction',
      titleZh: '雙聲源干涉與降噪耳機',
      titleEn: 'Constructive & Destructive Interference',
      summaryZh: '透過路徑差 Δr 與波長 λ 的整數／半整數比較，判斷同相或反相雙喇叭產生的建設性與破壞性干涉。',
      estimatedMinutes: 7,
      learnSectionId: 'ch17-c2-learn',
      practiceSectionId: 'ch17-c2-practice',
      flashcards: [
        {
          id: 'ch17-c2-fc1',
          termZh: '建設性／破壞性干涉（同相波源）',
          termEn: 'In-Phase Interference',
          definition: '兩同相聲源至某點的路徑差 Δr 若為 0 或整數個波長（0, λ, 2λ…）則建設性加強；若為半整數波長（0.5λ, 1.5λ…）則破壞性抵消。',
          example: '兩喇叭皆播放 λ = 1.60 m 純音，若路徑差為 1.60 m 聽者將聽到響亮聲音。'
        },
        {
          id: 'ch17-c2-fc2',
          termZh: '主動降噪耳機',
          termEn: 'Noise-Canceling Headphones',
          definition: '內建麥克風偵測環境噪音後，電子電路立即產生相位完全相反（反相）的聲波播放，利用破壞性干涉大幅削弱噪音。',
          example: '飛機客艙的規律引擎低頻轟鳴最適合用主動降噪耳機抵消。'
        }
      ],
      quizQuestions: [
        {
          id: 'ch17-c2-q1',
          question: '兩顆同相喇叭 A 與 B 相距 3.20 m，聽者 C 站在 B 正前方 2.40 m（∠ABC = 90°）。若兩喇叭同播 214 Hz 純音（聲速 343 m/s），聽者會聽到什麼？',
          options: [
            { id: 'a', text: '建設性干涉，聲音特別響亮' },
            { id: 'b', text: '破壞性干涉，幾乎聽不到聲音' },
            { id: 'c', text: '拍頻現象' },
            { id: 'd', text: '無法判斷' }
          ],
          correctId: 'a',
          explanation: 'AC = √(3.20² + 2.40²) = 4.00 m，路徑差 Δr = 4.00 − 2.40 = 1.60 m；波長 λ = 343/214 = 1.60 m，恰好差 1 個波長故為建設性干涉。'
        },
        {
          id: 'ch17-c2-q2',
          question: '兩顆同相喇叭因路徑差 0.5λ 讓聽者處於完全無聲的破壞性干涉點。若此刻突然把「其中一顆」喇叭的電源關掉，聽者會怎樣？',
          options: [
            { id: 'a', text: '依然什麼都聽不到' },
            { id: 'b', text: '反而會聽到剩下那顆喇叭發出的聲音' },
            { id: 'c', text: '必須移動一波長才聽得到' },
            { id: 'd', text: '聲音會瞬間大兩倍' }
          ],
          correctId: 'b',
          explanation: '沒有另一道反相聲波來抵消它了，只剩單一聲波抵達耳膜，因此反而變得聽得見！'
        },
        {
          id: 'ch17-c2-q3',
          question: '如果兩顆喇叭不小心將其中一顆的紅黑正負極線「接反」（反相振動），在距離兩顆喇叭完全等距的中垂線上會發生什麼事？',
          options: [
            { id: 'a', text: '建設性加強，低音特別飽滿' },
            { id: 'b', text: '破壞性抵消，聲音（尤其低音）明顯變弱' },
            { id: 'c', text: '音調升高八度' },
            { id: 'd', text: '完全沒有影響' }
          ],
          correctId: 'b',
          explanation: '反相波源在路徑差 Δr = 0 時，密部會遇到疏部，導致破壞性干涉，必須將其中一顆的接線對調修正。'
        }
      ],
      problems: [
        {
          id: 'ch17-c2-p1',
          label: '前後排列喇叭的最小抵消距離',
          question: '兩顆同相喇叭一前一後排成直線，同時發出 245 Hz 的純音（聲速 343 m/s）。求兩喇叭相距多近時，正前方聽者會首度聽到破壞性干涉？',
          solution: [
            '提示：正前方聽者的路徑差即為兩喇叭間距 d，最小破壞性干涉條件為 d = λ/2。',
            '步驟 1：λ = v / f = 343 / 245 = 1.40 m。',
            '步驟 2：最小破壞性干涉路徑差 Δr = 0.5λ = 0.70 m。'
          ]
        }
      ]
    },
    {
      slug: 'c3-diffraction',
      badge: '17-3',
      groupId: 'g1-superposition-diffraction',
      titleZh: '聲波繞射與喇叭單體設計',
      titleEn: 'Diffraction & Dispersion',
      summaryZh: '利用單狹縫 sin θ = λ/D 與圓孔 sin θ = 1.22λ/D，解釋為何低音容易繞過門檻而高音需要小高音單體。',
      estimatedMinutes: 6,
      learnSectionId: 'ch17-c3-learn',
      practiceSectionId: 'ch17-c3-practice',
      flashcards: [
        {
          id: 'ch17-c3-fc1',
          termZh: '繞射',
          termEn: 'Diffraction',
          definition: '波遇到障礙物或開口邊緣時向陰影區彎折擴散的干涉現象。波長相對於開口尺寸的比值 λ/D 越大，繞射越明顯。',
          example: '房門開著時，走廊兩側都能聽見房內音響傳出的歌聲。'
        },
        {
          id: 'ch17-c3-fc2',
          termZh: '圓孔第一暗紋擴散角',
          termEn: 'Circular Opening First Minimum',
          definition: '聲波通過直徑 D 的圓形喇叭開口時，主要能量集中於 sin θ = 1.22(λ/D) 所夾的錐角內。',
          example: '為讓高頻短波長聲音也能寬廣擴散，音響設計師會使用小直徑的高音單體（Tweeter）。'
        }
      ],
      quizQuestions: [
        {
          id: 'ch17-c3-q1',
          question: '露天演唱會上，你原本站在主喇叭正前方，同時清楚聽見高頻女高音與低頻貝斯。當你往側面走開一大段距離後，聲音會如何變化？',
          options: [
            { id: 'a', text: '高音與低音都一樣響亮' },
            { id: 'b', text: '高音明顯變小，低音只略微變小' },
            { id: 'c', text: '低音明顯變小，高音只略微變小' },
            { id: 'd', text: '兩者立刻完全消失' }
          ],
          correctId: 'b',
          explanation: '高頻聲波長短、λ/D 小，繞射角小而集中於正前方；低頻聲波長長、繞射擴散角大，因此側面仍能聽見明顯低音。'
        },
        {
          id: 'ch17-c3-q2',
          question: '比較 AM（約 244 m）與 FM（約 3.26 m）兩種無線電波，哪一種更容易繞過建築物或山丘傳播到死角區？',
          options: [
            { id: 'a', text: 'AM，因為它波長較長、λ/D 較大' },
            { id: 'b', text: 'FM，因為它頻率較高' },
            { id: 'c', text: '兩者繞射程度相同' },
            { id: 'd', text: '無線電波不會發生繞射' }
          ],
          correctId: 'a',
          explanation: '繞射程度取決於 λ/D；AM 波長遠大於建築物尺度，因此繞射現象遠比 FM 顯著。'
        },
        {
          id: 'ch17-c3-q3',
          question: '若把同一顆播著固定頻率純音的喇叭移到「氦氣室」（聲速約為空氣 3 倍），喇叭口聲音的繞射擴散角會如何變化？',
          options: [
            { id: 'a', text: '變大，因為波速變快讓波長 λ 變長' },
            { id: 'b', text: '變小，因為氦氣較輕' },
            { id: 'c', text: '完全不變' },
            { id: 'd', text: '變為零' }
          ],
          correctId: 'a',
          explanation: '頻率固定時，氦氣中 λ = v/f 變為約 3 倍，因此 sin θ = 1.22λ/D 增大，繞射更寬廣。'
        }
      ],
      problems: [
        {
          id: 'ch17-c3-p1',
          label: '比較 1500 Hz 與 8500 Hz 的喇叭擴散角',
          question: '一顆直徑 D = 0.30 m 的圓形喇叭同時播放 1500 Hz 與 8500 Hz 兩種聲音（聲速 343 m/s）。分別計算兩者的第一暗紋繞射角 θ。',
          solution: [
            '提示：先由 λ = v/f 求波長，再代入 sin θ = 1.22(λ/D)。',
            '步驟 1：1500 Hz ⇒ λ = 343/1500 = 0.229 m ⇒ sin θ = 1.22 × 0.229/0.30 = 0.930 ⇒ θ ≈ 68°。',
            '步驟 2：8500 Hz ⇒ λ = 343/8500 = 0.0404 m ⇒ sin θ = 1.22 × 0.0404/0.30 = 0.164 ⇒ θ ≈ 9.4°。',
            '步驟 3：高音幾乎只往前射出 ±9.4° 的窄錐，故高音單體必須做得很小以改善擴散。'
          ]
        }
      ]
    },
    {
      slug: 'c4-beats',
      badge: '17-4',
      groupId: 'g2-beats-string-standing',
      titleZh: '拍頻現象與樂器調音',
      titleEn: 'Beats & Instrument Tuning',
      summaryZh: '調整兩頻率 f₁ 與 f₂ 觀察周期性強弱包絡線，理解 f_beat = |f₁ − f₂| 與調音消拍技巧。',
      estimatedMinutes: 6,
      learnSectionId: 'ch17-c4-learn',
      practiceSectionId: 'ch17-c4-practice',
      flashcards: [
        {
          id: 'ch17-c4-fc1',
          termZh: '拍頻',
          termEn: 'Beat Frequency',
          definition: '兩列頻率相近的聲波疊加後，響度每秒由強變弱再變強的次數，等於兩頻率之差的絕對值：f_beat = |f₁ − f₂|。',
          example: '440 Hz 與 438 Hz 音叉同時敲響，每秒會聽到 2 次響亮起伏（拍頻 2 Hz）。'
        },
        {
          id: 'ch17-c4-fc2',
          termZh: '調音消拍法',
          termEn: 'Tuning by Eliminating Beats',
          definition: '樂手將樂器與標準音同奏並微調張力，當拍頻逐漸降為 0 Hz 時，代表兩者頻率完全一致。',
          example: '當吉他弦與 440 Hz 音叉同奏不再聽到嗡嗡起伏，即完成精準調音。'
        }
      ],
      quizQuestions: [
        {
          id: 'ch17-c4-q1',
          question: '一支 440 Hz 的標準音叉與小提琴弦同時發聲，測得拍頻為 1 Hz。單憑這兩個條件，能否確定小提琴弦的精確頻率？',
          options: [
            { id: 'a', text: '可以，一定是 441 Hz' },
            { id: 'b', text: '可以，一定是 439 Hz' },
            { id: 'c', text: '不能，可能是 439 Hz 或 441 Hz' },
            { id: 'd', text: '不能，可能是任意整數' }
          ],
          correctId: 'c',
          explanation: '拍頻公式 |f₁ − f₂| = 1 Hz 無法分辨哪一方較高，因此小提琴弦可能是 439 Hz 或 441 Hz。'
        },
        {
          id: 'ch17-c4-q2',
          question: '未知頻率的音叉 A 與 384 Hz 的音叉 B 同響，2 秒內共產生 6 次拍。在 A 上黏一小塊黏土（增加質量降低頻率）後拍頻變小，原本音叉 A 的頻率為何？',
          options: [
            { id: 'a', text: '378 Hz' },
            { id: 'b', text: '381 Hz' },
            { id: 'c', text: '387 Hz' },
            { id: 'd', text: '390 Hz' }
          ],
          correctId: 'c',
          explanation: '拍頻 f_beat = 6 / 2 = 3 Hz，所以 A 原本為 381 或 387 Hz；降低 A 的頻率後拍頻減小（更接近 384 Hz），故原本必為 387 Hz。'
        },
        {
          id: 'ch17-c4-q3',
          question: '把兩支分別振動於 438 Hz 與 440 Hz 的音叉放進水裡敲響（水中聲速約空氣 4 倍），水中聽者聽到的拍頻是多少？',
          options: [
            { id: 'a', text: '2 Hz' },
            { id: 'b', text: '4 Hz' },
            { id: 'c', text: '8 Hz' },
            { id: 'd', text: '0.5 Hz' }
          ],
          correctId: 'a',
          explanation: '拍頻只取決於振源頻率差 |440 − 438| = 2 Hz，與介質波速無關。'
        }
      ],
      problems: [
        {
          id: 'ch17-c4-p1',
          label: '兩支長號合奏的拍頻判讀',
          question: '兩位長號手同時吹奏，第一位音高確定為 438 Hz，合奏時每秒聽到 3 次明顯的強弱起伏。求第二位可能的兩種頻率，以及每次音量從最弱回到最弱的間隔時間。',
          solution: [
            '提示：使用 f_beat = |f₁ − f₂| 與 T_beat = 1 / f_beat。',
            '步驟 1：f_beat = 3 Hz ⇒ f₂ = 438 ± 3 = 435 Hz 或 441 Hz。',
            '步驟 2：拍週期 T_beat = 1 / 3 ≈ 0.33 s。'
          ]
        }
      ]
    },
    {
      slug: 'c5-transverse-standing-waves',
      badge: '17-5',
      groupId: 'g2-beats-string-standing',
      titleZh: '弦上橫波駐波與吉他琴格',
      titleEn: 'Transverse Standing Waves',
      summaryZh: '理解反向行進波干涉形成的波節與波腹、諧波序列 f_n = nv/(2L)，以及琴格間距遞減的幾何原因。',
      estimatedMinutes: 7,
      learnSectionId: 'ch17-c5-learn',
      practiceSectionId: 'ch17-c5-practice',
      flashcards: [
        {
          id: 'ch17-c5-fc1',
          termZh: '波節與波腹',
          termEn: 'Nodes & Antinodes',
          definition: '駐波上完全不振動的靜止點稱為波節（N），振動幅度最大的位置稱為波腹（A）。相鄰兩波節（或兩波腹）間距為 λ/2。',
          example: '第 n 階諧波在兩端固定的弦上恰好形成 n 個駐波半波環。'
        },
        {
          id: 'ch17-c5-fc2',
          termZh: '兩端固定弦的自然頻率',
          termEn: 'Harmonics of a Fixed String',
          definition: 'f_n = n(v / 2L)，n = 1, 2, 3, …；n = 1 稱為基頻（第一諧波），n = 2 為第一泛音（第二諧波）。',
          example: '有效弦長減半（L → L/2）會使基頻加倍，音高恰好升高一個八度。'
        }
      ],
      quizQuestions: [
        {
          id: 'ch17-c5-q1',
          question: '一條兩端固定的弦正以「第四諧波」振動，頻率為 440 Hz。請問此弦不含兩端點共有幾個中間波節？基頻又是多少？',
          options: [
            { id: 'a', text: '3 個中間波節；基頻 110 Hz' },
            { id: 'b', text: '4 個中間波節；基頻 110 Hz' },
            { id: 'c', text: '3 個中間波節；基頻 220 Hz' },
            { id: 'd', text: '2 個中間波節；基頻 110 Hz' }
          ],
          correctId: 'a',
          explanation: '第四諧波有 4 個半波環，除兩端點外共有 4 − 1 = 3 個中間波節；基頻 f₁ = f₄/4 = 110 Hz。'
        },
        {
          id: 'ch17-c5-q2',
          question: '將一把吉他的弦張力調成原本的 2 倍（長度與線密度不變），該弦的基頻會變為原本的幾倍？',
          options: [
            { id: 'a', text: '2 倍' },
            { id: 'b', text: '√2 倍' },
            { id: 'c', text: '1/2 倍' },
            { id: 'd', text: '1/√2 倍' }
          ],
          correctId: 'b',
          explanation: 'f₁ = v/(2L) = (1/2L)√(F/μ)，張力加倍會讓波速與基頻皆變為 √2 倍。'
        },
        {
          id: 'ch17-c5-q3',
          question: '吉他指板上的金屬琴格（frets）越靠近琴橋（音越高），相鄰兩琴格之間的距離會怎麼變化？',
          options: [
            { id: 'a', text: '處處等距' },
            { id: 'b', text: '越靠近琴橋間距越大' },
            { id: 'c', text: '越靠近琴橋間距越小' },
            { id: 'd', text: '中間最大、兩端最小' }
          ],
          correctId: 'c',
          explanation: '每升高八度弦長必須減半（0.628 → 0.314 → 0.157 m），因此距離縮短量 ΔL 也逐次減半。'
        }
      ],
      problems: [
        {
          id: 'ch17-c5-p1',
          label: '調整吉他張力改變駐波圈數',
          question: '一條兩端固定的弦原本在頻率 f 驅動下形成 1 個駐波圈（基頻）。若維持驅動頻率 f 與弦長不變，但將張力減為原本的 1/4，弦上會形成幾個駐波圈？',
          solution: [
            '提示：張力變 1/4 使波速 v 減半，由 f = nv/(2L) 反推新的 n。',
            '步驟 1：v′ = √(F/4μ) = v/2。',
            '步驟 2：維持 f = nv′/(2L) = n(v/4L) = v/(2L)，解得 n = 2。',
            '步驟 3：因此弦上會自動出現 2 個駐波半波環（第二諧波）。'
          ]
        }
      ]
    },
    {
      slug: 'c6-longitudinal-standing-waves',
      badge: '17-6',
      groupId: 'g3-tube-standing-timbre',
      titleZh: '管柱縱波駐波與管樂器',
      titleEn: 'Longitudinal Standing Waves in Tubes',
      summaryZh: '對照兩端開口管（全諧波 nv/2L）與一端封閉管（奇數諧波 nv/4L）的位移波節／波腹位置。',
      estimatedMinutes: 7,
      learnSectionId: 'ch17-c6-learn',
      practiceSectionId: 'ch17-c6-practice',
      flashcards: [
        {
          id: 'ch17-c6-fc1',
          termZh: '兩端開口空氣柱',
          termEn: 'Open-Open Tube',
          definition: '兩端皆為空氣位移波腹，自然頻率 f_n = n(v/2L)，n = 1, 2, 3, …，包含所有整數諧波。',
          example: '長笛近似兩端開口管，吹出中央 C（261.6 Hz）所需管長約 0.656 m。'
        },
        {
          id: 'ch17-c6-fc2',
          termZh: '一端封閉空氣柱',
          termEn: 'Open-Closed Tube',
          definition: '封閉端為位移波節、開口端為位移波腹，自然頻率 f_n = n(v/4L)，僅存在奇數諧波 n = 1, 3, 5, …。',
          example: '玻璃瓶吹氣時，瓶底水面為波節、瓶口為波腹；喝掉水讓空氣柱變長，音調會降低。'
        }
      ],
      quizQuestions: [
        {
          id: 'ch17-c6-q1',
          question: '對著裝了一半水的圓柱玻璃瓶口吹氣產生基頻駐波。若喝掉幾口水讓空氣柱變長，你聽到的基頻音調會如何變化？',
          options: [
            { id: 'a', text: '變高' },
            { id: 'b', text: '變低' },
            { id: 'c', text: '維持不變' },
            { id: 'd', text: '完全沒聲音' }
          ],
          correctId: 'b',
          explanation: '瓶子為一端封閉管，基頻 f₁ = v/(4L)；水面下降使有效空氣柱長度 L 變長，基頻隨之降低。'
        },
        {
          id: 'ch17-c6-q2',
          question: '一支長笛（兩端開口）與一支等長的單簧管（近似一端封閉），哪一支發出的基頻較低？且它只能產生哪些諧波？',
          options: [
            { id: 'a', text: '兩端開口管基頻較低，含所有諧波' },
            { id: 'b', text: '一端封閉管基頻僅為一半（較低），且僅含奇數諧波' },
            { id: 'c', text: '一端封閉管基頻兩倍高，且僅含偶數諧波' },
            { id: 'd', text: '兩者基頻完全相等' }
          ],
          correctId: 'b',
          explanation: 'v/(4L) 是 v/(2L) 的一半，而且一端封閉管因一端波節、一端波腹的邊界條件，只能容納奇數倍 1/4 波長。'
        },
        {
          id: 'ch17-c6-q3',
          question: '將一支管樂器從寒冷的戶外帶進溫暖的室內，忽略管身熱脹冷縮，其自然共振頻率會如何變化？',
          options: [
            { id: 'a', text: '升高，因為管內空氣溫度上升使聲速 v 變快' },
            { id: 'b', text: '降低，因為空氣密度變低' },
            { id: 'c', text: '不變，只取決於管長 L' },
            { id: 'd', text: '高音升高、低音降低' }
          ],
          correctId: 'a',
          explanation: '管長不變時所有諧波頻率皆正比於聲速 v；室溫高讓 v 增大，管樂器音高會整體偏高（因此演奏前需要暖管調音）。'
        }
      ],
      problems: [
        {
          id: 'ch17-c6-p1',
          label: '估算長笛最低音管長與一端封閉管比較',
          question: '長笛全按孔時發出最低音中央 C（261.6 Hz），20°C 時聲速 343 m/s。(a) 將長笛視為兩端開口管求長度 L。(b) 若改為一端封閉管且想發出相同最低音，管長只需多長？',
          solution: [
            '提示：分別使用 L = v/(2f₁) 與 L = v/(4f₁)。',
            '步驟 1：兩端開口管 L = 343 / (2 × 261.6) ≈ 0.656 m。',
            '步驟 2：一端封閉管 L = 343 / (4 × 261.6) ≈ 0.328 m（只要一半長度！）。'
          ]
        }
      ]
    },
    {
      slug: 'c7-complex-sound-waves',
      badge: '17-7',
      groupId: 'g3-tube-standing-timbre',
      titleZh: '複合聲波、泛音與音色',
      titleEn: 'Complex Sound Waves & Timbre',
      summaryZh: '自由調整基頻與 2–5 次諧波的相對振幅，合成不同樂器音色並理解頻譜分析儀的原理。',
      estimatedMinutes: 6,
      learnSectionId: 'ch17-c7-learn',
      practiceSectionId: 'ch17-c7-practice',
      flashcards: [
        {
          id: 'ch17-c7-fc1',
          termZh: '音色（音品）',
          termEn: 'Timbre / Sound Quality',
          definition: '即使演奏相同基頻音高，不同樂器或人聲因各階諧波（泛音）相對振幅不同，而呈現出獨有的聲音質感。',
          example: '小提琴與小號同奏 440 Hz（A4），聽覺上仍能輕易分辨，因為兩者的 880 Hz、1320 Hz…比例不同。'
        },
        {
          id: 'ch17-c7-fc2',
          termZh: '頻譜分析儀',
          termEn: 'Spectrum Analyzer',
          definition: '將麥克風收到的複合聲波電訊號分解為各個諧波頻率及其對應振幅長條圖的儀器。',
          example: '長條圖中每一根直條的高度即代表該階諧波對總音色的貢獻權重。'
        }
      ],
      quizQuestions: [
        {
          id: 'ch17-c7-q1',
          question: '小提琴與小號同時演奏標準 A 音（基頻 440 Hz），大多數人仍能立刻聽出差別，主要原因是什麼？',
          options: [
            { id: 'a', text: '兩者傳播的聲速不同' },
            { id: 'b', text: '兩者含有的各階諧波相對振幅不同，造成複合波形與音色不同' },
            { id: 'c', text: '小提琴發出的是橫波，小號是縱波' },
            { id: 'd', text: '兩者的基頻其實相差很多' }
          ],
          correctId: 'b',
          explanation: '相同音高代表基頻都是 440 Hz，但各樂器共鳴腔激發的泛音比例不同，決定了獨特音色。'
        },
        {
          id: 'ch17-c7-q2',
          question: '某複合聲波由基頻 200 Hz 與第 2、3 階諧波共同組成，這些諧波的頻率分別是多少？',
          options: [
            { id: 'a', text: '200 Hz、300 Hz、400 Hz' },
            { id: 'b', text: '200 Hz、400 Hz、600 Hz' },
            { id: 'c', text: '200 Hz、400 Hz、800 Hz' },
            { id: 'd', text: '200 Hz、600 Hz、1000 Hz' }
          ],
          correctId: 'b',
          explanation: '諧波頻率為基頻的整數倍：1×200 = 200 Hz，2×200 = 400 Hz，3×200 = 600 Hz。'
        },
        {
          id: 'ch17-c7-q3',
          question: '若把一個純音（只有基頻、沒有任何高階諧波）疊加進明顯的奇數諧波，合成後的波形與聽感會有什麼變化？',
          options: [
            { id: 'a', text: '波形維持完美正弦波，音高變低' },
            { id: 'b', text: '波形變得不再是單純正弦波（出現折角或尖峰），音色變得豐富飽滿' },
            { id: 'c', text: '聲音立刻變成白噪音' },
            { id: 'd', text: '振幅永遠抵消為零' }
          ],
          correctId: 'b',
          explanation: '疊加多個整數倍頻率的正弦波仍維持相同的基頻週期，但波形形狀與主觀音色會大幅改變。'
        }
      ],
      problems: [
        {
          id: 'ch17-c7-p1',
          label: '解讀人聲頻譜合成圖',
          question: '某歌手發出基頻 250 Hz 的母音，頻譜分析儀測得第 1、2、3 階諧波的相對振幅分別為 1.0、0.6、0.3。寫出這三個成分的頻率，並求當 t = 1.0 ms（0.0010 s）時，三個正弦成分相加的總振幅比（相對於基頻最大值 1.0）。',
          solution: [
            '提示：計算 y(t) = 1.0 sin(2π·250t) + 0.6 sin(2π·500t) + 0.3 sin(2π·750t)。',
            '步驟 1：三個頻率依序為 250 Hz、500 Hz、750 Hz。',
            '步驟 2：t = 0.0010 s 時：2π·250t = π/2（sin = 1）、2π·500t = π（sin = 0）、2π·750t = 3π/2（sin = −1）。',
            '步驟 3：y = 1.0(1) + 0.6(0) + 0.3(−1) = +0.7。'
          ]
        }
      ]
    }
  ],
  reviewSectionId: 'ch17-review',
  reviewQuizQuestions: [
    {
      id: 'ch17-rev-q1',
      question: '兩道同向且振幅分別為 +2 cm 與 +3 cm 的脈衝完全重疊時，合成波峰的高度為多少？',
      options: [
        { id: 'a', text: '1 cm' },
        { id: 'b', text: '2.5 cm' },
        { id: 'c', text: '5 cm' },
        { id: 'd', text: '6 cm' }
      ],
      correctId: 'c',
      explanation: '依線性疊加原理直接相加：2 cm + 3 cm = 5 cm。'
    },
    {
      id: 'ch17-rev-q2',
      question: '兩同相聲源發出波長為 1.2 m 的聲波，下列哪一個路徑差會在聽者處造成「破壞性干涉」？',
      options: [
        { id: 'a', text: '0 m' },
        { id: 'b', text: '1.2 m' },
        { id: 'c', text: '1.8 m' },
        { id: 'd', text: '2.4 m' }
      ],
      correctId: 'c',
      explanation: '1.8 m / 1.2 m = 1.5（半整數倍波長），對同相波源會產生破壞性干涉。'
    },
    {
      id: 'ch17-rev-q3',
      question: '兩顆同頻率聲源如果接線相反（反相振動），在距離兩者相等的點上會產生何種干涉？',
      options: [
        { id: 'a', text: '建設性干涉' },
        { id: 'b', text: '破壞性干涉' },
        { id: 'c', text: '拍頻' },
        { id: 'd', text: '駐波' }
      ],
      correctId: 'b',
      explanation: '反相波源在路徑差 Δr = 0 時總是密部遇疏部，造成破壞性抵消。'
    },
    {
      id: 'ch17-rev-q4',
      question: '下列哪一組波長 λ 與圓形喇叭直徑 D 的比例，會產生最明顯的繞射擴散效果？',
      options: [
        { id: 'a', text: 'λ = λ₀，D = 2D₀' },
        { id: 'b', text: 'λ = λ₀，D = D₀' },
        { id: 'c', text: 'λ = 2λ₀，D = 2D₀' },
        { id: 'd', text: 'λ = 2λ₀，D = D₀' }
      ],
      correctId: 'd',
      explanation: '繞射角滿足 sin θ = 1.22(λ/D)，比值 λ/D 越大（2λ₀/D₀ = 2）繞射擴散越廣。'
    },
    {
      id: 'ch17-rev-q5',
      question: '將兩支頻率為 512 Hz 與 516 Hz 的音叉同時敲響，每秒會聽到幾次強弱起伏（拍）？',
      options: [
        { id: 'a', text: '2 次' },
        { id: 'b', text: '4 次' },
        { id: 'c', text: '8 次' },
        { id: 'd', text: '514 次' }
      ],
      correctId: 'b',
      explanation: '拍頻 f_beat = |516 − 512| = 4 Hz。'
    },
    {
      id: 'ch17-rev-q6',
      question: '兩條等長、同張力的弦形成駐波，但下方的弦比較粗重（線密度較大）。若圈數相同，哪一條弦的振動頻率較高？',
      options: [
        { id: 'a', text: '較細輕的弦頻率較高，因為波速 v 較快' },
        { id: 'b', text: '較粗重的弦頻率較高，因為慣性較大' },
        { id: 'c', text: '兩條頻率完全一樣' },
        { id: 'd', text: '無法比較' }
      ],
      correctId: 'a',
      explanation: 'f_n = n(v/2L)，細輕弦波速 v = √(F/μ) 較快，故頻率較高。'
    },
    {
      id: 'ch17-rev-q7',
      question: '某兩端固定弦正以第 4 諧波振動，若維持張力、線密度與長度不變，改以第 5 諧波振動時，其波長與頻率如何改變？',
      options: [
        { id: 'a', text: '波長變長、頻率變高' },
        { id: 'b', text: '波長變短、頻率變高' },
        { id: 'c', text: '波長變短、頻率變低' },
        { id: 'd', text: '波長變長、頻率變低' }
      ],
      correctId: 'b',
      explanation: 'λ_n = 2L/n，n 增加使波長變短；f_n = nv/(2L)，n 增加使頻率變高。'
    },
    {
      id: 'ch17-rev-q8',
      question: '一端封閉、一端開口的管柱長 L，其「第二個」可能共振的自然頻率（第 1 泛音）對應到下列何者？',
      options: [
        { id: 'a', text: 'f₂ = 2v / (4L)' },
        { id: 'b', text: 'f₃ = 3v / (4L)' },
        { id: 'c', text: 'f₂ = 2v / (2L)' },
        { id: 'd', text: 'f₄ = 4v / (4L)' }
      ],
      correctId: 'b',
      explanation: '一端封閉管只允許奇數諧波 n = 1, 3, 5, …，因此最低基頻為 v/4L，第二個共振頻率為 3v/4L。'
    },
    {
      id: 'ch17-rev-q9',
      question: '在音樂廳中若發生強烈駐波，聽者沿某方向移動僅 4.1 cm 響度就從「最大」變成「最小」，已知此聲波頻率 2093 Hz，則這 4.1 cm 代表什麼？',
      options: [
        { id: 'a', text: '一個完整波長 λ' },
        { id: 'b', text: '半個波長 λ/2' },
        { id: 'c', text: '四分之一個波長 λ/4' },
        { id: 'd', text: '兩個波長 2λ' }
      ],
      correctId: 'c',
      explanation: 'λ = 343/2093 ≈ 16.4 cm，4.1 cm 恰好是 λ/4，即波腹（最響）到相鄰波節（最弱）的距離。'
    },
    {
      id: 'ch17-rev-q10',
      question: '關於駐波的能量分布與能量守恆，下列敘述何者正確？',
      options: [
        { id: 'a', text: '破壞性干涉的波節處把能量永久消滅了' },
        { id: 'b', text: '總能量維持守恆，干涉只是把能量重新分配到波腹處' },
        { id: 'c', text: '波節處振動幅度最大、能量最高' },
        { id: 'd', text: '駐波不會有任何能量交換' }
      ],
      correctId: 'b',
      explanation: '干涉與駐波皆不創造也不消滅能量，而是「能量重新分配」：波節處能量最低，波腹處能量最高。'
    }
  ]
}
