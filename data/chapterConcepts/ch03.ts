import type { ChapterConceptMap } from './types'

export const CH03_CONCEPT_MAP: ChapterConceptMap = {
  chapterNumber: 3,
  chapterKey: 'ch03',
  partLabel: 'Part I · 力學與運動定律 (Mechanics) · Chapter 3',
  titleZh: '二維運動學',
  subtitleEn: 'Kinematics in Two Dimensions',
  introStory:
    '從夜景噴泉的優美水柱、足球開球劃過的拋物線，到渡船橫渡急流與雨滴斜打行駛中的車窗，現實世界的運動很少只發生在一條直線上。只要掌握「x 與 y 方向彼此獨立」的核心魔法，任何複雜的平面曲線運動都能拆解成兩個簡單的一維運動來預測！',
  groups: [
    {
      id: 'g1-2d-independence',
      labelZh: '二維向量與正交獨立性',
      labelEn: '2D Vectors & Independence',
      descriptionZh: '用位置與速度向量描述曲線軌跡，並驗證水平 x 與鉛直 y 運動互不干擾。',
      color: 'indigo'
    },
    {
      id: 'g2-projectile-motion',
      labelZh: '拋體運動與軌跡分析',
      labelEn: 'Projectile Motion',
      descriptionZh: '分析水平拋射同時落地、斜拋最高點與 45° 最大射程，以及懸崖拋投的速度對稱性。',
      color: 'amber'
    },
    {
      id: 'g3-relative-velocity',
      labelZh: '相對速度與參考座標系',
      labelEn: 'Relative Velocity',
      descriptionZh: '運用下標串接法則 v⃗_AC = v⃗_AB + v⃗_BC，在岸上、船上與車內座標系間自在切換。',
      color: 'emerald'
    }
  ],
  concepts: [
    {
      slug: 'c1-2d-motion-vectors',
      badge: '3-1',
      groupId: 'g1-2d-independence',
      titleZh: '二維位置、位移、速度與加速度向量',
      titleEn: '2D Position, Velocity & Acceleration',
      summaryZh: '認識平面上的位移 Δr⃗ = r⃗ − r₀⃗、切線瞬時速度 v⃗ 與分量拆解 (vₓ, vᵧ)。',
      estimatedMinutes: 6,
      learnSectionId: 'ch03-c1-learn',
      practiceSectionId: 'ch03-c1-practice',
      flashcards: [
        {
          id: 'c1-fc1',
          termZh: '二維位移向量',
          termEn: '2D Displacement (Δr⃗)',
          definition: '平面上由初位置 r₀⃗ 指向末位置 r⃗ 的最短直線向量：Δr⃗ = r⃗ − r₀⃗。',
          example: '賽車沿彎道跑完半圈，位移仍只是起點指向終點的直線距離，而非彎道弧長。'
        },
        {
          id: 'c1-fc2',
          termZh: '瞬時速度方向',
          termEn: 'Tangent Instantaneous Velocity',
          definition: '物體沿曲線運動時，任一瞬間的速度向量 v⃗ 恆沿著該點軌跡的切線方向，並可拆為 vₓ 與 vᵧ。',
          example: '向東跑 1500 m 再轉向北跑 1500 m，兩段速率相同但平均速度方向不同。'
        }
      ],
      quizQuestions: [
        {
          id: 'c1-q1',
          question: '一輛車先向東開 1500 m（耗時 2 分鐘），再向北開 1500 m（同樣耗時 2 分鐘）。關於這兩段的平均速率與平均速度何者正確？',
          options: [
            { id: 'a', text: '平均速率相同，平均速度也相同' },
            { id: 'b', text: '平均速率相同，但平均速度不同' },
            { id: 'c', text: '平均速率不同，但平均速度相同' },
            { id: 'd', text: '兩者都不同' }
          ],
          correctId: 'b',
          explanation: '兩段距離與時間相同，故平均速率皆為 12.5 m/s；但一段向東、一段向北，方向不同故平均速度不同。'
        },
        {
          id: 'c1-q2',
          question: '一輛賽車沿著平面曲線賽道高速行駛，某瞬間的瞬時速度向量 v⃗ 指向哪裡？',
          options: [
            { id: 'a', text: '永遠指向原點' },
            { id: 'b', text: '沿該點軌跡的切線方向' },
            { id: 'c', text: '永遠指向曲線內側垂直方向' },
            { id: 'd', text: '沿著初位置指向末位置的弦線方向' }
          ],
          correctId: 'b',
          explanation: '當 Δt → 0 時，連接前後兩點的割線 Δr⃗ 會貼合曲線成為切線，因此瞬時速度恆切於軌跡。'
        },
        {
          id: 'c1-q3',
          question: '若某物體瞬間速度分量為 vₓ = +18.3 km/s、vᵧ = −11.5 km/s，它的速率約是多少？',
          options: [
            { id: 'a', text: '6.8 km/s' },
            { id: 'b', text: '21.6 km/s' },
            { id: 'c', text: '29.8 km/s' },
            { id: 'd', text: '14.9 km/s' }
          ],
          correctId: 'b',
          explanation: '速率為速度向量的大小：v = √(18.3² + (−11.5)²) = √(334.9 + 132.3) ≈ 21.6 km/s。'
        }
      ],
      problems: [
        {
          id: 'c1-p1',
          label: '例題 3-1｜海象深潛的二維位移大小（基礎）',
          question: '一隻象海豹從水面出發，垂直下潛 750 m 的同時也向東游了 460 m。求牠的總位移大小。',
          solution: [
            '水平分量 x = +460 m，鉛直分量 y = −750 m。',
            '位移大小 |Δr⃗| = √(x² + y²) = √(460² + (−750)²) = √(211,600 + 562,500) ≈ 880 m。'
          ]
        }
      ]
    },
    {
      slug: 'c2-independent-xy-motion',
      badge: '3-2',
      groupId: 'g1-2d-independence',
      titleZh: 'x 與 y 運動獨立性原理',
      titleEn: 'Independence of x and y Motions',
      summaryZh: '透過雙垂直推進器太空船模擬，體會兩正交方向共用同一個時間 t、卻各自獨立演化。',
      estimatedMinutes: 7,
      learnSectionId: 'ch03-c2-learn',
      practiceSectionId: 'ch03-c2-practice',
      flashcards: [
        {
          id: 'c2-fc1',
          termZh: '正交運動獨立性',
          termEn: 'Independence of Orthogonal Motions',
          definition: '二維運動可完全拆成彼此獨立的 x 與 y 兩個一維運動；x 方向加速度只改變 vₓ，y 方向加速度只改變 vᵧ。',
          example: '太空船同時開啟 x 與 y 兩具垂直推進器，各方向位移仍只由自身初速、加速度與共同時間 t 決定。'
        },
        {
          id: 'c2-fc2',
          termZh: '共用時間變數',
          termEn: 'Shared Time Variable (t)',
          definition: '雖然 x 與 y 的位置、速度與加速度分量各自獨立計算，但兩方向共享完全相同的經過時間 t。',
          example: '算出垂直落地時間 t 後，直接代回水平位移公式 x = v₀ₓt 即可得到落點距離。'
        }
      ],
      quizQuestions: [
        {
          id: 'c2-q1',
          question: '一艘太空船在 x 方向加速、同時在 y 方向也以另一組推進器加速。兩個方向之間唯一的共同變數是什麼？',
          options: [
            { id: 'a', text: '位移' },
            { id: 'b', text: '初速度' },
            { id: 'c', text: '加速度' },
            { id: 'd', text: '時間 t' }
          ],
          correctId: 'd',
          explanation: '在平面上，x 與 y 兩組運動方程式彼此獨立，唯一共享且必須相同的變數就是時間 t。'
        },
        {
          id: 'c2-q2',
          question: '一艘汽艇從靜止開始維持恆定二維加速度，經過時間 t 時位移為 r⃗、速度為 v⃗。在時間 2t 時，其位移與速度各為何？',
          options: [
            { id: 'a', text: '2r⃗ 與 2v⃗' },
            { id: 'b', text: '2r⃗ 與 4v⃗' },
            { id: 'c', text: '4r⃗ 與 2v⃗' },
            { id: 'd', text: '4r⃗ 與 4v⃗' }
          ],
          correctId: 'c',
          explanation: '從靜止出發時 r⃗ = ½a⃗t² ∝ t²（時間變 2 倍位移變 4 倍），v⃗ = a⃗t ∝ t（時間變 2 倍速度變 2 倍）。'
        },
        {
          id: 'c2-q3',
          question: '若太空船原本以 v₀ₓ = +22 m/s、v₀ᵧ = +14 m/s 飛行，接著只點燃 +y 方向的推進器。下列何者正確？',
          options: [
            { id: 'a', text: 'vₓ 會跟著變大' },
            { id: 'b', text: 'vₓ 維持 +22 m/s 不變，只有 vᵧ 增加' },
            { id: 'c', text: 'vₓ 會歸零' },
            { id: 'd', text: '太空船改做直線等速運動' }
          ],
          correctId: 'b',
          explanation: 'y 方向的加速度與 x 方向垂直，不會對 x 方向的速度分量造成任何影響，因此 vₓ 保持恆定。'
        }
      ],
      problems: [
        {
          id: 'c2-p1',
          label: '例題 3-2｜雙推進器太空船的位移與速度（進階）',
          question: '太空船從原點出發，v₀ₓ = +22 m/s、aₓ = +24 m/s²；v₀ᵧ = +14 m/s、aᵧ = +12 m/s²。求 t = 7.0 s 時的 (a) 位移分量 (x, y) 與 (b) 末速度大小與仰角。',
          solution: [
            '(a) x = 22(7.0) + ½(24)(7.0)² = 154 + 588 = +742 m；y = 14(7.0) + ½(12)(7.0)² = 98 + 294 = +392 m。',
            '(b) vₓ = 22 + 24(7.0) = +190 m/s；vᵧ = 14 + 12(7.0) = +98 m/s。',
            '末速度大小 v = √(190² + 98²) ≈ 214 m/s；仰角 θ = tan⁻¹(98 / 190) ≈ 27.3°。'
          ]
        }
      ]
    },
    {
      slug: 'c3-horizontal-projectile',
      badge: '3-3',
      groupId: 'g2-projectile-motion',
      titleZh: '水平拋射與同時落地',
      titleEn: 'Horizontal Projectile Motion',
      summaryZh: '驗證水平空投包裹與自由落體同時著地，並觀察飛機始終位於掉落包裹正上方的奧秘。',
      estimatedMinutes: 7,
      learnSectionId: 'ch03-c3-learn',
      practiceSectionId: 'ch03-c3-practice',
      flashcards: [
        {
          id: 'c3-fc1',
          termZh: '拋體運動條件',
          termEn: 'Projectile Motion Condition',
          definition: '忽略空氣阻力時，物體水平加速度 aₓ = 0（等速），鉛直加速度 aᵧ = −g = −9.80 m/s²（自由落體）。',
          example: '從等速飛行的飛機水平釋放物資，包裹會在飛機正下方畫出半拋物線落向地面。'
        },
        {
          id: 'c3-fc2',
          termZh: '同時落地效應',
          termEn: 'Simultaneous Impact',
          definition: '從相同高度同時水平射出與靜止放下的兩個物體，因鉛直初速皆為 0 且加速度皆為 −g，必同時著地。',
          example: '水平射出的子彈與原地掉落的子彈同時觸地，但水平射出者著地速率較大。'
        }
      ],
      quizQuestions: [
        {
          id: 'c3-q1',
          question: '從高度 H 同時進行兩件事：水平射出一顆子彈 A，以及靜止釋放一顆子彈 B（忽略空氣阻力）。哪一顆先落地？',
          options: [
            { id: 'a', text: '子彈 A 先落地（速度比較快）' },
            { id: 'b', text: '子彈 B 先落地（走的路比較短）' },
            { id: 'c', text: '兩顆同時落地' },
            { id: 'd', text: '取決於子彈 A 的質量' }
          ],
          correctId: 'c',
          explanation: '落地時間只取決於鉛直方向的 H、v₀ᵧ = 0 與 g。兩顆子彈鉛直運動條件完全相同，因此同時著地。'
        },
        {
          id: 'c3-q2',
          question: '一架飛機水平等速飛行時釋放物資（忽略空氣阻力）。當物資快要觸地時，飛行員往正下方看會看見物資在何處？',
          options: [
            { id: 'a', text: '遠遠落在飛機後方' },
            { id: 'b', text: '恰好在飛機正下方' },
            { id: 'c', text: '飛在飛機前方' },
            { id: 'd', text: '無法判斷' }
          ],
          correctId: 'b',
          explanation: '忽略空氣阻力時，物資的水平速度 vₓ 恆等於飛機速度，因此在整個下落過程中始終位於飛機正下方。'
        },
        {
          id: 'c3-q3',
          question: '承接上一題：同時靜止落下的包裹 B 與水平拋出的包裹 A，落地前一瞬間的「速率」誰比較大？',
          options: [
            { id: 'a', text: '兩者完全相同' },
            { id: 'b', text: '包裹 A 較大（因多了一個水平速度分量 vₓ）' },
            { id: 'c', text: '包裹 B 較大' },
            { id: 'd', text: '包裹 A 的鉛直分速 vᵧ 比較大' }
          ],
          correctId: 'b',
          explanation: '兩者落地時的鉛直分量 vᵧ 相同，但 A 還有非零的水平分量 vₓ，總速率 v = √(vₓ² + vᵧ²) 必定大於 B。'
        }
      ],
      problems: [
        {
          id: 'c3-p1',
          label: '例題 3-3｜高空水平空投物資（基礎）',
          question: '飛機在離地 1050 m 處以 +115 m/s 水平等速飛行並投下物資（忽略空氣阻力，g = 9.80 m/s²）。求 (a) 落地時間 t，(b) 落地前的速率與俯角。',
          solution: [
            '(a) 鉛直方向 y = −1050 m，v₀ᵧ = 0：t = √(2(−1050) / (−9.80)) ≈ 14.6 s。',
            '(b) 落地時 vₓ = +115 m/s，vᵧ = −9.80 × 14.64 ≈ −143.5 m/s。',
            '速率 v = √(115² + (−143.5)²) ≈ 184 m/s；俯角 θ = cos⁻¹(115 / 184) ≈ 51.3°。'
          ]
        }
      ]
    },
    {
      slug: 'c4-angled-projectile',
      badge: '3-4',
      groupId: 'g2-projectile-motion',
      titleZh: '斜拋運動：最高點、滯空時間與射程',
      titleEn: 'Angled Projectile Motion',
      summaryZh: '動態調整初速、仰角與星球重力，親眼驗證 45° 最大射程與互補角等射程規律。',
      estimatedMinutes: 8,
      learnSectionId: 'ch03-c4-learn',
      practiceSectionId: 'ch03-c4-practice',
      flashcards: [
        {
          id: 'c4-fc1',
          termZh: '最高點特性',
          termEn: 'Maximum Height (Apex)',
          definition: '拋體到達最高點時，鉛直速度瞬間歸零（vᵧ = 0），但水平速度 vₓ = v₀ cosθ 依然存在，加速度仍為向下 g。',
          example: '斜拋網球在軌跡頂點處速率達到最小值，等於水平分速 v₀ₓ。'
        },
        {
          id: 'c4-fc2',
          termZh: '水平射程公式',
          termEn: 'Horizontal Range Formula',
          definition: '從平地拋出並落回同高度時（無空氣阻力），射程 R = (v₀² sin 2θ) / g。在 θ = 45° 時射程最大。',
          example: '30° 與 60° 的 sin 2θ 相等，因此在同初速下兩者會落在完全相同的水平距離。'
        }
      ],
      quizQuestions: [
        {
          id: 'c4-q1',
          question: '一顆足球斜拋飛出（忽略空氣阻力）。在軌跡的哪個位置，足球的速度向量 v⃗ 與加速度向量 a⃗ 彼此「互相垂直」？',
          options: [
            { id: 'a', text: '發射瞬間' },
            { id: 'b', text: '軌跡最高點' },
            { id: 'c', text: '落地瞬間' },
            { id: 'd', text: '整個軌跡都沒有' }
          ],
          correctId: 'b',
          explanation: '在最高點 vᵧ = 0，速度純為水平（vₓ）；而重力加速度 a⃗ 永遠鉛直向下，因此兩者恰好垂直！'
        },
        {
          id: 'c4-q2',
          question: '從平地以相同初速率斜拋（忽略空氣阻力），若仰角 30° 飛出的射程為 R，改用下列哪個仰角也能達到相同的射程？',
          options: [
            { id: 'a', text: '45°' },
            { id: 'b', text: '50°' },
            { id: 'c', text: '60°' },
            { id: 'd', text: '75°' }
          ],
          correctId: 'c',
          explanation: 'R ∝ sin(2θ)。因為 sin(60°) = sin(120°)，所以 30° 與互補角 60° 會有完全相同的水平射程。'
        },
        {
          id: 'c4-q3',
          question: '若把同一顆高爾夫球用相同初速與仰角在月球上擊出（月球重力約為地球的 1/6），射程會如何變化？',
          options: [
            { id: 'a', text: '與地球相同' },
            { id: 'b', text: '約為地球的 1/6' },
            { id: 'c', text: '約為地球的 6 倍' },
            { id: 'd', text: '約為地球的 36 倍' }
          ],
          correctId: 'c',
          explanation: '由 R = v₀² sin(2θ) / g 可知射程與 g 成反比。g 縮小為 1/6，射程與最大高度皆放大約 6 倍。'
        }
      ],
      problems: [
        {
          id: 'c4-p1',
          label: '例題 3-4｜足球開球的高度、滯空時間與射程（基礎）',
          question: '球員以 v₀ = 22 m/s、仰角 θ = 40.0° 踢出足球（平地起落，g = 9.80 m/s²，忽略空氣阻力）。求 (a) 最大高度 H、(b) 滯空時間 T 與 (c) 水平射程 R。',
          solution: [
            '先分解初速：v₀ₓ = 22 cos 40.0° ≈ 16.9 m/s；v₀ᵧ = 22 sin 40.0° ≈ 14.1 m/s。',
            '(a) H = v₀ᵧ² / (2g) = 14.1² / 19.6 ≈ 10.2 m。',
            '(b) T = 2v₀ᵧ / g = 2(14.1) / 9.80 ≈ 2.89 s。',
            '(c) R = v₀ₓ · T ≈ 16.9 × 2.89 ≈ 48.7 m。'
          ]
        }
      ]
    },
    {
      slug: 'c5-projectile-symmetry',
      badge: '3-5',
      groupId: 'g2-projectile-motion',
      titleZh: '拋體速度對稱性與懸崖拋投',
      titleEn: 'Projectile Symmetry & Cliff Throws',
      summaryZh: '利用同高度速率相等的對稱性，秒解懸崖斜上拋與斜下拋的落水速度問題。',
      estimatedMinutes: 6,
      learnSectionId: 'ch03-c5-learn',
      practiceSectionId: 'ch03-c5-practice',
      flashcards: [
        {
          id: 'c5-fc1',
          termZh: '拋體速率對稱性',
          termEn: 'Speed Symmetry at Equal Height',
          definition: '忽略空氣阻力時，拋體在任何同一高度處的速率皆相同——上升與下降時的 |vᵧ| 相等且 vₓ 恆定，但速度方向不同。',
          example: '從懸崖斜上拋 30° 飛回崖頂高度時，速度恰變為斜向下 30° 且速率與出發時完全相同。'
        }
      ,
        {
          id: 'c5-fc2',
          termZh: '加速度恆定性',
          termEn: 'Constant Gravitational Acceleration',
          definition: '無論拋體正在上升、位於最高點或正在下降，其加速度向量始終相同：鉛直向下、大小為 g。',
          example: '斜上拋與鉛直下拋兩顆石頭離開手後，每一秒的加速度向量完全一致。'
        }
      ],
      quizQuestions: [
        {
          id: 'c5-q1',
          question: '站在懸崖邊以相同初速率 v₀，將石頭 1 斜下拋 θ、石頭 2 斜上拋 θ（忽略空氣阻力）。哪顆石頭落水時的速率較大？',
          options: [
            { id: 'a', text: '石頭 1 較大' },
            { id: 'b', text: '石頭 2 較大' },
            { id: 'c', text: '兩者落水速率完全相同' },
            { id: 'd', text: '取決於仰角 θ 大小' }
          ],
          correctId: 'c',
          explanation: '石頭 2 飛回懸崖高度時，速度已與石頭 1 出發時完全相同（速率 v₀、斜向下 θ），後續下降過程完全一致！'
        },
        {
          id: 'c5-q2',
          question: '承上題：石頭 1 與石頭 2 在空氣中飛行的時間誰比較長？',
          options: [
            { id: 'a', text: '兩者同時落水' },
            { id: 'b', text: '石頭 1（斜下拋）較久' },
            { id: 'c', text: '石頭 2（斜上拋）較久' },
            { id: 'd', text: '無法判斷' }
          ],
          correctId: 'c',
          explanation: '石頭 2 必須先向上飛再折返通過懸崖高度，比石頭 1 多出整段高空往返的時間。'
        },
        {
          id: 'c5-q3',
          question: '若球 1 在斜拋軌跡到达最高點瞬間，球 2 從相同高度靜止釋放（忽略空氣阻力）。哪一顆球先落地？',
          options: [
            { id: 'a', text: '球 1 先落地' },
            { id: 'b', text: '球 2 先落地' },
            { id: 'c', text: '兩顆同時落地' },
            { id: 'd', text: '資訊不足' }
          ],
          correctId: 'c',
          explanation: '球 1 在最高點時 vᵧ = 0，與靜止釋放的球 2 在同一高度、擁有相同的鉛直初速 0 與加速度 −g，因此同時落地。'
        }
      ],
      problems: [
        {
          id: 'c5-p1',
          label: '例題 3-5｜比較兩條等高軌跡的飛行時間（基礎）',
          question: '兩個物體從地面以不同仰角斜拋，兩者達到完全相同的最大高度 H，但物體 A 的水平射程遠大於物體 B。忽略空氣阻力，請比較 (a) 哪個飛行時間較久？(b) 哪個初速較大？',
          solution: [
            '(a) 飛行時間只由鉛直最大高度 H 決定（T = 2√(2H/g)），因此兩者滯空時間完全相等。',
            '(b) 兩者的 v₀ᵧ 相同，但 A 的射程 R = v₀ₓ·T 較大，代表 A 的水平分速 v₀ₓ 較大。',
            '因此總初速 v₀ = √(v₀ₓ² + v₀ᵧ²) 是物體 A 較大。'
          ]
        }
      ]
    },
    {
      slug: 'c6-relative-velocity',
      badge: '3-6',
      groupId: 'g3-relative-velocity',
      titleZh: '一維與二維相對速度',
      titleEn: 'Relative Velocity in 1D & 2D',
      summaryZh: '切換岸上、渡船與行駛車內視角，用向量三角形破解急流渡河與雨滴斜飛現象。',
      estimatedMinutes: 8,
      learnSectionId: 'ch03-c6-learn',
      practiceSectionId: 'ch03-c6-practice',
      flashcards: [
        {
          id: 'c6-fc1',
          termZh: '相對速度下標串接律',
          termEn: 'Subscript Chaining Rule',
          definition: 'v⃗_AC = v⃗_AB + v⃗_BC（外側下標 A、C 對應左邊，內側相同下標 B 相消）；且反序等於負向量：v⃗_AB = −v⃗_BA。',
          example: '船相對岸的速度等於「船相對水」加「水相對岸」：v⃗_BS = v⃗_BW + v⃗_WS。'
        },
        {
          id: 'c6-fc2',
          termZh: '最短渡河時間策略',
          termEn: 'Minimum River-Crossing Time',
          definition: '渡河時間只取決於垂直河岸的速度分量 v_BW,y。將船頭直直朝向對岸（垂直水流）時，渡河時間最短。',
          example: '斜向上游雖然能直線抵達對岸正對面，但會犧牲垂直河岸分量而使渡河變久。'
        }
      ],
      quizQuestions: [
        {
          id: 'c6-q1',
          question: '公車以 +16 m/s 相對地面前進，乘客在車內以 +2 m/s 相對公車往前走。後方轎車以 +12 m/s 同向行駛，則轎車司機看見乘客的速度為何？',
          options: [
            { id: 'a', text: '+30 m/s' },
            { id: 'b', text: '+6 m/s' },
            { id: 'c', text: '+18 m/s' },
            { id: 'd', text: '−6 m/s' }
          ],
          correctId: 'b',
          explanation: 'v_PC = v_PB + v_BG + v_GC = (+2) + (+16) + (−12) = +6 m/s。'
        },
        {
          id: 'c6-q2',
          question: '三位游泳速率相同的泳者競賽橫渡有水流的大河：A 垂直河岸游、B 斜向上游抵消水流、C 斜向下游借力。誰會「最快」抵達對岸？',
          options: [
            { id: 'a', text: 'A（船頭垂直河岸）' },
            { id: 'b', text: 'B（斜向上游）' },
            { id: 'c', text: 'C（斜向下游）' },
            { id: 'd', text: '三人同時抵達' }
          ],
          correctId: 'a',
          explanation: '渡河時間 t = 河寬 / v_y。只有 A 把 100% 的泳速都用在垂直橫渡河岸的方向，因此最先抵達對岸。'
        },
        {
          id: 'c6-q3',
          question: '雨滴在無風時鉛直落下，為什麼車速越快，車內乘客會看到雨滴越「斜著」往後飛，甚至讓後窗保持乾燥？',
          options: [
            { id: 'a', text: '車子把空氣往後推改變了重力' },
            { id: 'b', text: '相對車子而言雨滴速度為 v⃗_RC = v⃗_RG − v⃗_CG，車速越大傾角越大' },
            { id: 'c', text: '雨滴受到水平浮力' },
            { id: 'd', text: '高速時雨滴會停在半空' }
          ],
          correctId: 'b',
          explanation: '當傾角 tan⁻¹(v_CG / v_RG) 大於後窗傾角時，車子就像直接從落下的雨滴下方開走，因此後窗不會淋濕。'
        }
      ],
      problems: [
        {
          id: 'c6-p1',
          label: '例題 3-6｜垂直橫渡 1800 m 大河（基礎）',
          question: '小船相對靜水的速度為 4.0 m/s（船頭垂直對岸），河水流速為 2.0 m/s，河寬 1800 m。求 (a) 船相對河岸的速度大小與方向，以及 (b) 渡河時間。',
          solution: [
            '(a) 兩速度垂直，由畢氏定理得 v_BS = √(4.0² + 2.0²) = √20 ≈ 4.5 m/s。',
            '與河岸夾角 θ = tan⁻¹(4.0 / 2.0) ≈ 63°。',
            '(b) 渡河只看垂直河岸分量 4.0 m/s：t = 1800 / 4.0 = 450 s。'
          ]
        }
      ]
    }
  ],
  reviewSectionId: 'ch03-review',
  reviewQuizQuestions: [
    {
      id: 'rev-q1',
      question: '一個網球被斜拋到空中畫出拋物線（忽略空氣阻力）。球在整條軌跡的哪裡「速率最小」？',
      options: [
        { id: 'a', text: '剛離開球拍瞬間' },
        { id: 'b', text: '軌跡的最高點' },
        { id: 'c', text: '落地前一瞬間' },
        { id: 'd', text: '處處速率相同' }
      ],
      correctId: 'b',
      explanation: '最高點時鉛直分速 vᵧ = 0，只剩下恆定的水平分速 vₓ，因此總速率達到最小值。'
    },
    {
      id: 'rev-q2',
      question: '拋體運動在軌跡的「上升段、最高點、下降段」三個位置，加速度向量 a⃗ 的方向分別為何？',
      options: [
        { id: 'a', text: '向上、為零、向下' },
        { id: 'b', text: '斜向上、水平、斜向下' },
        { id: 'c', text: '三個位置全都鉛直向下且大小相等' },
        { id: 'd', text: '沿著各點速度的切線方向' }
      ],
      correctId: 'c',
      explanation: '拋體運動中唯一的加速度就是重力加速度，在整個飛行過程中大小皆為 g、方向恆鉛直向下。'
    },
    {
      id: 'rev-q3',
      question: '一艘帆船無論是靜止或等速直線前進，從桅杆頂端掉落的扳手（忽略空氣阻力）會落在甲板的哪裡？',
      options: [
        { id: 'a', text: '等速前進時會掉在桅杆後方' },
        { id: 'b', text: '等速前進時會掉在桅杆前方' },
        { id: 'c', text: '兩種情況都會落在桅杆正下方同一點' },
        { id: 'd', text: '會飛離甲板掉入海中' }
      ],
      correctId: 'c',
      explanation: '釋放瞬間扳手保有帆船的水平速度，忽略阻力時與船保持同步水平前進，因此仍落在桅杆腳下。'
    },
    {
      id: 'rev-q4',
      question: '敞篷車等速直線前進時，車內乘客將玩具砲垂直朝上發射（忽略空氣阻力）。砲彈最後會落在何處？',
      options: [
        { id: 'a', text: '車子後方' },
        { id: 'b', text: '車子前方' },
        { id: 'c', text: '直接落回砲管內' },
        { id: 'd', text: '視砲彈質量而定' }
      ],
      correctId: 'c',
      explanation: '砲彈在水平方向與車子維持完全相同的等速度，上升與下落全程都位於砲管正上方。'
    },
    {
      id: 'rev-q5',
      question: '一顆網球在平地以 25 m/s 斜拋（忽略空氣阻力），下列哪個仰角能飛出最遠的水平射程？',
      options: [
        { id: 'a', text: '30°' },
        { id: 'b', text: '45°' },
        { id: 'c', text: '60°' },
        { id: 'd', text: '75°' }
      ],
      correctId: 'b',
      explanation: '平地起落射程 R = v₀² sin(2θ) / g，當 2θ = 90° 即 θ = 45° 時 sin(2θ) = 1 達最大值。'
    },
    {
      id: 'rev-q6',
      question: '在等速直線行駛的露營車地板上，小孩以固定初速與仰角向前或向後發射彈珠。從地面靜止觀察者看來，哪個方向的射程較遠？',
      options: [
        { id: 'a', text: '向前發射射程較遠' },
        { id: 'b', text: '向後發射射程較遠' },
        { id: 'c', text: '兩個方向射程相同' },
        { id: 'd', text: '與車速無關' }
      ],
      correctId: 'a',
      explanation: '對地面觀察者而言，向前射的水平速度是「車速 + 彈珠相對車速」，向後射則相減，因此向前射在地面座標系飛得更遠（但在小孩看來兩者一樣遠）。'
    },
    {
      id: 'rev-q7',
      question: '一顆棒球在平地斜拋時，初速的水平分量與鉛直分量皆不為零。下列哪一個敘述是「錯誤」的？',
      options: [
        { id: 'a', text: '上升期間 vᵧ 持續減小' },
        { id: 'b', text: '水平速度 vₓ 全程保持不變' },
        { id: 'c', text: '最高點時加速度變為零' },
        { id: 'd', text: '上升與下降到同高度時速率相等' }
      ],
      correctId: 'c',
      explanation: '最高點速度的鉛直分量為 0，但重力加速度從未歸零，始終維持向下 9.80 m/s²。'
    },
    {
      id: 'rev-q8',
      question: '若在月球打棒球（月球重力只有地球約 1/6），為了補償球從投手丘飛向本壘時的下墜距離，投手丘應該怎麼調整？',
      options: [
        { id: 'a', text: '比地球更高' },
        { id: 'b', text: '比地球更低' },
        { id: 'c', text: '維持一樣高' },
        { id: 'd', text: '完全改成垂直牆面' }
      ],
      correctId: 'b',
      explanation: '下墜高度 h = ½gt²，月球 g 小很多，相同飛行時間內球下墜得少，因此投手丘只需比地球低得多。'
    },
    {
      id: 'rev-q9',
      question: 'A 車以 25.0 m/s 向東行駛，B 車以 15.8 m/s 向北行駛。B 車乘客看見 A 車的相對速度大小最接近多少？',
      options: [
        { id: 'a', text: '9.2 m/s' },
        { id: 'b', text: '25.0 m/s' },
        { id: 'c', text: '29.6 m/s' },
        { id: 'd', text: '40.8 m/s' }
      ],
      correctId: 'c',
      explanation: 'v⃗_AB = v⃗_AG − v⃗_BG = (25.0 東) + (15.8 南)，大小為 √(25.0² + 15.8²) ≈ 29.6 m/s。'
    },
    {
      id: 'rev-q10',
      question: '你在吉普車後方等速緊跟，突然吉普車後方的備胎繩子斷裂脫落（忽略空氣阻力）。只要你維持原車速，在備胎落地前會不會撞上它？',
      options: [
        { id: 'a', text: '一定會立刻撞上' },
        { id: 'b', text: '不會，因為備胎與你保持相同水平速度同步前進直到落地' },
        { id: 'c', text: '只要距離夠近就一定會撞上' },
        { id: 'd', text: '備胎會往前飛越吉普車' }
      ],
      correctId: 'b',
      explanation: '備胎脫落瞬間保留與吉普車及你相同的水平速度，在忽略空氣阻力時它只會相對於你們垂直往下掉，落地前不會縮小水平距離。'
    }
  ]
}
