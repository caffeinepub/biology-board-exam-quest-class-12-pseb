export type BossProbability = 1 | 2 | 3 | 4 | 5;
export type KingdomId = 'reproduction' | 'genetics' | 'biotech' | 'ecology';

export interface Character {
  hero: string;
  villain: string;
  sidekick: string;
  finalBoss: string;
}

export interface Mission {
  level: 1 | 2 | 3;
  marks: string;
  task: string;
}

export interface BossBattle {
  question: string;
  answerStructure: string[];
  diagramReminder: string;
  keywords: string[];
}

export interface RapidRevision {
  cheatSheet: string[];
  probableQuestions: string[];
  trickyTerms: { term: string; definition: string }[];
}

export interface MCQQuestion {
  id: string;
  question: string;
  options: string[];
  correctIndex: number;
  explanation: string;
}

export interface ShortQuestion {
  id: string;
  question: string;
  sampleAnswer: string;
  explanation: string;
}

export interface LongQuestion {
  id: string;
  question: string;
  sampleAnswer: string;
  explanation: string;
}

export interface ChapterQuiz {
  mcqs: MCQQuestion[];
  shortAnswers: ShortQuestion[];
  longAnswer: LongQuestion;
}

export interface Chapter {
  id: string;
  name: string;
  kingdomId: KingdomId;
  boardImportance: string;
  bossProbability: BossProbability;
  characters: Character;
  missions: Mission[];
  bossBattles: BossBattle[];
  xpReward: number;
  rapidRevision: RapidRevision;
  quiz: ChapterQuiz;
  diagrams: string[];
}

export interface Kingdom {
  id: KingdomId;
  name: string;
  emoji: string;
  tagline: string;
  bannerImage: string;
  chapters: string[];
}

export const KINGDOMS: Kingdom[] = [
  {
    id: 'reproduction',
    name: 'Reproduction Realm',
    emoji: '🌸',
    tagline: 'Master the art of life creation',
    bannerImage: '/assets/generated/kingdom-reproduction.dim_800x400.png',
    chapters: ['srfp', 'human-repro', 'repro-health'],
  },
  {
    id: 'genetics',
    name: 'Genetics Empire',
    emoji: '🧬',
    tagline: 'Decode the blueprint of life',
    bannerImage: '/assets/generated/kingdom-genetics.dim_800x400.png',
    chapters: ['inheritance', 'molecular-basis', 'evolution'],
  },
  {
    id: 'biotech',
    name: 'Biotechnology Lab',
    emoji: '🧫',
    tagline: 'Engineer the future of biology',
    bannerImage: '/assets/generated/kingdom-biotech.dim_800x400.png',
    chapters: ['biotech-principles', 'biotech-applications'],
  },
  {
    id: 'ecology',
    name: 'Ecology World',
    emoji: '🌍',
    tagline: 'Understand the web of life',
    bannerImage: '/assets/generated/kingdom-ecology.dim_800x400.png',
    chapters: ['organisms-populations', 'ecosystem', 'biodiversity'],
  },
];

