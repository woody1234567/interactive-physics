export interface ChapterMeta {
  number: number
  part: string
  titleZh: string
  titleEn: string
  description: string
  status: 'available' | 'coming-soon'
  estimatedMinutes?: number
  interactiveCount?: number
  totalProgressUnits?: number
}

export const CHAPTERS: ChapterMeta[] = [
  // Part I: Mechanics (Ch 1–7)
  {
    number: 1,
    part: 'Part I: 力學與運動定律 (Mechanics)',
    titleZh: '緒論與數學概念',
    titleEn: 'Introduction and Mathematical Concepts',
    description: '建立 SI 單位換算、因次分析、三角函數與向量分解及加減法等物理建模必備的基礎工具。',
    status: 'available',
    estimatedMinutes: 61,
    interactiveCount: 8,
    totalProgressUnits: 17
  },
  {
    number: 2,
    part: 'Part I: 力學與運動定律 (Mechanics)',
    titleZh: '一維運動學',
    titleEn: 'Kinematics in One Dimension',
    description: '透過位移、速度、加速度與 x–t／v–t 圖形分析等加速運動與自由落體現象。',
    status: 'available',
    estimatedMinutes: 51,
    interactiveCount: 7,
    totalProgressUnits: 15
  },
  {
    number: 3,
    part: 'Part I: 力學與運動定律 (Mechanics)',
    titleZh: '二維運動學',
    titleEn: 'Kinematics in Two Dimensions',
    description: '把平面運動拆解為正交分量，模擬拋體軌跡、最高點、射程與相對速度參考座標系。',
    status: 'available',
    estimatedMinutes: 43,
    interactiveCount: 6,
    totalProgressUnits: 13
  },
  {
    number: 4,
    part: 'Part I: 力學與運動定律 (Mechanics)',
    titleZh: '力與牛頓運動定律',
    titleEn: "Forces and Newton's Laws of Motion",
    description: '運用自由體圖拆解重力、正向力、張力與摩擦力，深入理解慣性、F = ma 與作用反作用力。',
    status: 'available',
    estimatedMinutes: 70,
    interactiveCount: 10,
    totalProgressUnits: 21
  },
  {
    number: 5,
    part: 'Part I: 力學與運動定律 (Mechanics)',
    titleZh: '等速圓周運動動力學',
    titleEn: 'Dynamics of Uniform Circular Motion',
    description: '解析向心加速度與向心力來源、傾斜彎道設計、人造衛星軌道運動與視重變化。',
    status: 'available',
    estimatedMinutes: 50,
    interactiveCount: 7,
    totalProgressUnits: 15
  },
  {
    number: 6,
    part: 'Part I: 力學與運動定律 (Mechanics)',
    titleZh: '功與能量',
    titleEn: 'Work and Energy',
    description: '從功與動能定理出發，透過保守力、位能曲線、力學能守恆與功率分析各種系統的轉換效率。',
    status: 'available',
    estimatedMinutes: 50,
    interactiveCount: 7,
    totalProgressUnits: 15
  },
  {
    number: 7,
    part: 'Part I: 力學與運動定律 (Mechanics)',
    titleZh: '衝量與動量',
    titleEn: 'Impulse and Momentum',
    description: '模擬衝量–動量定理、一維與二維彈性／非彈性碰撞、爆炸反衝與質心運動軌跡。',
    status: 'available',
    estimatedMinutes: 50,
    interactiveCount: 7,
    totalProgressUnits: 15
  },

  // Part II: Rotation & Oscillations (Ch 8–10)
  {
    number: 8,
    part: 'Part II: 轉動與簡諧運動 (Rotation & Oscillations)',
    titleZh: '轉動運動學',
    titleEn: 'Rotational Kinematics',
    description: '掌握角位移、角速度、角加速度、切線與向心加速度關聯、滾動運動與右手定則方向判斷。',
    status: 'available',
    estimatedMinutes: 44,
    interactiveCount: 7,
    totalProgressUnits: 15
  },
  {
    number: 9,
    part: 'Part II: 轉動與簡諧運動 (Rotation & Oscillations)',
    titleZh: '轉動動力學',
    titleEn: 'Rotational Dynamics',
    description: '探討力矩與剛體平衡、重心位置、轉動慣量、轉動功與動能，以及角動量守恆的精彩應用。',
    status: 'available',
    estimatedMinutes: 46,
    interactiveCount: 7,
    totalProgressUnits: 15
  },
  {
    number: 10,
    part: 'Part II: 轉動與簡諧運動 (Rotation & Oscillations)',
    titleZh: '簡諧運動與彈性',
    titleEn: 'Simple Harmonic Motion and Elasticity',
    description: '從虎克定律與彈簧能量守恆進入單擺、阻尼與受迫共振，並認識應力、應變與彈性模數。',
    status: 'available',
    estimatedMinutes: 48,
    interactiveCount: 8,
    totalProgressUnits: 17
  },

  // Part III: Fluids & Thermodynamics (Ch 11–15)
  {
    number: 11,
    part: 'Part III: 流體與熱力學 (Fluids & Thermodynamics)',
    titleZh: '流體力學',
    titleEn: 'Fluids',
    description: '分析靜水壓力與深度關係、帕斯卡原理、阿基米德浮力、連續方程式、白努力定理與黏性流動。',
    status: 'available',
    estimatedMinutes: 66,
    interactiveCount: 9,
    totalProgressUnits: 19
  },
  {
    number: 12,
    part: 'Part III: 流體與熱力學 (Fluids & Thermodynamics)',
    titleZh: '溫度與熱',
    titleEn: 'Temperature and Heat',
    description: '探索溫標與絕對零度、線膨脹與體膨脹、比熱與熱量計算、相變潛熱、相平衡與濕度。',
    status: 'available',
    estimatedMinutes: 61,
    interactiveCount: 9,
    totalProgressUnits: 19
  },
  {
    number: 13,
    part: 'Part III: 流體與熱力學 (Fluids & Thermodynamics)',
    titleZh: '熱的傳遞',
    titleEn: 'The Transfer of Heat',
    description: '比較對流、熱傳導與熱輻射三大熱傳機制，並模擬隔熱材料與黑體輻射功率變化。',
    status: 'available',
    estimatedMinutes: 40,
    interactiveCount: 6,
    totalProgressUnits: 13
  },
  {
    number: 14,
    part: 'Part III: 流體與熱力學 (Fluids & Thermodynamics)',
    titleZh: '理想氣體定律與動力論',
    titleEn: 'The Ideal Gas Law and Kinetic Theory',
    description: '連結莫耳數與理想氣體狀態方程，透過氣體動力論推導微觀速率分布與擴散現象。',
    status: 'available',
    estimatedMinutes: 47,
    interactiveCount: 7,
    totalProgressUnits: 15
  },
  {
    number: 15,
    part: 'Part III: 流體與熱力學 (Fluids & Thermodynamics)',
    titleZh: '熱力學',
    titleEn: 'Thermodynamics',
    description: '操作四大熱力學過程 P–V 圖、第一與第二定律、卡諾熱機、冷氣熱泵以及熵與第三定律。',
    status: 'available',
    estimatedMinutes: 61,
    interactiveCount: 9,
    totalProgressUnits: 19
  },

  // Part IV: Waves & Sound (Ch 16–17)
  {
    number: 16,
    part: 'Part IV: 波動與聲學 (Waves & Sound)',
    titleZh: '波動與聲音',
    titleEn: 'Waves and Sound',
    description: '辨識橫波與縱波、弦波速度、波函數、聲強與分貝尺度、都卜勒效應與人耳頻率響應。',
    status: 'available',
    estimatedMinutes: 56,
    interactiveCount: 8,
    totalProgressUnits: 17
  },
  {
    number: 17,
    part: 'Part IV: 波動與聲學 (Waves & Sound)',
    titleZh: '線性疊加原理與干涉現象',
    titleEn: 'The Principle of Linear Superposition and Interference Phenomena',
    description: '即時模擬波的疊加、雙波源干涉、繞射、拍頻、橫波與管柱縱波駐波及泛音頻譜。',
    status: 'available',
    estimatedMinutes: 45,
    interactiveCount: 7,
    totalProgressUnits: 15
  },

  // Part V: Electromagnetism & Circuits (Ch 18–23)
  {
    number: 18,
    part: 'Part V: 電磁學與交流電路 (Electromagnetism & Circuits)',
    titleZh: '電力與電場',
    titleEn: 'Electric Forces and Electric Fields',
    description: '探索電荷量子化、感應起電、庫侖定律、點電荷電場疊加、電力線、導體內部電場與高斯定律。',
    status: 'available',
    estimatedMinutes: 51,
    interactiveCount: 8,
    totalProgressUnits: 17
  },
  {
    number: 19,
    part: 'Part V: 電磁學與交流電路 (Electromagnetism & Circuits)',
    titleZh: '電位能與電位',
    titleEn: 'Electric Potential Energy and the Electric Potential',
    description: '透過重力類比建立電位能與電壓直覺，繪製等位面、分析電容器儲能與生醫電位應用。',
    status: 'available',
    estimatedMinutes: 39,
    interactiveCount: 6,
    totalProgressUnits: 13
  },
  {
    number: 20,
    part: 'Part V: 電磁學與交流電路 (Electromagnetism & Circuits)',
    titleZh: '電路學',
    titleEn: 'Electric Circuits',
    description: '互動演練歐姆定律、電阻率、電功率、串並聯分析、克希荷夫定律、電表設計與 RC 充放電。',
    status: 'available',
    estimatedMinutes: 67,
    interactiveCount: 10,
    totalProgressUnits: 21
  },
  {
    number: 21,
    part: 'Part V: 電磁學與交流電路 (Electromagnetism & Circuits)',
    titleZh: '磁力與磁場',
    titleEn: 'Magnetic Forces and Magnetic Fields',
    description: '掌握帶電粒子在磁場中的圓周軌跡、質譜儀、載流導線受力、線圈力矩與安培定律。',
    status: 'coming-soon'
  },
  {
    number: 22,
    part: 'Part V: 電磁學與交流電路 (Electromagnetism & Circuits)',
    titleZh: '電磁感應',
    titleEn: 'Electromagnetic Induction',
    description: '模擬動生電動勢、磁通量、法拉第定律、冷次定律、發電機、互感自感與變壓器原理。',
    status: 'coming-soon'
  },
  {
    number: 23,
    part: 'Part V: 電磁學與交流電路 (Electromagnetism & Circuits)',
    titleZh: '交流電路',
    titleEn: 'Alternating Current Circuits',
    description: '動態分析容抗與感抗隨頻率變化、RLC 串聯阻抗與相位角、共振頻率及半導體元件概念。',
    status: 'coming-soon'
  },

  // Part VI: Optics & Modern Physics (Ch 24–32)
  {
    number: 24,
    part: 'Part VI: 光學與近代物理 (Optics & Modern Physics)',
    titleZh: '電磁波',
    titleEn: 'Electromagnetic Waves',
    description: '從電磁場振盪與馬克士威光速公式出發，認識電磁波譜、能量密度與強度、都卜勒效應與偏振定律。',
    status: 'coming-soon'
  },
  {
    number: 25,
    part: 'Part VI: 光學與近代物理 (Optics & Modern Physics)',
    titleZh: '光的反射：面鏡',
    titleEn: 'The Reflection of Light: Mirrors',
    description: '結合波前與光線概念，進行平面鏡與球面鏡光路追蹤，並即時驗證面鏡與放大率方程式。',
    status: 'coming-soon'
  },
  {
    number: 26,
    part: 'Part VI: 光學與近代物理 (Optics & Modern Physics)',
    titleZh: '光的折射：透鏡與光學儀器',
    titleEn: 'The Refraction of Light: Lenses and Optical Instruments',
    description: '互動演練司乃耳定律、全反射、布魯斯特角、色散、薄透鏡成像、人眼調節、顯微鏡與望遠鏡。',
    status: 'coming-soon'
  },
  {
    number: 27,
    part: 'Part VI: 光學與近代物理 (Optics & Modern Physics)',
    titleZh: '干涉與光的波動性',
    titleEn: 'Interference and the Wave Nature of Light',
    description: '探索楊氏雙狹縫干涉、薄膜干涉、邁克生干涉儀、單狹縫繞射、解析力、繞射光柵與 X 射線繞射。',
    status: 'coming-soon'
  },
  {
    number: 28,
    part: 'Part VI: 光學與近代物理 (Optics & Modern Physics)',
    titleZh: '狹義相對論',
    titleEn: 'Special Relativity',
    description: '體驗慣性參考座標系與相對論雙公設，動態計算時間膨脹、長度收縮、相對論動量能量與速度合成。',
    status: 'coming-soon'
  },
  {
    number: 29,
    part: 'Part VI: 光學與近代物理 (Optics & Modern Physics)',
    titleZh: '粒子與波動',
    titleEn: 'Particles and Waves',
    description: '認識波粒二象性、黑體輻射與普朗克常數、光電效應、康普頓散射、德布羅意波長與測不準原理。',
    status: 'coming-soon'
  },
  {
    number: 30,
    part: 'Part VI: 光學與近代物理 (Optics & Modern Physics)',
    titleZh: '原子的本質',
    titleEn: 'The Nature of the Atom',
    description: '回顧拉塞福散射與核原子模型，模擬氫原子光譜與波耳能階躍遷、量子數、包立原理、X 射線與雷射。',
    status: 'coming-soon'
  },
  {
    number: 31,
    part: 'Part VI: 光學與近代物理 (Optics & Modern Physics)',
    titleZh: '核物理與放射性',
    titleEn: 'Nuclear Physics and Radioactivity',
    description: '解析原子核結構、強作用力、質量虧損與束縛能、α/β/γ 衰變、微中子、半衰期與放射性定年。',
    status: 'coming-soon'
  },
  {
    number: 32,
    part: 'Part VI: 光學與近代物理 (Optics & Modern Physics)',
    titleZh: '游離輻射、核能與基本粒子',
    titleEn: 'Ionizing Radiation, Nuclear Energy, and Elementary Particles',
    description: '探討輻射劑量與生物效應、核分裂與核融合反應能、核反應爐、粒子標準模型與哈伯宇宙膨脹。',
    status: 'coming-soon'
  }
]
