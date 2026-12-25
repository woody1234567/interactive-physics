import type { ChapterConceptMap } from './types'

export const CH13_CONCEPT_MAP: ChapterConceptMap = {
  chapterNumber: 13,
  chapterKey: 'ch13',
  partLabel: 'Part III · 流體與熱力學 (Fluids & Thermodynamics) · Chapter 13',
  titleZh: '熱的傳遞',
  subtitleEn: 'The Transfer of Heat',
  introStory:
    '零下嚴寒的極地裡，為什麼用「冰雪」蓋的冰屋反而能溫暖過冬？太空沒有空氣，太陽的熱又怎麼抵達地球？熱能從高溫處流向低溫處，永遠透過「對流、傳導、輻射」三大機制運作——學會掌控它們，就能設計保溫瓶、節能牆體與太空衛星溫控系統。',
  groups: [
    {
      id: 'g1-convection-conduction',
      labelZh: '對流與傳導機制',
      labelEn: 'Convection & Conduction',
      descriptionZh: '理解流體浮力循環的對流，並量化固體導熱率 k 與複合牆體的溫度分布。',
      color: 'indigo'
    },
    {
      id: 'g2-radiation',
      labelZh: '熱輻射與史蒂芬-波茲曼定律',
      labelEn: 'Radiation & Stefan–Boltzmann Law',
      descriptionZh: '掌握電磁波輻射、黑體放射率 e 與驚人的 T⁴ 四次方功率標度律。',
      color: 'amber'
    },
    {
      id: 'g3-applications',
      labelZh: '綜合隔熱與工程應用',
      labelEn: 'Insulation & Thermal Engineering',
      descriptionZh: '結合 R 值疊加、熱橋窗損與保溫瓶結構，一次整合三大熱傳遞機制。',
      color: 'emerald'
    }
  ],
  concepts: [
    {
      slug: 'c1-convection',
      badge: '13-1',
      groupId: 'g1-convection-conduction',
      titleZh: '熱對流：自然與強迫對流',
      titleEn: 'Convection: Natural & Forced',
      summaryZh: '切換暖氣與冰箱冷排擺放位置及逆溫層，觀察浮力如何驅動空氣對流循環。',
      estimatedMinutes: 6,
      learnSectionId: 'ch13-c1-learn',
      practiceSectionId: 'ch13-c1-practice',
      flashcards: [
        {
          id: 'c1-fc1',
          termZh: '自然對流',
          termEn: 'Natural Convection',
          definition: '流體受熱膨脹密度變小而上升、周圍較冷密度大的流體下沉補位，靠浮力形成的循環熱傳遞。',
          example: '滑翔機與老鷹會尋找地面受熱升起的熱氣流（Thermals）盤旋升高。'
        },
        {
          id: 'c1-fc2',
          termZh: '強迫對流',
          termEn: 'Forced Convection',
          definition: '借助外力（風扇、泵浦或心臟）強制推動流體流動以加速熱交換的機制。',
          example: '汽車水箱冷卻風扇與人體血液循環系統都屬於強迫對流。'
        }
      ],
      quizQuestions: [
        {
          id: 'c1-q1',
          question: '為了讓室內的自然對流效率最高，家用暖氣出風口與冰箱冷卻線圈應分別安裝在什麼位置？',
          options: [
            { id: 'a', text: '暖氣放地板旁、冷排在冰箱頂部' },
            { id: 'b', text: '暖氣放天花板、冷排在冰箱底部' },
            { id: 'c', text: '兩者都放頂部' },
            { id: 'd', text: '兩者都放底部' }
          ],
          correctId: 'a',
          explanation: '熱空氣上升、冷空氣下沉；把暖氣放底部、冷排放頂部才能帶動整個空間的自然對流循環。'
        },
        {
          id: 'c1-q2',
          question: '對流（Convection）熱傳遞機制在哪一種物質狀態中幾乎「無法」發生？',
          options: [
            { id: 'a', text: '氣體' },
            { id: 'b', text: '液體' },
            { id: 'c', text: '固體' },
            { id: 'd', text: '電漿' }
          ],
          correctId: 'c',
          explanation: '固體內部缺乏流體的宏觀整體移動，因此無法產生對流。'
        },
        {
          id: 'c1-q3',
          question: '氣象學中的「逆溫層」（高度越高氣溫反而越高）為何容易造成城市嚴重霧霾？',
          options: [
            { id: 'a', text: '高空空氣變重會壓毀地面' },
            { id: 'b', text: '逆溫層阻斷了地面廢氣暖空氣上升的自然對流，將污染物鎖在低空' },
            { id: 'c', text: '逆溫層會產生大量熱輻射' },
            { id: 'd', text: '逆溫層只會讓氣溫降到 0 °C' }
          ],
          correctId: 'b',
          explanation: '正常情況下低空暖氣上升擴散；一旦上層比下層更暖，浮力消失便抑制對流。'
        }
      ],
      problems: [
        {
          id: 'c1-p1',
          label: '例題 13-1｜人體散熱與血液對流（推理）',
          question: '慢跑時人體半小時產生的熱量可超過 6 × 10⁵ J，但透過 3 cm 體脂肪「傳導」只能散掉約 6.1 × 10⁴ J。人體如何避免體溫過高？',
          solution: [
            '單靠體脂肪傳導遠遠不足以排出劇烈運動的代謝熱。',
            '心臟加速幫浦血液流向體表微血管（強迫對流），配合皮膚表面汗水蒸發吸熱，才能有效維持核心體溫穩定。'
          ]
        }
      ]
    },
    {
      slug: 'c2-conduction-law',
      badge: '13-2',
      groupId: 'g1-convection-conduction',
      titleZh: '熱傳導定律與材料特性',
      titleEn: 'Conduction & Thermal Conductivity',
      summaryZh: '調整導熱棒材質、面積、厚度與溫差，量化 P = kAΔT / L 與金屬自由電子導熱差異。',
      estimatedMinutes: 7,
      learnSectionId: 'ch13-c2-learn',
      practiceSectionId: 'ch13-c2-practice',
      flashcards: [
        {
          id: 'c2-fc1',
          termZh: '熱傳導公式',
          termEn: 'Heat Conduction Law',
          definition: 'P = Q / t = k A ΔT / L，其中 k 為熱導率（W/(m·K)），ΔT = T_W − T_C 取正值表示高溫流向低溫。',
          example: '保麗龍 k = 0.010、靜止空氣 0.0256，遠低於銅的 390 與銀的 420。'
        },
        {
          id: 'c2-fc2',
          termZh: '死空氣隔熱',
          termEn: 'Dead-Air Insulation',
          definition: '羽絨、羊毛、積雪與保麗龍利用無數微小孔洞鎖住靜止空氣，同時壓低對流與傳導。',
          example: '洋蔥式多層穿法就是在衣物夾層之間留住導熱率極低的靜止空氣層。'
        }
      ],
      quizQuestions: [
        {
          id: 'c2-q1',
          question: '冬天室溫相同（20 °C）的浴室裡，光腳踩磁磚感覺非常冰冷，踩木質腳踏墊卻覺得溫暖，真正原因為何？',
          options: [
            { id: 'a', text: '磁磚的溫度比木墊低很多' },
            { id: 'b', text: '磁磚熱導率 k 遠大於木頭，導走腳底熱量的速率 P 快很多' },
            { id: 'c', text: '木墊會自行發熱' },
            { id: 'd', text: '磁磚會產生負輻射' }
          ],
          correctId: 'b',
          explanation: '皮膚感覺冷熱取決於「熱流失速率」，兩者溫度相同，但磁磚導熱更快讓腳迅速失熱。'
        },
        {
          id: 'c2-q2',
          question: '為什麼金屬（如銀、銅、鋁）通常是極佳的熱導體？',
          options: [
            { id: 'a', text: '原子特別輕' },
            { id: 'b', text: '內部擁有大量可自由移動的自由電子，能迅速傳遞動能' },
            { id: 'c', text: '金屬表面會發光' },
            { id: 'd', text: '金屬比熱極大' }
          ],
          correctId: 'b',
          explanation: '自由電子既能導電也能迅速把高溫端能量撞擊傳遞至低溫端，因此良導電體通常也是良導熱體。'
        },
        {
          id: 'c2-q3',
          question: '比較兩根長與溫差相同的金屬棒：棒 1 的熱導率 k₁ = 6 k₂，但截面積只有 A₁ = A₂ / 3。相同時間內兩者的導熱量比 Q₁ / Q₂ 為何？',
          options: [
            { id: 'a', text: '1 / 2' },
            { id: 'b', text: '2' },
            { id: 'c', text: '6' },
            { id: 'd', text: '18' }
          ],
          correctId: 'b',
          explanation: 'Q ∝ kA，故 Q₁ / Q₂ = (k₁ / k₂)(A₁ / A₂) = 6 × (1/3) = 2。'
        }
      ],
      problems: [
        {
          id: 'c2-p1',
          label: '例題 13-2｜人體脂肪層半小時導熱量（基礎）',
          question: '一名靜坐者體表總面積 A = 1.7 m²，皮下脂肪厚 L = 0.030 m（k = 0.20 J/(s·m·C°)）。體內核心 37.0 °C、皮膚表面 34.0 °C，求半小時（1800 s）經由脂肪傳導散失的熱量。',
          solution: [
            '溫差 ΔT = 37.0 − 34.0 = 3.0 C°。',
            'Q = (kAΔT)t / L = (0.20)(1.7)(3.0)(1800) / 0.030 = 6.12 × 10⁴ J。'
          ]
        }
      ]
    },
    {
      slug: 'c3-composite-conduction',
      badge: '13-3',
      groupId: 'g1-convection-conduction',
      titleZh: '溫度梯度與複合層熱傳導',
      titleEn: 'Temperature Gradient & Composite Slabs',
      summaryZh: '繪製雙層牆體穩態折線溫度分布，找出介面溫度並比較串聯與並聯導熱差距。',
      estimatedMinutes: 7,
      learnSectionId: 'ch13-c3-learn',
      practiceSectionId: 'ch13-c3-practice',
      flashcards: [
        {
          id: 'c3-fc1',
          termZh: '穩態複合層',
          termEn: 'Steady-State Composite Slab',
          definition: '串聯的多層牆壁在穩態下「每一層的熱傳導功率 P 完全相等」，但熱阻越大的層溫降越大。',
          example: '夾板外加上厚隔熱棉時，交界面溫度會緊貼導熱較快的夾板那一側。'
        },
        {
          id: 'c3-fc2',
          termZh: '均勻長桿溫度分布',
          termEn: 'Linear Temperature Profile',
          definition: '側面絕熱的均勻長桿處於穩態時，距冷端 D 處溫度為 T(D) = T_C + (T_W − T_C)(D / L)。',
          example: '長 0.68 m 的桿兩端 27 °C 與 85 °C，距冷端 0.22 m 處約為 45.8 °C。'
        }
      ],
      quizQuestions: [
        {
          id: 'c3-q1',
          question: '一片「厚保麗龍（熱阻很大）」與一片「木板（熱阻較小）」緊密貼合，保麗龍貼高溫端 30 °C、木板貼低溫端 0 °C。達穩態時兩層交界面的溫度最可能靠近哪一邊？',
          options: [
            { id: 'a', text: '靠近 0 °C（木板側）' },
            { id: 'b', text: '剛好在 15 °C' },
            { id: 'c', text: '靠近 30 °C（保麗龍側）' },
            { id: 'd', text: '超過 30 °C' }
          ],
          correctId: 'a',
          explanation: '熱阻越大的一層消耗掉越多溫差（ΔT = P·R），保麗龍幾乎扛住絕大部分溫降，因此介面溫度接近另一側木板的 0 °C。'
        },
        {
          id: 'c3-q2',
          question: '冷凍庫裡金屬鋁板（k = 240）一旦結了一層厚霜（冰 k = 2.2），製冷效能為何大幅惡化？',
          options: [
            { id: 'a', text: '霜增加額外的低導熱厚度 L，大幅提高總熱阻' },
            { id: 'b', text: '鋁板在低溫變成絕緣體' },
            { id: 'c', text: '霜會反射所有冷氣' },
            { id: 'd', text: '對流會變強十倍' }
          ],
          correctId: 'a',
          explanation: '霜與冰的導熱率遠小於鋁，等同在鋁板外裹上隔熱棉，阻礙食物熱量傳入冷排。'
        },
        {
          id: 'c3-q3',
          question: '同一根銅棒與同一根鋁棒連接在相同高低溫熱庫之間，「並聯」的總導熱功率與「串聯」相比如何？',
          options: [
            { id: 'a', text: '串聯大很多' },
            { id: 'b', text: '並聯大很多（多了雙通道且縮短路徑）' },
            { id: 'c', text: '兩者完全相同' },
            { id: 'd', text: '視熱量方向而定' }
          ],
          correctId: 'b',
          explanation: '並聯時各通道獨立導熱 P = P₁ + P₂；串聯時路徑加倍且熱阻相加 R = R₁ + R₂，導熱大幅下降。'
        }
      ],
      problems: [
        {
          id: 'c3-p1',
          label: '例題 13-3｜夾板與隔熱棉複合牆（進階）',
          question: '面積 35 m² 的外牆由夾板（L = 0.019 m, k = 0.080）與隔熱棉（L = 0.076 m, k = 0.030）組成，室內 25.0 °C、室外 4.0 °C。求穩態下每小時散熱量，並與「移除隔熱棉」比較。',
          solution: [
            '夾板熱阻 R₁ = 0.019 / 0.080 = 0.2375 m²·K/W；隔熱棉 R₂ = 0.076 / 0.030 = 2.533 m²·K/W。',
            '總熱阻 R = 2.771 m²·K/W，功率 P = 35 × 21.0 / 2.771 ≈ 265 W，每小時 Q ≈ 9.55 × 10⁵ J。',
            '若無隔熱棉，僅剩夾板 R₁，散熱量暴增為 (2.771 / 0.2375) ≈ 11.7 倍（約 1.1 × 10⁷ J/hr）。'
          ]
        }
      ]
    },
    {
      slug: 'c4-radiation-emissivity',
      badge: '13-4',
      groupId: 'g2-radiation',
      titleZh: '熱輻射、黑體與放射率',
      titleEn: 'Radiation, Blackbody & Emissivity',
      summaryZh: '並排比較黑體與拋光銀面的吸收／反射比例，並觀察發光顏色隨溫度從暗紅轉為白熾。',
      estimatedMinutes: 6,
      learnSectionId: 'ch13-c4-learn',
      practiceSectionId: 'ch13-c4-practice',
      flashcards: [
        {
          id: 'c4-fc1',
          termZh: '放射率',
          termEn: 'Emissivity (e)',
          definition: '無因次常數（0 ≤ e ≤ 1），代表表面相對於完美黑體（e = 1）的輻射效率。良好的吸收體必定也是良好的放射體。',
          example: '燈煙黑表面 e ≈ 0.97，而拋光銀鏡面 e ≈ 0.10（主要反射熱輻射）。'
        },
        {
          id: 'c4-fc2',
          termZh: '黑體發光門檻',
          termEn: 'Incandescent Glow Threshold',
          definition: '室溫物體主要輻射不可見紅外線；約 1000 K 開始發出可見暗紅光，約 1700 K 發出明亮白熾光。',
          example: '太空衛星外層包覆高反射低吸收金屬箔，避免在陽光直射時劇烈過熱。'
        }
      ],
      quizQuestions: [
        {
          id: 'c4-q1',
          question: '三大熱傳遞機制中，哪一種完全「不需要」任何物質介質，也能穿過真空傳遞能量？',
          options: [
            { id: 'a', text: '對流' },
            { id: 'b', text: '傳導' },
            { id: 'c', text: '輻射（電磁波）' },
            { id: 'd', text: '三種都不需要介質' }
          ],
          correctId: 'c',
          explanation: '熱輻射透過電磁波傳播，因此太陽能量能穿越真空抵達地球。'
        },
        {
          id: 'c4-q2',
          question: '黑色馬路（高放射率 e）與淺色水泥路在冬日陽光照射下，哪一條表面的積雪通常先融化？',
          options: [
            { id: 'a', text: '淺色水泥路（反射較強）' },
            { id: 'b', text: '黑色瀝青路（良放射體亦是良吸收體，吸熱較快）' },
            { id: 'c', text: '兩者完全同時融化' },
            { id: 'd', text: '積雪不會受陽光影響' }
          ],
          correctId: 'b',
          explanation: '吸收率等於放射率；黑色表面吸收更多太陽輻射而更快升溫融雪。'
        },
        {
          id: 'c4-q3',
          question: '把一個發燙的均勻正方體從正中央切開分成兩塊並拉開距離，兩塊暴露在外的總表面積變成原本正方體的幾倍？（影響輻射散熱）',
          options: [
            { id: 'a', text: '1 倍（不變）' },
            { id: 'b', text: '4/3 倍' },
            { id: 'c', text: '2 倍' },
            { id: 'd', text: '3 倍' }
          ],
          correctId: 'b',
          explanation: '原本 6 個正方形面；對切新增 2 個同等大小切面，共 8 個面，因此 8 / 6 = 4/3 倍。'
        }
      ],
      problems: [
        {
          id: 'c4-p1',
          label: '例題 13-4｜同功率下的放射率與溫度比（基礎）',
          question: '兩塊表面積相同且放射出「完全相同輻射功率」的金屬板 A（e_A = 0.30）與 B（e_B = 0.60），求它們的絕對溫度比 T_A / T_B。',
          solution: [
            '由 e_A σ T_A⁴ A = e_B σ T_B⁴ A 得 (T_A / T_B)⁴ = e_B / e_A = 0.60 / 0.30 = 2。',
            '開四次方根：T_A / T_B = 2^(1/4) ≈ 1.19。'
          ]
        }
      ]
    },
    {
      slug: 'c5-stefan-boltzmann',
      badge: '13-5',
      groupId: 'g2-radiation',
      titleZh: '史蒂芬-波茲曼定律與淨輻射',
      titleEn: 'Stefan–Boltzmann Law & Net Power',
      summaryZh: '操控 T、T₀、e、A 體驗 P_net = eσA(T⁴ − T₀⁴)，並以恆星輻射推算超巨星參宿四半徑。',
      estimatedMinutes: 7,
      learnSectionId: 'ch13-c5-learn',
      practiceSectionId: 'ch13-c5-practice',
      flashcards: [
        {
          id: 'c5-fc1',
          termZh: '史蒂芬-波茲曼定律',
          termEn: 'Stefan–Boltzmann Law',
          definition: '輻射功率 P = e σ T⁴ A，其中 σ = 5.67 × 10⁻⁸ W/(m²·K⁴)，溫度 T 必須使用克氏溫標 K。',
          example: '物體絕對溫度只要加倍，放射功率就會暴增為 2⁴ = 16 倍。'
        },
        {
          id: 'c5-fc2',
          termZh: '淨輻射功率',
          termEn: 'Net Radiant Power',
          definition: 'P_net = e σ A (T⁴ − T₀⁴)。注意不可寫成 (T − T₀)⁴；當 T = T₀ 時放出與吸收平衡，淨功率為 0。',
          example: '未點火的鑄鐵暖爐與 18 °C 房間同溫時，每秒放射 1280 W 也同時吸收 1280 W。'
        }
      ],
      quizQuestions: [
        {
          id: 'c5-q1',
          question: '使用史蒂芬-波茲曼定律計算輻射功率 P = eσT⁴A 時，溫度 T 必須代入哪一種溫標？',
          options: [
            { id: 'a', text: '攝氏 °C' },
            { id: 'b', text: '華氏 °F' },
            { id: 'c', text: '克氏溫標 K（絕對溫度）' },
            { id: 'd', text: '三種結果完全相同' }
          ],
          correctId: 'c',
          explanation: '四次方定律源自絕對零度能量分布，若誤代 °C 會得到錯誤甚至荒謬的負值或零。'
        },
        {
          id: 'c5-q2',
          question: '若一個物體的表面絕對溫度從 300 K 升高到 600 K（面積與 e 不變），它向外放射的總輻射功率變為原來的幾倍？',
          options: [
            { id: 'a', text: '2 倍' },
            { id: 'b', text: '4 倍' },
            { id: 'c', text: '8 倍' },
            { id: 'd', text: '16 倍' }
          ],
          correctId: 'd',
          explanation: 'P ∝ T⁴，溫度加倍使功率變為 2⁴ = 16 倍。'
        },
        {
          id: 'c5-q3',
          question: '一座未點火的木柴暖爐溫度與房間完全相等（皆為 18 °C），它是否在進行熱輻射？',
          options: [
            { id: 'a', text: '完全不放射也不吸收輻射' },
            { id: 'b', text: '仍劇烈放射與吸收等量輻射，因此淨輻射功率為 0 W' },
            { id: 'c', text: '只會吸熱不會放熱' },
            { id: 'd', text: '只有金屬才會在室溫輻射' }
          ],
          correctId: 'b',
          explanation: 'T = T₀ ≠ 0 K，暖爐與環境彼此交換等量輻射能量，處於動態熱平衡（P_net = 0）。'
        }
      ],
      problems: [
        {
          id: 'c5-p1',
          label: '例題 13-5｜估算紅超巨星參宿四半徑（進階）',
          question: '紅超巨星參宿四（Betelgeuse）表面溫度約 T = 2900 K，總輻射功率高達 P = 4.0 × 10³⁰ W。若將其視為完美黑體（e = 1），估算它的半徑 r。',
          solution: [
            '由 P = σ T⁴ (4πr²) 解出 r = √(P / (4πσT⁴))。',
            '4π × (5.67×10⁻⁸) × (2900)⁴ ≈ 5.04 × 10⁷ W/m²。',
            'r = √(4.0×10³⁰ / 5.04×10⁷) ≈ 2.8 × 10¹¹ m（比火星軌道半徑還大！）。'
          ]
        }
      ]
    },
    {
      slug: 'c6-heat-transfer-applications',
      badge: '13-6',
      groupId: 'g3-applications',
      titleZh: '熱傳遞綜合應用與 R 值設計',
      titleEn: 'Applications: R-Value & Thermal Control',
      summaryZh: '疊加多層牆體 R 值、檢視小窗戶熱損占比，並拆解杜瓦保溫瓶如何一次阻斷三種熱傳。',
      estimatedMinutes: 7,
      learnSectionId: 'ch13-c6-learn',
      practiceSectionId: 'ch13-c6-practice',
      flashcards: [
        {
          id: 'c6-fc1',
          termZh: 'R 值（熱阻指標）',
          termEn: 'R-Value',
          definition: '定義為 R = L / k（SI 單位 m²·K/W），多層疊加直接相加：R_total = R₁ + R₂ + …。R 越大隔熱效果越好。',
          example: '把兩層隔熱棉疊在一起，總 R 值就是兩者直接相加，散熱速率減半。'
        },
        {
          id: 'c6-fc2',
          termZh: '保溫瓶（杜瓦瓶）',
          termEn: 'Thermos / Dewar Flask',
          definition: '同時阻斷三種熱傳：雙層抽真空抑制「傳導與對流」，內壁鍍銀鏡面（低 e）反射並抑制「熱輻射」。',
          example: '因為幾乎隔絕了所有進出熱流，保溫瓶能同時裝滾燙熱茶與冰塊。'
        }
      ],
      quizQuestions: [
        {
          id: 'c6-q1',
          question: '保溫瓶（杜瓦瓶）的雙層玻璃夾層「抽成真空」並「鍍上鏡面銀層」，這兩項設計分別主要阻斷哪種熱傳機制？',
          options: [
            { id: 'a', text: '真空擋輻射；銀面擋對流' },
            { id: 'b', text: '真空擋傳導與對流；銀面反射並抑制熱輻射' },
            { id: 'c', text: '兩者都只擋傳導' },
            { id: 'd', text: '兩者都用來加強散熱' }
          ],
          correctId: 'b',
          explanation: '無氣體分子則無傳導與對流；高反射低放射率銀面則將紅外熱輻射反射回去。'
        },
        {
          id: 'c6-q2',
          question: '在一面 18 m² 的厚保麗龍隔熱牆（L = 0.10 m, k = 0.010）上，只開了一扇 0.16 m² 的超薄單層玻璃小窗（L = 0.002 m, k = 0.80）。整面牆與窗戶誰散失的熱比較多？',
          options: [
            { id: 'a', text: '大面積保麗龍牆多很多' },
            { id: 'b', text: '面積不到 1% 的薄玻璃窗反而佔了超過 95% 的總熱損！' },
            { id: 'c', text: '兩者散熱一樣多' },
            { id: 'd', text: '玻璃不會導熱' }
          ],
          correctId: 'b',
          explanation: 'kA/L 比值：保麗龍 = 1.8 W/K，薄玻璃窗 = 64 W/K！這就是為何節能建築重視雙層中空玻璃。'
        },
        {
          id: 'c6-q3',
          question: '某牆壁原本 R 值為 1.5 m²·K/W，加上另一層 R 值為 3.0 m²·K/W 的隔熱材後，同樣溫差下的散熱速率變成原本的幾分之幾？',
          options: [
            { id: 'a', text: '1/2' },
            { id: 'b', text: '1/3' },
            { id: 'c', text: '1/4' },
            { id: 'd', text: '3 倍' }
          ],
          correctId: 'b',
          explanation: '總 R 值 = 1.5 + 3.0 = 4.5，為原本的 3 倍；P = AΔT / R 反比於 R，故散熱速率降為 1/3。'
        }
      ],
      problems: [
        {
          id: 'c6-p1',
          label: '例題 13-6｜雙層玻璃與保麗龍牆熱損計算（基礎）',
          question: '牆壁面積 A₁ = 18 m²、保麗龍 L₁ = 0.10 m（k₁ = 0.010）；玻璃窗 A₂ = 0.16 m²、L₂ = 0.0020 m（k₂ = 0.80）。室內外溫差 20 C° 時，求兩者各自散熱功率及窗戶熱損占比。',
          solution: [
            '保麗龍牆功率 P_wall = (0.010 × 18 × 20) / 0.10 = 36 W。',
            '單層玻璃窗功率 P_win = (0.80 × 0.16 × 20) / 0.0020 = 1280 W。',
            '窗戶熱損占比 = 1280 / (36 + 1280) ≈ 97.3%！'
          ]
        }
      ]
    }
  ],
  reviewSectionId: 'ch13-review',
  reviewQuizQuestions: [
    {
      id: 'rev-q1',
      question: '下列哪一項現象主要依靠「對流」來傳遞熱量？',
      options: [
        { id: 'a', text: '太陽將熱能送到地球' },
        { id: 'b', text: '湯匙插在熱湯裡握把變燙' },
        { id: 'c', text: '電暖爐放地板旁讓整個房間暖和起來' },
        { id: 'd', text: '微波爐加熱食物' }
      ],
      correctId: 'c',
      explanation: '暖空氣密度變小上升、冷空氣下沉補位形成空氣循環屬於自然對流。'
    },
    {
      id: 'rev-q2',
      question: '若把一堵單層牆的厚度 L 加倍、同時把面積 A 減半，相同溫差下穩態導熱功率變為原來的幾倍？',
      options: [
        { id: 'a', text: '不變' },
        { id: 'b', text: '1/2 倍' },
        { id: 'c', text: '1/4 倍' },
        { id: 'd', text: '4 倍' }
      ],
      correctId: 'c',
      explanation: 'P = kAΔT / L，A 減半且 L 加倍使 P 變為 (1/2) / 2 = 1/4 倍。'
    },
    {
      id: 'rev-q3',
      question: '連指手套（Mittens）通常比五指分開的手套更保暖，最主要的原因為何？',
      options: [
        { id: 'a', text: '暴露給冷空氣的總散熱表面積 A 較小' },
        { id: 'b', text: '連指手套沒有任何導熱' },
        { id: 'c', text: '連指手套放射率大於 1' },
        { id: 'd', text: '手指會停止流血' }
      ],
      correctId: 'a',
      explanation: '五指聚在一起可明顯減小總散熱面積 A，降低傳導、對流與輻射熱損。'
    },
    {
      id: 'rev-q4',
      question: '人體在寒冬蜷縮成球狀睡覺是為了減少哪一個熱傳遞變數？',
      options: [
        { id: 'a', text: '體溫 T' },
        { id: 'b', text: '熱導率 k' },
        { id: 'c', text: '暴露表面積 A' },
        { id: 'd', text: '史蒂芬-波茲曼常數 σ' }
      ],
      correctId: 'c',
      explanation: '球體在同樣體積下表面積最小，可同步減少對流與輻射散熱。'
    },
    {
      id: 'rev-q5',
      question: '兩個物體表面積與溫度完全相同，但物體 A 的放射率 e_A = 0.7、物體 B 的 e_B = 0.35。A 的輻射功率是 B 的幾倍？',
      options: [
        { id: 'a', text: '0.5 倍' },
        { id: 'b', text: '2 倍' },
        { id: 'c', text: '4 倍' },
        { id: 'd', text: '16 倍' }
      ],
      correctId: 'b',
      explanation: 'P = eσT⁴A 正比於 e，因此 0.7 / 0.35 = 2 倍。'
    },
    {
      id: 'rev-q6',
      question: '在三層厚度相同的複合板穩態導熱中，各處溫度依序為 65°C → 45°C → 30°C → 25°C。三層材料的熱導率 k 大小排序為何？',
      options: [
        { id: 'a', text: 'k₁ > k₂ > k₃' },
        { id: 'b', text: 'k₃ > k₂ > k₁' },
        { id: 'c', text: 'k₁ = k₂ = k₃' },
        { id: 'd', text: 'k₂ > k₁ > k₃' }
      ],
      correctId: 'b',
      explanation: '三層溫降分別為 20°C、15°C、5°C；同厚同功率下溫降越小代表導熱率 k 越大，故 k₃ > k₂ > k₁。'
    },
    {
      id: 'rev-q7',
      question: '計算淨輻射功率時，下列哪一種寫法是「錯誤」的？',
      options: [
        { id: 'a', text: 'eσA(T⁴ − T₀⁴)' },
        { id: 'b', text: 'eσA(T − T₀)⁴' },
        { id: 'c', text: '放出功率減吸收功率' },
        { id: 'd', text: '溫度一律轉為 K 後代入' }
      ],
      correctId: 'b',
      explanation: '(T⁴ − T₀⁴) 絕對不等於 (T − T₀)⁴，切勿把減法與四次方順序弄反！'
    },
    {
      id: 'rev-q8',
      question: '為什麼白日穿淺色寬鬆衣物、軌道衛星包覆亮銀鋁箔都能防止過熱？',
      options: [
        { id: 'a', text: '它們的放射率／吸收率 e 很低，能反射大部分外來輻射' },
        { id: 'b', text: '它們是完美黑體' },
        { id: 'c', text: '它們能吸收真空中的冷氣' },
        { id: 'd', text: '它們阻止熱傳導' }
      ],
      correctId: 'a',
      explanation: '低吸收率代表大部分電磁輻射被直接反射出去，大幅減少淨吸熱。'
    },
    {
      id: 'rev-q9',
      question: '若把一間木屋牆壁原本的玻璃棉換成厚度相同、但 R 值為原本 2 倍的隔熱材，該牆壁的傳導散熱速率會怎麼變？',
      options: [
        { id: 'a', text: '變成 2 倍' },
        { id: 'b', text: '減為原本的 1/2' },
        { id: 'c', text: '減為原本的 1/4' },
        { id: 'd', text: '不變' }
      ],
      correctId: 'b',
      explanation: 'P = AΔT / R 與 R 值成反比。'
    },
    {
      id: 'rev-q10',
      question: '在嚴寒霜凍之夜，果農會刻意在草莓園噴灑水霧讓水在果實表面「結冰」，這背後利用的物理概念為何？',
      options: [
        { id: 'a', text: '水結冰會釋放熔化潛熱並形成絕緣冰層維持在 0 °C 左右，保護不怕 −3 °C 以上的植物免於凍傷' },
        { id: 'b', text: '水結冰會瘋狂吸熱降到 −20 °C' },
        { id: 'c', text: '冰層熱導率比銅還高' },
        { id: 'd', text: '只是為了洗掉灰塵' }
      ],
      correctId: 'a',
      explanation: '凝固放出的潛熱讓表面鎖定在 0 °C 附近，再加上冰本身導熱率低，可保護內部組織。'
    }
  ]
}
