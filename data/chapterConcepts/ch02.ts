import type { ChapterConceptMap } from './types'

export const CH02_CONCEPT_MAP: ChapterConceptMap = {
  chapterNumber: 2,
  chapterKey: 'ch02',
  partLabel: 'Part I · 力學與運動定律 (Mechanics) · Chapter 2',
  titleZh: '一維運動學',
  subtitleEn: 'Kinematics in One Dimension',
  introStory:
    '從噴射賽車直線衝刺、太空船點燃反向火箭減速折返，到月球上同時落下的鐵鎚與羽毛，所有沿著直線發生的運動都可以用位移、速度與加速度三個核心概念精準描述。本章先不討論「為什麼會動（力）」，專注學會用公式與圖形預測物體每一瞬間的位置與快慢。',
  groups: [
    {
      id: 'g1-motion-basics',
      labelZh: '描述直線運動的基本量',
      labelEn: 'Displacement, Velocity & Acceleration',
      descriptionZh: '建立位移與路程的差異、平均與瞬時速度，並破解「負加速度就是減速」的常見迷思。',
      color: 'indigo'
    },
    {
      id: 'g2-constant-accel',
      labelZh: '等加速公式與自由落體',
      labelEn: 'Constant Acceleration & Free-Fall',
      descriptionZh: '熟練四大等加速公式、分段銜接與正負雙解，並掌握重力場中的自由落體與上下拋對稱性。',
      color: 'amber'
    },
    {
      id: 'g3-graphical-analysis',
      labelZh: '運動圖形解析',
      labelEn: 'Graphical Analysis of Motion',
      descriptionZh: '從位置–時間圖（x–t）與速度–時間圖（v–t）的斜率與切線，一眼讀懂快慢、靜止與轉向。',
      color: 'emerald'
    }
  ],
  concepts: [
    {
      slug: 'c1-displacement-vs-distance',
      badge: '2-1',
      groupId: 'g1-motion-basics',
      titleZh: '位移與路程',
      titleEn: 'Displacement vs. Distance',
      summaryZh: '比較「起點指向終點的直線向量」位移 Δx，與「實際走過的總路徑長度」路程。',
      estimatedMinutes: 6,
      learnSectionId: 'ch02-c1-learn',
      practiceSectionId: 'ch02-c1-practice',
      flashcards: [
        {
          id: 'c1-fc1',
          termZh: '位移',
          termEn: 'Displacement (Δx⃗)',
          definition: '從物體初位置 x₀ 指向末位置 x 的向量，定義為 Δx⃗ = x⃗ − x₀⃗，在一維直線上以正負號表示方向。',
          example: '從原點往東走 500 m 再往西走 500 m 回到原點，位移為 0 m。'
        },
        {
          id: 'c1-fc2',
          termZh: '路程（總距離）',
          termEn: 'Distance Traveled',
          definition: '物體沿實際軌跡移動的總長度，是一個永遠非負的純量，不包含方向資訊。',
          example: '蜜蜂離巢採蜜共飛了 2 km 後返巢，路程為 2 km，但位移大小為 0 km。'
        }
      ],
      quizQuestions: [
        {
          id: 'c1-q1',
          question: '一隻蜜蜂離開蜂巢採蜜，沿曲線總共飛行了 2.0 km 後回到原來的蜂巢。牠的位移大小是多少？',
          options: [
            { id: 'a', text: '2.0 km' },
            { id: 'b', text: '1.0 km' },
            { id: 'c', text: '0 km' },
            { id: 'd', text: '無法判斷' }
          ],
          correctId: 'c',
          explanation: '位移只取決於末位置減初位置（Δx = x − x₀）。回到原出發點時 x = x₀，因此位移為 0 km。'
        },
        {
          id: 'c1-q2',
          question: '規定向東為正方向（+x）。一輛車從 x₀ = +6.0 m 移動到 x = +2.0 m，它的位移 Δx 是多少？',
          options: [
            { id: 'a', text: '+4.0 m' },
            { id: 'b', text: '−4.0 m' },
            { id: 'c', text: '+8.0 m' },
            { id: 'd', text: '−8.0 m' }
          ],
          correctId: 'b',
          explanation: 'Δx = x − x₀ = (+2.0 m) − (+6.0 m) = −4.0 m，負號代表位移方向朝西。'
        },
        {
          id: 'c1-q3',
          question: '在什麼情況下，物體的路程一定會「等於」位移的大小？',
          options: [
            { id: 'a', text: '物體沿直線運動且從未折返' },
            { id: 'b', text: '物體做等速率圓周運動' },
            { id: 'c', text: '物體以相同速率來回一次' },
            { id: 'd', text: '任何情況下兩者皆相等' }
          ],
          correctId: 'a',
          explanation: '只有沿單一方向直線前進（不折返、不轉彎）時，總路徑長度才會與初末位置的最短直線距離完全相等。'
        }
      ],
      problems: [
        {
          id: 'c1-p1',
          label: '例題 2-1｜折返跑者的位移與路程（基礎）',
          question: '一條筆直跑道長 1600 m。跑者從起點向東跑完 1600 m 後，立刻轉身向西跑回一半距離（800 m）。若以向東為正，求跑者的 (a) 總路程 與 (b) 位移。',
          solution: [
            '(a) 總路程為兩段移動距離相加：1600 m + 800 m = 2400 m。',
            '(b) 初位置 x₀ = 0 m，末位置 x = +1600 m − 800 m = +800 m。',
            '位移 Δx = x − x₀ = +800 m（大小 800 m，方向向東）。'
          ]
        }
      ]
    },
    {
      slug: 'c2-speed-and-velocity',
      badge: '2-2',
      groupId: 'g1-motion-basics',
      titleZh: '速率、平均速度與瞬時速度',
      titleEn: 'Speed, Average & Instantaneous Velocity',
      summaryZh: '區分「只看快慢」的速率與「含方向」的速度，並體會 Δt → 0 的瞬時極限意義。',
      estimatedMinutes: 7,
      learnSectionId: 'ch02-c2-learn',
      practiceSectionId: 'ch02-c2-practice',
      flashcards: [
        {
          id: 'c2-fc1',
          termZh: '平均速率',
          termEn: 'Average Speed',
          definition: '總路程除以經過的時間（Distance / Δt），為純量，SI 單位為 m/s。',
          example: '慢跑者以 2.22 m/s 跑 5400 s（1.5 小時），總路程約為 12,000 m。'
        },
        {
          id: 'c2-fc2',
          termZh: '平均速度',
          termEn: 'Average Velocity (v̄)',
          definition: '位移除以經過的時間：v̄ = Δx / Δt = (x − x₀) / (t − t₀)，方向與位移相同。',
          example: '折返跑一圈回到起點時，位移為 0，所以整趟的平均速度為 0 m/s。'
        },
        {
          id: 'c2-fc3',
          termZh: '瞬時速度',
          termEn: 'Instantaneous Velocity (v⃗)',
          definition: '當測量時間間隔 Δt 趨近於零時的平均速度極限：v⃗ = lim(Δt→0) Δx⃗/Δt，其大小即汽車時速表讀數（瞬時速率）。',
          example: '整趟平均速度為 +20 m/s 的旅途中，某瞬間仍可能倒車而出現負的瞬時速度。'
        }
      ],
      quizQuestions: [
        {
          id: 'c2-q1',
          question: '兩輛公車分別從同一車站出發，一輛往東、一輛往西，速率皆為 30 m/s。下列敘述何者正確？',
          options: [
            { id: 'a', text: '兩車速度相同，速率也相同' },
            { id: 'b', text: '兩車速率相同，但速度不同' },
            { id: 'c', text: '兩車速度相同，但速率不同' },
            { id: 'd', text: '兩車速度與速率都不同' }
          ],
          correctId: 'b',
          explanation: '速度是向量，包含大小與方向。兩車速率（大小）皆為 30 m/s，但方向相反，因此速度不同。'
        },
        {
          id: 'c2-q2',
          question: '跑者在筆直的 8.0 km 道路跑完單程後再折返原點，全程耗時 2.0 h。他的平均速率與平均速度分別為何？',
          options: [
            { id: 'a', text: '平均速率 8.0 km/h，平均速度 8.0 km/h' },
            { id: 'b', text: '平均速率 4.0 km/h，平均速度 0 km/h' },
            { id: 'c', text: '平均速率 8.0 km/h，平均速度 0 km/h' },
            { id: 'd', text: '平均速率 0 km/h，平均速度 0 km/h' }
          ],
          correctId: 'c',
          explanation: '總路程為 8.0 + 8.0 = 16.0 km，平均速率 = 16.0 / 2.0 = 8.0 km/h；回到原點位移為 0，故平均速度 = 0 km/h。'
        },
        {
          id: 'c2-q3',
          question: '若某趟行程的平均速度為正值，途中是否可能出現某一瞬間的瞬時速度為負值？',
          options: [
            { id: 'a', text: '不可能，只要平均為正全程都必須往正方向' },
            { id: 'b', text: '可能，只要途中短暫折返且最終仍停在正方向位置' },
            { id: 'c', text: '只有在等加速運動時才可能' },
            { id: 'd', text: '只有出發瞬間才可能' }
          ],
          correctId: 'b',
          explanation: '平均速度只看初末位移。即使中間曾短暫往負方向倒車，只要總位移 Δx > 0，整趟平均速度仍為正值。'
        }
      ],
      problems: [
        {
          id: 'c2-p1',
          label: '例題 2-2｜噴射車雙向破紀錄測速（基礎）',
          question: '為了抵消風速影響，噴射車必須在 1609 m 長的直道來回各跑一次（向右為正方向）。去程耗時 4.740 s，回程耗時 4.695 s。求兩趟各自的平均速度。',
          solution: [
            '去程：Δx = +1609 m，Δt = 4.740 s，v̄₁ = +1609 / 4.740 ≈ +339.5 m/s。',
            '回程：Δx = −1609 m，Δt = 4.695 s，v̄₂ = −1609 / 4.695 ≈ −342.7 m/s。',
            '正負號明確表示去程向右、回程向左；兩趟速率的平均值約為 341.1 m/s。'
          ]
        }
      ]
    },
    {
      slug: 'c3-acceleration-and-deceleration',
      badge: '2-3',
      groupId: 'g1-motion-basics',
      titleZh: '加速度與減速的正負號直覺',
      titleEn: 'Acceleration & Deceleration Signs',
      summaryZh: '用 v⃗ 與 a⃗ 的同／反向判定加速或減速，徹底破除「負加速度＝變慢」的直覺陷阱。',
      estimatedMinutes: 7,
      learnSectionId: 'ch02-c3-learn',
      practiceSectionId: 'ch02-c3-practice',
      flashcards: [
        {
          id: 'c3-fc1',
          termZh: '平均加速度',
          termEn: 'Average Acceleration (ā)',
          definition: '速度變化量除以經過的時間：ā = (v − v₀) / (t − t₀) = Δv / Δt，SI 單位為 m/s²。',
          example: '加速度 +2.5 m/s² 代表「每秒鐘速度增加 2.5 m/s」。'
        },
        {
          id: 'c3-fc2',
          termZh: '減速的真正判準',
          termEn: 'Deceleration Condition',
          definition: '「減速」是指加速度向量與速度向量方向相反（v 與 a 異號），物體的速率會變小。',
          example: '往 −x 方向行駛的汽車若踩煞車減慢，其加速度其實是正值（指向 +x）。'
        }
      ],
      quizQuestions: [
        {
          id: 'c3-q1',
          question: '一輛汽車沿 −x 方向直線行駛，並踩下煞車逐漸減速。關於它的加速度方向，下列何者正確？',
          options: [
            { id: 'a', text: '一定是負值（−x）' },
            { id: 'b', text: '一定是正值（+x）' },
            { id: 'c', text: '一定是 0' },
            { id: 'd', text: '可正可負，無法判斷' }
          ],
          correctId: 'b',
          explanation: '減速代表加速度向量與速度向量相反。既然速度指向 −x，減速時的加速度必然指向 +x（正值）。'
        },
        {
          id: 'c3-q2',
          question: '直道賽車通過終點時速度為 +28 m/s，開啟減速傘 3.0 s 後降到 +13 m/s。這段期間的平均加速度為何？',
          options: [
            { id: 'a', text: '+5.0 m/s²' },
            { id: 'b', text: '−5.0 m/s²' },
            { id: 'c', text: '−15 m/s²' },
            { id: 'd', text: '+13.7 m/s²' }
          ],
          correctId: 'b',
          explanation: 'ā = (v − v₀) / Δt = (13 − 28) / 3.0 = −15 / 3.0 = −5.0 m/s²。'
        },
        {
          id: 'c3-q3',
          question: '若某瞬間轎車與卡車並排行駛，轎車速度大於卡車。下列敘述何者正確？',
          options: [
            { id: 'a', text: '轎車的加速度一定比較大' },
            { id: 'b', text: '卡車的加速度一定比較大' },
            { id: 'c', text: '兩車的加速度一定相等' },
            { id: 'd', text: '無法比較，因為速度大小與加速度大小沒有必然關係' }
          ],
          correctId: 'd',
          explanation: '加速度衡量的是「速度改變得有多快」，而非當下速度有多大。高速等速行駛的轎車加速度可以是 0。'
        }
      ],
      problems: [
        {
          id: 'c3-p1',
          label: '例題 2-3｜飛機起飛的 SI 加速度換算（基礎）',
          question: '一架客機從靜止開始加速，29 s 後達到 +260 km/h 的起飛速度。請將速度換算為 m/s 後，計算平均加速度（單位 m/s²）。',
          solution: [
            '先換算速度單位：v = 260 km/h × (1000 m / 1 km) × (1 h / 3600 s) ≈ 72.2 m/s。',
            '套用平均加速度定義：ā = (v − v₀) / (t − t₀) = (72.2 − 0) / 29 ≈ +2.5 m/s²。',
            '物理意義：客機每秒速度平均朝 +x 方向增加約 2.5 m/s（相當於每秒增加 9.0 km/h）。'
          ]
        }
      ]
    },
    {
      slug: 'c4-kinematic-equations',
      badge: '2-4',
      groupId: 'g2-constant-accel',
      titleZh: '等加速運動四大公式',
      titleEn: 'Equations of Kinematics for Constant Acceleration',
      summaryZh: '從五個運動變數（x, a, v, v₀, t）中選對「缺誰就挑不含誰」的公式，快速預測位置與速度。',
      estimatedMinutes: 8,
      learnSectionId: 'ch02-c4-learn',
      practiceSectionId: 'ch02-c4-practice',
      flashcards: [
        {
          id: 'c4-fc1',
          termZh: '等加速度條件',
          termEn: 'Constant Acceleration Assumption',
          definition: '四大運動學公式僅在加速度 a 保持恆定（大小與方向皆不變）時成立，若 a 隨時間變化則不能直接套用。',
          example: '啟動後的定推力火箭或無空氣阻力自由落體皆可視為等加速度運動。'
        },
        {
          id: 'c4-fc2',
          termZh: '缺項選公式口訣',
          termEn: 'Picking the Right Equation',
          definition: '五個變數 {x, a, v, v₀, t} 中每條公式含 4 個：缺 x 用 v = v₀ + at；缺 a 用 x = ½(v₀+v)t；缺 v 用 x = v₀t + ½at²；缺 t 用 v² = v₀² + 2ax。',
          example: '已知初速、加速度與時間要找位移，直接選不含末速 v 的 x = v₀t + ½at²。'
        }
      ],
      quizQuestions: [
        {
          id: 'c4-q1',
          question: '下列哪一種運動情況「不能」直接套用四大等加速度運動學公式？',
          options: [
            { id: 'a', text: '從靜止開始以固定加速度啟動的列車' },
            { id: 'b', text: '以等速度 20 m/s 前進的汽車（a = 0）' },
            { id: 'c', text: '加速度隨時間不斷變化的火箭' },
            { id: 'd', text: '忽略空氣阻力的自由落體' }
          ],
          correctId: 'c',
          explanation: '運動學公式推導自 a 為常數。a = 0 也屬於等加速度的特例，但若加速度隨時間改變則公式失效。'
        },
        {
          id: 'c4-q2',
          question: '一艘快艇初速 v₀ = +6.0 m/s，以等加速度 a = +2.0 m/s² 前進 8.0 s。這段時間內的位移是多少？',
          options: [
            { id: 'a', text: '+48 m' },
            { id: 'b', text: '+64 m' },
            { id: 'c', text: '+112 m' },
            { id: 'd', text: '+176 m' }
          ],
          correctId: 'c',
          explanation: '使用 x = v₀t + ½at² = (6.0)(8.0) + ½(2.0)(8.0)² = 48 + 64 = +112 m。'
        },
        {
          id: 'c4-q3',
          question: '一輛機車從靜止出發做等加速運動，在時間 t 內位移為 x、末速為 v。若拉長加速時間直到位移變為 3x，末速會變成多少？',
          options: [
            { id: 'a', text: '3v' },
            { id: 'b', text: '√3 v' },
            { id: 'c', text: '9v' },
            { id: 'd', text: '1.5v' }
          ],
          correctId: 'b',
          explanation: '由 v² = v₀² + 2ax 且 v₀ = 0 可知 v² ∝ x，因此位移變為 3 倍時，末速變為 √3 倍。'
        }
      ],
      problems: [
        {
          id: 'c4-p1',
          label: '例題 2-4｜長短槍管的速度與加速度比較（進階）',
          question: '一把短槍管步槍射出的子彈出口速率，比另一把長槍管步槍更大。假設兩者子彈在槍管內皆做等加速直線運動（初速為 0），請推理哪一把槍的子彈加速度較大，並用公式說明。',
          solution: [
            '題目沒有給時間 t，適合選用 v² = v₀² + 2ax。',
            '因初速 v₀ = 0，整理可得 a = v² / (2x)。',
            '短槍管的分子 v² 較大、分母 x（槍管長度）又較小，因此短槍管步槍內子彈的加速度明顯更大。'
          ]
        }
      ]
    },
    {
      slug: 'c5-multi-segment-and-dual-roots',
      badge: '2-5',
      groupId: 'g2-constant-accel',
      titleZh: '分段運動與雙解現象',
      titleEn: 'Multi-Segment Motion & Dual Solutions',
      summaryZh: '學會用「前段末速＝後段初速」串接多段加速，並理解為何同一位移可能對應兩個速度與時間。',
      estimatedMinutes: 8,
      learnSectionId: 'ch02-c5-learn',
      practiceSectionId: 'ch02-c5-practice',
      flashcards: [
        {
          id: 'c5-fc1',
          termZh: '分段銜接原則',
          termEn: 'Segment Handoff Rule',
          definition: '當物體在不同的時間區間有不同加速度時，必須分段套用運動學公式，且「前一段的末速度 v₁」就是「下一段的初速度 v₀₂」。',
          example: '機車先加速 120 m 後改踩煞車減速，煞車段的初速即為加速段結束瞬間的速度。'
        },
        {
          id: 'c5-fc2',
          termZh: '雙解物理意義',
          termEn: 'Dual Roots in Kinematics',
          definition: '使用 v² = v₀² + 2ax 或二次方程求時間時，常會出現 ± 兩個實數解，代表物體「前進時通過」與「減速折返後再次通過」同一位置。',
          example: '太空船點燃反向火箭後，可在 +215 km 處分別擁有 +2500 m/s（尚未折返）與 −2500 m/s（折返加速中）兩種狀態。'
        }
      ],
      quizQuestions: [
        {
          id: 'c5-q1',
          question: '一艘太空船初速 +3250 m/s，點燃反向火箭產生 a = −10.0 m/s²。當位移為 +215 km 時算得 v = ±2500 m/s。關於這兩個解何者正確？',
          options: [
            { id: 'a', text: '只有 +2500 m/s 有物理意義，負解必須捨去' },
            { id: 'b', text: '+2500 m/s 是減速前進經過；−2500 m/s 是煞停折返後經過同一位移' },
            { id: 'c', text: '−2500 m/s 出現的時刻比 +2500 m/s 更早' },
            { id: 'd', text: '代表計算錯誤，速度不能同時有正負兩解' }
          ],
          correctId: 'b',
          explanation: '反向火箭若持續燃燒，太空船會先以 +2500 m/s 通過 +215 km，到更遠處煞停轉向後，再以 −2500 m/s 反向通過同一位移。'
        },
        {
          id: 'c5-q2',
          question: '處理「先加速、後減速」兩段式運動問題時，連結兩段的最關鍵橋樑是什麼？',
          options: [
            { id: 'a', text: '兩段的加速度一定大小相等' },
            { id: 'b', text: '兩段的經過時間一定相同' },
            { id: 'c', text: '第一段的末速度等於第二段的初速度（v₁ = v₀₂）' },
            { id: 'd', text: '兩段的位移相加必須等於零' }
          ],
          correctId: 'c',
          explanation: '運動在分段接點上是連續的，瞬間速度不會突變，所以第一段結束的末速正是第二段開始的初速。'
        },
        {
          id: 'c5-q3',
          question: '若以向右（+x）為正與以向左（−x）為正重新解同一道兩段運動題，所算出的位移數值會如何變化？',
          options: [
            { id: 'a', text: '大小相同，但正負號相反（物理方向完全一樣）' },
            { id: 'b', text: '大小與正負號都完全不同' },
            { id: 'c', text: '負方向會導致無法求解' },
            { id: 'd', text: '位移會變成原本的兩倍' }
          ],
          correctId: 'a',
          explanation: '座標正方向是人為選擇。只要整題保持一致不中途切換，所得答案的大小完全相同，正負號反轉後仍指向同一個真實方向。'
        }
      ],
      problems: [
        {
          id: 'c5-p1',
          label: '例題 2-5｜機車加速後減速的兩段位移（進階）',
          question: '一輛機車從靜止出發，第 1 段以 +2.6 m/s² 加速前進 +120 m；緊接著第 2 段以 −1.5 m/s² 減速至 +12 m/s。求第 2 段的位移 x₂。',
          solution: [
            '第 1 段利用 v₁² = v₀₁² + 2a₁x₁ = 0² + 2(2.6)(120) = 624 (m²/s²)。',
            '銜接第 2 段：v₀₂² = v₁² = 624 (m²/s²)。',
            '第 2 段位移：x₂ = (v₂² − v₀₂²) / (2a₂) = (12² − 624) / (2 × (−1.5)) = (−480) / (−3.0) = +160 m。'
          ]
        }
      ]
    },
    {
      slug: 'c6-free-fall-symmetry',
      badge: '2-6',
      groupId: 'g2-constant-accel',
      titleZh: '自由落體與上下拋對稱性',
      titleEn: 'Freely Falling Bodies & Symmetry',
      summaryZh: '理解 g = 9.80 m/s² 的恆定方向，觀察真空與空氣阻力差異，並掌握上拋最高點與同高對稱律。',
      estimatedMinutes: 8,
      learnSectionId: 'ch02-c6-learn',
      practiceSectionId: 'ch02-c6-practice',
      flashcards: [
        {
          id: 'c6-fc1',
          termZh: '自由落體',
          termEn: 'Free-Fall',
          definition: '忽略空氣阻力、物體僅受重力影響而產生恆定向下加速度（地表附近 g ≈ 9.80 m/s²）的理想運動。',
          example: '向上拋出的硬幣在離開手後、落回手前，全程皆屬於自由落體運動。'
        },
        {
          id: 'c6-fc2',
          termZh: '時間與速率對稱性',
          termEn: 'Time & Speed Symmetry',
          definition: '鉛直上拋後回到原高度時，上升時間等於下降時間；且任何同一高度上，上升與下降的速率相等（速度方向相反）。',
          example: '在懸崖邊以 30 m/s 分別向上與向下拋石頭，忽略空氣阻力時落到崖底的速率完全相等。'
        }
      ],
      quizQuestions: [
        {
          id: 'c6-q1',
          question: '裁判將硬幣以 +5.0 m/s 鉛直向上拋出（向上為正，忽略空氣阻力）。當硬幣到達最高點的瞬間，它的速度與加速度分別為何？',
          options: [
            { id: 'a', text: 'v = 0 m/s，a = 0 m/s²' },
            { id: 'b', text: 'v = 0 m/s，a = −9.80 m/s²' },
            { id: 'c', text: 'v = +5.0 m/s，a = −9.80 m/s²' },
            { id: 'd', text: 'v = 0 m/s，a = +9.80 m/s²' }
          ],
          correctId: 'b',
          explanation: '最高點瞬間速度暫時為 0，但重力從未消失，加速度恆為 −9.80 m/s²（向下），這正是速度能由正轉負的原因。'
        },
        {
          id: 'c6-q2',
          question: '若將鉛直上拋的初速度加倍（由 v₀ 變為 2v₀，忽略空氣阻力），到達最高點的時間與最大高度會分別變為原來的幾倍？',
          options: [
            { id: 'a', text: '時間 2 倍、高度 2 倍' },
            { id: 'b', text: '時間 4 倍、高度 2 倍' },
            { id: 'c', text: '時間 2 倍、高度 4 倍' },
            { id: 'd', text: '時間 4 倍、高度 4 倍' }
          ],
          correctId: 'c',
          explanation: '上升時間 t = v₀/g ∝ v₀（變為 2 倍）；最大高度 H = v₀²/(2g) ∝ v₀²（變為 4 倍）。'
        },
        {
          id: 'c6-q3',
          question: '在懸崖邊以 30 m/s 的初速率，將石頭 A 鉛直上拋、石頭 B 鉛直下拋（忽略空氣阻力）。兩者落到崖底地面時的速率誰較大？',
          options: [
            { id: 'a', text: '石頭 A 較大（因為爬得更高）' },
            { id: 'b', text: '石頭 B 較大（因為一開始就往下丟）' },
            { id: 'c', text: '兩者落地速率完全相等' },
            { id: 'd', text: '取決於崖高，無法判斷' }
          ],
          correctId: 'c',
          explanation: '依上拋對稱性，石頭 A 升到頂點再落回懸崖邊時，速度恰好也是向下 30 m/s，與石頭 B 的後續下落條件完全一致，因此落地速率相等。'
        }
      ],
      problems: [
        {
          id: 'c6-p1',
          label: '例題 2-6｜硬幣上拋高度與滯空時間（基礎）',
          question: '裁判將硬幣以 +5.00 m/s 鉛直向上拋出（向上為正，g = 9.80 m/s²，忽略空氣阻力）。求 (a) 硬幣最高點距離拋出點的高度，以及 (b) 回到拋出點的總飛行時間。',
          solution: [
            '(a) 最高點時 v = 0，套用 v² = v₀² + 2ay：0² = 5.00² + 2(−9.80)y，解得 y = 25.0 / 19.6 ≈ +1.28 m。',
            '(b) 上升時間 t_up = (0 − 5.00) / (−9.80) ≈ 0.510 s。',
            '由時間對稱性，總飛行時間 t_total = 2 × 0.510 ≈ 1.02 s。'
          ]
        }
      ]
    },
    {
      slug: 'c7-motion-graphs',
      badge: '2-7',
      groupId: 'g3-graphical-analysis',
      titleZh: 'x–t 與 v–t 圖形斜率分析',
      titleEn: 'Graphical Analysis of Velocity & Acceleration',
      summaryZh: '透過折線與拋物線的即時切線三角形，將幾何斜率直接翻譯為速度與加速度。',
      estimatedMinutes: 7,
      learnSectionId: 'ch02-c7-learn',
      practiceSectionId: 'ch02-c7-practice',
      flashcards: [
        {
          id: 'c7-fc1',
          termZh: 'x–t 圖斜率的物理意義',
          termEn: 'Slope of Position–Time Graph',
          definition: 'x–t 圖上直線斜率 Δx/Δt 代表平均速度；曲線上某一點切線的斜率代表該瞬間的瞬時速度。',
          example: '水平線代表靜止（v = 0）；斜線向下代表朝負方向運動（v < 0）。'
        },
        {
          id: 'c7-fc2',
          termZh: 'v–t 圖斜率的物理意義',
          termEn: 'Slope of Velocity–Time Graph',
          definition: 'v–t 圖上直線斜率 Δv/Δt 代表平均加速度；等加速度運動的 v–t 圖必為一條斜直線，其縱軸截距即為初速度 v₀。',
          example: 'v–t 圖由 +5 m/s 在 2 s 內線性上升至 +17 m/s，斜率為 +12 / 2 = +6 m/s²。'
        }
      ],
      quizQuestions: [
        {
          id: 'c7-q1',
          question: '在位置–時間圖（x–t 圖）上，有一段圖形是「完全水平的直線」。這代表物體正在做什麼運動？',
          options: [
            { id: 'a', text: '等速度前進' },
            { id: 'b', text: '等加速度前進' },
            { id: 'c', text: '靜止不動（速度為 0）' },
            { id: 'd', text: '沿負方向減速' }
          ],
          correctId: 'c',
          explanation: '水平線代表時間增加但位置 x 完全不變（Δx = 0），斜率 Δx/Δt = 0，因此物體靜止不動。'
        },
        {
          id: 'c7-q2',
          question: '某物體的 x–t 圖是一條開口向上的拋物線，我們想求 t = 20.0 s 瞬間的瞬時速度，應該如何讀取？',
          options: [
            { id: 'a', text: '直接讀該點的縱軸座標 x' },
            { id: 'b', text: '畫出該點與原點連線的割線斜率' },
            { id: 'c', text: '畫出該點切線並計算切線斜率 Δx/Δt' },
            { id: 'd', text: '計算曲線下方的三角形面積' }
          ],
          correctId: 'c',
          explanation: '瞬時速度定義為 Δt→0 時的 Δx/Δt，在幾何上恰好等於該時刻位置曲線上切線的斜率。'
        },
        {
          id: 'c7-q3',
          question: '在速度–時間圖（v–t 圖）中，若圖形是一條從 (0 s, +5 m/s) 連到 (2 s, +17 m/s) 的斜直線，該物體的加速度為多少？',
          options: [
            { id: 'a', text: '+5 m/s²' },
            { id: 'b', text: '+6 m/s²' },
            { id: 'c', text: '+8.5 m/s²' },
            { id: 'd', text: '+12 m/s²' }
          ],
          correctId: 'b',
          explanation: 'v–t 圖的斜率等於加速度：a = Δv/Δt = (17 − 5) / (2 − 0) = +6 m/s²。'
        }
      ],
      problems: [
        {
          id: 'c7-p1',
          label: '例題 2-7｜單車三段行程的 x–t 斜率解析（基礎）',
          question: '一位單車騎士從原點出發，0–600 s 穩定前進至 +1200 m，600–1000 s 停留休息，1000–1800 s 穩定騎回 +400 m。請分別計算三段的平均速度。',
          solution: [
            '第 1 段（去程）：v₁ = (1200 − 0) / (600 − 0) = +2.0 m/s。',
            '第 2 段（休息）：v₂ = (1200 − 1200) / (1000 − 600) = 0 m/s。',
            '第 3 段（返程）：v₃ = (400 − 1200) / (1800 − 1000) = −800 / 800 = −1.0 m/s。'
          ]
        }
      ]
    }
  ],
  reviewSectionId: 'ch02-review',
  reviewQuizQuestions: [
    {
      id: 'rev-q1',
      question: '關於「距離（路程）」與「位移」的差異，下列敘述何者正確？',
      options: [
        { id: 'a', text: '距離是向量，位移是純量' },
        { id: 'b', text: '位移是向量，距離是純量' },
        { id: 'c', text: '兩者完全相同，可以互換使用' },
        { id: 'd', text: '位移的大小永遠大於距離' }
      ],
      correctId: 'b',
      explanation: '位移包含方向（由初位置指向末位置）為向量；路程只計算實際軌跡總長，為非負純量。'
    },
    {
      id: 'rev-q2',
      question: '一隻巨龜平均速率為 0.076 m/s，樹懶平均速率為 0.037 m/s。兩者在同一直線同時同向出發，12 分鐘後巨龜會領先樹懶多少公尺？',
      options: [
        { id: 'a', text: '0.47 m' },
        { id: 'b', text: '14 m' },
        { id: 'c', text: '28 m' },
        { id: 'd', text: '55 m' }
      ],
      correctId: 'c',
      explanation: 'Δt = 12 × 60 = 720 s；領先距離 = (0.076 − 0.037) × 720 = 0.039 × 720 ≈ 28.1 m。'
    },
    {
      id: 'rev-q3',
      question: '一列火車以 80.0 km/h 向西行駛，1.5 h 後速度變為 65.0 km/h 向西。它的平均加速度是多少？',
      options: [
        { id: 'a', text: '10.0 km/h²，向西' },
        { id: 'b', text: '10.0 km/h²，向東' },
        { id: 'c', text: '43.3 km/h²，向東' },
        { id: 'd', text: '53.3 km/h²，向東' }
      ],
      correctId: 'b',
      explanation: '設向西為正：ā = (65.0 − 80.0) / 1.5 = −10.0 km/h²，負號代表方向與正方向相反，即向東。'
    },
    {
      id: 'rev-q4',
      question: '賽馬「銀彈」與「散彈」皆從靜止出發做等加速運動。在相同時間內，銀彈跑了散彈的 1.20 倍距離。兩者加速度關係為何？',
      options: [
        { id: 'a', text: 'a_銀彈 = 1.44 a_散彈' },
        { id: 'b', text: 'a_銀彈 = 1.20 a_散彈' },
        { id: 'c', text: 'a_銀彈 = 2.40 a_散彈' },
        { id: 'd', text: 'a_銀彈 = a_散彈' }
      ],
      correctId: 'b',
      explanation: '由 x = ½at²（v₀ = 0）且時間 t 相同可知 x ∝ a，因此距離為 1.20 倍，加速度即為 1.20 倍。'
    },
    {
      id: 'rev-q5',
      question: '太空船以 +3250 m/s 前進時開啟反推火箭（a = −10.0 m/s²），它在哪一個位置會瞬間煞停準備折返？',
      options: [
        { id: 'a', text: '約 +163 km' },
        { id: 'b', text: '約 +215 km' },
        { id: 'c', text: '約 +528 km' },
        { id: 'd', text: '約 +1056 km' }
      ],
      correctId: 'c',
      explanation: '煞停時 v = 0，由 v² = v₀² + 2ax 得 x = −v₀² / (2a) = −(3250)² / (−20.0) = 528,125 m ≈ +528 km。'
    },
    {
      id: 'rev-q6',
      question: '一枚火箭在發射台點火垂直升空，於 1000 m 處熄火後繼續慣性上衝至頂點再落回地面（忽略空氣阻力）。哪一段運動屬於自由落體？',
      options: [
        { id: 'a', text: '從點火到落地全程' },
        { id: 'b', text: '只有熄火後到頂點' },
        { id: 'c', text: '只有頂點到落地' },
        { id: 'd', text: '從剛熄火後直到落地前的全程' }
      ],
      correctId: 'd',
      explanation: '只要引擎推力停止、僅受重力作用（無論正往上衝或往下掉），加速度皆恆為向下 g，皆屬自由落體。'
    },
    {
      id: 'rev-q7',
      question: '從高 H 的塔頂自由釋放石塊 A，同時從地面以與 A 落地速率相同的初速 v_f 鉛直上拋石塊 B（忽略空氣阻力）。兩者會在哪裡交會？',
      options: [
        { id: 'a', text: '恰好在 H/2（一半高度）處' },
        { id: 'b', text: '高於 H/2 的位置' },
        { id: 'c', text: '低於 H/2 的位置' },
        { id: 'd', text: '不會在空中交會' }
      ],
      correctId: 'b',
      explanation: '交會時間之前，A 從靜止開始加速故前半段較慢、位移小於 H/2；B 一開始就很快（初速 v_f）故位移大於 H/2，因此必在 H/2 上方交會。'
    },
    {
      id: 'rev-q8',
      question: '若一物體以恆定加速度持續減速，它的速度在某瞬間降為 0。只要加速度「真的保持不變」，物體接下來會如何？',
      options: [
        { id: 'a', text: '永久停在原地不動' },
        { id: 'b', text: '立刻反方向開始加速運動' },
        { id: 'c', text: '以小速率往前等速滑行' },
        { id: 'd', text: '加速度會自動歸零' }
      ],
      correctId: 'b',
      explanation: '恆定非零加速度代表速度每秒都在持續改變，不可能一直停留在 0，因此在瞬間歸零後必立即反向加速。'
    },
    {
      id: 'rev-q9',
      question: '某物體的 x–t 圖依序呈現「斜向左上 → 水平 → 斜向右上」三段折線。若 +x 代表向右，它的運動方向依序為何？',
      options: [
        { id: 'a', text: '向左 → 靜止 → 向右' },
        { id: 'b', text: '向右 → 靜止 → 向左' },
        { id: 'c', text: '向左 → 等速 → 向右' },
        { id: 'd', text: '加速 → 靜止 → 減速' }
      ],
      correctId: 'a',
      explanation: '斜向左上斜率為負（向左），水平線斜率為 0（靜止），斜向右上斜率為正（向右）。'
    },
    {
      id: 'rev-q10',
      question: '若想比較兩位跑者在最後衝刺階段的「加速能力」，下列哪一個物理圖形特徵最能直接看出來？',
      options: [
        { id: 'a', text: 'x–t 圖的最高點座標' },
        { id: 'b', text: 'x–t 圖某點的水平截距' },
        { id: 'c', text: 'v–t 圖的斜率陡峭程度' },
        { id: 'd', text: 'v–t 圖某點的速度高度' }
      ],
      correctId: 'c',
      explanation: 'v–t 圖的斜率就是 Δv/Δt（加速度），斜率越陡代表單位時間內速度變化越劇烈，加速能力越強。'
    }
  ]
}
