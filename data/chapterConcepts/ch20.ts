import type { ChapterConceptMap } from './types'

export const CH20_CONCEPT_MAP: ChapterConceptMap = {
  chapterNumber: 20,
  chapterKey: 'ch20',
  partLabel: 'Part V · 電磁學與交流電路 (Electromagnetism & Circuits) · Chapter 20',
  titleZh: '電路學',
  subtitleEn: 'Electric Circuits',
  introStory:
    '從手機裡的微小晶片、客廳裡點亮夜空的燈海，到心臟調節器與汽車間歇雨刷，幾乎所有現代科技都仰賴「電路」精準輸送與調度電能。本章將從電動勢、歐姆定律與交流電均方根值出發，一路掌握串並聯網路化簡、克希荷夫定律、電表接法、RC 充放電暫態與用電接地安全。',
  groups: [
    {
      id: 'g1-current-ohm-power',
      labelZh: '電流、電阻與電功率',
      labelEn: 'Current, Resistance & Power',
      descriptionZh: '認識電動勢、傳統電流與電子流差異、歐姆定律與電阻率溫度效應，以及直流與交流功率計算。',
      color: 'indigo'
    },
    {
      id: 'g2-resistor-networks-kirchhoff',
      labelZh: '電阻網路、內電阻與克希荷夫定律',
      labelEn: 'Resistor Networks & Kirchhoff Rules',
      descriptionZh: '演練串聯分壓、並聯分流、串並聯混合化簡、電池端電壓與雙迴路克希荷夫定律。',
      color: 'amber'
    },
    {
      id: 'g3-meters-rc-safety',
      labelZh: '量測、電容網路、RC 電路與安全',
      labelEn: 'Meters, Capacitors, RC Circuits & Safety',
      descriptionZh: '掌握電表正確接法、電容串並聯反轉規則、RC 時間常數暫態曲線與三孔接地防觸電原理。',
      color: 'emerald'
    }
  ],
  concepts: [
    {
      slug: 'c1-emf-current',
      badge: '20-1',
      groupId: 'g1-current-ohm-power',
      titleZh: '電動勢、電流與直流／交流',
      titleEn: 'EMF, Electric Current & DC/AC',
      summaryZh: '理解電池電動勢 ℰ、電流 I = Δq/Δt，並辨識傳統電流方向與電子流方向的關係。',
      estimatedMinutes: 6,
      learnSectionId: 'ch20-c1-learn',
      practiceSectionId: 'ch20-c1-practice',
      flashcards: [
        {
          id: 'ch20-c1-fc1',
          termZh: '電動勢',
          termEn: 'Electromotive Force (ℰ)',
          definition: '電池或發電機兩端所能維持的最大電位差（單位 V = J/C），代表每庫侖電荷最多可獲得的能量。',
          example: '汽車電瓶 ℰ = 12 V 代表每 1 C 電荷流出時最多帶有 12 J 的電能。'
        },
        {
          id: 'ch20-c1-fc2',
          termZh: '電流與傳統電流',
          termEn: 'Electric Current & Conventional Current',
          definition: '電流 I = Δq / Δt（安培 A = C/s）。金屬導線中實際流動的是負電子，但電路慣用正電荷移動的「傳統電流」方向（正極→負極）。',
          example: '直流電（DC）方向恆定（如電池）；交流電（AC）方向週期性來回反轉（如市電插座）。'
        }
      ],
      quizQuestions: [
        {
          id: 'ch20-c1-q1',
          question: '在 2.0 s 內有 1.9 × 10¹⁹ 個電子穿過導線某一截面積，導線中的平均電流最接近多少？',
          options: [
            { id: 'a', text: '0.76 A' },
            { id: 'b', text: '1.5 A' },
            { id: 'c', text: '3.0 A' },
            { id: 'd', text: '6.0 A' }
          ],
          correctId: 'b',
          explanation: 'Δq = Ne = 1.9×10¹⁹ × 1.60×10⁻¹⁹ = 3.04 C，因此 I = Δq/Δt = 3.04 / 2.0 ≈ 1.5 A。'
        },
        {
          id: 'ch20-c1-q2',
          question: '關於金屬導線電路中的「電子流」與「傳統電流」方向，下列敘述何者正確？',
          options: [
            { id: 'a', text: '兩者皆由電池正極流向負極' },
            { id: 'b', text: '傳統電流由正極流向負極，實際電子流由負極流向正極' },
            { id: 'c', text: '傳統電流由負極流向正極' },
            { id: 'd', text: '金屬導線裡是質子在流動' }
          ],
          correctId: 'b',
          explanation: '傳統電流假設正電荷從正極流出；實際金屬中自由電子從負極流出回到正極，兩者方向相反但效果等價。'
        },
        {
          id: 'ch20-c1-q3',
          question: '一個 3.0 V 計算機電池組持續供應 0.17 mA 電流運轉 1 小時（3600 s），電池總共輸出多少電荷與能量？',
          options: [
            { id: 'a', text: '0.61 C、1.8 J' },
            { id: 'b', text: '0.17 C、0.51 J' },
            { id: 'c', text: '6.1 C、18 J' },
            { id: 'd', text: '0.61 C、0.20 J' }
          ],
          correctId: 'a',
          explanation: 'Δq = 0.17×10⁻³ × 3600 ≈ 0.61 C；能量 E = Δq × V = 0.61 × 3.0 ≈ 1.8 J。'
        }
      ],
      problems: [
        {
          id: 'ch20-c1-p1',
          label: '汽車電瓶安培小時（A·h）容量換算',
          question: '一顆標示 220 A·h 的汽車電瓶，(a) 總共能提供多少庫侖（C）的電荷？(b) 若需持續供應 38 分鐘，最大平均放電電流約為多少？',
          solution: [
            '提示：1 小時 = 3600 s，故 1 A·h = 3600 C。',
            '步驟 1：Q = 220 A × 3600 s = 7.92 × 10⁵ C。',
            '步驟 2：t = 38 × 60 = 2280 s，I = Q / t = 7.92×10⁵ / 2280 ≈ 347 A。'
          ]
        }
      ]
    },
    {
      slug: 'c2-ohms-law-resistivity',
      badge: '20-2',
      groupId: 'g1-current-ohm-power',
      titleZh: '歐姆定律、電阻率與溫度效應',
      titleEn: "Ohm's Law & Resistivity",
      summaryZh: '調整電壓與導線材質、長度、半徑與溫度，觀察 V = IR、R = ρL/A 與 R(T) 曲線變化。',
      estimatedMinutes: 7,
      learnSectionId: 'ch20-c2-learn',
      practiceSectionId: 'ch20-c2-practice',
      flashcards: [
        {
          id: 'ch20-c2-fc1',
          termZh: '歐姆定律',
          termEn: "Ohm's Law",
          definition: '當導線兩端電壓與電流比值維持常數時：V = IR，電阻 R 單位為歐姆（Ω = V/A）。',
          example: '120 V 插座接上 15 Ω 電熱器時，電流為 I = 120 / 15 = 8.0 A。'
        },
        {
          id: 'ch20-c2-fc2',
          termZh: '電阻率與溫度係數',
          termEn: 'Resistivity & Temperature Coefficient',
          definition: 'R = ρL/A；多數金屬的電阻率隨溫度上升而線性增加：ρ = ρ₀[1 + α(T − T₀)]，碳與熱敏電阻則具有負 α。',
          example: '導線長度加倍且半徑減半（截面積變 1/4）時，電阻會暴增為 2 / (1/4) = 8 倍！'
        }
      ],
      quizQuestions: [
        {
          id: 'ch20-c2-q1',
          question: '兩條材質相同的圓柱形導線，第一條電阻為 0.10 Ω。若第二條導線長度是第一條的 2 倍，但半徑只有一半，第二條的電阻為何？',
          options: [
            { id: 'a', text: '0.20 Ω' },
            { id: 'b', text: '0.40 Ω' },
            { id: 'c', text: '0.80 Ω' },
            { id: 'd', text: '0.050 Ω' }
          ],
          correctId: 'c',
          explanation: '截面積 A = πr²，半徑減半使 A 變為 1/4；由 R = ρL/A，倍率為 2 / (1/4) = 8 倍，得 0.80 Ω。'
        },
        {
          id: 'ch20-c2-q2',
          question: '關於符合歐姆定律的理想電阻器，在 I–V 座標圖上的圖形會呈現什麼樣子？',
          options: [
            { id: 'a', text: '通過原點的傾斜直線' },
            { id: 'b', text: '拋物線' },
            { id: 'c', text: '水平線' },
            { id: 'd', text: '指數衰減曲線' }
          ],
          correctId: 'a',
          explanation: 'I = (1/R)V，斜率恆等於 1/R 且通過原點。'
        },
        {
          id: 'ch20-c2-q3',
          question: '數位耳溫槍裡的熱敏電阻具有負的溫度係數（α < 0）。當發燒病患的體溫上升時，該熱敏電阻的電阻值會怎麼變？',
          options: [
            { id: 'a', text: '變大' },
            { id: 'b', text: '變小' },
            { id: 'c', text: '完全不變' },
            { id: 'd', text: '先變大再變小' }
          ],
          correctId: 'b',
          explanation: '由 R = R₀[1 + α(T − T₀)]，當 α < 0 且 T > T₀ 時，R < R₀，電阻值下降。'
        }
      ],
      problems: [
        {
          id: 'ch20-c2-p1',
          label: '由金屬線圈升溫反推溫度係數 α',
          question: '一綑金屬線圈在 25°C 時電阻為 38.0 Ω，加熱至 55°C 後電阻升為 43.7 Ω。求該金屬材料的溫度係數 α。',
          solution: [
            '提示：將 R = R₀[1 + αΔT] 改寫為 α = (R − R₀) / (R₀ΔT)。',
            '步驟 1：ΔR = 43.7 − 38.0 = 5.7 Ω，ΔT = 55 − 25 = 30 °C。',
            '步驟 2：α = 5.7 / (38.0 × 30) = 5.7 / 1140 = 0.0050 (°C)⁻¹（鐵的典型值）。'
          ]
        }
      ]
    },
    {
      slug: 'c3-electric-power',
      badge: '20-3',
      groupId: 'g1-current-ohm-power',
      titleZh: '電功率與家用耗電計算',
      titleEn: 'Electric Power & Energy Cost',
      summaryZh: '連動計算 P = IV = I²R = V²/R，比較不同家用電器耗電與燒水加熱時間。',
      estimatedMinutes: 6,
      learnSectionId: 'ch20-c3-learn',
      practiceSectionId: 'ch20-c3-practice',
      flashcards: [
        {
          id: 'ch20-c3-fc1',
          termZh: '電功率三式',
          termEn: 'Electric Power Formulas',
          definition: '元件消耗或輸出的電功率：P = IV；若符合歐姆定律，亦可寫為 P = I²R = V²/R，單位為瓦特（W = J/s）。',
          example: '家用電器並聯接在相同 120 V 插座上時，電阻越小的電器功率 P = V²/R 反而越大！'
        },
        {
          id: 'ch20-c3-fc2',
          termZh: '度（千瓦小時）',
          termEn: 'Kilowatt-Hour (kWh)',
          definition: '電費計算常用的能量單位：1 kWh = 1000 W × 3600 s = 3.6 × 10⁶ J。',
          example: '600 W 的電熨斗連續使用 15 分鐘（0.25 小時）耗電 0.15 kWh。'
        }
      ],
      quizQuestions: [
        {
          id: 'ch20-c3-q1',
          question: '吹風機（額定 11 A）與吸塵器（額定 4.0 A）皆接在 120 V 家用插座上。吹風機消耗的功率是多少？',
          options: [
            { id: 'a', text: '480 W' },
            { id: 'b', text: '1320 W' },
            { id: 'c', text: '1800 W' },
            { id: 'd', text: '10.9 W' }
          ],
          correctId: 'b',
          explanation: 'P = IV = 11 A × 120 V = 1320 W（吸塵器則為 480 W）。'
        },
        {
          id: 'ch20-c3-q2',
          question: '將一顆單一電阻接在電池兩端，下列哪一種改變能讓電阻消耗的功率 P「維持不變」？',
          options: [
            { id: 'a', text: '電壓加倍且電流減半' },
            { id: 'b', text: '電壓加倍且電阻變為 4 倍' },
            { id: 'c', text: '電流加倍且電阻變為 1/4 倍' },
            { id: 'd', text: '以上三種皆可' }
          ],
          correctId: 'd',
          explanation: '(a) P = (2V)(I/2) = IV；(b) P = (2V)²/(4R) = V²/R；(c) P = (2I)²(R/4) = I²R，三者全都不變！'
        },
        {
          id: 'ch20-c3-q3',
          question: '台灣電費單上常見的「1 度電」（1 kWh）代表什麼物理量？換算成焦耳是多少？',
          options: [
            { id: 'a', text: '功率單位，1000 W' },
            { id: 'b', text: '能量單位，3.6 × 10⁶ J' },
            { id: 'c', text: '電流單位，3600 C' },
            { id: 'd', text: '電壓單位，1000 V' }
          ],
          correctId: 'b',
          explanation: '1 kWh = 1000 J/s × 3600 s = 3.6 × 10⁶ J，屬於能量單位。'
        }
      ],
      problems: [
        {
          id: 'ch20-c3-p1',
          label: '120 V 電熨斗電阻與耗電計算',
          question: '一台電熨斗的加熱元件電阻為 24 Ω，插在 120 V 插座上使用 15 分鐘。(a) 求功率 P。(b) 求消耗能量（J 與 kWh）。',
          solution: [
            '提示：先用 P = V²/R，再乘上時間。',
            '步驟 1：P = 120² / 24 = 14400 / 24 = 600 W = 0.60 kW。',
            '步驟 2：E = 600 × (15 × 60) = 5.4 × 10⁵ J；以度數計為 0.60 kW × 0.25 h = 0.15 kWh。'
          ]
        }
      ]
    },
    {
      slug: 'c4-alternating-current',
      badge: '20-4',
      groupId: 'g1-current-ohm-power',
      titleZh: '交流電、均方根值與平均功率',
      titleEn: 'Alternating Current & RMS Values',
      summaryZh: '繪製 V(t) = V₀ sin(2πft) 與瞬時功率 p(t)，理解 V_rms = V₀/√2 與平均功率 P = I_rms V_rms。',
      estimatedMinutes: 6,
      learnSectionId: 'ch20-c4-learn',
      practiceSectionId: 'ch20-c4-practice',
      flashcards: [
        {
          id: 'ch20-c4-fc1',
          termZh: '均方根值（RMS）',
          termEn: 'Root Mean Square (RMS)',
          definition: '對正弦交流電而言，V_rms = V₀ / √2，I_rms = I₀ / √2。日常稱呼的「120 V 插座」指的就是均方根電壓。',
          example: '均方根 120 V 的交流電，其峰值電壓高達 V₀ = 120√2 ≈ 170 V！'
        },
        {
          id: 'ch20-c4-fc2',
          termZh: '交流純電阻平均功率',
          termEn: 'Average AC Power',
          definition: 'P_avg = I_rms V_rms = I_rms² R = V_rms² / R，正好等於峰值功率 I₀V₀ 的一半。',
          example: '正弦波瞬時功率 p(t) 恆為非負值並以兩倍頻率脈動，平均值恰為波峰的一半。'
        }
      ],
      quizQuestions: [
        {
          id: 'ch20-c4-q1',
          question: '家用交流插座標示有效電壓為 120 V（RMS），它在正弦波波峰處的瞬時峰值電壓 V₀ 約為多少？',
          options: [
            { id: 'a', text: '85 V' },
            { id: 'b', text: '120 V' },
            { id: 'c', text: '170 V' },
            { id: 'd', text: '240 V' }
          ],
          correctId: 'c',
          explanation: 'V₀ = V_rms × √2 ≈ 120 × 1.414 ≈ 170 V。'
        },
        {
          id: 'ch20-c4-q2',
          question: '一顆 47 Ω 的電阻接在交流電源上消耗的平均功率為 2.0 W。請問該電阻中的「峰值」電流 I₀ 最接近多少？',
          options: [
            { id: 'a', text: '0.21 A' },
            { id: 'b', text: '0.29 A' },
            { id: 'c', text: '0.41 A' },
            { id: 'd', text: '0.15 A' }
          ],
          correctId: 'b',
          explanation: 'I_rms = √(P/R) = √(2.0/47) ≈ 0.206 A，峰值電流 I₀ = I_rms × √2 ≈ 0.29 A。'
        },
        {
          id: 'ch20-c4-q3',
          question: '純電阻交流電路的平均功率 P_avg 與瞬時峰值功率 P₀ = I₀V₀ 的比值為何？',
          options: [
            { id: 'a', text: '1 : 1' },
            { id: 'b', text: '1 : 2' },
            { id: 'c', text: '1 : √2' },
            { id: 'd', text: '0 : 1' }
          ],
          correctId: 'b',
          explanation: 'P_avg = I_rms V_rms = (I₀/√2)(V₀/√2) = ½ I₀V₀ = ½ P₀。'
        }
      ],
      problems: [
        {
          id: 'ch20-c4-p1',
          label: '交流電源峰值與均方根功率換算',
          question: '某交流發電機輸出 V(t) = (170 V) sin(120πt)，接上一個 20 Ω 電阻。求 (a) 頻率 f、(b) V_rms、(c) I_rms 與峰值電流 I₀，以及 (d) 平均消耗功率。',
          solution: [
            '提示：對照 V₀ sin(2πft)，再用 √2 換算。',
            '步驟 1：2πf = 120π ⇒ f = 60 Hz；V_rms = 170 / √2 ≈ 120 V。',
            '步驟 2：I_rms = 120 / 20 = 6.0 A，I₀ = 170 / 20 = 8.5 A。',
            '步驟 3：P_avg = 120 × 6.0 = 720 W。'
          ]
        }
      ]
    },
    {
      slug: 'c5-series-resistors',
      badge: '20-5',
      groupId: 'g2-resistor-networks-kirchhoff',
      titleZh: '串聯電路與分壓原理',
      titleEn: 'Series Wiring & Voltage Divider',
      summaryZh: '調整串聯電阻 R₁, R₂, R₃，驗證電流處處相等、等效電阻 R_S = ΣRᵢ 與分壓比例。',
      estimatedMinutes: 6,
      learnSectionId: 'ch20-c5-learn',
      practiceSectionId: 'ch20-c5-practice',
      flashcards: [
        {
          id: 'ch20-c5-fc1',
          termZh: '串聯電路特徵',
          termEn: 'Series Circuit Rules',
          definition: '串聯元件只有單一路徑：電流處處相等（I = I₁ = I₂）；等效電阻直接相加 R_S = R₁ + R₂ + …；總電壓按電阻比例分配。',
          example: '舊式串聯聖誕燈串只要燒斷一顆形成斷路，整串燈泡都會同時熄滅。'
        },
        {
          id: 'ch20-c5-fc2',
          termZh: '分壓定則',
          termEn: 'Voltage Divider Rule',
          definition: '串聯各電阻分得的電壓與其電阻值成正比：Vᵢ = [Rᵢ / R_S] × V，所有壓降之和必等於電源電壓。',
          example: '2 Ω 與 6 Ω 串聯接於 16 V，壓降分別為 4 V 與 12 V。'
        }
      ],
      quizQuestions: [
        {
          id: 'ch20-c5-q1',
          question: '兩個電阻 R₁ 與 R₂ 串聯接在總電壓 V 上，請問 R₁ 兩端分到的電壓 V₁ 為何？',
          options: [
            { id: 'a', text: 'V' },
            { id: 'b', text: '[R₁ / (R₁ + R₂)] V' },
            { id: 'c', text: '[R₂ / (R₁ + R₂)] V' },
            { id: 'd', text: '(R₁ / R₂) V' }
          ],
          correctId: 'b',
          explanation: '電流 I = V/(R₁+R₂)，故 V₁ = IR₁ = [R₁/(R₁+R₂)]V。'
        },
        {
          id: 'ch20-c5-q2',
          question: '將 2 Ω、4 Ω 與 6 Ω 三顆電阻串聯接於 12 V 電池，流經 6 Ω 電阻的電流是多少？',
          options: [
            { id: 'a', text: '1.0 A' },
            { id: 'b', text: '2.0 A' },
            { id: 'c', text: '6.0 A' },
            { id: 'd', text: '0.5 A' }
          ],
          correctId: 'a',
          explanation: 'R_S = 2 + 4 + 6 = 12 Ω，串聯處處電流皆等於 12 / 12 = 1.0 A。'
        },
        {
          id: 'ch20-c5-q3',
          question: '承上題（R₁=2 Ω、R₂=4 Ω、R₃=6 Ω 串聯，I=1.0 A），哪一顆電阻消耗的功率最大？',
          options: [
            { id: 'a', text: '2 Ω' },
            { id: 'b', text: '4 Ω' },
            { id: 'c', text: '6 Ω' },
            { id: 'd', text: '三顆消耗功率完全一樣' }
          ],
          correctId: 'c',
          explanation: '串聯電流相同，由 P = I²R 可知電阻越大消耗功率越大（6 W > 4 W > 2 W）。'
        }
      ],
      problems: [
        {
          id: 'ch20-c5-p1',
          label: '三電阻串聯壓降與總功率驗算',
          question: '將 10 Ω、20 Ω、30 Ω 三電阻串聯於 24 V 直流電源。求 (a) 等效電阻、(b) 電流、(c) 各電阻壓降與 (d) 總功率。',
          solution: [
            '步驟 1：R_S = 10 + 20 + 30 = 60 Ω，I = 24 / 60 = 0.40 A。',
            '步驟 2：壓降依序為 4.0 V、8.0 V、12.0 V（總和恰好 24 V）。',
            '步驟 3：P_total = 24 × 0.40 = 9.6 W。'
          ]
        }
      ]
    },
    {
      slug: 'c6-parallel-resistors',
      badge: '20-6',
      groupId: 'g2-resistor-networks-kirchhoff',
      titleZh: '並聯電路與分流原理',
      titleEn: 'Parallel Wiring & Current Divider',
      summaryZh: '自由開關並聯支路，觀察電壓處處相等、等效電阻 1/R_P = Σ(1/Rᵢ) 必小於最小支路與總電流上升。',
      estimatedMinutes: 6,
      learnSectionId: 'ch20-c6-learn',
      practiceSectionId: 'ch20-c6-practice',
      flashcards: [
        {
          id: 'ch20-c6-fc1',
          termZh: '並聯電路特徵',
          termEn: 'Parallel Circuit Rules',
          definition: '所有支路承受相同電壓 V；等效電阻倒數相加 1/R_P = 1/R₁ + 1/R₂ + …（結果必小於任一單獨支路）；總電流為各支路電流之和。',
          example: '家中所有電器採並聯接法，每多開一台電器總電流就增加，過度負載會觸發跳電！'
        },
        {
          id: 'ch20-c6-fc2',
          termZh: '分流定則',
          termEn: 'Current Divider Rule',
          definition: '並聯各支路承受相同電壓，因此電流與支路電阻成反比：I₁ / I₂ = R₂ / R₁。',
          example: '6 Ω 與 12 Ω 並聯接於 12 V 時，電流分別為 2.0 A 與 1.0 A。'
        }
      ],
      quizQuestions: [
        {
          id: 'ch20-c6-q1',
          question: '兩個電阻 R₁ 與 R₂ 並聯接於同一電源，流經兩者的電流之比 I₁ / I₂ 等於多少？',
          options: [
            { id: 'a', text: 'R₁ / R₂' },
            { id: 'b', text: 'R₂ / R₁' },
            { id: 'c', text: 'R₁ / (R₁ + R₂)' },
            { id: 'd', text: '1' }
          ],
          correctId: 'b',
          explanation: '並聯電壓相等（I₁R₁ = I₂R₂ = V），因此 I₁/I₂ = R₂/R₁（電阻越小的支路流過越多電流）。'
        },
        {
          id: 'ch20-c6-q2',
          question: '將 10 Ω 與 1000 Ω 兩顆電阻並聯，其等效電阻 R_P 的範圍落在哪裡？',
          options: [
            { id: 'a', text: '大於 1000 Ω' },
            { id: 'b', text: '介於 10 Ω 與 1000 Ω 之間' },
            { id: 'c', text: '必小於 10 Ω（約 9.9 Ω）' },
            { id: 'd', text: '等於 505 Ω' }
          ],
          correctId: 'c',
          explanation: '多開一條並聯通路只會讓總電流更容易通過，因此 R_P 必小於最小支路電阻。'
        },
        {
          id: 'ch20-c6-q3',
          question: '家中延長線同時並聯插上越多高功率電器，總電阻與從牆壁插座抽出的總電流會如何變化？',
          options: [
            { id: 'a', text: '總電阻變大、總電流變小' },
            { id: 'b', text: '總電阻變小、總電流變大（易過載跳電）' },
            { id: 'c', text: '兩者不變' },
            { id: 'd', text: '電壓降為零' }
          ],
          correctId: 'b',
          explanation: '每並聯一台電器就增加一條分流路徑，總等效電阻降低、總電流上升，超過斷路器上限就會跳電保護。'
        }
      ],
      problems: [
        {
          id: 'ch20-c6-p1',
          label: '兩支路並聯分流與功率計算',
          question: '6.0 Ω 與 12.0 Ω 兩電阻並聯接於 12 V 電源。求 (a) 等效電阻 R_P、(b) 各支路電流與總電流、(c) 兩電阻消耗功率。',
          solution: [
            '步驟 1：1/R_P = 1/6 + 1/12 = 3/12 ⇒ R_P = 4.0 Ω。',
            '步驟 2：I₁ = 12/6 = 2.0 A，I₂ = 12/12 = 1.0 A，I_total = 3.0 A（= 12/4.0）。',
            '步驟 3：P₁ = 24 W，P₂ = 12 W，總功率 36 W。'
          ]
        }
      ]
    },
    {
      slug: 'c7-series-parallel-combos',
      badge: '20-7',
      groupId: 'g2-resistor-networks-kirchhoff',
      titleZh: '串並聯混合電路逐步化簡',
      titleEn: 'Series-Parallel Combinations',
      summaryZh: '像剝洋蔥般分步化簡 R₁ + (R₂ ∥ R₃) 複合電路，再逐層回推各電阻電流與壓降。',
      estimatedMinutes: 7,
      learnSectionId: 'ch20-c7-learn',
      practiceSectionId: 'ch20-c7-practice',
      flashcards: [
        {
          id: 'ch20-c7-fc1',
          termZh: '逐步化簡法',
          termEn: 'Stepwise Reduction Strategy',
          definition: '先合併內部純並聯或純串聯群組算出等效總電阻 R_eq 與總電流 I_total，再逆向展開求出各支路電壓與電流。',
          example: 'R₁ 串聯 (R₂ ∥ R₃) 時，總壓降滿足 V = I_total R₁ + V₂₃。'
        },
        {
          id: 'ch20-c7-fc2',
          termZh: '等效替換原則',
          termEn: 'Equivalent Resistance Principle',
          definition: '合併後的等效電阻對外部電源抽取的總電流與總功率，與原本整個複雜網路完全相同。',
          example: '先求出 R₂₃ 並與 R₁ 相加為 R_eq，就能立即得知電源輸出總電流。'
        }
      ],
      quizQuestions: [
        {
          id: 'ch20-c7-q1',
          question: '三顆相同的電阻 R：先將兩顆並聯，再與第三顆串聯。整個組合的等效電阻是多少？',
          options: [
            { id: 'a', text: '3R' },
            { id: 'b', text: '1.5R' },
            { id: 'c', text: '0.67R' },
            { id: 'd', text: '0.33R' }
          ],
          correctId: 'b',
          explanation: '兩顆並聯得 R/2，再與第三顆串聯得 R + R/2 = 1.5R。'
        },
        {
          id: 'ch20-c7-q2',
          question: '在 R₁ 串聯 (R₂ ∥ R₃) 的電路中，如果原本正常導通的 R₃ 突然「斷路燒毀」，總等效電阻與 R₁ 的電流會如何變化？',
          options: [
            { id: 'a', text: '總電阻變小、R₁ 電流變大' },
            { id: 'b', text: '總電阻變大、R₁ 電流變小' },
            { id: 'c', text: '兩者完全不變' },
            { id: 'd', text: '總電流立刻降為零' }
          ],
          correctId: 'b',
          explanation: '少掉 R₃ 並聯支路使該區電阻從 R₂∥R₃ 上升為 R₂，總電阻變大導致總電流（也就是 R₁ 電流）下降。'
        },
        {
          id: 'ch20-c7-q3',
          question: '當 R₁ = 2 Ω 串聯 (R₂ = 4 Ω ∥ R₃ = 4 Ω) 並接於 12 V 電源時，流過 R₂ 的電流是多少？',
          options: [
            { id: 'a', text: '3.0 A' },
            { id: 'b', text: '1.5 A' },
            { id: 'c', text: '1.0 A' },
            { id: 'd', text: '2.0 A' }
          ],
          correctId: 'b',
          explanation: 'R₂₃ = 2 Ω ⇒ R_eq = 4 Ω ⇒ I_total = 3.0 A；兩等值並聯支路各分一半，故 I₂ = 1.5 A。'
        }
      ],
      problems: [
        {
          id: 'ch20-c7-p1',
          label: '混合網路逐層展開回推',
          question: '電源 24 V 接上 R₁ = 4 Ω 與 (R₂ = 6 Ω ∥ R₃ = 12 Ω) 的串聯組合。求 (a) 總電阻、(b) 總電流、(c) R₁ 壓降與並聯區電壓、(d) I₂ 與 I₃。',
          solution: [
            '步驟 1：R₂₃ = (6×12)/(6+12) = 4.0 Ω；R_eq = 4 + 4 = 8.0 Ω。',
            '步驟 2：I_total = 24 / 8.0 = 3.0 A。',
            '步驟 3：V₁ = 3.0×4 = 12 V；V₂₃ = 24 − 12 = 12 V。',
            '步驟 4：I₂ = 12/6 = 2.0 A，I₃ = 12/12 = 1.0 A（檢查 I₂+I₃ = 3.0 A）。'
          ]
        }
      ]
    },
    {
      slug: 'c8-internal-resistance-kirchhoff',
      badge: '20-8',
      groupId: 'g2-resistor-networks-kirchhoff',
      titleZh: '電池內電阻與克希荷夫定律',
      titleEn: "Internal Resistance & Kirchhoff's Rules",
      summaryZh: '模擬真實電池端電壓 V = ℰ − Ir，並即時求解雙迴路電路的節點與迴路方程式。',
      estimatedMinutes: 8,
      learnSectionId: 'ch20-c8-learn',
      practiceSectionId: 'ch20-c8-practice',
      flashcards: [
        {
          id: 'ch20-c8-fc1',
          termZh: '內電阻與端電壓',
          termEn: 'Internal Resistance & Terminal Voltage',
          definition: '真實電池含有內電阻 r。當有電流 I 流出時，實際端電壓 V = ℰ − Ir 會略低於開路電動勢 ℰ。',
          example: '啟動汽車瞬間啟動馬達抽出超大電流，內電阻壓降 Ir 變大導致車頭大燈短暫變暗。'
        },
        {
          id: 'ch20-c8-fc2',
          termZh: '克希荷夫雙定律',
          termEn: "Kirchhoff's Junction & Loop Rules",
          definition: '節點定則（電荷守恆）：流入節點電流總和＝流出總和；迴路定則（能量守恆）：任一封閉迴路壓升總和＝壓降總和。',
          example: '當電路含多個電池且無法用單純串並聯化簡時，克希荷夫定律仍能精準求解。'
        }
      ],
      quizQuestions: [
        {
          id: 'ch20-c8-q1',
          question: '一顆電動勢為 ℰ、內電阻為 r 的電池，外接多大的負載電阻 R 時，電池端電壓會恰好降為 ½ℰ？',
          options: [
            { id: 'a', text: 'R = 0.5r' },
            { id: 'b', text: 'R = r' },
            { id: 'c', text: 'R = 2r' },
            { id: 'd', text: 'R = 4r' }
          ],
          correctId: 'b',
          explanation: '當 R = r 時，內外電阻各分一半電動勢，故端電壓 V = IR = ½ℰ。'
        },
        {
          id: 'ch20-c8-q2',
          question: '克希荷夫「節點定則」與「迴路定則」在物理上分別源自哪兩條基本守恆定律？',
          options: [
            { id: 'a', text: '動量守恆與角動量守恆' },
            { id: 'b', text: '電荷守恆與能量守恆' },
            { id: 'c', text: '質量守恆與熱力學第二定律' },
            { id: 'd', text: '歐姆定律與庫侖定律' }
          ],
          correctId: 'b',
          explanation: '節點不累積電荷（電荷守恆）；繞迴路回到原點電位差為 0（能量守恆）。'
        },
        {
          id: 'ch20-c8-q3',
          question: '當使用克希荷夫定律求解某支路電流後，若算出的電流值為「負數」（例如 −0.5 A），這代表什麼意思？',
          options: [
            { id: 'a', text: '計算一定出錯了，必須重算' },
            { id: 'b', text: '實際電流方向與你當初假設的箭頭方向「相反」，大小仍為 0.5 A' },
            { id: 'c', text: '該支路處於斷路狀態' },
            { id: 'd', text: '電池已經報廢' }
          ],
          correctId: 'b',
          explanation: '負號只表示實際流向與最初假設方向相反，數值大小依然完全正確。'
        }
      ],
      problems: [
        {
          id: 'ch20-c8-p1',
          label: '雙電源對稱 T 型迴路求解',
          question: '左支路含 ℰ₁ = 12 V 與 R₁ = 4 Ω（電流 I₁ 向上流入節點），右支路含 ℰ₂ = 6 V 與 R₃ = 4 Ω（電流 I₃ 向上流入節點），中間公共支路含 R₂ = 6 Ω（電流 I₂ 向下流）。求節點電壓與 I₁, I₂, I₃。',
          solution: [
            '提示：設底部節點為 0 V，由節點定則 (V−12)/4 + V/6 + (V−6)/4 = 0。',
            '步驟 1：通分乘 12 得 3(V−12) + 2V + 3(V−6) = 0 ⇒ 8V = 54 ⇒ V = 6.75 V。',
            '步驟 2：I₁ = (12 − 6.75)/4 = 1.3125 A，I₃ = (6 − 6.75)/4 = −0.1875 A（負號代表實際向右電池充電！）。',
            '步驟 3：I₂ = 6.75/6 = 1.125 A（驗算 I₁ + I₃ = 1.3125 − 0.1875 = 1.125 A）。'
          ]
        }
      ]
    },
    {
      slug: 'c9-meters-capacitor-combos',
      badge: '20-9',
      groupId: 'g3-meters-rc-safety',
      titleZh: '電表量測原理與電容串並聯',
      titleEn: 'Meters & Capacitor Combinations',
      summaryZh: '比較安培計（串聯低阻）與伏特計（並聯高阻），並對照電容串並聯與電阻剛好相反的公式。',
      estimatedMinutes: 7,
      learnSectionId: 'ch20-c9-learn',
      practiceSectionId: 'ch20-c9-practice',
      flashcards: [
        {
          id: 'ch20-c9-fc1',
          termZh: '安培計與伏特計接法',
          termEn: 'Ammeter & Voltmeter Wiring',
          definition: '安培計量電流必須「串聯」且內阻極小；伏特計量電壓必須「並聯」且內阻極大，以免干擾原電路。',
          example: '理想安培計內阻為 0 Ω；理想伏特計內阻為無限大。'
        },
        {
          id: 'ch20-c9-fc2',
          termZh: '電容串並聯規則',
          termEn: 'Series & Parallel Capacitors',
          definition: '並聯等壓直接相加：C_P = C₁ + C₂ + …；串聯等電荷倒數相加：1/C_S = 1/C₁ + 1/C₂ + …（剛好與電阻相反！）。',
          example: '兩顆 6 μF 電容串聯只剩 3 μF，並聯則增為 12 μF。'
        }
      ],
      quizQuestions: [
        {
          id: 'ch20-c9-q1',
          question: '三顆完全相同的電容 C：先將其中兩顆串聯，再與第三顆並聯，整個組合的等效電容為何？',
          options: [
            { id: 'a', text: '1.5C（3C/2）' },
            { id: 'b', text: '0.67C（2C/3）' },
            { id: 'c', text: '3C' },
            { id: 'd', text: '0.5C' }
          ],
          correctId: 'a',
          explanation: '兩顆串聯得 C/2，再與第三顆並聯直接相加得 C + C/2 = 1.5C。'
        },
        {
          id: 'ch20-c9-q2',
          question: '為了精準量測某元件的「電流」與「電壓」而不影響原電路運作，安培計與伏特計各自應該怎麼接？',
          options: [
            { id: 'a', text: '安培計並聯、伏特計串聯' },
            { id: 'b', text: '安培計串聯（極低內阻）、伏特計並聯（極高內阻）' },
            { id: 'c', text: '兩者都並聯' },
            { id: 'd', text: '兩者都串聯' }
          ],
          correctId: 'b',
          explanation: '安培計須讓待測電流直接穿過（串聯低阻）；伏特計跨接兩端量電位差（並聯高阻避免分流）。'
        },
        {
          id: 'ch20-c9-q3',
          question: '兩顆不同電容值（C₁ = 2 μF、C₂ = 6 μF）的電容器「串聯」接到 12 V 電池上，哪一顆極板儲存的電荷 q 較大？',
          options: [
            { id: 'a', text: 'C₁ 較大' },
            { id: 'b', text: 'C₂ 較大' },
            { id: 'c', text: '兩顆電荷量完全相等（各 18 μC），但壓降不同' },
            { id: 'd', text: '皆為零' }
          ],
          correctId: 'c',
          explanation: '串聯電容透過靜電感應彼此傳遞相同電荷 q = C_S V = 1.5 μF × 12 V = 18 μC；壓降則為 V₁ = 9 V、V₂ = 3 V。'
        }
      ],
      problems: [
        {
          id: 'ch20-c9-p1',
          label: '電容串並聯能量一致性驗算',
          question: '將 C₁ = 4.0 μF 與 C₂ = 12.0 μF 串聯接到 20 V 電源。求 (a) 等效電容 C_S、(b) 電荷 q、(c) 各電容電壓 V₁, V₂ 與總能量。',
          solution: [
            '步驟 1：1/C_S = 1/4 + 1/12 = 4/12 ⇒ C_S = 3.0 μF。',
            '步驟 2：q = C_S V = 3.0 μF × 20 V = 60 μC（兩顆皆為 60 μC）。',
            '步驟 3：V₁ = 60/4 = 15 V，V₂ = 60/12 = 5 V（總和 20 V）；總能量 ½C_S V² = 0.60 mJ。'
          ]
        }
      ]
    },
    {
      slug: 'c10-rc-circuits-safety',
      badge: '20-10',
      groupId: 'g3-meters-rc-safety',
      titleZh: 'RC 充放電暫態與用電安全',
      titleEn: 'RC Circuits & Electrical Safety',
      summaryZh: '操作 R 與 C 觀察時間常數 τ = RC（63.2%／36.8%）指數曲線，並了解三孔接地與人體觸電門檻。',
      estimatedMinutes: 7,
      learnSectionId: 'ch20-c10-learn',
      practiceSectionId: 'ch20-c10-practice',
      flashcards: [
        {
          id: 'ch20-c10-fc1',
          termZh: 'RC 時間常數',
          termEn: 'RC Time Constant (τ = RC)',
          definition: '單位為秒（Ω·F = s）。充電經 1τ 達平衡電量 63.2%；放電經 1τ 剩餘原電量 36.8%。',
          example: '心律調節器與汽車間歇雨刷皆利用 τ = RC 控制脈衝間隔時間。'
        },
        {
          id: 'ch20-c10-fc2',
          termZh: '三孔接地與觸電電流',
          termEn: 'Grounding & Shock Thresholds',
          definition: '第三支接地腳將金屬外殼連至低阻銅棒入地保護人身。約 1 mA 有麻感、10–20 mA 肌肉痙攣無法放開、200 mA 可能引發致命心室顫動。',
          example: '一旦內部火線脫落碰到洗衣機外殼，電流會優先流向低阻接地線而非人體。'
        }
      ],
      quizQuestions: [
        {
          id: 'ch20-c10-q1',
          question: '一個未充電的 RC 串聯電路時間常數為 τ = 2.6 s。閉合開關開始充電後，需要經過多久電容器才能充到最終平衡電量的「一半」（50%）？',
          options: [
            { id: 'a', text: '1.3 s' },
            { id: 'b', text: '1.8 s（τ ln 2）' },
            { id: 'c', text: '2.6 s' },
            { id: 'd', text: '5.2 s' }
          ],
          correctId: 'b',
          explanation: '0.5 = 1 − e^(−t/τ) ⇒ e^(−t/τ) = 0.5 ⇒ t = τ ln 2 ≈ 2.6 × 0.693 ≈ 1.8 s。'
        },
        {
          id: 'ch20-c10-q2',
          question: '某 RC 電路原本含單一電阻 R 與單一電容 C，時間常數為 0.20 s。若改把「兩顆相同電容 C 並聯」後再與 R 串聯，新的時間常數是多少？',
          options: [
            { id: 'a', text: '0.10 s' },
            { id: 'b', text: '0.20 s' },
            { id: 'c', text: '0.40 s' },
            { id: 'd', text: '0.80 s' }
          ],
          correctId: 'c',
          explanation: '並聯使總電容加倍為 2C，因此新時間常數 τ′ = R(2C) = 2 × 0.20 = 0.40 s。'
        },
        {
          id: 'ch20-c10-q3',
          question: '在人體觸電意外中，大約多大的電流穿過心臟區域就可能引發致命的「心室顫動」？',
          options: [
            { id: 'a', text: '0.001 A（1 mA）' },
            { id: 'b', text: '0.01 A（10 mA）' },
            { id: 'c', text: '0.2 A（200 mA）' },
            { id: 'd', text: '100 A' }
          ],
          correctId: 'c',
          explanation: '約 1 mA 有輕微麻感、10–20 mA 可能肌肉痙攣難以鬆手、約 200 mA（0.2 A）即可能造成致命心室顫動。'
        }
      ],
      problems: [
        {
          id: 'ch20-c10-p1',
          label: '驗證歐姆×法拉的因次等於秒，並求充電時間',
          question: '(a) 證明 1 Ω·F = 1 s。(b) 若 RC = 5.00 s，原本空電的電容器需要多久才能累積到平衡電荷的 25.0%？',
          solution: [
            '步驟 1：Ω·F = (V/A)·(C/V) = C/A = C/(C/s) = s。',
            '步驟 2：q/q₀ = 0.250 = 1 − e^(−t/5.00) ⇒ e^(−t/5.00) = 0.750。',
            '步驟 3：t = −5.00 × ln(0.750) ≈ 5.00 × 0.288 = 1.44 s。'
          ]
        }
      ]
    }
  ],
  reviewSectionId: 'ch20-review',
  reviewQuizQuestions: [
    {
      id: 'ch20-rev-q1',
      question: '一條電阻為 R 的導線均勻拉長為原本的 2 倍（體積不變，故截面積減半），新電阻變為多少？',
      options: [
        { id: 'a', text: 'R' },
        { id: 'b', text: '2R' },
        { id: 'c', text: '4R' },
        { id: 'd', text: 'R/2' }
      ],
      correctId: 'c',
      explanation: 'L 加倍且 A 減半 ⇒ R′ = ρ(2L)/(A/2) = 4R。'
    },
    {
      id: 'ch20-rev-q2',
      question: '一台標示 120 V / 600 W 的電器，正常運作時的電流與電阻分別為何？',
      options: [
        { id: 'a', text: '5.0 A，24 Ω' },
        { id: 'b', text: '0.2 A，600 Ω' },
        { id: 'c', text: '5.0 A，12 Ω' },
        { id: 'd', text: '10 A，12 Ω' }
      ],
      correctId: 'a',
      explanation: 'I = P/V = 600/120 = 5.0 A；R = V/I = 120/5.0 = 24 Ω。'
    },
    {
      id: 'ch20-rev-q3',
      question: '正弦交流電 V(t) = V₀ sin(2πft) 的均方根電壓與峰值電壓關係為何？',
      options: [
        { id: 'a', text: 'V_rms = V₀ / 2' },
        { id: 'b', text: 'V_rms = V₀ / √2' },
        { id: 'c', text: 'V_rms = √2 V₀' },
        { id: 'd', text: 'V_rms = V₀' }
      ],
      correctId: 'b',
      explanation: '對正弦波形而言，V_rms = V₀/√2 ≈ 0.707 V₀。'
    },
    {
      id: 'ch20-rev-q4',
      question: '將三顆 6.0 Ω 的電阻「並聯」在一起，其總等效電阻為多少？',
      options: [
        { id: 'a', text: '18 Ω' },
        { id: 'b', text: '6.0 Ω' },
        { id: 'c', text: '3.0 Ω' },
        { id: 'd', text: '2.0 Ω' }
      ],
      correctId: 'd',
      explanation: '1/R_P = 3 × (1/6) = 1/2 ⇒ R_P = 2.0 Ω。'
    },
    {
      id: 'ch20-rev-q5',
      question: '在串聯電路中，電流、電壓與等效電阻的正確規律為何？',
      options: [
        { id: 'a', text: '電壓處處相等，電阻倒數相加' },
        { id: 'b', text: '電流處處相等，電阻直接相加' },
        { id: 'c', text: '電流與電壓皆處處相等' },
        { id: 'd', text: '總電阻必小於最小單顆電阻' }
      ],
      correctId: 'b',
      explanation: '串聯只有一條通道，故電流處處相等、等效電阻 R_S = ΣRᵢ。'
    },
    {
      id: 'ch20-rev-q6',
      question: '電池電動勢為 9.0 V、內電阻 1.0 Ω，接上 8.0 Ω 外電阻時，電池兩端量到的端電壓為何？',
      options: [
        { id: 'a', text: '9.0 V' },
        { id: 'b', text: '8.0 V' },
        { id: 'c', text: '7.0 V' },
        { id: 'd', text: '1.0 V' }
      ],
      correctId: 'b',
      explanation: 'I = 9.0 / (8.0 + 1.0) = 1.0 A；端電壓 V = ℰ − Ir = 9.0 − 1.0(1.0) = 8.0 V。'
    },
    {
      id: 'ch20-rev-q7',
      question: '若克希荷夫迴路中遇見三條支路交會於一點 A，流入 2.0 A 與 1.5 A，則從 A 流出的總電流必為何？',
      options: [
        { id: 'a', text: '0.5 A' },
        { id: 'b', text: '1.75 A' },
        { id: 'c', text: '3.5 A' },
        { id: 'd', text: '無法確定' }
      ],
      correctId: 'c',
      explanation: '依節點定則（電荷守恆），流出電流等於流入總和 2.0 + 1.5 = 3.5 A。'
    },
    {
      id: 'ch20-rev-q8',
      question: '將 6.0 μF 與 3.0 μF 兩顆電容「串聯」後的等效電容，與「並聯」後的等效電容分別為何？',
      options: [
        { id: 'a', text: '串聯 9.0 μF，並聯 2.0 μF' },
        { id: 'b', text: '串聯 2.0 μF，並聯 9.0 μF' },
        { id: 'c', text: '皆為 4.5 μF' },
        { id: 'd', text: '串聯 1.0 μF，並聯 9.0 μF' }
      ],
      correctId: 'b',
      explanation: '電容公式與電阻相反：串聯 (6×3)/(6+3) = 2.0 μF；並聯 6+3 = 9.0 μF。'
    },
    {
      id: 'ch20-rev-q9',
      question: '一個充滿電的電容透過電阻放電，經過 1 個時間常數 t = τ = RC 後，極板上仍剩下原本電量的多少比例？',
      options: [
        { id: 'a', text: '63.2%' },
        { id: 'b', text: '50.0%' },
        { id: 'c', text: '36.8%' },
        { id: 'd', text: '13.5%' }
      ],
      correctId: 'c',
      explanation: 'q = q₀ e^(−1) ≈ 0.368 q₀，即剩下 36.8%（已流失 63.2%）。'
    },
    {
      id: 'ch20-rev-q10',
      question: '家用三孔插座的「第三孔（接地線）」最主要的保護機制是什麼？',
      options: [
        { id: 'a', text: '把插座電壓從 110 V 升壓到 220 V' },
        { id: 'b', text: '當內部電線脫落觸及金屬外殼時，提供低電阻通道將電流導向大地避免流過人體' },
        { id: 'c', text: '減少電器待機耗電' },
        { id: 'd', text: '防止wifi訊號干擾' }
      ],
      correctId: 'b',
      explanation: '銅棒接地路徑電阻遠低於人體，故障電流會直接入地保護使用者安全。'
    }
  ]
}
