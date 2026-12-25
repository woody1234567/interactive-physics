import type { ChapterConceptMap } from './types'

export const CH12_CONCEPT_MAP: ChapterConceptMap = {
  chapterNumber: 12,
  chapterKey: 'ch12',
  partLabel: 'Part III · 流體與熱力學 (Fluids & Thermodynamics) · Chapter 12',
  titleZh: '溫度與熱',
  subtitleEn: 'Temperature and Heat',
  introStory:
    '太空梭重返大氣層時外殼劇烈升溫，為何幾公分厚的黑色陶瓷隔熱瓦就能保護內部？日常中橋樑伸縮縫、湖面結冰不凍死魚群、蒸氣嚴重燙傷，以及冷氣房起霧，全都源自「溫度、熱膨脹、比熱、相變潛熱與水氣平衡」這套彼此緊密相連的熱物理規律。',
  groups: [
    {
      id: 'g1-temp-scales',
      labelZh: '溫度計量與溫標系統',
      labelEn: 'Temperature Scales & Measurement',
      descriptionZh: '建立攝氏、華氏、克氏溫標換算與絕對零度概念，並了解各類測溫性質與熱顯像原理。',
      color: 'indigo'
    },
    {
      id: 'g2-thermal-expansion',
      labelZh: '熱膨脹與熱應力',
      labelEn: 'Thermal Expansion & Stress',
      descriptionZh: '探討線膨脹、孔洞放大、受限結構熱應力、容器液體溢流與水在 4 °C 的反常膨脹。',
      color: 'amber'
    },
    {
      id: 'g3-heat-phase-humidity',
      labelZh: '熱量、相變與濕度',
      labelEn: 'Heat, Phase Change & Humidity',
      descriptionZh: '區分熱與內能，演練比熱量熱法、相變潛熱加熱曲線、蒸氣壓沸點與相對濕度露點。',
      color: 'emerald'
    }
  ],
  concepts: [
    {
      slug: 'c1-temperature-scales',
      badge: '12-1',
      groupId: 'g1-temp-scales',
      titleZh: '溫標換算與絕對零度',
      titleEn: 'Temperature Scales & Absolute Zero',
      summaryZh: '同步比較 °C、°F 與 K 三種溫標，並外插定容氣體壓力曲線找出絕對零度 −273.15 °C。',
      estimatedMinutes: 6,
      learnSectionId: 'ch12-c1-learn',
      practiceSectionId: 'ch12-c1-practice',
      flashcards: [
        {
          id: 'c1-fc1',
          termZh: '克氏溫標',
          termEn: 'Kelvin Temperature Scale (K)',
          definition: 'SI 溫度的基本單位（不加度數符號），以絕對零度為 0 K：T = T_C + 273.15。每 1 K 溫差等於 1 C°。',
          example: '水的冰點為 273.15 K（0 °C），沸點為 373.15 K（100 °C）。'
        },
        {
          id: 'c1-fc2',
          termZh: '絕對零度',
          termEn: 'Absolute Zero (0 K)',
          definition: '低密度定容氣體壓力隨溫度直線外插歸零的極限溫度（−273.15 °C），負絕對壓力無物理意義。',
          example: '實際氣體在抵達 0 K 之前就會先冷卻液化甚至固化。'
        }
      ],
      quizQuestions: [
        {
          id: 'c1-q1',
          question: '人體正常體溫 37.0 °C，換算為華氏溫標（°F）約為多少？',
          options: [
            { id: 'a', text: '69.0 °F' },
            { id: 'b', text: '98.6 °F' },
            { id: 'c', text: '100.4 °F' },
            { id: 'd', text: '310.2 °F' }
          ],
          correctId: 'b',
          explanation: 'T_F = (9/5)T_C + 32 = (9/5)(37.0) + 32 = 66.6 + 32 = 98.6 °F。'
        },
        {
          id: 'c1-q2',
          question: '某實驗室氣體溫度上升了 ΔT = 20 C°。這相當於華氏與克氏溫標各上升多少？',
          options: [
            { id: 'a', text: '36 F° 與 20 K' },
            { id: 'b', text: '68 F° 與 293.15 K' },
            { id: 'c', text: '20 F° 與 20 K' },
            { id: 'd', text: '11.1 F° 與 20 K' }
          ],
          correctId: 'a',
          explanation: '溫差換算不加 32 或 273.15：1 C° = (9/5) F° = 1 K，因此 20 C° = 36 F° = 20 K。'
        },
        {
          id: 'c1-q3',
          question: '定容氣體溫度計將多種低密度氣體的 P–T 直線往低溫方向外插時，它們會共同交會於哪一點？',
          options: [
            { id: 'a', text: '0 °C, P = 0' },
            { id: 'b', text: '−100 °C, P = 0' },
            { id: 'c', text: '−273.15 °C, P = 0' },
            { id: 'd', text: '每種氣體交點皆不同' }
          ],
          correctId: 'c',
          explanation: '所有稀薄氣體在低溫外插時壓力皆會在 −273.15 °C（即 0 K）降為零，據此定義出絕對零度。'
        }
      ],
      problems: [
        {
          id: 'c1-p1',
          label: '例題 12-1｜自訂線性溫標換算（基礎）',
          question: '某外星探測器使用新溫標 °X，規定純水冰點為 20 °X、沸點為 170 °X。若地球室溫為 25 °C，在 °X 溫標上讀數為何？',
          solution: [
            '100 C° 對應 170 − 20 = 150 X°，因此每 1 C° = 1.5 X°。',
            'T_X = 20 + (25 / 100)(150) = 20 + 37.5 = 57.5 °X。'
          ]
        }
      ]
    },
    {
      slug: 'c2-thermometers-and-thermography',
      badge: '12-2',
      groupId: 'g1-temp-scales',
      titleZh: '溫度計與熱顯像原理',
      titleEn: 'Thermometers & Thermography',
      summaryZh: '認識膨脹、電阻、熱電偶電壓與紅外線輻射等測溫性質及適用量測範圍。',
      estimatedMinutes: 6,
      learnSectionId: 'ch12-c2-learn',
      practiceSectionId: 'ch12-c2-practice',
      flashcards: [
        {
          id: 'c2-fc1',
          termZh: '測溫性質',
          termEn: 'Thermometric Property',
          definition: '任何隨溫度規則且可重複變化的物理量，例如液體體積、氣體壓力、金屬電阻、熱電偶電壓或紅外線強度。',
          example: '耳溫槍偵測的是鼓膜發出的紅外線熱輻射，無需直接接觸也能快速讀數。'
        },
        {
          id: 'c2-fc2',
          termZh: '熱電偶',
          termEn: 'Thermocouple',
          definition: '由兩種不同金屬線連接成的迴路，當兩個接點存在溫差時會產生電壓，適合極寬廣的高低溫量測。',
          example: '銅－康銅熱電偶可在 −270 °C 至 2300 °C 之間工作，遠超一般水銀溫度計。'
        }
      ],
      quizQuestions: [
        {
          id: 'c2-q1',
          question: '若想精準量測煉鋼爐內部約 1500 °C 的高溫且需迅速反應，下列哪種溫度計最適合？',
          options: [
            { id: 'a', text: '普通家用酒精溫度計' },
            { id: 'b', text: '普通水銀體溫計' },
            { id: 'c', text: '熱電偶或紅外線熱顯像儀' },
            { id: 'd', text: '裝水玻璃管溫度計' }
          ],
          correctId: 'c',
          explanation: '酒精與水銀早就沸騰氣化；熱電偶與白金電阻或非接觸式紅外線輻射測溫都能穩定工作於上千度高溫。'
        },
        {
          id: 'c2-q2',
          question: '醫療與建築檢測常用的紅外線熱顯像（Thermography）是依據物體的哪一項性質繪製溫度分布？',
          options: [
            { id: 'a', text: '導電率變化' },
            { id: 'b', text: '表面發出的熱輻射強度與波段' },
            { id: 'c', text: '重量變化' },
            { id: 'd', text: '靜電吸引力' }
          ],
          correctId: 'b',
          explanation: '所有高於 0 K 的物體都會輻射紅外線，溫度越高輻射越強；熱像儀以偽彩色呈現不同溫度區域。'
        },
        {
          id: 'c2-q3',
          question: '製作液體玻璃溫度計時，如果液體與玻璃容器的體膨脹係數「完全相等」（β_liq = β_glass），會發生什麼情況？',
          options: [
            { id: 'a', text: '靈敏度變成兩倍' },
            { id: 'b', text: '升溫時液柱完全不會相對於刻度上升，溫度計失效' },
            { id: 'c', text: '液柱會倒退下降' },
            { id: 'd', text: '會變得適合量測絕對零度' }
          ],
          correctId: 'b',
          explanation: '玻璃容器膨脹的容積剛好把液體膨脹的體積全部吃掉，液面相對刻度不移動，因此必須選 β_liq 遠大於 β_glass。'
        }
      ],
      problems: [
        {
          id: 'c2-p1',
          label: '例題 12-2｜熱電偶電壓讀數（基礎）',
          question: '某銅－康銅熱電偶在參考接點置於 0 °C 冰水混合物時，靈敏度近似為 0.041 mV/C°。若測得電壓為 8.2 mV，待測端溫度約為何？',
          solution: [
            'ΔT = V / S = 8.2 mV / (0.041 mV/C°) = 200 C°。',
            '因參考接點為 0 °C，待測端溫度約為 200 °C。'
          ]
        }
      ]
    },
    {
      slug: 'c3-linear-thermal-expansion',
      badge: '12-3',
      groupId: 'g2-thermal-expansion',
      titleZh: '線膨脹、雙金屬片與孔洞放大',
      titleEn: 'Linear Thermal Expansion & Bimetallic Strip',
      summaryZh: '模擬雙金屬片受熱彎曲自動斷電，並驗證「加熱有洞金屬板時，孔洞會變大」的直覺陷阱。',
      estimatedMinutes: 7,
      learnSectionId: 'ch12-c3-learn',
      practiceSectionId: 'ch12-c3-practice',
      flashcards: [
        {
          id: 'c3-fc1',
          termZh: '線膨脹公式',
          termEn: 'Linear Thermal Expansion',
          definition: 'ΔL = α L₀ ΔT，其中 α 為線膨脹係數，單位為 (C°)⁻¹（與 K⁻¹ 相同）。',
          example: '鋁的 α (23×10⁻⁶) 約為鋼 (12×10⁻⁶) 的兩倍，相同溫差下膨脹更顯著。'
        },
        {
          id: 'c3-fc2',
          termZh: '孔洞膨脹',
          termEn: 'Expansion of Holes',
          definition: '均質固體中的空洞或圓環內徑受熱時，會如同周圍實心材料一樣「等比例變大」：Δd = α d₀ ΔT。',
          example: '用熱水沖卡緊的金屬瓶蓋，因為金屬蓋與瓶口孔徑都變大且膨脹率高於玻璃，便更容易轉開。'
        }
      ],
      quizQuestions: [
        {
          id: 'c3-q1',
          question: '一塊中央鑽有圓洞的均質鋼板在烤爐中均勻加熱後，中央圓洞的直徑會如何變化？',
          options: [
            { id: 'a', text: '變小（周圍金屬往內擠壓）' },
            { id: 'b', text: '變大（與整塊鋼板等比例放大）' },
            { id: 'c', text: '完全不變' },
            { id: 'd', text: '視圓洞原本大小而定' }
          ],
          correctId: 'b',
          explanation: '加熱膨脹就像把照片等比例放大，孔洞邊緣每個原子距離都增加，因此孔洞必隨外尺寸一起變大。'
        },
        {
          id: 'c3-q2',
          question: '將黃銅片（α = 19×10⁻⁶）與鋼片（α = 12×10⁻⁶）緊密貼合成雙金屬片。均勻加熱時，它會往哪一側彎曲？',
          options: [
            { id: 'a', text: '往黃銅側彎曲' },
            { id: 'b', text: '往鋼側彎曲（黃銅在外弧）' },
            { id: 'c', text: '保持完全筆直' },
            { id: 'd', text: '隨機彎曲' }
          ],
          correctId: 'b',
          explanation: '黃銅膨脹得比鋼更長，為了讓兩條黏合的金屬條容納不同長度，黃銅必須走在較長的外弧，使整體彎向鋼那一側。'
        },
        {
          id: 'c3-q3',
          question: '為什麼建築工程的鋼筋混凝土（Reinforced Concrete）可以長期歷經寒暑而不易龜裂？',
          options: [
            { id: 'a', text: '混凝土完全不會熱膨脹' },
            { id: 'b', text: '鋼與混凝土的線膨脹係數 α 幾乎完全相等（約 12×10⁻⁶ / C°）' },
            { id: 'c', text: '鋼筋在裡面會吸收所有熱量' },
            { id: 'd', text: '鋼筋會抵銷混凝土的膨脹' }
          ],
          correctId: 'b',
          explanation: '兩者 α 幾乎一致，溫度升降時會同步伸縮，不會在交界面產生破壞性的額外熱應力。'
        }
      ],
      problems: [
        {
          id: 'c3-p1',
          label: '例題 12-3｜金戒指受熱內徑變化（基礎）',
          question: '一枚黃金戒指（α = 14 × 10⁻⁶ / C°）在 27 °C 時內徑為 1.50 × 10⁻² m。戴上手指升溫至 49 °C 時，內徑增加了多少？',
          solution: [
            '溫差 ΔT = 49 − 27 = 22 C°。',
            '孔洞膨脹使用黃金的 α：Δd = α d₀ ΔT = (14 × 10⁻⁶)(1.50 × 10⁻²)(22) ≈ 4.6 × 10⁻⁶ m（4.6 μm）。'
          ]
        }
      ]
    },
    {
      slug: 'c4-thermal-stress',
      badge: '12-4',
      groupId: 'g2-thermal-expansion',
      titleZh: '熱應力與受限結構',
      titleEn: 'Thermal Stress & Constrained Structures',
      summaryZh: '切換自由膨脹、完全鎖死與拱起模式，量化 σ = YαΔT 與橋樑伸縮縫設計重要性。',
      estimatedMinutes: 7,
      learnSectionId: 'ch12-c4-learn',
      practiceSectionId: 'ch12-c4-practice',
      flashcards: [
        {
          id: 'c4-fc1',
          termZh: '熱應力',
          termEn: 'Thermal Stress',
          definition: '當物體被兩端剛性固定無法自由伸縮時，溫度變化在內部引發的應力：F / A = Y α ΔT，與原長 L₀ 無關。',
          example: '鋼樑只升溫 19 C° 若完全受限，壓應力就高達 4.6 × 10⁷ N/m²（約 450 大氣壓）。'
        },
        {
          id: 'c4-fc2',
          termZh: '伸縮縫',
          termEn: 'Expansion Joint',
          definition: '橋樑、鐵軌與高架道路刻意預留的縫隙，讓結構能自由伸縮而不會產生破壞性熱應力或拱起。',
          example: '人行道若完全頂死，炎夏極小的伸長 ΔL 就可能造成數公分的嚴重隆起拱高。'
        }
      ],
      quizQuestions: [
        {
          id: 'c4-q1',
          question: '兩根同材質的鋼樑，長度分別為 5 m 與 10 m，兩端都被剛性牆面死死抵住。若同時升溫 20 C°，哪一根的熱應力較大？',
          options: [
            { id: 'a', text: '10 m 鋼樑熱應力為 2 倍' },
            { id: 'b', text: '5 m 鋼樑熱應力為 2 倍' },
            { id: 'c', text: '兩根鋼樑的熱應力完全相等' },
            { id: 'd', text: '視截面積決定' }
          ],
          correctId: 'c',
          explanation: '熱應力 σ = F / A = Y(ΔL/L₀) = YαΔT，公式中 L₀ 互相抵消，只與楊氏模數 Y、膨脹係數 α 與溫差 ΔT 有關。'
        },
        {
          id: 'c4-q2',
          question: '一根兩端被固定焊死在鋼架上的金屬棒，在嚴寒冬天氣溫大幅下降時，棒內會承受哪一種應力？',
          options: [
            { id: 'a', text: '拉應力（Tensile stress）' },
            { id: 'b', text: '壓應力（Compressive stress）' },
            { id: 'c', text: '沒有任何應力' },
            { id: 'd', text: '剪應力' }
          ],
          correctId: 'a',
          explanation: '降溫時金屬棒想縮短，但兩端被拉住不准縮小，因此內部處於被拉扯的拉應力狀態。'
        },
        {
          id: 'c4-q3',
          question: '兩塊各長 3.0 m 的混凝土人行道板緊貼無縫，炎夏僅伸長了 ΔL = 0.00047 m（不到 0.5 mm），卻往上拱起形成三角形。這告訴我們什麼？',
          options: [
            { id: 'a', text: '拱高也只有 0.5 mm 不會絆倒人' },
            { id: 'b', text: '幾何放大效應讓拱高 y = √((L₀+ΔL)² − L₀²) 高達約 5.3 cm，足以絆倒行人' },
            { id: 'c', text: '混凝土在夏天會融化' },
            { id: 'd', text: '只需把板子做更薄即可' }
          ],
          correctId: 'b',
          explanation: '微小的 ΔL 透過畢氏定理 √(2L₀ΔL + ΔL²) 放大為數公分的垂直拱起 y ≈ 0.053 m，因此必須留伸縮縫。'
        }
      ],
      problems: [
        {
          id: 'c4-p1',
          label: '例題 12-4｜受限鋼樑熱應力計算（進階）',
          question: '一根鋼樑（Y = 2.0 × 10¹¹ N/m²，α = 12 × 10⁻⁶ / C°）在 23 °C 時剛剛好頂住兩端剛性柱。若氣溫升至 42 °C，求鋼樑內部的壓應力大小。',
          solution: [
            'ΔT = 42 − 23 = 19 C°。',
            '熱應力 F / A = Y α ΔT = (2.0 × 10¹¹)(12 × 10⁻⁶)(19) ≈ 4.6 × 10⁷ N/m²。'
          ]
        }
      ]
    },
    {
      slug: 'c5-volume-expansion-and-water',
      badge: '12-5',
      groupId: 'g2-thermal-expansion',
      titleZh: '體膨脹、容器溢流與水的反常膨脹',
      titleEn: 'Volume Expansion & Anomalous Water',
      summaryZh: '計算液體與容器體膨脹差造成的溢流，並探索 4 °C 水密度峰值如何守護湖底生態。',
      estimatedMinutes: 7,
      learnSectionId: 'ch12-c5-learn',
      practiceSectionId: 'ch12-c5-practice',
      flashcards: [
        {
          id: 'c5-fc1',
          termZh: '體膨脹公式',
          termEn: 'Volume Thermal Expansion',
          definition: 'ΔV = β V₀ ΔT；對於各向同性的固體，體膨脹係數近似為線膨脹的三倍：β ≈ 3α。',
          example: '液體的 β 通常遠大於固體容器，所以水箱受熱時必須預留溢流壺空間。'
        },
        {
          id: 'c5-fc2',
          termZh: '水的反常膨脹',
          termEn: 'Anomalous Expansion of Water',
          definition: '水在 0 °C 至 4 °C 之間受熱反而收縮，在 4 °C 達到最大密度（999.973 kg/m³）；結冰時體積再膨脹約 8.3%。',
          example: '冬天湖面先結冰且冰浮在上方，湖底仍維持約 4 °C 液態水讓魚群存活。'
        }
      ],
      quizQuestions: [
        {
          id: 'c5-q1',
          question: '將裝滿冷卻液的銅製汽車水箱大幅加熱，溢出的液體體積 ΔV_overflow 應如何計算？',
          options: [
            { id: 'a', text: '只看冷卻液膨脹體積 ΔV_liq' },
            { id: 'b', text: '(β_liq − β_copper) V₀ ΔT（液體膨脹減去容器空腔膨脹）' },
            { id: 'c', text: '(β_liq + β_copper) V₀ ΔT' },
            { id: 'd', text: '只要銅水箱夠硬就不會溢出' }
          ],
          correctId: 'b',
          explanation: '銅水箱空腔自己也會膨脹，因此實際溢出體積等於液體增加量扣掉容器容積增加量。'
        },
        {
          id: 'c5-q2',
          question: '液態純水在下列哪個溫度時具有「最大」的質量密度？',
          options: [
            { id: 'a', text: '0 °C（剛要結冰時）' },
            { id: 'b', text: '4 °C' },
            { id: 'c', text: '20 °C' },
            { id: 'd', text: '100 °C' }
          ],
          correctId: 'b',
          explanation: '由於氫鍵結構效應，水在 0 °C → 4 °C 升溫反而收縮變密，於 4 °C 達到最大密度。'
        },
        {
          id: 'c5-q3',
          question: '為什麼寒冬裡沒排空水的屋外金屬水管容易爆裂？',
          options: [
            { id: 'a', text: '水在 0 °C 結冰時體積膨脹約 8.3%，產生極大撐力' },
            { id: 'b', text: '金屬管在低溫會自動溶化' },
            { id: 'c', text: '冰塊比水更重壓垮水管' },
            { id: 'd', text: '水管內空氣變熱爆炸' }
          ],
          correctId: 'a',
          explanation: '水凝固成冰時體積大幅膨脹 8.3%，加上金屬管本身遇冷收縮，內壓驟升導致破裂。'
        }
      ],
      problems: [
        {
          id: 'c5-p1',
          label: '例題 12-5｜汽車水箱溢流量（基礎）',
          question: '一個剛剛好裝滿 15.0 qt 冷卻液（β = 4.10 × 10⁻⁴ / C°）的銅製水箱（β = 51 × 10⁻⁶ / C°），由 6.0 °C 加熱至 92.0 °C。求約有多少冷卻液溢出至副水箱？',
          solution: [
            '溫差 ΔT = 92.0 − 6.0 = 86.0 C°。',
            'ΔV_overflow = (4.10 × 10⁻⁴ − 0.51 × 10⁻⁴)(15.0)(86.0) ≈ 0.46 qt。'
          ]
        }
      ]
    },
    {
      slug: 'c6-specific-heat-and-calorimetry',
      badge: '12-6',
      groupId: 'g3-heat-phase-humidity',
      titleZh: '熱、內能、比熱與量熱法',
      titleEn: 'Heat, Specific Heat & Calorimetry',
      summaryZh: '釐清「熱」是傳遞中的能量，透過絕熱量熱混合器驗證 Q_gained = Q_lost 與電費換算。',
      estimatedMinutes: 7,
      learnSectionId: 'ch12-c6-learn',
      practiceSectionId: 'ch12-c6-practice',
      flashcards: [
        {
          id: 'c6-fc1',
          termZh: '比熱容量',
          termEn: 'Specific Heat Capacity (c)',
          definition: '使 1 kg 物質溫度升高 1 C°（或 1 K）所需的熱量：Q = c m ΔT，單位為 J/(kg·C°)。',
          example: '水的比熱高達 4186 J/(kg·C°)，遠高於鋁 (900) 與銅 (387)，是絕佳的儲熱調節劑。'
        },
        {
          id: 'c6-fc2',
          termZh: '熱 vs. 內能',
          termEn: 'Heat vs. Internal Energy',
          definition: '「內能」是物體微觀分子動能與位能的總和；「熱（Q）」僅指因溫差而在系統間傳遞的能量，不能說物體「含有熱」。',
          example: '1 kcal = 4186 J（等同 1 營養大卡 Calorie），1 kWh = 3.60 × 10⁶ J。'
        }
      ],
      quizQuestions: [
        {
          id: 'c6-q1',
          question: '關於「熱（Heat）」與「內能（Internal Energy）」的物理描述，下列哪一句最嚴謹正確？',
          options: [
            { id: 'a', text: '一杯熱水含有很多熱量' },
            { id: 'b', text: '熱是因溫度差在系統之間「傳遞中的能量」，物體本身擁有的是內能' },
            { id: 'c', text: '溫度越高的物體內能一定越大，與質量無關' },
            { id: 'd', text: '熱量只能用卡路里表示，不能用焦耳' }
          ],
          correctId: 'b',
          explanation: '熱不是物體內儲存的實體，而是能量流動的過程；物體本身擁有的是內能。'
        },
        {
          id: 'c6-q2',
          question: '等質量的純水（c = 4186）與銅塊（c = 387）同時吸收完全相同的熱量，何者溫度上升得多？',
          options: [
            { id: 'a', text: '純水上升約 11 倍' },
            { id: 'b', text: '銅塊上升約 11 倍' },
            { id: 'c', text: '兩者上升一樣多' },
            { id: 'd', text: '銅塊不會升溫' }
          ],
          correctId: 'b',
          explanation: 'ΔT = Q / (cm)，同 Q 與 m 時 ΔT 與比熱 c 成反比；4186 / 387 ≈ 10.8，銅塊升溫約為水的 11 倍。'
        },
        {
          id: 'c6-q3',
          question: '絕熱量熱器中放入一杯 20 °C 的水與等質量的 80 °C 熱水（忽略杯子吸熱），最終熱平衡溫度為何？',
          options: [
            { id: 'a', text: '30 °C' },
            { id: 'b', text: '50 °C' },
            { id: 'c', text: '60 °C' },
            { id: 'd', text: '100 °C' }
          ],
          correctId: 'b',
          explanation: '質量與比熱皆相等，由 Q_gained = Q_lost 得 T_f = (20 + 80) / 2 = 50 °C。'
        }
      ],
      problems: [
        {
          id: 'c6-p1',
          label: '例題 12-6｜量熱法測未知金屬比熱（進階）',
          question: '質量 0.15 kg 的鋁杯（c = 900 J/(kg·C°)）裝有 0.20 kg 的水（c = 4186），初溫皆為 18.0 °C。投入 0.040 kg、初溫 97.0 °C 的未知金屬塊，絕熱平衡後溫度為 22.0 °C。求未知金屬的比熱 c_x。',
          solution: [
            '鋁杯與水吸熱：Q_gained = (0.15×900 + 0.20×4186)(22.0 − 18.0) = (135 + 837.2)(4.0) = 3889 J。',
            '金屬塊放熱：Q_lost = (0.040)(c_x)(97.0 − 22.0) = 3.0 c_x。',
            '令 Q_lost = Q_gained ⇒ c_x = 3889 / 3.0 ≈ 1.30 × 10³ J/(kg·C°)。'
          ]
        }
      ]
    },
    {
      slug: 'c7-latent-heat-and-phase-change',
      badge: '12-7',
      groupId: 'g3-heat-phase-humidity',
      titleZh: '相變、潛熱與加熱曲線',
      titleEn: 'Phase Change, Latent Heat & Heating Curve',
      summaryZh: '拖曳加熱曲線 Q 觀察冰→水→蒸氣的五個階段，理解恆溫相變與巨大汽化潛熱 L_v。',
      estimatedMinutes: 8,
      learnSectionId: 'ch12-c7-learn',
      practiceSectionId: 'ch12-c7-practice',
      flashcards: [
        {
          id: 'c7-fc1',
          termZh: '潛熱',
          termEn: 'Latent Heat (L)',
          definition: '單位質量物質在恆溫下改變相態所需吸收或釋放的熱量：Q = mL。水的 L_f = 3.35×10⁵ J/kg，L_v = 2.26×10⁶ J/kg。',
          example: '將 1 kg 的 100 °C 沸水完全汽化所需的熱量，比把同一公斤水從 0 °C 煮到 100 °C 還要多出 5.4 倍！'
        },
        {
          id: 'c7-fc2',
          termZh: '恆溫相變平台',
          termEn: 'Isothermal Phase Plateau',
          definition: '熔化或沸騰期間，輸入的熱量全部用來打破分子間束縛能，因此溫度保持不變直到相變完全結束。',
          example: '煮義大利麵時水一沸騰，轉小火微滾溫度依然是 100 °C，開大火只是浪費瓦斯加速蒸發。'
        }
      ],
      quizQuestions: [
        {
          id: 'c7-q1',
          question: '為什麼同樣接觸 100 °C 的「水蒸氣」造成的燙傷，往往比 100 °C 的「沸水」嚴重得多？',
          options: [
            { id: 'a', text: '水蒸氣溫度其實是 200 °C' },
            { id: 'b', text: '水蒸氣在皮膚表面凝結成 100 °C 水時，會額外釋放龐大的汽化潛熱 L_v（2.26×10⁶ J/kg）' },
            { id: 'c', text: '沸水不含熱量' },
            { id: 'd', text: '水蒸氣質量比較重' }
          ],
          correctId: 'b',
          explanation: '除了從 100 °C 降到體溫的顯熱外，水蒸氣凝結那一瞬間就會釋放出巨大的汽化潛熱。'
        },
        {
          id: 'c7-q2',
          question: '煮湯時鍋內的水已經大滾（100 °C），如果把瓦斯爐從大火轉成維持微微沸騰的小火，水溫會如何變化？',
          options: [
            { id: 'a', text: '迅速降到 80 °C 煮不熟' },
            { id: 'b', text: '仍維持在 100 °C，只是蒸發速度變慢、更省能源' },
            { id: 'c', text: '會升到 110 °C' },
            { id: 'd', text: '立刻停止沸騰' }
          ],
          correctId: 'b',
          explanation: '常壓下沸騰期間水溫恆鎖在 100 °C；多餘火力只會加快把水變成蒸氣而已。'
        },
        {
          id: 'c7-q3',
          question: '把一塊 0 °C 的冰丟入室溫檸檬水中，最後平衡時杯裡「仍然看得到漂浮殘冰」。此時整杯飲料的溫度必定為何？',
          options: [
            { id: 'a', text: '低於 0 °C' },
            { id: 'b', text: '剛好 0 °C' },
            { id: 'c', text: '約 4 °C' },
            { id: 'd', text: '無法判斷' }
          ],
          correctId: 'b',
          explanation: '在常壓平衡條件下，冰水共存混合物的溫度必定是 0 °C。'
        }
      ],
      problems: [
        {
          id: 'c7-p1',
          label: '例題 12-7｜檸檬水融冰量計算（基礎）',
          question: '一杯 0.32 kg、27 °C 的檸檬水（比熱同純水 4186 J/(kg·C°)）中加入足夠的 0 °C 冰塊，最後達 0 °C 冰水共存平衡（L_f = 3.35 × 10⁵ J/kg）。求有多少公斤的冰被融化？',
          solution: [
            '檸檬水降到 0 °C 釋放熱量 Q = cmΔT = (4186)(0.32)(27) ≈ 3.62 × 10⁴ J。',
            '融化冰質量 m_ice = Q / L_f = 3.62 × 10⁴ / (3.35 × 10⁵) ≈ 0.11 kg。'
          ]
        }
      ]
    },
    {
      slug: 'c8-phase-equilibrium',
      badge: '12-8',
      groupId: 'g3-heat-phase-humidity',
      titleZh: '相平衡、蒸氣壓與沸點變化',
      titleEn: 'Phase Equilibrium & Boiling Point',
      summaryZh: '拖曳外部氣壓探索高山低沸點與壓力鍋，並對照一般物質與水的熔化曲線斜率差異。',
      estimatedMinutes: 7,
      learnSectionId: 'ch12-c8-learn',
      practiceSectionId: 'ch12-c8-practice',
      flashcards: [
        {
          id: 'c8-fc1',
          termZh: '平衡蒸氣壓',
          termEn: 'Equilibrium Vapor Pressure',
          definition: '密閉容器內液體蒸發與蒸氣凝結速率相等時的蒸氣壓力，只取決於溫度，與上方空間體積無關。',
          example: '溫度越高，能逃離液面的高動能分子越多，平衡蒸氣壓就越高。'
        },
        {
          id: 'c8-fc2',
          termZh: '沸騰條件',
          termEn: 'Boiling Condition',
          definition: '當液體的平衡蒸氣壓 P_eq(T) 等於外界氣壓 P_ext 時，液體內部就會形成氣泡並劇烈沸騰。',
          example: '高山氣壓僅約 0.53×10⁵ Pa，水在約 83 °C 就沸騰；壓力鍋加壓則讓沸點超過 100 °C。'
        }
      ],
      quizQuestions: [
        {
          id: 'c8-q1',
          question: '為什麼在海拔極高的山上煮水，水不用加熱到 100 °C 就開始滾了？',
          options: [
            { id: 'a', text: '高山上的重力比較小' },
            { id: 'b', text: '高山氣壓低，較低溫度下水的平衡蒸氣壓就足以等於外界氣壓' },
            { id: 'c', text: '高山上的水密度比較低' },
            { id: 'd', text: '火爐在高山比較燙' }
          ],
          correctId: 'b',
          explanation: '沸騰條件是 P_vapor(T) = P_external。外壓下降時，不需那麼高溫就能滿足沸騰條件。'
        },
        {
          id: 'c8-q2',
          question: '將裝有 90 °C 熱水的玻璃燒瓶塞緊（液面上方充滿水蒸氣），若在倒置的瓶底淋上冷水，會看到什麼奇觀？',
          options: [
            { id: 'a', text: '水瞬間結成冰塊' },
            { id: 'b', text: '瓶內水蒸氣凝結降壓，使熱水在低於 100 °C 時「重新沸騰」' },
            { id: 'c', text: '什麼事也不會發生' },
            { id: 'd', text: '瓶塞會立刻向上彈出' }
          ],
          correctId: 'b',
          explanation: '冷水讓瓶內蒸氣快速凝結，內部氣壓大幅低於 90 °C 水的平衡蒸氣壓，因此立刻再次沸騰。'
        },
        {
          id: 'c8-q3',
          question: '相圖中「水的熔化曲線」斜率方向與大多數物質相反（向左上傾斜），代表增加壓力會使水的熔點如何變化？',
          options: [
            { id: 'a', text: '升高' },
            { id: 'b', text: '降低（因水結冰膨脹，加壓有利於維持體積較小的液態）' },
            { id: 'c', text: '完全不變' },
            { id: 'd', text: '變成三相點' }
          ],
          correctId: 'b',
          explanation: '液態水密度大於冰，施加高壓會促使冰融化回體積較小的液態，因此冰的熔點隨壓力上升而下降。'
        }
      ],
      problems: [
        {
          id: 'c8-p1',
          label: '例題 12-8｜高山沸騰溫度與烹煮（推理）',
          question: '某高原氣壓約為 5.3 × 10⁴ Pa（約海平面一半），已知水在此氣壓下的沸點僅約 83 °C。為何高山上煮馬鈴薯或泡麵常煮不熟？應如何解決？',
          solution: [
            '敞開鍋中沸騰的水溫被鎖死在 83 °C，化學熟化反應速率明顯低於 100 °C。',
            '改用「壓力鍋」密封以提高液面上方氣壓，即可把沸點拉高至 100 °C 以上，大幅縮短烹調時間。'
          ]
        }
      ]
    },
    {
      slug: 'c9-humidity-and-dew-point',
      badge: '12-9',
      groupId: 'g3-heat-phase-humidity',
      titleZh: '相對濕度、露點與除濕原理',
      titleEn: 'Relative Humidity & Dew Point',
      summaryZh: '調整氣溫與水氣分壓雙滑桿，即時定位相對濕度 %RH、露點位置與起霧凝結門檻。',
      estimatedMinutes: 7,
      learnSectionId: 'ch12-c9-learn',
      practiceSectionId: 'ch12-c9-practice',
      flashcards: [
        {
          id: 'c9-fc1',
          termZh: '相對濕度',
          termEn: 'Relative Humidity (%RH)',
          definition: '空氣中實際水氣分壓 P_v 與該溫度下飽和蒸氣壓 P_eq(T) 的百分比：%RH = (P_v / P_eq(T)) × 100%。',
          example: '水氣含量完全不變時，夜間氣溫下降會使分母 P_eq 變小，導致相對濕度大幅升高。'
        },
        {
          id: 'c9-fc2',
          termZh: '露點',
          termEn: 'Dew Point',
          definition: '維持水氣分壓 P_v 不變時，冷卻至空氣達 100% 飽和開始凝結成露／霧的臨界溫度。',
          example: '冰飲罐外表冒水珠，就是因為罐旁空氣被降溫到了露點以下。'
        }
      ],
      quizQuestions: [
        {
          id: 'c9-q1',
          question: '某日空氣水氣分壓固定為 P_v = 2.0 × 10³ Pa。下午 32 °C（飽和壓 4.8 × 10³ Pa）降溫到夜晚 21 °C（飽和壓 2.5 × 10³ Pa），相對濕度如何變化？',
          options: [
            { id: 'a', text: '維持不變' },
            { id: 'b', text: '從約 42% 飆升到約 80%' },
            { id: 'c', text: '從約 80% 下降到約 42%' },
            { id: 'd', text: '降為 0%' }
          ],
          correctId: 'b',
          explanation: '32 °C 時 2.0/4.8 ≈ 42%；21 °C 時 2.0/2.5 = 80%。冷空氣容納水氣能力下降使相對濕度倍增。'
        },
        {
          id: 'c9-q2',
          question: '冬天從寒冷室外走進溫暖潮濕的室內時，眼鏡鏡片瞬間起霧的原因為何？',
          options: [
            { id: 'a', text: '眼鏡本身在漏水' },
            { id: 'b', text: '貼近冰冷鏡片的空氣降到「露點」以下，多餘水氣凝結成微水滴' },
            { id: 'c', text: '室內相對濕度是 0%' },
            { id: 'd', text: '鏡片膨脹折射改變' }
          ],
          correctId: 'b',
          explanation: '鏡片溫度低於室內空氣的露點，局部水氣達到飽和以上而在鏡片表面凝結起霧。'
        },
        {
          id: 'c9-q3',
          question: '家用除濕機運作時，先讓潮濕空氣流過冰冷線圈，再流過溫暖散熱排。前段冰冷線圈的主要物理作用為何？',
          options: [
            { id: 'a', text: '加速水分蒸發' },
            { id: 'b', text: '把空氣降溫至露點以下，強制水氣凝結滴進水箱' },
            { id: 'c', text: '提高空氣的飽和蒸氣壓' },
            { id: 'd', text: '製造真空' }
          ],
          correctId: 'b',
          explanation: '冷卻至露點以下讓多餘水氣凝結排出，降低空氣中的實際水氣分壓 P_v，達到除濕效果。'
        }
      ],
      problems: [
        {
          id: 'c9-p1',
          label: '例題 12-9｜相對濕度與露點判讀（基礎）',
          question: '室溫 25 °C 時水的飽和蒸氣壓約為 3.17 × 10³ Pa，此時測得室內相對濕度為 65%。求 (a) 室內實際水氣分壓 P_v，(b) 若氣溫驟降至 10 °C（飽和壓約 1.23 × 10³ Pa），會不會起霧凝結？',
          solution: [
            '(a) P_v = 0.65 × 3170 ≈ 2.06 × 10³ Pa。',
            '(b) 10 °C 時飽和壓只有 1.23 × 10³ Pa，遠低於 2.06 × 10³ Pa，因此絕對會飽和並凝結起霧／結露。'
          ]
        }
      ]
    }
  ],
  reviewSectionId: 'ch12-review',
  reviewQuizQuestions: [
    {
      id: 'rev-q1',
      question: '下列哪個溫度數值「最冷」？',
      options: [
        { id: 'a', text: '0 °C' },
        { id: 'b', text: '0 °F' },
        { id: 'c', text: '260 K' },
        { id: 'd', text: '−10 °C' }
      ],
      correctId: 'b',
      explanation: '0 °F ≈ −17.8 °C，260 K ≈ −13.15 °C，因此 0 °F 最冷。'
    },
    {
      id: 'rev-q2',
      question: '溫差 ΔT = 15 C° 等價於下列何者？',
      options: [
        { id: 'a', text: '15 K 與 27 F°' },
        { id: 'b', text: '288.15 K 與 59 F°' },
        { id: 'c', text: '15 K 與 8.3 F°' },
        { id: 'd', text: '15 K 與 15 F°' }
      ],
      correctId: 'a',
      explanation: '溫差換算不加常數偏移：ΔT(K) = ΔT(C°) = 15 K；ΔT(F°) = (9/5)(15) = 27 F°。'
    },
    {
      id: 'rev-q3',
      question: '一個銅製圓環被均勻加熱後，它的外直徑與內孔直徑會如何變化？',
      options: [
        { id: 'a', text: '外大內小' },
        { id: 'b', text: '兩者都等比例變大' },
        { id: 'c', text: '外不變內變大' },
        { id: 'd', text: '兩者都變小' }
      ],
      correctId: 'b',
      explanation: '均質材料受熱就像等比例放大影像，內孔與外徑都會照 Δd = αd₀ΔT 放大。'
    },
    {
      id: 'rev-q4',
      question: '某鋼樑兩端死死固定，升溫 30 C° 產生壓應力 σ。若只改變鋼樑原長度為原來的 2 倍，相同條件下熱應力會變為多少？',
      options: [
        { id: 'a', text: '2σ' },
        { id: 'b', text: 'σ / 2' },
        { id: 'c', text: 'σ（完全不變）' },
        { id: 'd', text: '4σ' }
      ],
      correctId: 'c',
      explanation: '熱應力 σ = YαΔT 與原長 L₀ 無關。'
    },
    {
      id: 'rev-q5',
      question: '冬天深湖表面已經結冰，但湖底的魚群依然能安然度過寒冬，最關鍵的物理特性為何？',
      options: [
        { id: 'a', text: '水在 4 °C 時密度最大且冰比液態水輕，浮在表面充當絕緣層' },
        { id: 'b', text: '水的比熱極小' },
        { id: 'c', text: '魚會自行加熱整座湖' },
        { id: 'd', text: '冰的導熱率比金屬還高' }
      ],
      correctId: 'a',
      explanation: '水的反常膨脹使 4 °C 水沉底，表面冰層浮起並隔絕冷空氣，保留底部液態水域。'
    },
    {
      id: 'rev-q6',
      question: '將 1.0 kg 的 0 °C 冰塊加熱轉變為 100 °C 的水蒸氣，下列哪個階段吸收的熱量最多？',
      options: [
        { id: 'a', text: '0 °C 冰熔化成 0 °C 水' },
        { id: 'b', text: '0 °C 水升溫到 100 °C 水' },
        { id: 'c', text: '100 °C 水汽化成 100 °C 水蒸氣' },
        { id: 'd', text: '三個階段完全相等' }
      ],
      correctId: 'c',
      explanation: '熔化 3.35×10⁵ J、升溫 4.19×10⁵ J、汽化高達 2.26×10⁶ J，遠超前兩者總和！'
    },
    {
      id: 'rev-q7',
      question: '比較同樣熱量投入下，鋁（c = 900）與鉛（c = 128）等質量塊體，誰的溫度升高較快？',
      options: [
        { id: 'a', text: '鉛升溫快約 7 倍' },
        { id: 'b', text: '鋁升溫快約 7 倍' },
        { id: 'c', text: '兩者相同' },
        { id: 'd', text: '鋁不會升溫' }
      ],
      correctId: 'a',
      explanation: 'ΔT ∝ 1/c，900 / 128 ≈ 7.03，因此比熱較小的鉛升溫幅度約為鋁的 7 倍。'
    },
    {
      id: 'rev-q8',
      question: '液體在密閉容器中與上方蒸氣達到動態平衡時，平衡蒸氣壓取決於什麼？',
      options: [
        { id: 'a', text: '容器上方空間體積大小' },
        { id: 'b', text: '液體本身的溫度' },
        { id: 'c', text: '容器顏色' },
        { id: 'd', text: '液體總深度' }
      ],
      correctId: 'b',
      explanation: '平衡蒸氣壓只與物質種類及溫度有關，與空間體積無關。'
    },
    {
      id: 'rev-q9',
      question: '如果室內實際水氣分壓剛好等於當前溫度的飽和蒸氣壓，此時的相對濕度與露點分別為何？',
      options: [
        { id: 'a', text: '50%，低於室溫' },
        { id: 'b', text: '100%，等於當前室溫' },
        { id: 'c', text: '0%，0 °C' },
        { id: 'd', text: '100%，100 °C' }
      ],
      correctId: 'b',
      explanation: 'P_v = P_eq(T) 時 %RH = 100%（飽和狀態），且當前溫度即為露點溫度。'
    },
    {
      id: 'rev-q10',
      question: '一名運動員流汗後覺得涼爽，這主要利用了水在體表蒸發時的哪種物理效應？',
      options: [
        { id: 'a', text: '水凝結放熱' },
        { id: 'b', text: '蒸發吸收皮膚大量汽化潛熱（約 2.42×10⁶ J/kg）' },
        { id: 'c', text: '汗水密度小於空氣' },
        { id: 'd', text: '汗水膨脹降低體重' }
      ],
      correctId: 'b',
      explanation: '液態汗水分子逃逸成氣體需要龐大的汽化潛熱，直接從皮膚帶走熱能達到蒸發冷卻。'
    }
  ]
}