export const CHAPTERS: Chapter[] = [
  {
    id: 'srfp',
    name: 'Sexual Reproduction in Flowering Plants',
    kingdomId: 'reproduction',
    boardImportance: 'Highest-scoring chapter! Double fertilization & gametophyte development are GUARANTEED board questions every year.',
    bossProbability: 5,
    characters: {
      hero: 'Pollen Grain',
      villain: 'Self-Incompatibility',
      sidekick: 'Tapetum',
      finalBoss: 'Double Fertilization',
    },
    missions: [
      { level: 1, marks: '1-2 marks', task: 'Define microsporogenesis. Draw T.S. of anther.' },
      { level: 1, marks: '1-2 marks', task: 'What is megasporogenesis? Name the functional megaspore.' },
      { level: 2, marks: '3 marks', task: 'Explain development of male gametophyte with diagram.' },
      { level: 2, marks: '3 marks', task: 'Describe structure of anatropous ovule.' },
      { level: 3, marks: '5 marks', task: 'Explain double fertilization with labelled diagram. Mention significance.' },
      { level: 3, marks: '5 marks', task: 'Describe development of female gametophyte (embryo sac) from megaspore.' },
    ],
    bossBattles: [
      {
        question: 'Explain double fertilization with a labelled diagram. What is its significance?',
        answerStructure: [
          '1. Define double fertilization (Nawaschin, 1898)',
          '2. Pollen tube reaches embryo sac → releases 2 male gametes',
          '3. Syngamy: 1 male gamete + egg cell → zygote (2n)',
          '4. Triple fusion: 1 male gamete + 2 polar nuclei → PEN (3n) → endosperm',
          '5. Significance: zygote → embryo; PEN → nutritive endosperm',
          '6. Draw labelled embryo sac diagram',
        ],
        diagramReminder: 'Draw embryo sac showing: egg cell, synergids, antipodals, polar nuclei, pollen tube entry',
        keywords: ['double fertilization', 'syngamy', 'triple fusion', 'zygote', 'primary endosperm nucleus', 'endosperm'],
      },
      {
        question: 'Describe the development of male gametophyte from microspore.',
        answerStructure: [
          '1. Microspore = first cell of male gametophyte',
          '2. Microspore divides → generative cell + vegetative cell',
          '3. Generative cell divides → 2 male gametes (in pollen tube)',
          '4. Mature pollen = 3-celled (vegetative + 2 male gametes)',
          '5. Draw 2-celled and 3-celled pollen grain',
        ],
        diagramReminder: 'Draw 2-celled pollen grain: large vegetative cell + small generative cell',
        keywords: ['microspore', 'generative cell', 'vegetative cell', 'male gametes', 'pollen tube'],
      },
    ],
    xpReward: 500,
    rapidRevision: {
      cheatSheet: [
        'Microsporogenesis = formation of microspores from MMC (2n) by meiosis',
        'Tapetum = innermost layer of anther wall; nourishes pollen',
        'Pollen grain = 2-celled (vegetative + generative) or 3-celled',
        'Megasporogenesis = formation of megaspores from MMC by meiosis',
        'Functional megaspore → 8-nucleate embryo sac (Polygonum type)',
        'Embryo sac: 3 antipodals + 2 synergids + 1 egg + 2 polar nuclei',
        'Double fertilization: syngamy (egg + male) + triple fusion (polar nuclei + male)',
        'Endosperm is triploid (3n); provides nutrition to embryo',
        'Parthenocarpy = fruit without fertilization (e.g., banana)',
        'Apomixis = seed formation without fertilization',
      ],
      probableQuestions: [
        'Explain double fertilization with diagram. (5 marks)',
        'Describe development of female gametophyte. (5 marks)',
        'What is microsporogenesis? Explain with diagram. (3 marks)',
        'Differentiate between self-pollination and cross-pollination. (3 marks)',
        'What is apomixis? Give its significance. (2 marks)',
      ],
      trickyTerms: [
        { term: 'Tapetum', definition: 'Innermost nutritive layer of anther wall that nourishes developing pollen grains' },
        { term: 'Synergids', definition: 'Two cells flanking the egg cell in embryo sac; help in pollen tube guidance' },
        { term: 'Antipodals', definition: 'Three cells at the chalazal end of embryo sac; degenerate after fertilization' },
        { term: 'Parthenocarpy', definition: 'Development of fruit without fertilization; fruits are seedless' },
        { term: 'Apomixis', definition: 'Reproduction through seeds without fertilization; clonal reproduction' },
      ],
    },
    quiz: {
      mcqs: [
        { id: 'srfp-m1', question: 'The innermost layer of anther wall that nourishes pollen grains is:', options: ['Epidermis', 'Endothecium', 'Tapetum', 'Middle layers'], correctIndex: 2, explanation: 'Tapetum is the innermost layer of the anther wall. It provides nutrition to the developing pollen grains (microspores).' },
        { id: 'srfp-m2', question: 'Double fertilization involves:', options: ['Two syngamy events', 'Syngamy + triple fusion', 'Two triple fusions', 'Syngamy + vegetative fusion'], correctIndex: 1, explanation: 'Double fertilization = Syngamy (egg + male gamete → zygote) + Triple fusion (2 polar nuclei + male gamete → PEN → endosperm).' },
        { id: 'srfp-m3', question: 'The ploidy of primary endosperm nucleus is:', options: ['Haploid (n)', 'Diploid (2n)', 'Triploid (3n)', 'Tetraploid (4n)'], correctIndex: 2, explanation: 'PEN = 2 polar nuclei (n each) + 1 male gamete (n) = 3n (triploid). This is why endosperm is triploid.' },
        { id: 'srfp-m4', question: 'Polygonum type embryo sac has how many cells?', options: ['4', '6', '7', '8'], correctIndex: 2, explanation: 'Polygonum type embryo sac has 7 cells: 3 antipodals + 2 synergids + 1 egg cell + 1 central cell (with 2 polar nuclei) = 7 cells, 8 nuclei.' },
        { id: 'srfp-m5', question: 'Fruit development without fertilization is called:', options: ['Apomixis', 'Parthenocarpy', 'Parthenogenesis', 'Polyembryony'], correctIndex: 1, explanation: 'Parthenocarpy = fruit development without fertilization. Example: banana. Apomixis = seed formation without fertilization.' },
      ],
      shortAnswers: [
        { id: 'srfp-s1', question: 'What is microsporogenesis? Where does it occur?', sampleAnswer: 'Microsporogenesis is the process of formation of microspores (pollen grains) from microspore mother cells (MMC) by meiosis. It occurs inside the pollen sacs (microsporangia) of the anther.', explanation: 'Microsporogenesis = meiosis of MMC → 4 microspores (tetrad). Each microspore develops into a pollen grain.' },
        { id: 'srfp-s2', question: 'What is the significance of double fertilization?', sampleAnswer: 'Double fertilization ensures: (1) Formation of diploid zygote which develops into embryo. (2) Formation of triploid primary endosperm nucleus which develops into nutritive endosperm for the embryo. It is unique to angiosperms.', explanation: 'Two key outcomes: zygote (embryo) + endosperm (food). Both are essential for seed development.' },
      ],
      longAnswer: {
        id: 'srfp-l1',
        question: 'Describe the development of female gametophyte (embryo sac) from megaspore in angiosperms.',
        sampleAnswer: 'Development of Female Gametophyte:\n1. Megasporogenesis: MMC (2n) undergoes meiosis → 4 megaspores (n). 3 degenerate; 1 functional megaspore remains.\n2. Functional megaspore undergoes 3 mitotic divisions → 8 nuclei.\n3. Cell wall formation:\n   - Chalazal end: 3 antipodal cells\n   - Micropylar end: 2 synergids + 1 egg cell\n   - Centre: 2 polar nuclei in central cell\n4. Result: 7-celled, 8-nucleate embryo sac (Polygonum type)',
        explanation: 'Remember: 3 mitotic divisions of functional megaspore → 8 nuclei → 7 cells. Antipodals (3) + Synergids (2) + Egg (1) + Central cell (1 with 2 polar nuclei).',
      },
    },
    diagrams: ['T.S. of Anther', 'Mature Pollen Grain (2-celled)', 'Anatropous Ovule', 'Embryo Sac (7-celled)', 'Double Fertilization'],
  },
  {
    id: 'human-repro',
    name: 'Human Reproduction',
    kingdomId: 'reproduction',
    boardImportance: 'Very important! Spermatogenesis, oogenesis, and menstrual cycle are repeated every year.',
    bossProbability: 5,
    characters: {
      hero: 'Sperm',
      villain: 'Acrosome Reaction',
      sidekick: 'FSH & LH',
      finalBoss: 'Fertilization & Implantation',
    },
    missions: [
      { level: 1, marks: '1-2 marks', task: 'Name the hormones secreted by testis. What is spermatogenesis?' },
      { level: 1, marks: '1-2 marks', task: 'Define menstrual cycle. What is menarche?' },
      { level: 2, marks: '3 marks', task: 'Describe the structure of a sperm with diagram.' },
      { level: 2, marks: '3 marks', task: 'Explain the menstrual cycle with hormonal changes.' },
      { level: 3, marks: '5 marks', task: 'Describe spermatogenesis with diagram.' },
      { level: 3, marks: '5 marks', task: 'Explain oogenesis. How does it differ from spermatogenesis?' },
    ],
    bossBattles: [
      {
        question: 'Describe the process of spermatogenesis with a labelled diagram.',
        answerStructure: [
          '1. Definition: formation of sperms from spermatogonia in seminiferous tubules',
          '2. Spermatogonia (2n) → Primary spermatocyte (2n) [mitosis]',
          '3. Primary spermatocyte → 2 Secondary spermatocytes (n) [meiosis I]',
          '4. Secondary spermatocytes → 4 Spermatids (n) [meiosis II]',
          '5. Spermiogenesis: spermatids → spermatozoa',
          '6. Spermiation: release of sperms from Sertoli cells',
        ],
        diagramReminder: 'Draw: Spermatogonia → Primary spermatocyte → Secondary spermatocytes → Spermatids → Spermatozoa',
        keywords: ['spermatogonia', 'spermatocyte', 'spermatids', 'spermiogenesis', 'spermiation', 'Sertoli cells'],
      },
      {
        question: 'Describe the menstrual cycle and the hormonal changes during it.',
        answerStructure: [
          '1. Duration: 28 days; first day = first day of menstruation',
          '2. Menstrual phase (1-5 days): shedding of endometrium',
          '3. Follicular phase (6-13 days): FSH → follicle growth → estrogen rise',
          '4. Ovulation (14th day): LH surge → release of ovum',
          '5. Luteal phase (15-28 days): LH → corpus luteum → progesterone',
          '6. If no fertilization: corpus luteum degenerates → menstruation',
        ],
        diagramReminder: 'Draw graph showing FSH, LH, estrogen, progesterone levels across 28 days',
        keywords: ['FSH', 'LH', 'estrogen', 'progesterone', 'corpus luteum', 'ovulation', 'endometrium'],
      },
    ],
    xpReward: 500,
    rapidRevision: {
      cheatSheet: [
        'Spermatogenesis occurs in seminiferous tubules; regulated by FSH & testosterone',
        'Spermatogonia (2n) → Primary spermatocyte → Secondary spermatocytes → Spermatids → Sperms',
        'Spermiogenesis = transformation of spermatids into spermatozoa',
        'Oogenesis begins at birth; primary oocyte arrested in prophase I',
        'Menstrual cycle = 28 days; ovulation on day 14',
        'FSH → follicle development; LH surge → ovulation',
        'Corpus luteum secretes progesterone (maintains pregnancy)',
        'Fertilization occurs in fallopian tube (ampullary-isthmic junction)',
        'Implantation occurs in uterus on day 7 after fertilization',
        'HCG hormone maintains corpus luteum during early pregnancy',
      ],
      probableQuestions: [
        'Describe spermatogenesis with diagram. (5 marks)',
        'Explain the menstrual cycle with hormonal changes. (5 marks)',
        'Draw a labelled diagram of human sperm. (3 marks)',
        'What is oogenesis? How does it differ from spermatogenesis? (3 marks)',
        'Describe the process of fertilization in humans. (3 marks)',
      ],
      trickyTerms: [
        { term: 'Spermiogenesis', definition: 'Transformation of spermatids into mature spermatozoa (morphological change, no division)' },
        { term: 'Spermiation', definition: 'Release of sperms from Sertoli cells into the lumen of seminiferous tubules' },
        { term: 'Corpus luteum', definition: 'Ruptured Graafian follicle after ovulation; secretes progesterone' },
        { term: 'Acrosome', definition: 'Cap-like structure on sperm head containing hydrolytic enzymes for penetrating egg' },
        { term: 'Capacitation', definition: 'Physiological maturation of sperm in female reproductive tract enabling fertilization' },
      ],
    },
    quiz: {
      mcqs: [
        { id: 'hr-m1', question: 'Spermatogenesis occurs in:', options: ['Epididymis', 'Seminiferous tubules', 'Vas deferens', 'Prostate gland'], correctIndex: 1, explanation: 'Spermatogenesis (formation of sperms) occurs in the seminiferous tubules of the testis, regulated by FSH and testosterone.' },
        { id: 'hr-m2', question: 'Ovulation in humans is triggered by:', options: ['FSH surge', 'LH surge', 'Estrogen surge', 'Progesterone surge'], correctIndex: 1, explanation: 'LH (Luteinizing Hormone) surge on day 14 triggers ovulation — release of the secondary oocyte from the Graafian follicle.' },
        { id: 'hr-m3', question: 'Fertilization in humans normally occurs in:', options: ['Uterus', 'Ovary', 'Fallopian tube', 'Cervix'], correctIndex: 2, explanation: 'Fertilization occurs in the ampullary-isthmic junction of the fallopian tube (oviduct), not in the uterus.' },
        { id: 'hr-m4', question: 'The hormone that maintains corpus luteum during early pregnancy is:', options: ['FSH', 'LH', 'HCG', 'Progesterone'], correctIndex: 2, explanation: 'HCG (Human Chorionic Gonadotropin) secreted by trophoblast maintains corpus luteum during early pregnancy.' },
        { id: 'hr-m5', question: 'Acrosome of sperm is derived from:', options: ['Mitochondria', 'Golgi complex', 'Endoplasmic reticulum', 'Nucleus'], correctIndex: 1, explanation: 'Acrosome is derived from the Golgi complex during spermiogenesis. It contains hydrolytic enzymes needed to penetrate the egg.' },
      ],
      shortAnswers: [
        { id: 'hr-s1', question: 'What is the role of Sertoli cells in spermatogenesis?', sampleAnswer: 'Sertoli cells (nurse cells) in seminiferous tubules: (1) Provide nutrition to developing sperms. (2) Secrete androgen-binding protein (ABP). (3) Form blood-testis barrier. (4) Involved in spermiation (release of sperms).', explanation: 'Sertoli cells = nurse cells. Key functions: nutrition, ABP secretion, blood-testis barrier, spermiation.' },
        { id: 'hr-s2', question: 'Differentiate between spermatogenesis and oogenesis.', sampleAnswer: 'Spermatogenesis: occurs in testis, starts at puberty, continuous process, produces 4 sperms per MMC. Oogenesis: occurs in ovary, starts before birth (fetal stage), cyclic process, produces 1 egg + 3 polar bodies per oogonium.', explanation: 'Key differences: location, timing, continuity, number of gametes produced.' },
      ],
      longAnswer: {
        id: 'hr-l1',
        question: 'Describe the menstrual cycle in detail, including the hormonal changes and events in each phase.',
        sampleAnswer: 'Menstrual Cycle (28 days):\n1. Menstrual Phase (Day 1-5): Corpus luteum degenerates → progesterone & estrogen fall → endometrium sheds.\n2. Follicular Phase (Day 6-13): FSH → Graafian follicle develops → estrogen secreted → endometrium proliferates.\n3. Ovulatory Phase (Day 14): LH surge → Graafian follicle ruptures → secondary oocyte released.\n4. Luteal Phase (Day 15-28): LH → corpus luteum forms → progesterone secreted → endometrium thickens.\n5. If no fertilization: corpus luteum degenerates → menstruation begins.',
        explanation: 'Remember the 4 phases: Menstrual → Follicular → Ovulatory → Luteal. Key hormones: FSH (follicle), LH (ovulation), Estrogen (proliferation), Progesterone (secretory phase).',
      },
    },
    diagrams: ['T.S. of Testis', 'Spermatogenesis Diagram', 'Structure of Sperm', 'Graafian Follicle', 'Menstrual Cycle Graph'],
  },
  {
    id: 'repro-health',
    name: 'Reproductive Health',
    kingdomId: 'reproduction',
    boardImportance: 'Medium importance. STDs, contraception methods, and MTP are common 3-mark questions.',
    bossProbability: 3,
    characters: {
      hero: 'Contraception',
      villain: 'STDs',
      sidekick: 'ART (Assisted Reproductive Technologies)',
      finalBoss: 'Infertility',
    },
    missions: [
      { level: 1, marks: '1-2 marks', task: 'Define reproductive health. What is MTP?' },
      { level: 1, marks: '1-2 marks', task: 'Name any two STDs. How are they transmitted?' },
      { level: 2, marks: '3 marks', task: 'Describe different methods of contraception.' },
      { level: 2, marks: '3 marks', task: 'What is amniocentesis? Why is it banned in India?' },
      { level: 3, marks: '5 marks', task: 'Explain various assisted reproductive technologies (ART).' },
    ],
    bossBattles: [
      {
        question: 'Describe the various methods of contraception used in humans.',
        answerStructure: [
          '1. Natural methods: periodic abstinence, coitus interruptus, lactational amenorrhea',
          '2. Barrier methods: condoms (male/female), diaphragm, cervical caps',
          '3. IUDs: non-medicated (Lippes loop), copper-releasing (CuT), hormone-releasing',
          '4. Oral contraceptives: pills containing estrogen + progesterone',
          '5. Injectables & implants: Norplant',
          '6. Surgical methods: vasectomy (male), tubectomy (female)',
        ],
        diagramReminder: 'No specific diagram required; can draw a table comparing methods',
        keywords: ['contraception', 'IUD', 'vasectomy', 'tubectomy', 'oral contraceptives', 'barrier methods'],
      },
    ],
    xpReward: 500,
    rapidRevision: {
      cheatSheet: [
        'Reproductive health = total well-being in all aspects of reproduction',
        'MTP = Medical Termination of Pregnancy; legal up to 20 weeks in India',
        'STDs: gonorrhoea, syphilis (bacterial); genital herpes, HIV/AIDS (viral)',
        'Barrier methods: condoms, diaphragm (prevent sperm-egg meeting)',
        'IUDs: Lippes loop (non-medicated), CuT (copper), LNG-20 (hormonal)',
        'Oral pills: estrogen + progesterone; inhibit ovulation',
        'Vasectomy = vas deferens cut; Tubectomy = fallopian tube cut',
        'IVF = In Vitro Fertilization; embryo transfer (ET) into uterus',
        'GIFT = Gamete Intra Fallopian Transfer',
        'Amniocentesis = foetal sex determination; banned in India (female foeticide)',
      ],
      probableQuestions: [
        'Describe methods of contraception. (5 marks)',
        'What is amniocentesis? Why is it banned? (3 marks)',
        'Write a note on STDs and their prevention. (3 marks)',
        'What are assisted reproductive technologies? Explain IVF. (3 marks)',
        'Define MTP. What are its medical indications? (2 marks)',
      ],
      trickyTerms: [
        { term: 'Lactational amenorrhea', definition: 'Absence of menstruation during intense lactation; acts as natural contraceptive for up to 6 months' },
        { term: 'ZIFT', definition: 'Zygote Intra Fallopian Transfer — fertilized egg (zygote) transferred to fallopian tube' },
        { term: 'ICSI', definition: 'Intra Cytoplasmic Sperm Injection — single sperm injected directly into egg' },
        { term: 'Amniocentesis', definition: 'Foetal sex determination by analysing amniotic fluid; banned in India to prevent female foeticide' },
        { term: 'Tubectomy', definition: 'Surgical sterilization in females by cutting/tying fallopian tubes; permanent contraception' },
      ],
    },
    quiz: {
      mcqs: [
        { id: 'rh-m1', question: 'Which of the following is a copper-releasing IUD?', options: ['Lippes loop', 'CuT', 'LNG-20', 'Norplant'], correctIndex: 1, explanation: 'CuT (Copper-T) is a copper-releasing IUD. Lippes loop is non-medicated. LNG-20 is hormone-releasing. Norplant is a subdermal implant.' },
        { id: 'rh-m2', question: 'MTP is legally permitted in India up to:', options: ['12 weeks', '16 weeks', '20 weeks', '24 weeks'], correctIndex: 2, explanation: 'MTP (Medical Termination of Pregnancy) is legally permitted up to 20 weeks of pregnancy in India under the MTP Act.' },
        { id: 'rh-m3', question: 'In IVF, fertilization occurs:', options: ['In fallopian tube', 'In uterus', 'Outside the body', 'In ovary'], correctIndex: 2, explanation: 'IVF = In Vitro Fertilization. "In vitro" means outside the body (in a test tube/petri dish). The embryo is then transferred to the uterus.' },
        { id: 'rh-m4', question: 'Vasectomy involves cutting of:', options: ['Epididymis', 'Vas deferens', 'Urethra', 'Seminiferous tubules'], correctIndex: 1, explanation: 'Vasectomy = surgical cutting/tying of vas deferens in males. This prevents sperm from reaching the urethra.' },
        { id: 'rh-m5', question: 'Which STD is caused by a virus?', options: ['Gonorrhoea', 'Syphilis', 'HIV/AIDS', 'Chlamydiasis'], correctIndex: 2, explanation: 'HIV/AIDS is caused by HIV (Human Immunodeficiency Virus). Gonorrhoea and syphilis are bacterial.' },
      ],
      shortAnswers: [
        { id: 'rh-s1', question: 'What is amniocentesis? Why has the Government of India banned it?', sampleAnswer: 'Amniocentesis is a technique used for foetal sex determination by analysing the chromosomes of foetal cells obtained from amniotic fluid. The Government of India has banned it because it was being misused for female foeticide — selective abortion of female foetuses — leading to a skewed sex ratio.', explanation: 'Amniocentesis = foetal sex determination from amniotic fluid. Banned to prevent female foeticide and maintain sex ratio.' },
        { id: 'rh-s2', question: 'What is GIFT? When is it recommended?', sampleAnswer: 'GIFT (Gamete Intra Fallopian Transfer) is an ART technique where the ovum from a donor is transferred into the fallopian tube of a woman who cannot produce eggs. It is recommended for women with non-functional ovaries but normal fallopian tubes.', explanation: 'GIFT = transfer of gametes (not embryo) into fallopian tube. Used when woman cannot produce eggs but has functional tubes.' },
      ],
      longAnswer: {
        id: 'rh-l1',
        question: 'Describe the various Assisted Reproductive Technologies (ART) used to help infertile couples.',
        sampleAnswer: 'Assisted Reproductive Technologies (ART):\n1. IVF (In Vitro Fertilization): Eggs and sperm collected → fertilization outside body → embryo transferred to uterus (ET). "Test tube baby" technique.\n2. ZIFT (Zygote Intra Fallopian Transfer): Zygote transferred to fallopian tube.\n3. GIFT (Gamete Intra Fallopian Transfer): Ovum from donor transferred to fallopian tube of recipient.\n4. ICSI (Intra Cytoplasmic Sperm Injection): Single sperm injected directly into egg cytoplasm; used in male infertility.\n5. AI (Artificial Insemination): Semen introduced into vagina/uterus artificially.',
        explanation: 'Remember: IVF (outside body), ZIFT (zygote in tube), GIFT (gametes in tube), ICSI (sperm injected into egg), AI (semen introduced artificially).',
      },
    },
    diagrams: ['Types of IUDs', 'IVF Process Flowchart'],
  },
  {
    id: 'inheritance',
    name: 'Principles of Inheritance and Variation',
    kingdomId: 'genetics',
    boardImportance: "Very high! Mendel's laws, dihybrid cross, and sex-linked inheritance are board exam staples.",
    bossProbability: 5,
    characters: {
      hero: 'Gregor Mendel',
      villain: 'Incomplete Dominance',
      sidekick: 'Punnett Square',
      finalBoss: 'Dihybrid Cross',
    },
    missions: [
      { level: 1, marks: '1-2 marks', task: "State Mendel's Law of Segregation. What is a test cross?" },
      { level: 1, marks: '1-2 marks', task: 'Define codominance with example. What is pleiotropy?' },
      { level: 2, marks: '3 marks', task: 'Explain incomplete dominance with example and cross.' },
      { level: 2, marks: '3 marks', task: 'What is sex-linked inheritance? Explain with haemophilia.' },
      { level: 3, marks: '5 marks', task: 'Explain dihybrid cross with Punnett square. State law of independent assortment.' },
      { level: 3, marks: '5 marks', task: 'Describe chromosomal theory of inheritance.' },
    ],
    bossBattles: [
      {
        question: 'Explain dihybrid cross with Punnett square. State the law derived from it.',
        answerStructure: [
          '1. Dihybrid cross = cross involving two pairs of contrasting characters',
          "2. Mendel's cross: RRYY x rryy (Round Yellow x Wrinkled Green)",
          '3. F1: All RrYy (Round Yellow) — dominant phenotype',
          '4. F1 x F1: RrYy x RrYy',
          '5. Draw 4x4 Punnett square → 16 combinations',
          '6. F2 ratio: 9 Round Yellow : 3 Round Green : 3 Wrinkled Yellow : 1 Wrinkled Green',
          '7. Law of Independent Assortment: genes for different characters assort independently',
        ],
        diagramReminder: 'Draw 4x4 Punnett square for RrYy x RrYy showing all 16 genotypes',
        keywords: ['dihybrid cross', 'independent assortment', 'F1', 'F2', '9:3:3:1 ratio', 'Punnett square'],
      },
      {
        question: 'Explain sex-linked inheritance using haemophilia as an example.',
        answerStructure: [
          '1. Sex-linked genes = genes located on sex chromosomes (X chromosome)',
          '2. Haemophilia = X-linked recessive disorder; blood clotting defect',
          '3. Normal female: X^H X^H; Carrier female: X^H X^h; Haemophilic female: X^h X^h',
          '4. Normal male: X^H Y; Haemophilic male: X^h Y',
          '5. Cross: Carrier female x Normal male → 50% sons haemophilic',
          '6. Queen Victoria was carrier; transmitted to royal families',
        ],
        diagramReminder: 'Draw cross between carrier female (X^H X^h) x normal male (X^H Y)',
        keywords: ['sex-linked', 'X-linked recessive', 'haemophilia', 'carrier', 'Queen Victoria', 'clotting factor'],
      },
    ],
    xpReward: 500,
    rapidRevision: {
      cheatSheet: [
        'Law of Dominance: dominant allele masks recessive in heterozygote',
        'Law of Segregation: alleles separate during gamete formation',
        'Law of Independent Assortment: genes on different chromosomes assort independently',
        'Monohybrid ratio: 3:1 (phenotypic); 1:2:1 (genotypic)',
        'Dihybrid ratio: 9:3:3:1 (phenotypic)',
        'Incomplete dominance: F1 intermediate; F2 = 1:2:1 (e.g., Snapdragon)',
        'Codominance: both alleles expressed (e.g., ABO blood groups)',
        'Haemophilia = X-linked recessive; more common in males',
        'Colour blindness = X-linked recessive; gene on X chromosome',
        'Chromosomal theory: genes are on chromosomes (Sutton & Boveri)',
      ],
      probableQuestions: [
        'Explain dihybrid cross with Punnett square. (5 marks)',
        'What is sex-linked inheritance? Explain haemophilia. (5 marks)',
        'Explain incomplete dominance with example. (3 marks)',
        "State and explain Mendel's laws of inheritance. (5 marks)",
        'What is codominance? Explain ABO blood groups. (3 marks)',
      ],
      trickyTerms: [
        { term: 'Pleiotropy', definition: 'Single gene controlling multiple phenotypic traits (e.g., PKU gene affects skin, hair, brain)' },
        { term: 'Epistasis', definition: 'Interaction between genes where one gene masks the expression of another gene' },
        { term: 'Linkage', definition: 'Tendency of genes on the same chromosome to be inherited together' },
        { term: 'Test cross', definition: 'Cross between F1 hybrid and homozygous recessive parent to determine genotype' },
        { term: 'Codominance', definition: 'Both alleles are equally expressed in heterozygote (e.g., I^A I^B = AB blood group)' },
      ],
    },
    quiz: {
      mcqs: [
        { id: 'inh-m1', question: 'The phenotypic ratio in F2 of a dihybrid cross is:', options: ['3:1', '1:2:1', '9:3:3:1', '1:1:1:1'], correctIndex: 2, explanation: 'Dihybrid cross F2 phenotypic ratio = 9:3:3:1 (9 dominant-dominant : 3 dominant-recessive : 3 recessive-dominant : 1 recessive-recessive).' },
        { id: 'inh-m2', question: 'Haemophilia is an example of:', options: ['Autosomal dominant', 'Autosomal recessive', 'X-linked recessive', 'Y-linked'], correctIndex: 2, explanation: 'Haemophilia is X-linked recessive. The gene for clotting factor is on X chromosome. Males (XY) are more commonly affected.' },
        { id: 'inh-m3', question: 'In incomplete dominance, the F2 phenotypic ratio is:', options: ['3:1', '1:2:1', '9:3:3:1', '1:1'], correctIndex: 1, explanation: 'In incomplete dominance, F2 ratio is 1:2:1 (1 red : 2 pink : 1 white in snapdragon). Both phenotypic and genotypic ratios are 1:2:1.' },
        { id: 'inh-m4', question: 'Chromosomal theory of inheritance was proposed by:', options: ['Mendel & Morgan', 'Sutton & Boveri', 'Watson & Crick', 'Avery & MacLeod'], correctIndex: 1, explanation: 'Chromosomal theory of inheritance was proposed by Walter Sutton and Theodor Boveri (1902). They proposed genes are located on chromosomes.' },
        { id: 'inh-m5', question: 'ABO blood groups are an example of:', options: ['Incomplete dominance', 'Codominance', 'Epistasis', 'Pleiotropy'], correctIndex: 1, explanation: 'ABO blood groups show codominance — I^A and I^B are both expressed in I^A I^B individuals (AB blood group). Both alleles are equally expressed.' },
      ],
      shortAnswers: [
        { id: 'inh-s1', question: 'What is a test cross? What is its significance?', sampleAnswer: 'A test cross is a cross between an organism with dominant phenotype (unknown genotype) and a homozygous recessive individual. Significance: (1) Determines whether dominant phenotype is homozygous (TT) or heterozygous (Tt). (2) If all offspring show dominant phenotype → TT; if 1:1 ratio → Tt.', explanation: 'Test cross = dominant phenotype x homozygous recessive. Used to find genotype. 1:1 ratio = heterozygous; all dominant = homozygous.' },
        { id: 'inh-s2', question: 'Explain incomplete dominance with an example.', sampleAnswer: 'Incomplete dominance: neither allele is completely dominant; F1 shows intermediate phenotype. Example: Snapdragon — Red (RR) x White (rr) → F1: Pink (Rr). F1 x F1: F2 = 1 Red : 2 Pink : 1 White. Phenotypic ratio = 1:2:1.', explanation: 'Key: F1 is intermediate (pink), not dominant. F2 ratio is 1:2:1 (not 3:1). Snapdragon is the classic example.' },
      ],
      longAnswer: {
        id: 'inh-l1',
        question: "State and explain Mendel's laws of inheritance with suitable examples.",
        sampleAnswer: "Mendel's Laws of Inheritance:\n1. Law of Dominance: In a cross between two pure-breeding parents differing in one character, only one trait (dominant) appears in F1. Example: Tall (TT) x Dwarf (tt) → F1: All Tall (Tt).\n2. Law of Segregation: The two alleles of a gene separate during gamete formation. Each gamete receives only one allele. F2: TT:Tt:tt = 1:2:1; phenotypic ratio 3:1.\n3. Law of Independent Assortment: Genes for different characters located on different chromosomes assort independently. Example: Dihybrid cross RRYY x rryy → F2 ratio 9:3:3:1.",
        explanation: 'Three laws: Dominance (F1 shows dominant), Segregation (alleles separate in gametes), Independent Assortment (different genes assort independently).',
      },
    },
    diagrams: ['Monohybrid Cross (Punnett Square)', 'Dihybrid Cross (4x4 Punnett Square)', 'Incomplete Dominance Cross', 'Sex-linked Inheritance (Haemophilia)'],
  },
  {
    id: 'molecular-basis',
    name: 'Molecular Basis of Inheritance',
    kingdomId: 'genetics',
    boardImportance: 'MOST IMPORTANT chapter in Genetics! DNA structure, replication, transcription, translation — all are board exam bosses.',
    bossProbability: 5,
    characters: {
      hero: 'DNA Double Helix',
      villain: 'Mutation',
      sidekick: 'RNA Polymerase',
      finalBoss: 'Central Dogma',
    },
    missions: [
      { level: 1, marks: '1-2 marks', task: 'What is the central dogma? Who proposed it?' },
      { level: 1, marks: '1-2 marks', task: 'Name the experiment that proved DNA is genetic material.' },
      { level: 2, marks: '3 marks', task: 'Describe the structure of DNA double helix (Watson-Crick model).' },
      { level: 2, marks: '3 marks', task: 'Explain the process of transcription in prokaryotes.' },
      { level: 3, marks: '5 marks', task: 'Explain DNA replication with diagram. What is semi-conservative replication?' },
      { level: 3, marks: '5 marks', task: 'Describe the process of translation (protein synthesis).' },
    ],
    bossBattles: [
      {
        question: 'Explain the process of DNA replication. Why is it called semi-conservative?',
        answerStructure: [
          '1. Semi-conservative: each new DNA has one old + one new strand (Meselson-Stahl experiment)',
          '2. Enzymes: Helicase (unwinds), DNA polymerase III (synthesis), DNA ligase (joins fragments)',
          '3. Origin of replication: specific sequence where replication begins',
          "4. Leading strand: continuous synthesis (5'→3')",
          '5. Lagging strand: discontinuous synthesis → Okazaki fragments → joined by ligase',
          '6. Draw replication fork diagram',
        ],
        diagramReminder: 'Draw replication fork showing: helicase, leading strand, lagging strand, Okazaki fragments, DNA polymerase',
        keywords: ['semi-conservative', 'Meselson-Stahl', 'helicase', 'DNA polymerase', 'Okazaki fragments', 'DNA ligase', 'leading strand', 'lagging strand'],
      },
      {
        question: 'Describe the Watson-Crick model of DNA structure.',
        answerStructure: [
          '1. Double helix: two polynucleotide chains coiled around each other',
          '2. Sugar-phosphate backbone on outside; bases on inside',
          "3. Base pairing: A=T (2 H-bonds); G=C (3 H-bonds) — Chargaff's rule",
          "4. Antiparallel: one strand 5'→3', other 3'→5'",
          '5. Pitch: 3.4 nm; 10 base pairs per turn; diameter: 2 nm',
          '6. Draw labelled double helix diagram',
        ],
        diagramReminder: 'Draw DNA double helix showing: base pairs, sugar-phosphate backbone, antiparallel strands, H-bonds',
        keywords: ['double helix', 'antiparallel', 'base pairing', "Chargaff's rule", 'A=T', 'G=C', 'hydrogen bonds'],
      },
    ],
    xpReward: 500,
    rapidRevision: {
      cheatSheet: [
        'DNA = deoxyribose + phosphate + nitrogenous bases (A, T, G, C)',
        'Watson-Crick model: double helix, antiparallel, A=T (2H), G=C (3H)',
        'Central dogma: DNA → RNA → Protein (Crick, 1958)',
        'DNA replication is semi-conservative (Meselson-Stahl, 1958)',
        'Helicase unwinds DNA; DNA pol III synthesizes; Ligase joins Okazaki fragments',
        'Transcription: DNA → mRNA; occurs in nucleus; RNA pol uses template strand',
        'Translation: mRNA → Protein; occurs on ribosomes; tRNA brings amino acids',
        'Genetic code: triplet codon; 64 codons; 61 sense + 3 stop codons',
        'AUG = start codon (methionine); UAA, UAG, UGA = stop codons',
        'HGP: Human Genome Project; completed 2003; 3x10^9 bp; ~25,000 genes',
      ],
      probableQuestions: [
        'Explain DNA replication with diagram. (5 marks)',
        'Describe Watson-Crick model of DNA. (5 marks)',
        'Explain transcription in prokaryotes. (3 marks)',
        'What is the genetic code? Give its salient features. (3 marks)',
        'Explain translation (protein synthesis). (5 marks)',
      ],
      trickyTerms: [
        { term: 'Okazaki fragments', definition: 'Short DNA fragments synthesized on lagging strand during replication; joined by DNA ligase' },
        { term: "Chargaff's rule", definition: 'In DNA: A=T and G=C; amount of purines equals pyrimidines' },
        { term: 'Codon', definition: 'Triplet of bases on mRNA that codes for a specific amino acid' },
        { term: 'Anticodon', definition: 'Triplet of bases on tRNA complementary to mRNA codon; brings correct amino acid' },
        { term: 'Splicing', definition: 'Removal of introns and joining of exons in pre-mRNA to form mature mRNA' },
      ],
    },
    quiz: {
      mcqs: [
        { id: 'mb-m1', question: 'DNA replication is called semi-conservative because:', options: ['Only half the DNA is replicated', 'Each new DNA has one old and one new strand', 'Replication occurs in semi-dark conditions', 'Only one strand acts as template'], correctIndex: 1, explanation: 'Semi-conservative = each daughter DNA molecule has one original (parental) strand and one newly synthesized strand. Proved by Meselson-Stahl experiment (1958).' },
        { id: 'mb-m2', question: 'The start codon in translation is:', options: ['UAA', 'UAG', 'AUG', 'UGA'], correctIndex: 2, explanation: 'AUG is the start codon that codes for methionine. It initiates translation. UAA, UAG, UGA are stop codons (terminate translation).' },
        { id: 'mb-m3', question: 'Which enzyme joins Okazaki fragments during DNA replication?', options: ['Helicase', 'DNA polymerase I', 'DNA ligase', 'Primase'], correctIndex: 2, explanation: 'DNA ligase joins Okazaki fragments on the lagging strand. Helicase unwinds DNA. DNA pol III synthesizes new strand. Primase makes RNA primer.' },
        { id: 'mb-m4', question: 'In DNA, adenine pairs with thymine by:', options: ['3 hydrogen bonds', '2 hydrogen bonds', '1 hydrogen bond', 'Covalent bonds'], correctIndex: 1, explanation: "A=T: 2 hydrogen bonds. G=C: 3 hydrogen bonds. This is Chargaff's rule. More G-C pairs = more stable DNA." },
        { id: 'mb-m5', question: 'The central dogma of molecular biology was proposed by:', options: ['Watson', 'Crick', 'Meselson', 'Nirenberg'], correctIndex: 1, explanation: 'Central dogma (DNA→RNA→Protein) was proposed by Francis Crick in 1958. Watson and Crick together proposed the DNA double helix structure in 1953.' },
      ],
      shortAnswers: [
        { id: 'mb-s1', question: 'What are the salient features of the genetic code?', sampleAnswer: '(1) Triplet: 3 bases = 1 codon. (2) Degenerate: multiple codons for same amino acid. (3) Universal: same in all organisms. (4) Non-overlapping: codons read sequentially. (5) Non-ambiguous: one codon = one amino acid. (6) AUG = start; UAA, UAG, UGA = stop codons.', explanation: 'Key features: triplet, degenerate, universal, non-overlapping, non-ambiguous. Remember AUG (start) and 3 stop codons.' },
        { id: 'mb-s2', question: 'What is the Meselson-Stahl experiment? What did it prove?', sampleAnswer: 'Meselson and Stahl (1958) grew E. coli in heavy nitrogen (15N) medium, then transferred to light nitrogen (14N). After one generation: hybrid DNA (15N-14N). After two generations: 50% hybrid + 50% light DNA. This proved DNA replication is semi-conservative.', explanation: 'Meselson-Stahl used 15N (heavy) and 14N (light) nitrogen. Hybrid DNA after 1st generation proved semi-conservative replication.' },
      ],
      longAnswer: {
        id: 'mb-l1',
        question: 'Describe the process of transcription in prokaryotes. How does it differ from eukaryotes?',
        sampleAnswer: "Transcription in Prokaryotes:\n1. Definition: Synthesis of RNA from DNA template by RNA polymerase.\n2. Template strand: 3'→5' strand of DNA used as template.\n3. Steps:\n   a. Initiation: RNA polymerase binds to promoter region (sigma factor helps).\n   b. Elongation: RNA pol moves 3'→5' on template; synthesizes mRNA 5'→3'.\n   c. Termination: RNA pol reaches terminator sequence → mRNA released.\n4. Product: mRNA (directly used for translation in prokaryotes).\n\nDifferences in Eukaryotes:\n- Transcription in nucleus; translation in cytoplasm.\n- Pre-mRNA formed → processing (capping, tailing, splicing) → mature mRNA.\n- Three RNA polymerases (I, II, III) for different RNAs.",
        explanation: 'Prokaryotes: one RNA pol, no processing, mRNA directly translated. Eukaryotes: three RNA pols, pre-mRNA processed (cap, tail, splicing) before translation.',
      },
    },
    diagrams: ['DNA Double Helix (Watson-Crick)', 'DNA Replication Fork', 'Transcription Process', 'Translation on Ribosome', 'Central Dogma'],
  },
  {
    id: 'evolution',
    name: 'Evolution',
    kingdomId: 'genetics',
    boardImportance: "Medium-high. Darwin's theory, Hardy-Weinberg principle, and evidences of evolution are common questions.",
    bossProbability: 3,
    characters: {
      hero: 'Charles Darwin',
      villain: 'Genetic Drift',
      sidekick: 'Natural Selection',
      finalBoss: 'Hardy-Weinberg Principle',
    },
    missions: [
      { level: 1, marks: '1-2 marks', task: 'What is natural selection? Give an example.' },
      { level: 1, marks: '1-2 marks', task: 'Define adaptive radiation. Give an example.' },
      { level: 2, marks: '3 marks', task: 'Explain Hardy-Weinberg principle and its significance.' },
      { level: 2, marks: '3 marks', task: 'What are the evidences of evolution? Explain any two.' },
      { level: 3, marks: '5 marks', task: "Describe Darwin's theory of natural selection with examples." },
    ],
    bossBattles: [
      {
        question: "Explain Darwin's theory of natural selection. Give suitable examples.",
        answerStructure: [
          '1. Overproduction: organisms produce more offspring than can survive',
          '2. Struggle for existence: competition for food, space, mates',
          '3. Variation: individuals differ in traits',
          '4. Natural selection: "survival of the fittest" — best-adapted survive',
          '5. Inheritance: favourable variations passed to offspring',
          '6. Speciation: accumulation of variations → new species',
          '7. Example: Industrial melanism in Biston betularia (peppered moth)',
        ],
        diagramReminder: 'Draw peppered moth example showing light vs dark moths on tree bark',
        keywords: ['natural selection', 'survival of the fittest', 'variation', 'adaptation', 'industrial melanism', 'speciation'],
      },
    ],
    xpReward: 500,
    rapidRevision: {
      cheatSheet: [
        'Origin of life: chemical evolution → Oparin-Haldane hypothesis; Miller-Urey experiment',
        "Darwin's theory: overproduction + variation + natural selection = evolution",
        'Industrial melanism: dark moths survived on soot-covered trees (natural selection)',
        'Hardy-Weinberg: allele frequencies constant in large, random-mating population',
        'Factors disturbing H-W equilibrium: mutation, migration, genetic drift, natural selection',
        "Adaptive radiation: diversification from common ancestor (e.g., Darwin's finches)",
        'Convergent evolution: similar structures in unrelated organisms (e.g., wings of bat & bird)',
        'Homologous organs: same origin, different function (e.g., forelimbs of vertebrates)',
        'Analogous organs: different origin, same function (e.g., wings of bat & insect)',
        'Fossils: evidence of evolution; Archaeopteryx = transitional fossil (reptile + bird)',
      ],
      probableQuestions: [
        "Explain Darwin's theory of natural selection. (5 marks)",
        'What is Hardy-Weinberg principle? What factors disturb it? (3 marks)',
        'Differentiate between homologous and analogous organs. (3 marks)',
        'What is adaptive radiation? Give examples. (3 marks)',
        'Describe Miller-Urey experiment and its significance. (3 marks)',
      ],
      trickyTerms: [
        { term: 'Genetic drift', definition: 'Random change in allele frequency in small populations; includes Founder effect and Bottleneck effect' },
        { term: 'Adaptive radiation', definition: "Evolution of different species from a common ancestor to fill different ecological niches (e.g., Darwin's finches)" },
        { term: 'Convergent evolution', definition: 'Development of similar traits in unrelated organisms due to similar environment (e.g., wings of bat and insect)' },
        { term: 'Industrial melanism', definition: 'Increase in dark-coloured moths in industrial areas due to natural selection (Biston betularia example)' },
        { term: 'Founder effect', definition: 'Loss of genetic variation when a small group establishes a new population; type of genetic drift' },
      ],
    },
    quiz: {
      mcqs: [
        { id: 'evo-m1', question: 'Industrial melanism in Biston betularia is an example of:', options: ['Genetic drift', 'Natural selection', 'Mutation', 'Genetic recombination'], correctIndex: 1, explanation: 'Industrial melanism is a classic example of natural selection. Dark moths survived better on soot-covered trees, while light moths were eaten by predators.' },
        { id: 'evo-m2', question: 'Archaeopteryx is considered a connecting link between:', options: ['Fish and amphibia', 'Amphibia and reptiles', 'Reptiles and birds', 'Birds and mammals'], correctIndex: 2, explanation: 'Archaeopteryx had features of both reptiles (teeth, clawed wings, long tail) and birds (feathers, wings). It is a transitional fossil between reptiles and birds.' },
        { id: 'evo-m3', question: 'Hardy-Weinberg equilibrium is disturbed by:', options: ['Large population size', 'Random mating', 'Natural selection', 'No mutation'], correctIndex: 2, explanation: 'Hardy-Weinberg equilibrium requires: large population, random mating, no mutation, no migration, no natural selection. Natural selection disturbs this equilibrium.' },
        { id: 'evo-m4', question: "Darwin's finches are an example of:", options: ['Convergent evolution', 'Adaptive radiation', 'Industrial melanism', 'Genetic drift'], correctIndex: 1, explanation: "Darwin's finches show adaptive radiation — different species evolved from a common ancestor to fill different ecological niches in Galapagos Islands." },
        { id: 'evo-m5', question: 'Miller-Urey experiment demonstrated:', options: ['DNA is genetic material', 'Abiotic synthesis of organic molecules', 'Semi-conservative replication', 'Protein synthesis'], correctIndex: 1, explanation: 'Miller-Urey experiment (1953) showed that organic molecules (amino acids) can be synthesized abiotically from inorganic molecules under early Earth conditions.' },
      ],
      shortAnswers: [
        { id: 'evo-s1', question: 'What is Hardy-Weinberg principle? Name the factors that disturb it.', sampleAnswer: 'Hardy-Weinberg principle states that allele and genotype frequencies in a population remain constant from generation to generation in the absence of evolutionary forces. Equation: p2 + 2pq + q2 = 1. Factors disturbing equilibrium: (1) Mutation, (2) Gene migration (gene flow), (3) Genetic drift, (4) Natural selection, (5) Non-random mating.', explanation: 'H-W = allele frequencies constant in ideal population. Five disturbing factors: mutation, migration, genetic drift, natural selection, non-random mating.' },
        { id: 'evo-s2', question: 'Differentiate between homologous and analogous organs.', sampleAnswer: 'Homologous organs: Same basic structure/origin but different functions. Evidence of divergent evolution. Example: forelimbs of whale, bat, horse, human — same bone structure but different functions. Analogous organs: Different structure/origin but same function. Evidence of convergent evolution. Example: wings of bat (modified forelimb) and wings of insect (outgrowth of body wall).', explanation: 'Homologous = same origin, different function (divergent evolution). Analogous = different origin, same function (convergent evolution).' },
      ],
      longAnswer: {
        id: 'evo-l1',
        question: 'Describe the evidences in favour of evolution.',
        sampleAnswer: "Evidences of Evolution:\n1. Morphological Evidence: Homologous organs (same structure, different function), Analogous organs (different structure, same function), Vestigial organs (reduced, non-functional).\n2. Palaeontological Evidence (Fossils): Archaeopteryx = transitional fossil between reptiles and birds.\n3. Embryological Evidence: Embryos of different vertebrates look similar in early stages.\n4. Biochemical Evidence: Similar DNA and proteins in related organisms.\n5. Biogeographical Evidence: Darwin's finches in Galapagos Islands — adaptive radiation.",
        explanation: 'Five types of evidence: Morphological (homologous/analogous/vestigial), Fossil, Embryological, Biochemical, Biogeographical. Give examples for each.',
      },
    },
    diagrams: ['Homologous Organs (Forelimbs)', "Darwin's Finches (Adaptive Radiation)", 'Industrial Melanism'],
  },
  {
    id: 'biotech-principles',
    name: 'Biotechnology: Principles and Processes',
    kingdomId: 'biotech',
    boardImportance: 'High importance! Recombinant DNA technology, restriction enzymes, and PCR are guaranteed questions.',
    bossProbability: 4,
    characters: {
      hero: 'Restriction Enzyme',
      villain: 'Restriction Barrier',
      sidekick: 'Plasmid Vector',
      finalBoss: 'Recombinant DNA Technology',
    },
    missions: [
      { level: 1, marks: '1-2 marks', task: 'What are restriction enzymes? Give an example.' },
      { level: 1, marks: '1-2 marks', task: 'What is a vector? Name two types of vectors.' },
      { level: 2, marks: '3 marks', task: 'Explain the process of PCR (Polymerase Chain Reaction).' },
      { level: 2, marks: '3 marks', task: 'What is gel electrophoresis? How is it used in biotechnology?' },
      { level: 3, marks: '5 marks', task: 'Explain the steps involved in recombinant DNA technology.' },
    ],
    bossBattles: [
      {
        question: 'Explain the steps involved in recombinant DNA technology (rDNA technology).',
        answerStructure: [
          '1. Isolation of DNA: extract DNA from donor organism',
          '2. Cutting DNA: restriction endonucleases cut DNA at specific palindromic sequences → sticky ends',
          '3. Amplification: PCR amplifies desired gene',
          '4. Ligation: DNA ligase joins insert DNA into vector (plasmid)',
          '5. Transformation: recombinant DNA introduced into host cell (E. coli)',
          '6. Selection: identify transformed cells (antibiotic resistance / blue-white screening)',
          '7. Expression: host cell expresses foreign gene → desired protein',
        ],
        diagramReminder: 'Draw flowchart: Donor DNA → Restriction enzyme → Sticky ends → Ligation with vector → Recombinant DNA → Host cell',
        keywords: ['restriction enzyme', 'palindromic sequence', 'sticky ends', 'DNA ligase', 'vector', 'transformation', 'recombinant DNA'],
      },
    ],
    xpReward: 500,
    rapidRevision: {
      cheatSheet: [
        'Biotechnology = use of living organisms/processes for useful products',
        'Restriction enzymes = molecular scissors; cut DNA at palindromic sequences',
        'EcoRI cuts at G-AATTC; creates sticky ends',
        'Vectors: plasmids, bacteriophages, cosmids, BAC, YAC',
        'PCR: denaturation (94°C) → annealing (55°C) → extension (72°C)',
        'Taq polymerase: heat-stable DNA polymerase from Thermus aquaticus',
        'Gel electrophoresis: separates DNA fragments by size; smaller = faster',
        'Transformation: introduction of recombinant DNA into host cell',
        'Blue-white screening: selects recombinant colonies (white = insert present)',
        'Bioreactor: large-scale production of recombinant proteins',
      ],
      probableQuestions: [
        'Explain recombinant DNA technology with diagram. (5 marks)',
        'What is PCR? Explain its steps. (3 marks)',
        'What are restriction enzymes? How do they work? (3 marks)',
        'Explain gel electrophoresis and its applications. (3 marks)',
        'What is a bioreactor? What are its components? (3 marks)',
      ],
      trickyTerms: [
        { term: 'Palindromic sequence', definition: "DNA sequence that reads the same on both strands in 5'→3' direction (e.g., GAATTC); recognition site for restriction enzymes" },
        { term: 'Sticky ends', definition: 'Single-stranded overhangs created by restriction enzymes; allow complementary base pairing for ligation' },
        { term: 'Competent cells', definition: 'Bacterial cells made capable of taking up foreign DNA by treatment with CaCl2' },
        { term: 'Selectable marker', definition: 'Gene in vector (e.g., antibiotic resistance) that allows selection of transformed cells' },
        { term: 'Ori (Origin of replication)', definition: 'Sequence in vector where DNA replication begins; ensures vector replicates in host cell' },
      ],
    },
    quiz: {
      mcqs: [
        { id: 'bp-m1', question: 'Restriction enzymes cut DNA at:', options: ['Random sites', 'Palindromic sequences', 'AT-rich regions', 'GC-rich regions'], correctIndex: 1, explanation: 'Restriction endonucleases recognize and cut DNA at specific palindromic sequences (e.g., EcoRI cuts at GAATTC). These are molecular scissors of biotechnology.' },
        { id: 'bp-m2', question: 'The heat-stable DNA polymerase used in PCR is:', options: ['DNA pol I', 'DNA pol III', 'Taq polymerase', 'RNA polymerase'], correctIndex: 2, explanation: 'Taq polymerase (from Thermus aquaticus) is heat-stable and works at 72°C (extension step of PCR). Regular DNA polymerase would denature at PCR temperatures.' },
        { id: 'bp-m3', question: 'In gel electrophoresis, DNA fragments migrate toward:', options: ['Negative electrode', 'Positive electrode', 'Both electrodes', 'Neither electrode'], correctIndex: 1, explanation: 'DNA is negatively charged (phosphate groups). In gel electrophoresis, DNA migrates toward the positive electrode (anode). Smaller fragments move faster.' },
        { id: 'bp-m4', question: 'Blue-white screening is used to:', options: ['Separate DNA fragments', 'Select recombinant colonies', 'Amplify DNA', 'Cut DNA'], correctIndex: 1, explanation: 'Blue-white screening: white colonies = recombinant (insert disrupts lacZ gene → no beta-galactosidase → no blue color). Blue colonies = non-recombinant.' },
        { id: 'bp-m5', question: 'Which of the following is NOT a component of a good cloning vector?', options: ['Origin of replication', 'Selectable marker', 'Restriction sites', 'Promoter for host gene'], correctIndex: 3, explanation: 'A good cloning vector needs: ori (replication), selectable marker (selection), restriction sites (cloning). A promoter for host gene is not a vector requirement.' },
      ],
      shortAnswers: [
        { id: 'bp-s1', question: 'What is PCR? Name the enzyme used and explain its significance.', sampleAnswer: 'PCR (Polymerase Chain Reaction) is a technique to amplify a specific DNA segment in vitro. Steps: (1) Denaturation at 94°C — DNA strands separate. (2) Annealing at 55°C — primers bind to template. (3) Extension at 72°C — Taq polymerase synthesizes new strand. Each cycle doubles DNA. Significance: amplifies tiny DNA samples for forensics, diagnosis, research.', explanation: 'PCR = 3 steps: Denaturation (94°C) → Annealing (55°C) → Extension (72°C). Taq polymerase is heat-stable. Each cycle doubles DNA.' },
        { id: 'bp-s2', question: 'What are the desirable features of a cloning vector?', sampleAnswer: 'Desirable features of a cloning vector: (1) Origin of replication (ori): allows autonomous replication in host. (2) Selectable marker: antibiotic resistance gene to identify transformed cells. (3) Cloning sites: restriction enzyme recognition sites for inserting foreign DNA. (4) Small size: for easy manipulation and high copy number.', explanation: 'Vector must have: ori (replication), selectable marker (selection), restriction sites (cloning). Small size is preferred.' },
      ],
      longAnswer: {
        id: 'bp-l1',
        question: 'Explain the process of recombinant DNA technology with a suitable diagram.',
        sampleAnswer: 'Recombinant DNA Technology:\n1. Isolation of Genetic Material (DNA): DNA extracted from donor organism using enzymes (lysozyme for bacteria, cellulase for plants).\n2. Cutting DNA with Restriction Enzymes: Restriction endonucleases cut donor DNA and vector at same palindromic sequence → complementary sticky ends formed.\n3. Amplification by PCR: Desired gene amplified using PCR if needed.\n4. Ligation: DNA ligase joins donor DNA fragment into vector (plasmid) → Recombinant DNA formed.\n5. Transformation: Recombinant DNA introduced into competent host cells (E. coli treated with CaCl2) by heat shock or electroporation.\n6. Selection of Recombinants: Antibiotic resistance / blue-white screening used to identify transformed cells with insert.\n7. Expression: Host cell expresses foreign gene → desired protein produced.\n8. Downstream Processing: Protein isolated, purified, formulated.\nApplications: Insulin production, vaccines, gene therapy.',
        explanation: 'Remember 8 steps: Isolation → Cutting → Amplification → Ligation → Transformation → Selection → Expression → Downstream processing.',
      },
    },
    diagrams: ['Restriction Enzyme Action (EcoRI)', 'PCR Steps', 'Recombinant DNA Technology Flowchart', 'Gel Electrophoresis'],
  },
  {
    id: 'biotech-applications',
    name: 'Biotechnology and its Applications',
    kingdomId: 'biotech',
    boardImportance: 'High! Bt crops, insulin production, gene therapy, and bioethics are very common board questions.',
    bossProbability: 4,
    characters: {
      hero: 'Bt Toxin',
      villain: 'Biopiracy',
      sidekick: 'Transgenic Organisms',
      finalBoss: 'Gene Therapy',
    },
    missions: [
      { level: 1, marks: '1-2 marks', task: 'What is Bt cotton? How does it resist pests?' },
      { level: 1, marks: '1-2 marks', task: 'What is gene therapy? Give an example.' },
      { level: 2, marks: '3 marks', task: 'How is human insulin produced using recombinant DNA technology?' },
      { level: 2, marks: '3 marks', task: 'What are transgenic animals? Give two examples with uses.' },
      { level: 3, marks: '5 marks', task: 'Explain the applications of biotechnology in agriculture.' },
    ],
    bossBattles: [
      {
        question: 'Explain the applications of biotechnology in agriculture with examples.',
        answerStructure: [
          '1. Bt crops: Bacillus thuringiensis toxin gene → pest resistance (Bt cotton, Bt brinjal)',
          '2. Herbicide-resistant crops: glyphosate-resistant crops',
          '3. Virus-resistant plants: coat protein gene introduced',
          '4. Golden Rice: beta-carotene producing rice (Vitamin A)',
          '5. Nitrogen fixation: nif gene transfer to non-legumes',
          '6. Biofortification: improved nutritional quality',
          '7. Concerns: biopiracy, biodiversity loss, ethical issues',
        ],
        diagramReminder: 'Draw Bt toxin mechanism: Bt gene → cry protein → activated in alkaline gut → pore formation → insect death',
        keywords: ['Bt toxin', 'cry protein', 'transgenic', 'biofortification', 'Golden Rice', 'biopiracy'],
      },
    ],
    xpReward: 500,
    rapidRevision: {
      cheatSheet: [
        'Bt toxin: cry protein from Bacillus thuringiensis; kills insects by pore formation in gut',
        'Bt cotton: resistant to bollworm; Bt brinjal: resistant to shoot borer',
        'Human insulin: A and B chains produced separately in E. coli → combined',
        'Gene therapy: correcting genetic defects by introducing normal gene (e.g., ADA deficiency)',
        'ADA deficiency: first gene therapy trial; adenosine deaminase gene introduced',
        'Transgenic animals: Rosie (human protein in milk), transgenic mice for research',
        'Golden Rice: beta-carotene gene from daffodil; addresses Vitamin A deficiency',
        'Biopiracy: use of bio-resources without proper authorization/compensation',
        'GEAC: Genetic Engineering Appraisal Committee; approves GM organisms in India',
        'RNAi: RNA interference; silences specific genes using dsRNA',
      ],
      probableQuestions: [
        'How is human insulin produced by rDNA technology? (3 marks)',
        'What is gene therapy? Explain with ADA deficiency example. (3 marks)',
        'Explain Bt crops and their mechanism of pest resistance. (3 marks)',
        'What is biopiracy? Give examples. (2 marks)',
        'Explain applications of biotechnology in agriculture. (5 marks)',
      ],
      trickyTerms: [
        { term: 'Cry proteins', definition: 'Crystalline proteins (Bt toxin) produced by Bacillus thuringiensis; toxic to specific insects when activated in alkaline gut' },
        { term: 'RNAi', definition: 'RNA interference — cellular defense mechanism using dsRNA to silence specific gene expression; used in pest control' },
        { term: 'Biopiracy', definition: 'Unauthorized use of bio-resources or traditional knowledge of a country without proper authorization or benefit sharing' },
        { term: 'GEAC', definition: 'Genetic Engineering Appraisal Committee — Indian body that approves GM organisms for research and commercial release' },
        { term: 'Molecular diagnosis', definition: 'Detection of diseases at molecular level using PCR, ELISA, DNA probes before symptoms appear' },
      ],
    },
    quiz: {
      mcqs: [
        { id: 'ba-m1', question: 'Bt toxin is produced by:', options: ['Bacillus subtilis', 'Bacillus thuringiensis', 'E. coli', 'Agrobacterium'], correctIndex: 1, explanation: 'Bt toxin (cry protein) is produced by Bacillus thuringiensis. The cry gene is introduced into crops to make them pest-resistant (e.g., Bt cotton).' },
        { id: 'ba-m2', question: 'The first clinical gene therapy was given for:', options: ['Haemophilia', 'ADA deficiency', 'Sickle cell anaemia', 'Cystic fibrosis'], correctIndex: 1, explanation: "First gene therapy trial was for ADA (Adenosine Deaminase) deficiency — a type of SCID. Normal ADA gene was introduced into patient's lymphocytes." },
        { id: 'ba-m3', question: 'Golden Rice is rich in:', options: ['Vitamin C', 'Vitamin D', 'Beta-carotene (Vitamin A precursor)', 'Iron'], correctIndex: 2, explanation: 'Golden Rice is a transgenic rice variety engineered to produce beta-carotene (precursor of Vitamin A) using genes from daffodil and bacteria.' },
        { id: 'ba-m4', question: 'GEAC stands for:', options: ['Gene Expression Approval Committee', 'Genetic Engineering Appraisal Committee', 'Genetically Engineered Agriculture Council', 'Gene Editing Advisory Committee'], correctIndex: 1, explanation: 'GEAC = Genetic Engineering Appraisal Committee. It is the Indian government body that approves GM organisms for research and commercial release.' },
        { id: 'ba-m5', question: 'Human insulin produced by rDNA technology is called:', options: ['Humulin', 'Insulin A', 'Bt insulin', 'Recombinase'], correctIndex: 0, explanation: 'Humulin is the brand name for human insulin produced by recombinant DNA technology using E. coli. It replaced animal insulin in diabetes treatment.' },
      ],
      shortAnswers: [
        { id: 'ba-s1', question: 'How is human insulin produced using recombinant DNA technology?', sampleAnswer: 'Human insulin has two chains: A (21 amino acids) and B (30 amino acids) connected by disulfide bonds. Process: (1) Insulin A and B chain genes synthesized separately. (2) Each gene inserted into plasmid vector. (3) Introduced into E. coli. (4) E. coli produces A and B chains separately. (5) Chains extracted, purified, disulfide bonds formed → active insulin (Humulin).', explanation: 'Key: A and B chains produced separately in E. coli → combined to form active insulin. Brand name: Humulin.' },
        { id: 'ba-s2', question: 'What is biopiracy? Give an example.', sampleAnswer: 'Biopiracy is the unauthorized use of biological resources or traditional knowledge of a country by multinational companies without proper authorization or benefit sharing. Example: (1) Basmati rice patent by RiceTec Inc. (USA) — challenged by India. (2) Turmeric patent for wound healing — revoked after India proved prior knowledge.', explanation: 'Biopiracy = unauthorized use of bio-resources without compensation. Examples: Basmati, turmeric, neem patents by foreign companies.' },
      ],
      longAnswer: {
        id: 'ba-l1',
        question: 'Explain the mechanism of action of Bt toxin in pest control. How are Bt crops developed?',
        sampleAnswer: 'Bt Toxin and Bt Crops:\nMechanism of Bt Toxin:\n1. Bacillus thuringiensis produces Bt toxin as inactive protoxin (cry protein).\n2. When insects eat Bt crops, protoxin enters alkaline gut of insect.\n3. Alkaline conditions activate the toxin.\n4. Activated toxin binds to epithelial cells of midgut.\n5. Creates pores in cell membrane → cell swells and lyses.\n6. Insect stops feeding and dies.\n7. Bt toxin is specific to insects (not harmful to humans/animals — our gut is acidic).\n\nDevelopment of Bt Crops:\n1. cry gene isolated from Bacillus thuringiensis.\n2. Gene cloned into Ti plasmid of Agrobacterium tumefaciens (vector).\n3. Agrobacterium infects plant cells → cry gene integrated into plant genome.\n4. Transgenic plants selected and grown.\nExamples: Bt cotton (resistant to bollworm), Bt brinjal (resistant to shoot borer).',
        explanation: 'Bt toxin mechanism: inactive protoxin → activated in alkaline insect gut → pore formation → insect death. Bt crops developed using Agrobacterium as vector.',
      },
    },
    diagrams: ['Bt Toxin Mechanism', 'Human Insulin Production (rDNA)', 'Gene Therapy Process'],
  },
  {
    id: 'organisms-populations',
    name: 'Organisms and Populations',
    kingdomId: 'ecology',
    boardImportance: 'Medium-high. Population growth models (logistic/exponential) and adaptations are common questions.',
    bossProbability: 3,
    characters: {
      hero: 'Population',
      villain: 'Carrying Capacity',
      sidekick: 'Natality',
      finalBoss: 'Logistic Growth Model',
    },
    missions: [
      { level: 1, marks: '1-2 marks', task: 'Define population. What is natality and mortality?' },
      { level: 1, marks: '1-2 marks', task: 'What is carrying capacity (K)? What is age pyramid?' },
      { level: 2, marks: '3 marks', task: 'Differentiate between exponential and logistic growth.' },
      { level: 2, marks: '3 marks', task: 'Explain any three adaptations of desert animals.' },
      { level: 3, marks: '5 marks', task: 'Explain population interactions: predation, competition, mutualism, commensalism.' },
    ],
    bossBattles: [
      {
        question: 'Explain exponential and logistic growth models of population. Draw growth curves.',
        answerStructure: [
          '1. Exponential growth: unlimited resources; J-shaped curve; dN/dt = rN',
          '2. Logistic growth: limited resources; S-shaped (sigmoid) curve; dN/dt = rN(K-N)/K',
          '3. K = carrying capacity; N = population size; r = intrinsic rate of increase',
          '4. Logistic: slow growth → rapid growth → plateau at K',
          '5. Draw J-curve (exponential) and S-curve (logistic) on same graph',
        ],
        diagramReminder: 'Draw J-shaped curve (exponential) and S-shaped curve (logistic) with K marked',
        keywords: ['exponential growth', 'logistic growth', 'carrying capacity', 'J-shaped curve', 'S-shaped curve', 'intrinsic rate of increase'],
      },
    ],
    xpReward: 500,
    rapidRevision: {
      cheatSheet: [
        'Population = group of individuals of same species in same area at same time',
        'Natality = birth rate; Mortality = death rate; Immigration + Natality = growth',
        'Exponential growth: J-shaped curve; dN/dt = rN; unlimited resources',
        'Logistic growth: S-shaped curve; dN/dt = rN(K-N)/K; limited resources',
        'K = carrying capacity; population stabilizes at K',
        'Age pyramid: expanding (young), stable, declining (old)',
        'Predation: +/- interaction; prey-predator coevolution',
        "Competition: -/- interaction; Gause's competitive exclusion principle",
        'Mutualism: +/+ interaction (e.g., lichens, mycorrhizae)',
        'Commensalism: +/0 interaction (e.g., orchid on tree)',
      ],
      probableQuestions: [
        'Explain logistic growth model with diagram. (3 marks)',
        'Differentiate between exponential and logistic growth. (3 marks)',
        'Explain population interactions with examples. (5 marks)',
        'What are adaptations? Explain adaptations of desert animals. (3 marks)',
        'What is age pyramid? Explain its types. (2 marks)',
      ],
      trickyTerms: [
        { term: 'Carrying capacity (K)', definition: 'Maximum population size that an environment can support indefinitely given available resources' },
        { term: 'Intrinsic rate of increase (r)', definition: 'Maximum rate of population growth under ideal conditions; r = birth rate - death rate' },
        { term: 'Competitive exclusion principle', definition: "Gause's principle: two species competing for same resources cannot coexist; one will be excluded" },
        { term: 'Commensalism', definition: 'Interaction where one species benefits (+) and other is neither harmed nor benefited (0). Example: orchid on tree' },
        { term: 'Amensalism', definition: 'Interaction where one species is harmed (-) and other is unaffected (0). Example: Penicillium inhibiting bacteria' },
      ],
    },
    quiz: {
      mcqs: [
        { id: 'op-m1', question: 'Logistic growth curve is:', options: ['J-shaped', 'S-shaped (sigmoid)', 'Linear', 'Exponential'], correctIndex: 1, explanation: 'Logistic growth produces an S-shaped (sigmoid) curve. Population grows slowly, then rapidly, then levels off at carrying capacity (K).' },
        { id: 'op-m2', question: "Gause's competitive exclusion principle states that:", options: ['Two species can coexist if resources are unlimited', 'Two species competing for same resources cannot coexist', 'Predators always eliminate prey', 'Mutualism always leads to speciation'], correctIndex: 1, explanation: "Gause's principle: two species competing for identical resources cannot coexist indefinitely. One species will outcompete and exclude the other." },
        { id: 'op-m3', question: 'Mycorrhizae is an example of:', options: ['Predation', 'Competition', 'Mutualism', 'Commensalism'], correctIndex: 2, explanation: 'Mycorrhizae = mutualistic association between fungi and plant roots. Fungi get carbohydrates from plant; plant gets minerals from fungi. Both benefit (+/+).' },
        { id: 'op-m4', question: 'In the logistic growth equation dN/dt = rN(K-N)/K, K represents:', options: ['Intrinsic rate of increase', 'Population size', 'Carrying capacity', 'Birth rate'], correctIndex: 2, explanation: 'K = carrying capacity = maximum population size the environment can support. When N approaches K, growth rate approaches zero.' },
        { id: 'op-m5', question: 'An orchid growing on a mango tree is an example of:', options: ['Parasitism', 'Mutualism', 'Commensalism', 'Competition'], correctIndex: 2, explanation: 'Orchid on mango tree = commensalism (+/0). Orchid benefits (gets support, light). Mango tree is neither harmed nor benefited.' },
      ],
      shortAnswers: [
        { id: 'op-s1', question: 'Differentiate between exponential and logistic growth.', sampleAnswer: 'Exponential growth: occurs when resources are unlimited; J-shaped curve; equation: dN/dt = rN; population grows indefinitely. Logistic growth: occurs when resources are limited; S-shaped (sigmoid) curve; equation: dN/dt = rN(K-N)/K; population stabilizes at carrying capacity (K). Logistic growth is more realistic in nature.', explanation: 'Exponential = J-curve, unlimited resources, dN/dt = rN. Logistic = S-curve, limited resources, dN/dt = rN(K-N)/K, stabilizes at K.' },
        { id: 'op-s2', question: 'What is predation? What are its ecological roles?', sampleAnswer: 'Predation is an interaction where one organism (predator) kills and eats another (prey). It is a +/- interaction. Ecological roles: (1) Controls prey population size. (2) Maintains species diversity. (3) Acts as natural selection pressure on prey. (4) Energy transfer between trophic levels.', explanation: 'Predation = +/- interaction. Roles: population control, maintains diversity, natural selection, energy transfer.' },
      ],
      longAnswer: {
        id: 'op-l1',
        question: 'Explain the different types of population interactions with examples.',
        sampleAnswer: "Population Interactions:\n1. Predation (+/-): Predator benefits; prey is harmed. Example: lion-deer. Prey evolves defense; predator evolves better hunting.\n2. Competition (-/-): Both species harmed. Interspecific competition for same resources. Gause's competitive exclusion principle.\n3. Mutualism (+/+): Both species benefit. Example: Lichens = algae + fungi; Mycorrhizae = fungi + plant roots.\n4. Commensalism (+/0): One benefits, other unaffected. Example: Orchid on mango tree; Barnacles on whale.\n5. Parasitism (+/-): Parasite benefits; host harmed. Example: Cuscuta on host plant; Plasmodium in humans.\n6. Amensalism (-/0): One harmed, other unaffected. Example: Penicillium secretes penicillin → inhibits bacteria.",
        explanation: 'Six interactions: Predation (+/-), Competition (-/-), Mutualism (+/+), Commensalism (+/0), Parasitism (+/-), Amensalism (-/0). Give examples for each.',
      },
    },
    diagrams: ['J-shaped vs S-shaped Growth Curves', 'Age Pyramids (3 types)', 'Population Interaction Table'],
  },
  {
    id: 'ecosystem',
    name: 'Ecosystem',
    kingdomId: 'ecology',
    boardImportance: 'High! Food chains, energy flow, nutrient cycles (carbon, nitrogen) are very common board questions.',
    bossProbability: 4,
    characters: {
      hero: 'Producers',
      villain: 'Decomposers',
      sidekick: 'Consumers',
      finalBoss: 'Biogeochemical Cycles',
    },
    missions: [
      { level: 1, marks: '1-2 marks', task: 'Define ecosystem. What is a food chain?' },
      { level: 1, marks: '1-2 marks', task: "What is GPP and NPP? What is 10% law?" },
      { level: 2, marks: '3 marks', task: 'Explain the carbon cycle with diagram.' },
      { level: 2, marks: '3 marks', task: 'What is ecological succession? Differentiate primary and secondary.' },
      { level: 3, marks: '5 marks', task: "Explain energy flow in an ecosystem. What is 10% law?" },
    ],
    bossBattles: [
      {
        question: "Explain energy flow in an ecosystem. What is Lindeman's 10% law?",
        answerStructure: [
          '1. Energy enters ecosystem as sunlight → captured by producers (photosynthesis)',
          '2. GPP = total energy fixed; NPP = GPP - Respiration',
          '3. Energy flows: Producers → Primary consumers → Secondary → Tertiary',
          '4. 10% law (Lindeman, 1942): only 10% energy transferred to next trophic level',
          '5. 90% lost as heat, respiration, excretion',
          '6. Draw energy pyramid showing 10% transfer',
          '7. Unidirectional flow: energy cannot be recycled',
        ],
        diagramReminder: 'Draw pyramid of energy showing 10% transfer: 1000J → 100J → 10J → 1J',
        keywords: ['GPP', 'NPP', '10% law', 'Lindeman', 'trophic level', 'energy pyramid', 'unidirectional'],
      },
    ],
    xpReward: 500,
    rapidRevision: {
      cheatSheet: [
        'Ecosystem = biotic + abiotic components interacting together',
        'Producers (autotrophs) → Primary consumers → Secondary → Tertiary consumers',
        'GPP = total photosynthesis; NPP = GPP - Respiration (available for consumers)',
        '10% law (Lindeman): only 10% energy transferred to next trophic level',
        'Energy flow is unidirectional; matter cycles are cyclic',
        'Carbon cycle: photosynthesis (CO2 → organic) + respiration/decomposition (organic → CO2)',
        'Nitrogen cycle: N2 fixation → nitrification → assimilation → denitrification',
        'Ecological succession: gradual change in species composition over time',
        'Primary succession: bare rock; Pioneer species = lichens',
        'Secondary succession: disturbed area with soil; faster than primary',
      ],
      probableQuestions: [
        'Explain energy flow in ecosystem with 10% law. (5 marks)',
        'Describe the carbon cycle with diagram. (3 marks)',
        'What is ecological succession? Differentiate primary and secondary. (3 marks)',
        'What is GPP and NPP? How are they related? (2 marks)',
        'Explain the nitrogen cycle. (3 marks)',
      ],
      trickyTerms: [
        { term: 'GPP (Gross Primary Productivity)', definition: 'Total rate of photosynthesis including respiration losses; total energy fixed by producers' },
        { term: 'NPP (Net Primary Productivity)', definition: 'GPP minus respiration losses; energy available to consumers; NPP = GPP - R' },
        { term: 'Detritivores', definition: 'Organisms that feed on dead organic matter (detritus); e.g., earthworms, millipedes' },
        { term: 'Ecological succession', definition: 'Sequential change in species composition of a community over time until climax community is reached' },
        { term: 'Climax community', definition: 'Final stable community in ecological succession; in equilibrium with environment' },
      ],
    },
    quiz: {
      mcqs: [
        { id: 'eco-m1', question: "Lindeman's 10% law states that:", options: ['10% of energy is lost as heat', '10% energy is transferred to next trophic level', '10% of organisms survive', '10% of food is digested'], correctIndex: 1, explanation: "Lindeman's 10% law (1942): Only 10% of energy at one trophic level is transferred to the next. 90% is lost as heat, respiration, and excretion." },
        { id: 'eco-m2', question: 'Pioneer species in primary succession on bare rock are:', options: ['Grasses', 'Shrubs', 'Lichens', 'Trees'], correctIndex: 2, explanation: 'Lichens are pioneer species in primary succession on bare rock. They break down rock, add organic matter, and prepare soil for subsequent species.' },
        { id: 'eco-m3', question: 'NPP = GPP minus:', options: ['Photosynthesis', 'Respiration', 'Decomposition', 'Transpiration'], correctIndex: 1, explanation: 'NPP (Net Primary Productivity) = GPP (Gross Primary Productivity) - Respiration. NPP is the energy available to consumers after producers use some for their own respiration.' },
        { id: 'eco-m4', question: 'Energy flow in an ecosystem is:', options: ['Cyclic', 'Bidirectional', 'Unidirectional', 'Multidirectional'], correctIndex: 2, explanation: 'Energy flow is unidirectional — from sun → producers → consumers. Energy cannot be recycled. Matter (nutrients) cycles, but energy flows in one direction.' },
        { id: 'eco-m5', question: 'Which process converts atmospheric N2 to ammonia?', options: ['Nitrification', 'Denitrification', 'Nitrogen fixation', 'Ammonification'], correctIndex: 2, explanation: 'Nitrogen fixation converts atmospheric N2 to ammonia (NH3). Done by Rhizobium (symbiotic), Azotobacter (free-living), and lightning.' },
      ],
      shortAnswers: [
        { id: 'eco-s1', question: 'What is ecological succession? Differentiate between primary and secondary succession.', sampleAnswer: 'Ecological succession is the sequential change in species composition of a community over time until a stable climax community is reached. Primary succession: begins on bare, lifeless substrate (bare rock); no soil present; pioneer species = lichens; very slow process. Secondary succession: begins on disturbed area that had previous community; soil present; faster than primary; pioneer species = grasses.', explanation: 'Primary = bare substrate, no soil, lichens as pioneers, slow. Secondary = disturbed area, soil present, grasses as pioneers, faster.' },
        { id: 'eco-s2', question: 'Explain the role of decomposers in an ecosystem.', sampleAnswer: 'Decomposers (bacteria, fungi) break down dead organic matter (detritus) into inorganic substances. Roles: (1) Nutrient cycling — release minerals back to soil for producers. (2) Decomposition of dead organisms prevents accumulation of organic matter. (3) Humus formation — improves soil fertility. (4) Complete the biogeochemical cycles (carbon, nitrogen).', explanation: 'Decomposers = nutrient recyclers. They break down dead matter → release minerals → available for producers. Essential for biogeochemical cycles.' },
      ],
      longAnswer: {
        id: 'eco-l1',
        question: 'Describe the carbon cycle with a labelled diagram.',
        sampleAnswer: 'Carbon Cycle:\nCarbon exists as CO2 in atmosphere and as carbonate in ocean/rocks.\nProcesses:\n1. Photosynthesis: Producers fix CO2 → organic carbon (glucose). CO2 + H2O → C6H12O6 + O2.\n2. Respiration: All organisms release CO2 back to atmosphere.\n3. Decomposition: Decomposers break down dead organic matter → CO2 released.\n4. Combustion: Burning of fossil fuels → large amounts of CO2 released.\n5. Ocean exchange: CO2 dissolves in ocean water and is released from ocean.\n6. Sedimentation: Marine organisms → calcium carbonate shells → limestone (long-term storage).\nHuman Impact: Burning fossil fuels + deforestation → increased CO2 → greenhouse effect → global warming.',
        explanation: 'Carbon cycle: CO2 fixed by photosynthesis → organic carbon → released by respiration/decomposition/combustion → back to atmosphere.',
      },
    },
    diagrams: ['Food Chain and Food Web', 'Energy Pyramid (10% law)', 'Carbon Cycle', 'Nitrogen Cycle', 'Ecological Succession Stages'],
  },
  {
    id: 'biodiversity',
    name: 'Biodiversity and Conservation',
    kingdomId: 'ecology',
    boardImportance: 'Medium-high. Biodiversity hotspots, threats, and conservation methods are common questions.',
    bossProbability: 3,
    characters: {
      hero: 'Biodiversity',
      villain: 'Habitat Destruction',
      sidekick: 'Protected Areas',
      finalBoss: 'Extinction Crisis',
    },
    missions: [
      { level: 1, marks: '1-2 marks', task: 'Define biodiversity. What are the three levels of biodiversity?' },
      { level: 1, marks: '1-2 marks', task: 'What is a biodiversity hotspot? Name two hotspots in India.' },
      { level: 2, marks: '3 marks', task: 'Explain the threats to biodiversity (HIPPO).' },
      { level: 2, marks: '3 marks', task: 'Differentiate between in-situ and ex-situ conservation.' },
      { level: 3, marks: '5 marks', task: 'Explain the importance of biodiversity and methods of conservation.' },
    ],
    bossBattles: [
      {
        question: 'Explain the importance of biodiversity and the methods used for its conservation.',
        answerStructure: [
          '1. Importance: ecosystem services, food, medicine, aesthetic, ethical value',
          '2. Threats: HIPPO — Habitat loss, Invasive species, Pollution, Population, Overexploitation',
          '3. In-situ conservation: protection in natural habitat (national parks, sanctuaries, biosphere reserves)',
          '4. Ex-situ conservation: outside natural habitat (zoos, botanical gardens, seed banks, cryopreservation)',
          '5. Hotspots: 34 globally; India has 4 (Western Ghats, Eastern Himalayas, Indo-Burma, Sundaland)',
          '6. Sacred groves: traditional conservation',
        ],
        diagramReminder: 'Draw table comparing in-situ vs ex-situ conservation with examples',
        keywords: ['biodiversity hotspot', 'in-situ', 'ex-situ', 'HIPPO', 'national park', 'biosphere reserve', 'sacred groves'],
      },
    ],
    xpReward: 500,
    rapidRevision: {
      cheatSheet: [
        'Biodiversity = variety of life; 3 levels: genetic, species, ecosystem',
        'India: 2.4% land area; 8.1% species diversity; 12 mega-diversity countries',
        'Biodiversity hotspots: 34 globally; high endemism + high threat',
        "India's hotspots: Western Ghats, Eastern Himalayas, Indo-Burma, Sundaland",
        'HIPPO: Habitat loss, Invasive species, Pollution, Population growth, Overexploitation',
        'In-situ: national parks, wildlife sanctuaries, biosphere reserves, sacred groves',
        'Ex-situ: zoos, botanical gardens, seed banks, cryopreservation',
        'IUCN Red List: Extinct, Critically Endangered, Endangered, Vulnerable',
        'Convention on Biological Diversity (CBD): 1992, Rio de Janeiro',
        'India: Wildlife Protection Act 1972; Project Tiger, Project Elephant',
      ],
      probableQuestions: [
        'Explain biodiversity and its conservation methods. (5 marks)',
        'What are biodiversity hotspots? Name Indian hotspots. (3 marks)',
        'Differentiate between in-situ and ex-situ conservation. (3 marks)',
        'What are the threats to biodiversity? Explain HIPPO. (3 marks)',
        'What is the IUCN Red List? Name the categories. (2 marks)',
      ],
      trickyTerms: [
        { term: 'Endemism', definition: 'Species found only in a particular geographic area and nowhere else in the world' },
        { term: 'IUCN Red List', definition: 'International Union for Conservation of Nature list categorizing species by extinction risk' },
        { term: 'Sacred groves', definition: 'Forest patches protected by local communities for religious/cultural reasons; traditional conservation' },
        { term: 'Biosphere reserve', definition: 'Large protected area with core zone (no human activity), buffer zone, and transition zone' },
        { term: 'Ex-situ conservation', definition: 'Conservation of species outside their natural habitat in zoos, botanical gardens, seed banks' },
      ],
    },
    quiz: {
      mcqs: [
        { id: 'bio-m1', question: 'The number of biodiversity hotspots in the world is:', options: ['18', '25', '34', '42'], correctIndex: 2, explanation: 'There are 34 biodiversity hotspots in the world. These are areas with high species richness, high endemism, and significant habitat loss (>70% original habitat lost).' },
        { id: 'bio-m2', question: 'In-situ conservation includes:', options: ['Zoos', 'Botanical gardens', 'National parks', 'Seed banks'], correctIndex: 2, explanation: 'In-situ conservation = protection in natural habitat. Includes national parks, wildlife sanctuaries, biosphere reserves, sacred groves. Zoos and botanical gardens are ex-situ.' },
        { id: 'bio-m3', question: 'HIPPO stands for threats to biodiversity. What does the first H stand for?', options: ['Hunting', 'Habitat loss', 'Hybridization', 'Herbicides'], correctIndex: 1, explanation: 'HIPPO = Habitat loss (H), Invasive species (I), Pollution (P), Population growth (P), Overexploitation (O). Habitat loss is the single biggest threat to biodiversity.' },
        { id: 'bio-m4', question: "Which of the following is NOT a biodiversity hotspot in India?", options: ['Western Ghats', 'Eastern Himalayas', 'Thar Desert', 'Indo-Burma'], correctIndex: 2, explanation: "India's 4 biodiversity hotspots are: Western Ghats, Eastern Himalayas, Indo-Burma, and Sundaland (Nicobar Islands). Thar Desert is not a hotspot." },
        { id: 'bio-m5', question: 'Convention on Biological Diversity (CBD) was signed in:', options: ['1972', '1987', '1992', '2002'], correctIndex: 2, explanation: 'Convention on Biological Diversity (CBD) was signed at the Earth Summit in Rio de Janeiro in 1992. It aims to conserve biodiversity and ensure sustainable use.' },
      ],
      shortAnswers: [
        { id: 'bio-s1', question: 'What is a biodiversity hotspot? Name the four hotspots in India.', sampleAnswer: "A biodiversity hotspot is a region with exceptionally high species richness and endemism that has lost more than 70% of its original habitat. India's four hotspots: (1) Western Ghats, (2) Eastern Himalayas, (3) Indo-Burma, (4) Sundaland (Nicobar Islands).", explanation: 'Hotspot criteria: high endemism (1500+ endemic plants) + high threat (70%+ habitat lost). India has 4 hotspots.' },
        { id: 'bio-s2', question: 'Differentiate between in-situ and ex-situ conservation.', sampleAnswer: 'In-situ conservation: protection of species in their natural habitat. Examples: national parks (Jim Corbett, Kaziranga), wildlife sanctuaries, biosphere reserves, sacred groves. Ex-situ conservation: protection of species outside their natural habitat. Examples: zoos, botanical gardens, seed banks (cryopreservation), wildlife safari parks. In-situ is preferred as it maintains natural ecosystem.', explanation: 'In-situ = in natural habitat (national parks, sanctuaries). Ex-situ = outside natural habitat (zoos, seed banks). In-situ is preferred.' },
      ],
      longAnswer: {
        id: 'bio-l1',
        question: 'Explain the importance of biodiversity and the various methods used for its conservation.',
        sampleAnswer: 'Importance of Biodiversity:\n1. Ecosystem services: clean air, water purification, soil formation, pollination.\n2. Food: wild relatives of crops provide genetic diversity for breeding.\n3. Medicine: 25% drugs derived from plants (e.g., quinine, morphine).\n4. Industrial products: rubber, cotton, timber, dyes.\n5. Aesthetic and cultural value: ecotourism, recreation.\n6. Ethical value: every species has right to exist.\n\nThreats (HIPPO): Habitat loss, Invasive species, Pollution, Population growth, Overexploitation.\n\nConservation Methods:\nIn-situ Conservation: National parks, Wildlife sanctuaries, Biosphere reserves, Sacred groves.\nEx-situ Conservation: Zoos, Botanical gardens, Seed banks, Cryopreservation.\nInternational efforts: CBD (1992), CITES, IUCN Red List.',
        explanation: 'Importance: ecosystem services, food, medicine, aesthetic, ethical. Threats: HIPPO. Conservation: in-situ (national parks, sanctuaries) + ex-situ (zoos, seed banks).',
      },
    },
    diagrams: ['Biodiversity Hotspots Map (India)', 'In-situ vs Ex-situ Conservation Table', 'IUCN Categories'],
  },
];

