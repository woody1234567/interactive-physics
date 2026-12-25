import type { ChapterConceptMap } from './types'

export const CH07_CONCEPT_MAP: ChapterConceptMap = {
  chapterNumber: 7,
  chapterKey: 'ch07',
  partLabel: 'Part I · 力學與運動定律 (Mechanics) · Chapter 7',
  titleZh: '衝量與動量',
  subtitleEn: 'Impulse and Momentum',
  introStory:
    '從棒球強打擊中瞬間、安全氣囊如何保命，到撞球檯上的定桿妙技與彗星斜撞，當物體在極短時間內猛烈互動時，力往往劇烈變化且難以直接測量。透過「衝量」與「線動量守恆」，我們不必知道碰撞每一毫秒的細節，也能精準預測速度、反衝與質心的穩定軌跡。',
  groups: [
    {
      id: 'g1-impulse-impact',
      labelZh: '衝量與衝擊力',
      labelEn: 'Impulse & Impact',
      descriptionZh: '掌握衝量—動量定理，理解延長接觸時間如何減緩衝擊，以及反彈為何產生更大的作用力。',
      color: 'indigo'
    },
    {
      id: 'g2-conservation-collisions',
      labelZh: '動量守恆與碰撞',
      labelEn: 'Conservation & Collisions',
      descriptionZh: '分析孤立系統中的互推反衝、一維彈性／非彈性碰撞、彈道擺與二維斜向碰撞分量守恆。',
      color: 'amber'
    },
    {
      id: 'g3-center-of-mass',
      labelZh: '質心與系統觀點',
      labelEn: 'Center of Mass',
      descriptionZh: '從質量加權平均位置追蹤孤立系統內，不管內部如何碰撞反彈都保持等速直線的「質心」。',
      color: 'emerald'
    }
  ],
  concepts: [
    {
      slug: 'c1-impulse-momentum',
      badge: '7-1',
      groupId: 'g1-impulse-impact',
      titleZh: '衝量與動量定理',
      titleEn: 'Impulse–Momentum Theorem',
      summaryZh: '透過 F(t) 脈衝曲線面積理解 J = F̄Δt = mv_f − mv₀，說明緩衝設計的物理原理。',
      estimatedMinutes: 7,
      learnSectionId: 'ch07-c1-learn',
      practiceSectionId: 'ch07-c1-practice',
      flashcards: [
        {
          id: 'ch07-c1-fc1',
          termZh: '衝量',
          termEn: 'Impulse (J⃗)',
          definition: '平均力與作用時間的乘積：J⃗ = F̄Δt，亦等於 F(t)–t 曲線下的面積。它是向量，SI 單位為 N·s（等價於 kg·m/s）。',
          example: '安全氣囊與彎膝著地都是藉由拉長作用時間 Δt，在不改變衝量的前提下大幅降低平均衝擊力。'
        },
        {
          id: 'ch07-c1-fc2',
          termZh: '線動量',
          termEn: 'Linear Momentum (p⃗)',
          definition: '物體質量與速度向量的乘積：p⃗ = mv⃗，描述物體運動的「慣性衝擊程度」，SI 單位為 kg·m/s。',
          example: '質量 0.14 kg 的棒球以 −38 m/s 飛來被擊出成 +58 m/s，動量變化為 +13.4 kg·m/s。'
        }
      ],
      quizQuestions: [
        {
          id: 'ch07-c1-q1',
          question: '一顆質量 0.14 kg 的棒球以 38 m/s 向左（−38 m/s）飛入打擊區，被球棒擊中 1.6 × 10⁻³ s 後以 +58 m/s 向右飛出。球棒對球施加的平均力約為多少？',
          options: [
            { id: 'a', text: '+1750 N' },
            { id: 'b', text: '+4200 N' },
            { id: 'c', text: '+8400 N' },
            { id: 'd', text: '+12000 N' }
          ],
          correctId: 'c',
          explanation: 'Δp = m(v_f − v₀) = 0.14 × (58 − (−38)) = +13.44 kg·m/s；F̄ = 13.44 / 0.0016 = +8400 N。'
        },
        {
          id: 'ch07-c1-q2',
          question: '從高處跳下落地時，「彎膝緩衝」比「僵直雙腿著地」更不容易受傷，正確的物理原因是什麼？',
          options: [
            { id: 'a', text: '彎膝可以減少人的總衝量變化' },
            { id: 'b', text: '彎膝延長停下來的接觸時間 Δt，從而降低地面施加的平均力' },
            { id: 'c', text: '彎膝能讓人的質量暫時變輕' },
            { id: 'd', text: '彎膝讓重力變小' }
          ],
          correctId: 'b',
          explanation: '落地前後 Δp = 0 − mv₀ 幾乎相同，但拉長 Δt 會使平均衝擊力 F̄ = Δp/Δt 顯著下降。'
        },
        {
          id: 'ch07-c1-q3',
          question: '衝量 J 的國際單位（SI）N·s 與下列哪一個物理量的單位完全等價？',
          options: [
            { id: 'a', text: '功（J = N·m）' },
            { id: 'b', text: '功率（W = J/s）' },
            { id: 'c', text: '動量（kg·m/s）' },
            { id: 'd', text: '力（kg·m/s²）' }
          ],
          correctId: 'c',
          explanation: '1 N·s = 1 (kg·m/s²)·s = 1 kg·m/s，與線動量單位完全相同。'
        }
      ],
      problems: [
        {
          id: 'ch07-c1-p1',
          label: '比較有無安全氣囊的衝擊力',
          question: '一位質量 70 kg 的駕駛在時速 15 m/s 的碰撞中完全停下。若撞擊堅硬方向盤僅耗時 0.015 s，而安全氣囊將煞停時間延長到 0.15 s，請分別求出兩種情況下的平均衝擊力量值。',
          solution: [
            '提示：先算衝量大小 |Δp| = m|v_f − v₀|，再分別除以兩種時間。',
            '步驟 1：衝量大小 |J| = 70 kg × |0 − 15 m/s| = 1050 N·s。',
            '步驟 2：無氣囊：|F̄| = 1050 / 0.015 = 70,000 N（約 100 倍體重！）。',
            '步驟 3：有氣囊：|F̄| = 1050 / 0.15 = 7,000 N（降為原來的 1/10）。'
          ]
        }
      ]
    },
    {
      slug: 'c2-rebound-and-impact',
      badge: '7-2',
      groupId: 'g1-impulse-impact',
      titleZh: '反彈與連續質量衝擊',
      titleEn: 'Rebounding & Continuous Streams',
      summaryZh: '比較雨滴停住與冰雹反彈對車頂的衝擊，理解連續質量流 F̄ = (m/Δt)(v_f − v₀)。',
      estimatedMinutes: 6,
      learnSectionId: 'ch07-c2-learn',
      practiceSectionId: 'ch07-c2-practice',
      flashcards: [
        {
          id: 'ch07-c2-fc1',
          termZh: '反彈效應',
          termEn: 'Rebounding Effect',
          definition: '當物體撞擊後反向彈開時，速度變化量 Δv 的大小遠大於單純停住（對稱彈性反彈時為停住的 2 倍），因此承受的衝量與衝擊力也更大。',
          example: '同等質量與速度的冰雹若對稱彈起，對車頂產生的平均力約為雨滴攤平停住時的 2 倍。'
        },
        {
          id: 'ch07-c2-fc2',
          termZh: '連續質量流衝擊力',
          termEn: 'Force from a Continuous Stream',
          definition: '當每秒有 m/Δt 的流體或顆粒持續撞擊表面時，表面施予流體的平均力為 F̄ = (m/Δt)(v_f − v₀)，依牛頓第三定律表面承受等大反向之反作用力。',
          example: '水柱沖洗地板、雨滴打在車頂或火箭持續噴氣皆屬於連續質量流。'
        }
      ],
      quizQuestions: [
        {
          id: 'ch07-c2-q1',
          question: '雨滴以 m/Δt = 0.060 kg/s 的流量、初速 −15 m/s 鉛直落下打在車頂後攤平停住（v_f = 0）。車頂對雨滴施加的平均力是多少？',
          options: [
            { id: 'a', text: '−0.90 N' },
            { id: 'b', text: '+0.45 N' },
            { id: 'c', text: '+0.90 N' },
            { id: 'd', text: '+1.80 N' }
          ],
          correctId: 'c',
          explanation: 'F̄_on rain = (m/Δt)(v_f − v₀) = 0.060 × (0 − (−15)) = +0.90 N（向上）。'
        },
        {
          id: 'ch07-c2-q2',
          question: '若改為冰雹以相同流量（0.060 kg/s）與相同初速（−15 m/s）打在車頂，但彈性反彈至 v_f = +15 m/s，車頂承受的衝擊力量值為何？',
          options: [
            { id: 'a', text: '0.90 N（與雨滴相同）' },
            { id: 'b', text: '1.80 N（雨滴的 2 倍）' },
            { id: 'c', text: '3.60 N（雨滴的 4 倍）' },
            { id: 'd', text: '0 N（因速度大小沒變）' }
          ],
          correctId: 'b',
          explanation: 'Δv = +15 − (−15) = +30 m/s，是雨滴 Δv = +15 m/s 的 2 倍，故衝擊力量值為 1.80 N。'
        },
        {
          id: 'ch07-c2-q3',
          question: '用橡膠球和黏土球（質量與初速皆相同）分別水平砸向一扇半開的木門，黏土球黏在門上、橡膠球反彈飛回，哪一顆較容易把門關上？',
          options: [
            { id: 'a', text: '黏土球（因為把全部動能都留在門上）' },
            { id: 'b', text: '橡膠球（因為反彈提供更大的動量變化與衝量）' },
            { id: 'c', text: '兩者完全一樣' },
            { id: 'd', text: '兩者都不會推動木門' }
          ],
          correctId: 'b',
          explanation: '反彈造成方向反轉，Δp 較大，因此傳遞給木門的衝量更大，更容易推開或關上門。'
        }
      ],
      problems: [
        {
          id: 'ch07-c2-p1',
          label: '消防水柱的衝擊力估算',
          question: '消防水帶每秒噴出 12 kg 的水，以水平速率 20 m/s 撞擊垂直牆面後速度降為 0。求牆面對水流施加的平均力以及牆面所承受的反作用力大小。',
          solution: [
            '提示：選定水流初速方向為正方向，代入 F̄ = (m/Δt)(v_f − v₀)。',
            '步驟 1：v₀ = +20 m/s，v_f = 0 m/s，m/Δt = 12 kg/s。',
            '步驟 2：F̄_on water = 12 × (0 − 20) = −240 N（反向於水流方向）。',
            '步驟 3：由牛頓第三定律，牆面受到的反作用力為 +240 N（沿水流方向壓向牆面）。'
          ]
        }
      ]
    },
    {
      slug: 'c3-momentum-conservation',
      badge: '7-3',
      groupId: 'g2-conservation-collisions',
      titleZh: '線動量守恆與孤立系統',
      titleEn: 'Conservation of Linear Momentum',
      summaryZh: '辨別系統內的內力與外力，掌握孤立系統 P_f = P₀ 在互推反衝與列車掛勾上的應用。',
      estimatedMinutes: 7,
      learnSectionId: 'ch07-c3-learn',
      practiceSectionId: 'ch07-c3-practice',
      flashcards: [
        {
          id: 'ch07-c3-fc1',
          termZh: '孤立系統',
          termEn: 'Isolated System',
          definition: '系統所受「淨外力」的總和為零（ΣF⃗_ext = 0）。系統內部各物體間的互動（內力）因牛頓第三定律兩兩抵銷，無法改變總動量。',
          example: '把兩位在光滑冰面上互推的溜冰者一起圈進系統內，總動量維持為 0。'
        },
        {
          id: 'ch07-c3-fc2',
          termZh: '線動量守恆定律',
          termEn: 'Conservation of Linear Momentum',
          definition: '當孤立系統不受淨外力作用時，系統總線動量在互動前後完全不變：m₁v_f1 + m₂v_f2 = m₁v₀₁ + m₂v₀₂。',
          example: '即使總動量守恆，個別物體與系統的總動能仍可能增加（如爆炸、互推）或減少（如非彈性碰撞）。'
        }
      ],
      quizQuestions: [
        {
          id: 'ch07-c3-q1',
          question: '兩位靜止站在光滑冰面上的溜冰者（m₁ = 54 kg，m₂ = 88 kg）彼此用力推開，推開後 m₁ 以 +2.5 m/s 向右滑行。m₂ 的速度為何？',
          options: [
            { id: 'a', text: '−1.5 m/s' },
            { id: 'b', text: '−2.5 m/s' },
            { id: 'c', text: '−4.1 m/s' },
            { id: 'd', text: '+1.5 m/s' }
          ],
          correctId: 'a',
          explanation: '總動量初值為 0，故 54(2.5) + 88v_f2 = 0 ⇒ v_f2 = −135 / 88 ≈ −1.53 m/s。'
        },
        {
          id: 'ch07-c3-q2',
          question: '在兩球互撞的實驗中，若我們故意只把「左邊那一顆球」圈為研究系統，則碰撞瞬間該系統的動量是否守恆？',
          options: [
            { id: 'a', text: '守恆，因為動量任何時候都守恆' },
            { id: 'b', text: '不守恆，因為右球施加的撞擊力成了這個單球系統的「外力」' },
            { id: 'c', text: '只有在兩球質量相同時守恆' },
            { id: 'd', text: '只有在彈性碰撞時守恆' }
          ],
          correctId: 'b',
          explanation: '動量守恆要求「淨外力為零」；把另一球排除在系統外，撞擊力便成為外力而改變系統動量。'
        },
        {
          id: 'ch07-c3-q3',
          question: '一列靜止的煙火在空中突然爆炸成三塊碎片（忽略爆炸瞬間重力衝量），爆炸前後系統的「總動量」與「總動能」變化為何？',
          options: [
            { id: 'a', text: '總動量守恆，總動能也守恆' },
            { id: 'b', text: '總動量增加，總動能守恆' },
            { id: 'c', text: '總動量守恆（維持為 0），總動能大幅增加' },
            { id: 'd', text: '兩者都歸零' }
          ],
          correctId: 'c',
          explanation: '爆炸是內力（化學能釋放做正功），因此總動量維持 0 不變，但碎片獲得動能使總動能暴增。'
        }
      ],
      problems: [
        {
          id: 'ch07-c3-p1',
          label: '貨運列車掛勾合併',
          question: '一節質量 6.5 × 10⁴ kg 的貨運車廂以 +0.80 m/s 向前滑行，後方一節 9.2 × 10⁴ kg 的車廂以 +1.3 m/s 追撞並自動掛勾成一體。忽略軌道阻力，求合併後的共同速度。',
          solution: [
            '提示：完全非彈性掛勾：m₁v₀₁ + m₂v₀₂ = (m₁ + m₂)v_f。',
            '步驟 1：P₀ = (6.5×10⁴)(0.80) + (9.2×10⁴)(1.3) = 5.20×10⁴ + 1.196×10⁵ = 1.716×10⁵ kg·m/s。',
            '步驟 2：總質量 M = (6.5 + 9.2) × 10⁴ = 1.57 × 10⁵ kg。',
            '步驟 3：v_f = 1.716×10⁵ / 1.57×10⁵ ≈ +1.09 m/s（約 +1.1 m/s）。'
          ]
        }
      ]
    },
    {
      slug: 'c4-elastic-collision-1d',
      badge: '7-4',
      groupId: 'g2-conservation-collisions',
      titleZh: '一維彈性正向碰撞',
      titleEn: '1D Elastic Head-On Collisions',
      summaryZh: '同時滿足動量守恆與動能守恆，探索 m₁ = m₂、m₁ ≪ m₂ 與 m₁ ≫ m₂ 三種經典極限。',
      estimatedMinutes: 8,
      learnSectionId: 'ch07-c4-learn',
      practiceSectionId: 'ch07-c4-practice',
      flashcards: [
        {
          id: 'ch07-c4-fc1',
          termZh: '彈性碰撞',
          termEn: 'Elastic Collision',
          definition: '系統在碰撞前後「總動量」與「總動能」同時守恆（沒有因變形或生熱損失機械能）的理想碰撞。',
          example: '兩顆堅硬鋼球或撞球的正向碰撞近似彈性碰撞。'
        },
        {
          id: 'ch07-c4-fc2',
          termZh: '等質量定桿效應',
          termEn: 'Equal-Mass Velocity Exchange',
          definition: '一維正向彈性碰撞中若 m₁ = m₂ 且 m₂ 原本靜止，碰撞後 m₁ 立刻停下（v_f1 = 0），m₂ 帶走全部初速（v_f2 = v₀₁）。',
          example: '這就是撞球檯上的經典「定桿」現象與牛頓擺的運作原理。'
        }
      ],
      quizQuestions: [
        {
          id: 'ch07-c4-q1',
          question: '質量 m₁ = 0.250 kg 的小球以 +5.00 m/s 正向彈性碰撞靜止的大球 m₂ = 0.800 kg。碰撞後兩球速度最接近何者？',
          options: [
            { id: 'a', text: 'v_f1 = −2.62 m/s，v_f2 = +2.38 m/s' },
            { id: 'b', text: 'v_f1 = 0 m/s，v_f2 = +5.00 m/s' },
            { id: 'c', text: 'v_f1 = +1.19 m/s，v_f2 = +1.19 m/s' },
            { id: 'd', text: 'v_f1 = −5.00 m/s，v_f2 = 0 m/s' }
          ],
          correctId: 'a',
          explanation: 'v_f1 = [(0.25−0.80)/1.05]×5 = −2.62 m/s；v_f2 = [2×0.25/1.05]×5 = +2.38 m/s。'
        },
        {
          id: 'ch07-c4-q2',
          question: '一顆極重的保齡球（m₁ ≫ m₂）以初速 v₀ 正向彈性撞擊一顆靜止的乒乓球，碰撞後乒乓球的速率最接近多少？',
          options: [
            { id: 'a', text: '0.5 v₀' },
            { id: 'b', text: 'v₀' },
            { id: 'c', text: '2 v₀' },
            { id: 'd', text: '4 v₀' }
          ],
          correctId: 'c',
          explanation: '當 m₁ ≫ m₂ 時，2m₁/(m₁+m₂) → 2，故輕球被以接近 2v₀ 的速率彈飛，重球幾乎維持原速 v₀。'
        },
        {
          id: 'ch07-c4-q3',
          question: '在彈性碰撞中，下列哪兩個物理量在碰撞前後必定同時維持不變？',
          options: [
            { id: 'a', text: '系統總動量與系統總動能' },
            { id: 'b', text: '個別物體的速率與方向' },
            { id: 'c', text: '系統總動量與個別物體的動能' },
            { id: 'd', text: '碰撞力大小與接觸時間' }
          ],
          correctId: 'a',
          explanation: '個別物體之間會交換動量與動能，但孤立系統的總動量與總動能兩者總和保持守恆。'
        }
      ],
      problems: [
        {
          id: 'ch07-c4-p1',
          label: '驗證彈性碰撞的能量與動量雙守恆',
          question: '使用 m₁ = 0.250 kg、v₀₁ = +5.00 m/s、m₂ = 0.800 kg、v₀₂ = 0 m/s 的正向彈性碰撞結果（v_f1 = −2.62 m/s、v_f2 = +2.38 m/s），請驗證碰撞前後總動能是否皆為 3.13 J。',
          solution: [
            '提示：分別計算 K₀ = ½m₁v₀₁² 與 K_f = ½m₁v_f1² + ½m₂v_f2²。',
            '步驟 1：K₀ = ½ × 0.250 × 5.00² = 3.125 J（約 3.13 J）。',
            '步驟 2：K_f = ½(0.250)(−2.619)² + ½(0.800)(2.381)² ≈ 0.857 + 2.268 = 3.125 J。',
            '結論：K₀ = K_f，完全符合彈性碰撞定義。'
          ]
        }
      ]
    },
    {
      slug: 'c5-inelastic-and-ballistic',
      badge: '7-5',
      groupId: 'g2-conservation-collisions',
      titleZh: '非彈性碰撞與彈道擺',
      titleEn: 'Inelastic Collisions & Ballistic Pendulum',
      summaryZh: '理解宏觀碰撞的動能損耗，並拆解彈道擺「動量守恆 → 力學能守恆」兩階段分析。',
      estimatedMinutes: 8,
      learnSectionId: 'ch07-c5-learn',
      practiceSectionId: 'ch07-c5-practice',
      flashcards: [
        {
          id: 'ch07-c5-fc1',
          termZh: '完全非彈性碰撞',
          termEn: 'Completely Inelastic Collision',
          definition: '兩物體碰撞後黏合在一起以共同速度前進，在符合動量守恆的前提下，動能損耗比例達到最大（轉為熱、聲與永久變形）。',
          example: '子彈射入懸掛木塊並嵌入其中的瞬間，即是典型的完全非彈性碰撞。'
        },
        {
          id: 'ch07-c5-fc2',
          termZh: '彈道擺兩階段法',
          termEn: 'Two-Stage Ballistic Pendulum',
          definition: '階段一（嵌入瞬間）：僅用線動量守恆求合體速度 v_f；階段二（擺動上升）：僅用機械能守恆 ½(m₁+m₂)v_f² = (m₁+m₂)gh 求高度或反推子彈初速。',
          example: '千萬不可直接令子彈初動能等於木塊最高點位能，因為超過 99% 的初動能已在撞擊瞬間耗散！'
        }
      ],
      quizQuestions: [
        {
          id: 'ch07-c5-q1',
          question: '一顆質量 0.0100 kg 的子彈射入靜止懸掛的 2.50 kg 木塊並嵌入其中，木塊隨後向上擺高 0.650 m（g = 9.80 m/s²）。子彈原本的速率最接近多少？',
          options: [
            { id: 'a', text: '3.57 m/s' },
            { id: 'b', text: '56.4 m/s' },
            { id: 'c', text: '357 m/s' },
            { id: 'd', text: '896 m/s' }
          ],
          correctId: 'd',
          explanation: 'v_f = √(2×9.80×0.650) ≈ 3.569 m/s；v₀₁ = [(0.01+2.50)/0.01]×3.569 ≈ 896 m/s。'
        },
        {
          id: 'ch07-c5-q2',
          question: '為什麼分析彈道擺時，不能直接寫「½m₁v₀₁² = (m₁ + m₂)gh_f」來反推子彈初速？',
          options: [
            { id: 'a', text: '因為木塊沒有動能' },
            { id: 'b', text: '因為子彈嵌入木塊是非彈性碰撞，大量動能已轉為熱與變形' },
            { id: 'c', text: '因為擺動過程動量不守恆' },
            { id: 'd', text: '因為重力加速度隨高度劇烈改變' }
          ],
          correctId: 'b',
          explanation: '嵌入階段會損耗絕大部分初動能（上例中超過 99%），必須分階段先用動量守恆再用機械能守恆。'
        },
        {
          id: 'ch07-c5-q3',
          question: '在兩車正面相撞並完全卡在一起的車禍中，下列哪一項最準確？',
          options: [
            { id: 'a', text: '這是彈性碰撞，總動能完全保留' },
            { id: 'b', text: '這是完全非彈性碰撞，動能損耗最大' },
            { id: 'c', text: '總動能增加為原本兩倍' },
            { id: 'd', text: '若兩車原本對稱等速對撞，合體後依然高速前進' }
          ],
          correctId: 'b',
          explanation: '物體撞後黏合（共同速度）正是完全非彈性碰撞，宏觀動能損耗比例最高。'
        }
      ],
      problems: [
        {
          id: 'ch07-c5-p1',
          label: '彈道擺究竟耗散了多少百分比的動能？',
          question: '承 m₁ = 0.0100 kg、m₂ = 2.50 kg、v₀₁ = 896 m/s、嵌入後共同速度 v_f = 3.57 m/s 的條件，計算子彈初動能、合體後動能與耗散百分比。',
          solution: [
            '提示：分別計算 K₀ 與 K_after，再求 (K₀ − K_after) / K₀ × 100%。',
            '步驟 1：K₀ = ½(0.0100)(896²) ≈ 4014 J。',
            '步驟 2：K_after = ½(2.51)(3.57²) ≈ 16.0 J。',
            '步驟 3：損耗百分比 = (4014 − 16.0) / 4014 ≈ 99.6%（絕大多數能量轉成了熱、聲音與木屑變形！）。'
          ]
        }
      ]
    },
    {
      slug: 'c6-collisions-2d',
      badge: '7-6',
      groupId: 'g2-conservation-collisions',
      titleZh: '二維平面碰撞',
      titleEn: 'Two-Dimensional Collisions',
      summaryZh: '將非正向斜撞拆解為正交的 x 與 y 分量，驗證兩個方向各自獨立滿足線動量守恆。',
      estimatedMinutes: 7,
      learnSectionId: 'ch07-c6-learn',
      practiceSectionId: 'ch07-c6-practice',
      flashcards: [
        {
          id: 'ch07-c6-fc1',
          termZh: '分量獨立守恆',
          termEn: 'Independent Component Conservation',
          definition: '二維平面孤立系統的碰撞中，總動量的 x 分量與 y 分量各自獨立守恆：Σp₀x = Σp_fx 且 Σp₀y = Σp_fy。',
          example: '兩車在十字路口垂直相撞後黏在一起，向東北方滑行，其東向與北向動量分量分別等於碰撞前。'
        },
        {
          id: 'ch07-c6-fc2',
          termZh: '斜向擦撞（非正向碰撞）',
          termEn: 'Glancing Collision',
          definition: '兩物體質心連線與初速方向不重合的碰撞，碰撞後各自沿不同夾角散開。',
          example: '打撞球切球時，母球與子球分開的角度取決於瞄準的偏心撞擊角。'
        }
      ],
      quizQuestions: [
        {
          id: 'ch07-c6-q1',
          question: '在沒有外力的水平氣墊球台上，一顆紅球原本純粹沿 +x 方向滑行並斜撞靜止的藍球。撞後紅球偏向 +y 側（v_f1y > 0），藍球的 y 分量速度必然為何？',
          options: [
            { id: 'a', text: 'v_f2y = 0' },
            { id: 'b', text: 'v_f2y > 0（與紅球同側）' },
            { id: 'c', text: 'v_f2y < 0（與紅球相反側，抵銷總 y 動量）' },
            { id: 'd', text: '無法判斷' }
          ],
          correctId: 'c',
          explanation: '撞前總 y 動量為 0，故撞後必須滿足 m₁v_f1y + m₂v_f2y = 0，因此藍球必定往 −y 方向飛出。'
        },
        {
          id: 'ch07-c6-q2',
          question: '一輛 17 kg 推車以 8.0 m/s 向東行駛，另一輛 29 kg 推車以 5.0 m/s 向北行駛，兩車在路口撞後卡成一體。合併瞬間的總動量量值最接近多少？',
          options: [
            { id: 'a', text: '136 kg·m/s' },
            { id: 'b', text: '145 kg·m/s' },
            { id: 'c', text: '199 kg·m/s' },
            { id: 'd', text: '281 kg·m/s' }
          ],
          correctId: 'c',
          explanation: 'p_x = 17×8 = 136，p_y = 29×5 = 145；|P| = √(136² + 145²) ≈ 198.8 kg·m/s。'
        },
        {
          id: 'ch07-c6-q3',
          question: '等質量且無旋轉的兩顆撞球發生二維彈性斜撞（目標球原本靜止），只要不是完全正向撞擊，兩球撞後速度向量的夾角一定是幾度？',
          options: [
            { id: 'a', text: '45°' },
            { id: 'b', text: '60°' },
            { id: 'c', text: '90°' },
            { id: 'd', text: '180°' }
          ],
          correctId: 'c',
          explanation: '由動量向量三角形 v⃗₀ = v⃗_f1 + v⃗_f2 與動能守恆 v₀² = v_f1² + v_f2²，滿足畢氏定理，夾角必為 90°。'
        }
      ],
      problems: [
        {
          id: 'ch07-c6-p1',
          label: '十字路口二維完全非彈性碰撞',
          question: '接續前述兩台推車（17 kg 東向 8.0 m/s 與 29 kg 北向 5.0 m/s），撞後卡成一體（總質量 46 kg）。求合體後的速率與偏北（相對於東向）夾角。',
          solution: [
            '提示：先算 v_fx = p_x / M 與 v_fy = p_y / M，再用畢氏定理與 arctan。',
            '步驟 1：v_fx = 136 / 46 ≈ 2.96 m/s，v_fy = 145 / 46 ≈ 3.15 m/s。',
            '步驟 2：速率 v_f = √(2.96² + 3.15²) ≈ 4.32 m/s。',
            '步驟 3：方向角 θ = tan⁻¹(145 / 136) ≈ 46.8°（東偏北）。'
          ]
        }
      ]
    },
    {
      slug: 'c7-center-of-mass',
      badge: '7-7',
      groupId: 'g3-center-of-mass',
      titleZh: '質心位置與質心速度',
      titleEn: 'Center of Mass Position & Velocity',
      summaryZh: '計算質量加權平均座標，並見證孤立系統碰撞前後「質心速度」始終維持等速直線不變。',
      estimatedMinutes: 7,
      learnSectionId: 'ch07-c7-learn',
      practiceSectionId: 'ch07-c7-practice',
      flashcards: [
        {
          id: 'ch07-c7-fc1',
          termZh: '質心位置',
          termEn: 'Center of Mass (x_cm)',
          definition: '系統總質量的平均位置，依各物體質量加權計算：x_cm = (m₁x₁ + m₂x₂ + …) / (m₁ + m₂ + …)。',
          example: '質心會偏向質量較大的一端；對非對稱球棒而言，質心比幾何中心更靠近粗端。'
        },
        {
          id: 'ch07-c7-fc2',
          termZh: '質心速度不變性',
          termEn: 'Constant Center-of-Mass Velocity',
          definition: 'v_cm = (m₁v₁ + m₂v₂) / (m₁ + m₂) = P_total / M_total。在沒有外力的孤立系統中，無論內部如何碰撞或移動，質心始終等速直線運動（原本靜止就原地不動）。',
          example: '兩顆球斜撞後各自轉彎，但它們共同的質心依然沿原本的直線穩定前行。'
        }
      ],
      quizQuestions: [
        {
          id: 'ch07-c7-q1',
          question: '兩顆質點分別位於 x₁ = 2.0 m（m₁ = 5.0 kg）與 x₂ = 6.0 m（m₂ = 12 kg），此雙質點系統的質心位置 x_cm 為何？',
          options: [
            { id: 'a', text: '3.2 m' },
            { id: 'b', text: '4.0 m' },
            { id: 'c', text: '4.8 m' },
            { id: 'd', text: '5.5 m' }
          ],
          correctId: 'c',
          explanation: 'x_cm = (5.0×2.0 + 12×6.0) / (5.0 + 12) = 82 / 17 ≈ 4.82 m（偏向較重的 m₂）。'
        },
        {
          id: 'ch07-c7-q2',
          question: '一艘靜止漂浮在平靜湖面上的無摩擦浮筏（忽略水阻力），人在筏上從左端慢慢走到右端。這段期間「人＋浮筏」系統的質心會如何移動？',
          options: [
            { id: 'a', text: '向右移動' },
            { id: 'b', text: '向左移動' },
            { id: 'c', text: '維持在原地不動（浮筏會往左退）' },
            { id: 'd', text: '先向右再向左' }
          ],
          correctId: 'c',
          explanation: '系統原本靜止（v_cm = 0）且水平無外力，因此質心必留在原地；人向右走時浮筏會反方向往左退。'
        },
        {
          id: 'ch07-c7-q3',
          question: '承正向彈性碰撞例子（m₁ = 0.25 kg, v₀₁ = 5.0 m/s 撞擊 m₂ = 0.80 kg, v₀₂ = 0 m/s），碰撞後兩球速度變成 −2.62 m/s 與 +2.38 m/s，此時系統質心速度 v_cm 為何？',
          options: [
            { id: 'a', text: '變成 0 m/s' },
            { id: 'b', text: '變成 −1.19 m/s' },
            { id: 'c', text: '維持 +1.19 m/s 不變' },
            { id: 'd', text: '變成 +5.00 m/s' }
          ],
          correctId: 'c',
          explanation: 'v_cm = P / M；孤立系統總動量守恆，碰撞前後皆為 (0.25×5.0) / 1.05 ≈ +1.19 m/s。'
        }
      ],
      problems: [
        {
          id: 'ch07-c7-p1',
          label: '計算碰撞前後的質心速度',
          question: '質量 2.0 kg 的滑車以 +6.0 m/s 向右滑行，追撞前方以 +2.0 m/s 向右滑行的 4.0 kg 滑車，兩車碰撞後黏在一起。請分別計算碰撞前與碰撞後的質心速度 v_cm。',
          solution: [
            '提示：先用質量加權公式求撞前 v_cm，再求完全非彈性合體速度比較。',
            '步驟 1：碰撞前：v_cm = [2.0(6.0) + 4.0(2.0)] / (2.0 + 4.0) = 20 / 6 ≈ +3.33 m/s。',
            '步驟 2：合體後共同速度 v_f = P / M = 20 / 6 ≈ +3.33 m/s，故碰撞後 v_cm 依然為 +3.33 m/s。',
            '結論：對於完全非彈性碰撞，兩車合體後的共同速度其實就是系統的質心速度！'
          ]
        }
      ]
    }
  ],
  reviewSectionId: 'ch07-review',
  reviewQuizQuestions: [
    {
      id: 'ch07-rev-q1',
      question: '關於衝量（Impulse）與動量（Momentum）的敘述，何者正確？',
      options: [
        { id: 'a', text: '兩者都是純量，沒有方向性' },
        { id: 'b', text: '衝量等於動能的變化量' },
        { id: 'c', text: '作用在物體上的淨衝量等於物體線動量的變化量' },
        { id: 'd', text: '接觸時間越長，同樣的衝量會造成越大的平均力' }
      ],
      correctId: 'c',
      explanation: '衝量—動量定理：ΣF̄Δt = p⃗_f − p⃗₀，兩者皆為向量且單位相同。'
    },
    {
      id: 'ch07-rev-q2',
      question: '一顆球以 10 m/s 水平撞牆，情境 A 為停在牆邊（0 m/s），情境 B 為彈性反彈（−10 m/s）。牆面在情境 B 承受的衝量大小是情境 A 的幾倍？',
      options: [
        { id: 'a', text: '0.5 倍' },
        { id: 'b', text: '1 倍' },
        { id: 'c', text: '2 倍' },
        { id: 'd', text: '4 倍' }
      ],
      correctId: 'c',
      explanation: '情境 A 的 |Δv| = 10 m/s，情境 B 的 |Δv| = |−10 − 10| = 20 m/s，故衝量為 2 倍。'
    },
    {
      id: 'ch07-rev-q3',
      question: '太空人在無外力太空站外靜止漂浮，若他把手中一只重工具箱向前拋出，太空人自己會怎麼移動？',
      options: [
        { id: 'a', text: '原地不動' },
        { id: 'b', text: '與工具箱同向加速' },
        { id: 'c', text: '向反方向飄移，且速率比工具箱慢（因人較重）' },
        { id: 'd', text: '向反方向飄移，速率與工具箱完全相同' }
      ],
      correctId: 'c',
      explanation: '總動量保持 0，反衝速率 |v_astronaut| = (m_tool / m_astronaut)|v_tool|，較重者較慢。'
    },
    {
      id: 'ch07-rev-q4',
      question: '兩物體質量相同（m₁ = m₂），以相同速率迎面相撞，碰撞前系統的「總動量」與「總動能」分別為何？',
      options: [
        { id: 'a', text: '總動量為 0，總動能為 0' },
        { id: 'b', text: '總動量為 0，總動能大於 0' },
        { id: 'c', text: '總動量大於 0，總動能為 0' },
        { id: 'd', text: '兩者皆大於 0' }
      ],
      correctId: 'b',
      explanation: '動量是向量，相反方向互相抵銷為 0；動能是純量且恆非負，兩者動能會相加。'
    },
    {
      id: 'ch07-rev-q5',
      question: '一維正向彈性碰撞中，下列哪一種質量組合會讓原本運動的物體 m₁ 在撞擊靜止 m₂ 後「完全停住」？',
      options: [
        { id: 'a', text: 'm₁ = 0.5 m₂' },
        { id: 'b', text: 'm₁ = m₂' },
        { id: 'c', text: 'm₁ = 2 m₂' },
        { id: 'd', text: 'm₁ ≫ m₂' }
      ],
      correctId: 'b',
      explanation: 'v_f1 = [(m₁ − m₂)/(m₁ + m₂)]v₀₁，只有 m₁ = m₂ 時 v_f1 = 0。'
    },
    {
      id: 'ch07-rev-q6',
      question: '兩顆質量各 1.0 kg 的滑車相向運動（+4 m/s 與 −4 m/s），撞後黏合停下。這次碰撞損失了多少動能？',
      options: [
        { id: 'a', text: '0 J' },
        { id: 'b', text: '8 J' },
        { id: 'c', text: '16 J' },
        { id: 'd', text: '32 J' }
      ],
      correctId: 'c',
      explanation: 'K₀ = ½(1)(16) + ½(1)(16) = 16 J；K_f = 0 J，損失全部 16 J。'
    },
    {
      id: 'ch07-rev-q7',
      question: '在彈道擺實驗的兩個階段中，分別應該套用哪兩個物理守恆定律？',
      options: [
        { id: 'a', text: '兩階段都用機械能守恆' },
        { id: 'b', text: '第一階段（嵌入）用動量守恆；第二階段（擺高）用機械能守恆' },
        { id: 'c', text: '第一階段用機械能守恆；第二階段用動量守恆' },
        { id: 'd', text: '兩階段都只能用動量守恆' }
      ],
      correctId: 'b',
      explanation: '嵌入過程是非彈性碰撞，動量守恆但動能大量耗散；上擺過程重力為保守力且繩張力不做功，適用機械能守恆。'
    },
    {
      id: 'ch07-rev-q8',
      question: '在沒有外力的水平面上發生二維碰撞時，下列敘述何者正確？',
      options: [
        { id: 'a', text: '只有動量大小守恆，方向可以隨意改變' },
        { id: 'b', text: '總動量的 x 分量與 y 分量各自獨立守恆' },
        { id: 'c', text: '兩球碰撞後一定會垂直分開' },
        { id: 'd', text: '非彈性二維碰撞的動量不再守恆' }
      ],
      correctId: 'b',
      explanation: '無論彈性或非彈性，孤立系統在二維碰撞中的 Σp_x 與 Σp_y 必然各自守恆。'
    },
    {
      id: 'ch07-rev-q9',
      question: '一根長度 1.0 m 的棒球棒，木頭重心偏向較粗的擊球端。如果只用一根手指在水平方向撐住球棒保持平衡，手指應該放在哪裡？',
      options: [
        { id: 'a', text: '剛好在 0.50 m 的幾何正中間' },
        { id: 'b', text: '靠近細握把端' },
        { id: 'c', text: '偏向較粗較重的擊球端（質心位置）' },
        { id: 'd', text: '無法保持平衡' }
      ],
      correctId: 'c',
      explanation: '質心位置偏向質量分布較集中（較粗較重）的一端。'
    },
    {
      id: 'ch07-rev-q10',
      question: '一艘火箭在太空中爆炸成數十塊碎片，在爆炸瞬間與之後沒有外力作用期間，所有碎片的共同質心會怎麼運動？',
      options: [
        { id: 'a', text: '瞬間停留在爆炸點' },
        { id: 'b', text: '沿原本火箭的等速直線軌跡繼續飛行' },
        { id: 'c', text: '朝最大塊碎片的方向加速' },
        { id: 'd', text: '做隨機布朗運動' }
      ],
      correctId: 'b',
      explanation: '爆炸屬系統內力，無法改變系統總動量，故質心仍維持原本的等速直線運動。'
    }
  ]
}