export function getChapterById(id: string): Chapter | undefined {
  return CHAPTERS.find(c => c.id === id);
}

export function getKingdomById(id: KingdomId): Kingdom | undefined {
  return KINGDOMS.find(k => k.id === id);
}

export function getChaptersByKingdom(kingdomId: KingdomId): Chapter[] {
  return CHAPTERS.filter(c => c.kingdomId === kingdomId);
}

export const RANK_THRESHOLDS = {
  Bronze: 0,
  Silver: 1500,
  Gold: 3000,
  Topper: 5000,
};

export type Rank = 'Bronze' | 'Silver' | 'Gold' | 'Topper';

export function getRankFromXP(xp: number): Rank {
  if (xp >= RANK_THRESHOLDS.Topper) return 'Topper';
  if (xp >= RANK_THRESHOLDS.Gold) return 'Gold';
  if (xp >= RANK_THRESHOLDS.Silver) return 'Silver';
  return 'Bronze';
}

export function getNextRankThreshold(xp: number): { rank: Rank; threshold: number } | null {
  if (xp < RANK_THRESHOLDS.Silver) return { rank: 'Silver', threshold: RANK_THRESHOLDS.Silver };
  if (xp < RANK_THRESHOLDS.Gold) return { rank: 'Gold', threshold: RANK_THRESHOLDS.Gold };
  if (xp < RANK_THRESHOLDS.Topper) return { rank: 'Topper', threshold: RANK_THRESHOLDS.Topper };
  return null;
}
