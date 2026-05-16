export type Lang = "en" | "zh";
export type Bi = { en: string; zh: string };

export type Domain = {
  id: string;
  symbol: string;
  index: string;
  name: Bi;
  natural: Bi;
  human: Bi;
  tech: Bi;
  applications: Bi;
  tagline: Bi;
  thesis: Bi;
  scale: Bi;
  era: Bi;
  history: { year: string; en: string; zh: string }[];
  body: Bi;
  future: Bi;
  quote: { text: Bi; author: Bi };
  links: { title: Bi; href: string }[];
  color: string;
};

export const DOMAINS: Domain[] = [
  {
    id: "matter",
    symbol: "⚛",
    index: "01",
    name: { en: "Matter", zh: "物质" },
    natural: { en: "Quark", zh: "夸克" },
    human: { en: "Atom", zh: "原子" },
    tech: { en: "Nanorobotics", zh: "纳米机器人" },
    applications: {
      en: "Materials science · Medicine · Manufacturing",
      zh: "材料科学 · 医学 · 制造业",
    },
    tagline: {
      en: "The first dream of every civilization: to rearrange matter.",
      zh: "每个文明最初的梦想：重新排列物质。",
    },
    thesis: {
      en: "Reality is granular. Below every wall, every cell, every star, there is a count of atoms. Mastery of matter is mastery of that count.",
      zh: "现实是颗粒状的。每一面墙、每一个细胞、每一颗恒星之下，都是原子的计数。掌握物质，就是掌握这个数字。",
    },
    scale: { en: "10⁻¹⁰ m", zh: "10⁻¹⁰ 米" },
    era: { en: "Began ~400 BCE — accelerating", zh: "约公元前 400 年 — 持续加速" },
    history: [
      { year: "−400", en: "Democritus posits atomos — that which cannot be cut.", zh: "德谟克利特提出『原子』—— 不可分割之物。" },
      { year: "1808", en: "Dalton: atoms have distinct weights. Chemistry becomes arithmetic.", zh: "道尔顿：原子有独特重量。化学变成算术。" },
      { year: "1911", en: "Rutherford finds the nucleus. The atom is mostly empty.", zh: "卢瑟福发现原子核。原子大部分是空的。" },
      { year: "1964", en: "Gell-Mann names the quark. Matter has a deeper floor.", zh: "盖尔曼命名夸克。物质还有更深的地板。" },
      { year: "1981", en: "STM lets us see, then move, individual atoms.", zh: "STM 让我们看见，并移动单个原子。" },
      { year: "1990", en: "IBM spells its logo with 35 xenon atoms.", zh: "IBM 用 35 个氙原子拼出公司 logo。" },
      { year: "2010s", en: "Atomically-precise fabrication, 2D materials, quantum dots.", zh: "原子级精度制造、二维材料、量子点。" },
      { year: "2020s+", en: "Programmable matter, self-assembling devices.", zh: "可编程物质、自组装设备。" },
    ],
    body: {
      en: "The atom is the oldest engineered abstraction. It was guessed by Greek philosophy, weighed by 19th-century chemistry, photographed by 20th-century physics, and finally pushed around — one by one — by scanning tunneling microscopes in the 1980s. Today, materials are designed atom by atom: carbon nanotubes that conduct better than copper, perovskites that absorb sunlight better than silicon, metamaterials that bend light around an object. Below the atom, the quark gives matter its real address — but the atom is what humans grasp, what we trade, what we shape. Nanorobotics is the verb that matches the noun: matter becoming an instruction set.",
      zh: "原子，是人类工程化最古老的抽象。它由希腊哲学猜想，由十九世纪化学称重，由二十世纪物理拍照，最终在 1980 年代被扫描隧道显微镜一个一个地推动。今天，材料以原子为单位被设计：导电性超过铜的碳纳米管、吸光优于硅的钙钛矿、能让光绕过物体的超材料。在原子之下，夸克是物质真正的地址 —— 但原子是人类能掌握的、能交易的、能塑造的最小单元。纳米机器人，是与这个名词匹配的动词：物质，正在变成一份指令集。",
    },
    future: {
      en: "Atomically-precise manufacturing collapses the cost of every physical object toward the cost of its information. Drugs are printed. Solar cells are grown. Carbon is captured and rebuilt into diamond at scale. Matter stops being mined and starts being compiled.",
      zh: "原子级精度的制造，让每个实物的成本，逼近其信息成本：药物被打印、太阳能电池被培育、碳从空气中捕获并大规模重组为钻石。物质，不再被开采，而是被编译。",
    },
    quote: {
      text: { en: "There's plenty of room at the bottom.", zh: "底下还有很大的空间。" },
      author: { en: "Richard Feynman, 1959", zh: "理查德·费曼，1959" },
    },
    links: [
      { title: { en: "Feynman's 1959 talk", zh: "费曼 1959 年演讲" }, href: "https://en.wikipedia.org/wiki/There%27s_Plenty_of_Room_at_the_Bottom" },
      { title: { en: "Drexler · Nanosystems", zh: "Drexler · 纳米系统" }, href: "https://en.wikipedia.org/wiki/K._Eric_Drexler" },
    ],
    color: "#d4a017",
  },
  {
    id: "information",
    symbol: "◉",
    index: "02",
    name: { en: "Information", zh: "信息" },
    natural: { en: "Bit", zh: "比特" },
    human: { en: "Token", zh: "Token / 词元" },
    tech: { en: "Large Language Models (GPT-class)", zh: "大语言模型（GPT 类）" },
    applications: {
      en: "Natural language · Data analysis · Intelligent assistants",
      zh: "自然语言 · 数据分析 · 智能助手",
    },
    tagline: {
      en: "The bit measured information. The token gave it meaning.",
      zh: "比特度量了信息，Token 赋予了意义。",
    },
    thesis: {
      en: "A bit is a coin flip. A token is a thought. The leap from one to the other is the entire history of intelligence — and the reason machines are now writing this sentence with us.",
      zh: "一个比特是抛硬币，一个 token 是一种思维。从前者到后者的跃迁，是整部智能史 —— 也是机器今天能与我们共同写下这句话的原因。",
    },
    scale: { en: "1 bit ≈ ln 2 nats", zh: "1 比特 ≈ ln 2 奈特" },
    era: { en: "1948 — present", zh: "1948 — 至今" },
    history: [
      { year: "1948", en: "Shannon defines the bit. Information becomes physics.", zh: "香农定义比特。信息从此成为物理量。" },
      { year: "1969", en: "ARPANET. Bits start to travel.", zh: "ARPANET。比特开始旅行。" },
      { year: "1991", en: "World Wide Web. Bits become public.", zh: "万维网。比特对所有人开放。" },
      { year: "2012", en: "AlexNet. Bits learn to recognize.", zh: "AlexNet。比特学会识别。" },
      { year: "2017", en: "Transformer paper. Attention is all you need.", zh: "Transformer 论文：你只需要注意力。" },
      { year: "2022", en: "ChatGPT. Tokens reach a billion people.", zh: "ChatGPT。Token 抵达十亿人。" },
      { year: "2025+", en: "Multimodal frontier models. Agents, not chats.", zh: "多模态前沿模型。智能体，而非对话框。" },
    ],
    body: {
      en: "Shannon's bit was a stunning piece of intellectual compression: every message — speech, text, photograph, genome — could be reduced to a sequence of binary choices, and the cost of communicating it could be calculated. For seventy years that was enough. Then a quieter idea took over: that meaning lives in higher-order chunks. A token — a word fragment, an image patch, a code symbol — is the unit a large language model breathes. Where the bit answered 'how much,' the token answers 'about what.' GPT-class models are, mechanically, prediction engines over tokens. Philosophically, they are the first machines that operate on the unit of thought itself.",
      zh: "香农的比特，是一次惊人的智识压缩：任何讯息 —— 语音、文本、照片、基因 —— 都可以化为一串二元选择，传输成本可以被计算。七十年里，这已经足够。然后，一个更安静的想法接管了一切：意义存在于更高阶的『块』里。Token —— 词片、图像块、代码符号 —— 是大模型呼吸的单位。如果说比特回答『多少』，那么 token 回答『关于什么』。GPT 级模型，机械层面上是 token 上的预测引擎；哲学层面上，它们是第一批以『思维单位』本身为操作对象的机器。",
    },
    future: {
      en: "Tokens become the universal protocol of cognition: every interface, sensor, and process emits and consumes them. Agents stop reading documents and start composing them. The web reorganizes around tokens the way it once reorganized around pages.",
      zh: "Token 将成为认知的通用协议：每一个界面、传感器、流程都在生产与消费 token。智能体不再阅读文档，而是组织文档。Web 将围绕 token 重组，就像它曾围绕『页面』重组。",
    },
    quote: {
      text: {
        en: "Information is the resolution of uncertainty.",
        zh: "信息，就是不确定性的消解。",
      },
      author: { en: "Claude Shannon, 1948", zh: "克劳德·香农，1948" },
    },
    links: [
      { title: { en: "Shannon · A Mathematical Theory of Communication", zh: "香农 · 通信的数学理论" }, href: "https://en.wikipedia.org/wiki/A_Mathematical_Theory_of_Communication" },
      { title: { en: "Attention Is All You Need", zh: "Attention Is All You Need" }, href: "https://arxiv.org/abs/1706.03762" },
    ],
    color: "#61f5b3",
  },
  {
    id: "energy",
    symbol: "⚡",
    index: "03",
    name: { en: "Energy", zh: "能量" },
    natural: { en: "Photon / Quantum", zh: "光子 / 量子" },
    human: { en: "Electron", zh: "电子" },
    tech: { en: "Generators · Semiconductors", zh: "发电机 · 半导体" },
    applications: {
      en: "Power transmission · Electronics · Industry",
      zh: "电力传输 · 电子设备 · 工业生产",
    },
    tagline: {
      en: "Civilizations rank themselves by how cheaply they move electrons.",
      zh: "文明等级，由其搬运电子的代价排序。",
    },
    thesis: {
      en: "Heat was a flood. Electricity was a wire. The electron was the smallest packet a society ever learned to bill by the kilowatt-hour.",
      zh: "热是洪水，电是导线，电子是人类学会按千瓦时计费的最小封包。",
    },
    scale: { en: "e ≈ 1.602 × 10⁻¹⁹ C", zh: "e ≈ 1.602 × 10⁻¹⁹ 库仑" },
    era: { en: "1831 — present", zh: "1831 — 至今" },
    history: [
      { year: "1831", en: "Faraday: a moving magnet creates a current.", zh: "法拉第：移动磁铁能产生电流。" },
      { year: "1879", en: "Edison's incandescent bulb. Light becomes utility.", zh: "爱迪生白炽灯。光成为公共事业。" },
      { year: "1947", en: "Bardeen, Brattain, Shockley: the transistor.", zh: "巴丁、布拉顿、肖克利：晶体管诞生。" },
      { year: "1960s", en: "Integrated circuits. Electrons miniaturize.", zh: "集成电路。电子开始微缩。" },
      { year: "2020s", en: "Solar undercuts fossil. Batteries reach scale.", zh: "太阳能成本低于化石燃料。电池规模化。" },
      { year: "2030s+", en: "Fusion pilots. Long-duration storage. Grid as software.", zh: "核聚变试点。长时储能。电网即软件。" },
    ],
    body: {
      en: "An electron is a microscopic accountant. Once you can move it on demand, you can run motors, compute, communicate, and refrigerate. The industrial revolution was, secretly, an electron revolution: coal and oil were just expensive ways to liberate them. Solar panels finally do it without combustion — photons in, electrons out. Fusion is the same trick at stellar density. Every great geopolitical fight of the next century — semiconductors, batteries, grids — is a fight over who controls the flow of these particles.",
      zh: "电子，是一种微观会计。一旦你能按需移动它，你就能驱动电机、计算、通信、制冷。工业革命，秘密里是一场电子革命：煤炭与石油，只是释放电子的昂贵手段。太阳能板，第一次不再依赖燃烧 —— 光子入，电子出。核聚变，是同一招在恒星密度下的放大版。下一个世纪所有的地缘博弈 —— 半导体、电池、电网 —— 都是关于谁来控制这些粒子流动的战争。",
    },
    future: {
      en: "When electricity is too cheap to meter, every other constraint shifts. Desalination, vertical farming, direct-air capture, and atomic-scale fabrication all stop being thought experiments. The civilization with the lowest cost-per-joule wins the century.",
      zh: "当电力廉价到不必计量，所有其他约束都会重排：海水淡化、垂直农业、直接空气捕获碳、原子级制造，都不再只是思想实验。每焦耳成本最低的文明，将赢得本世纪。",
    },
    quote: {
      text: {
        en: "All the mathematical sciences are founded on relations between physical laws and laws of numbers.",
        zh: "所有数学科学，都建立在物理定律与数学定律的关系上。",
      },
      author: { en: "James Clerk Maxwell", zh: "詹姆斯·克拉克·麦克斯韦" },
    },
    links: [
      { title: { en: "Energy density · Wikipedia", zh: "能量密度 · 维基百科" }, href: "https://en.wikipedia.org/wiki/Energy_density" },
      { title: { en: "ITER fusion project", zh: "ITER 核聚变项目" }, href: "https://www.iter.org" },
    ],
    color: "#eab308",
  },
  {
    id: "biology",
    symbol: "✺",
    index: "04",
    name: { en: "Biology", zh: "生物" },
    natural: { en: "Base (A · T · G · C)", zh: "碱基 (A · T · G · C)" },
    human: { en: "Gene", zh: "基因" },
    tech: { en: "CRISPR · gene editing", zh: "CRISPR · 基因编辑" },
    applications: {
      en: "Medicine · Agriculture · Synthetic biology",
      zh: "医学 · 农业 · 合成生物学",
    },
    tagline: {
      en: "Life is software that learned to copy itself.",
      zh: "生命，是学会了复制自身的软件。",
    },
    thesis: {
      en: "Four bases, written in a four-letter alphabet, spell every cell that has ever lived. Editing them is editing the program of the world.",
      zh: "四种碱基，用四个字母的字母表，拼写出所有活过的细胞。编辑它们，就是编辑这个世界运行的程序。",
    },
    scale: { en: "≈ 0.34 nm per base · 3 × 10⁹ in a human", zh: "每个碱基 ≈ 0.34 纳米 · 人类基因组 30 亿对" },
    era: { en: "1953 — accelerating", zh: "1953 — 持续加速" },
    history: [
      { year: "1859", en: "Darwin frames descent with modification.", zh: "达尔文提出『继承自带修改』。" },
      { year: "1866", en: "Mendel: traits are discrete.", zh: "孟德尔：性状是离散的。" },
      { year: "1953", en: "Watson, Crick & Franklin: the double helix.", zh: "沃森、克里克与富兰克林：双螺旋。" },
      { year: "2003", en: "Human Genome Project completes.", zh: "人类基因组计划完成。" },
      { year: "2012", en: "Doudna & Charpentier: CRISPR-Cas9.", zh: "杜德娜与卡彭蒂耶：CRISPR-Cas9。" },
      { year: "2023", en: "First CRISPR therapy approved (sickle cell).", zh: "首个 CRISPR 疗法获批（镰状细胞病）。" },
      { year: "2030s+", en: "Programmable biology. De-extinction. Designed organisms.", zh: "可编程生物学。去灭绝。被设计的生命体。" },
    ],
    body: {
      en: "Until the 20th century, biology was natural history — a catalogue. Then it became a code. The discovery that A pairs with T and G with C, in a long readable strand, turned life into an editable document. CRISPR is essentially a search-and-replace command for that document, borrowed from a bacterial immune system. The implications are not yet metabolized: every disease with a genetic signature becomes a target; every crop a candidate; every dead species a draft awaiting recompilation. The base is to biology what the bit is to information — countable, copyable, fixable.",
      zh: "二十世纪以前，生物学是博物学 —— 一份目录。然后它成了代码。A 与 T 配对、G 与 C 配对，在一条长长的可读链上展开 —— 这一发现，把生命变成了一份可编辑的文档。CRISPR，本质上是借自细菌免疫系统的『查找替换』指令。其后果尚未被完全消化：每一种有基因签名的疾病，都成了靶点；每一种作物，都成了候选项；每一个灭绝物种，都成了等待重新编译的草稿。碱基之于生物学，正如比特之于信息 —— 可数、可拷贝、可修。",
    },
    future: {
      en: "Within a generation, gene-edited therapies become routine. Synthetic biology produces fuels, fibers, foods, and pharmaceuticals from feedstock and CO₂. The question shifts from what we can edit to what we should.",
      zh: "一代人之内，基因编辑疗法将变得常规。合成生物学从原料与 CO₂ 中生产燃料、纤维、食物、药物。问题将从『能编辑什么』，转为『应该编辑什么』。",
    },
    quote: {
      text: {
        en: "Nothing in biology makes sense except in the light of evolution.",
        zh: "生物学中没有任何东西能在演化之外被理解。",
      },
      author: { en: "Theodosius Dobzhansky, 1973", zh: "费奥多西·多布然斯基，1973" },
    },
    links: [
      { title: { en: "Doudna · A Crack in Creation", zh: "杜德娜 · 创造的裂缝" }, href: "https://en.wikipedia.org/wiki/A_Crack_in_Creation" },
      { title: { en: "Sickle cell CRISPR approval (FDA, 2023)", zh: "FDA 镰刀细胞 CRISPR 批准（2023）" }, href: "https://www.fda.gov/news-events/press-announcements/fda-approves-first-gene-therapies-treat-patients-sickle-cell-disease" },
    ],
    color: "#c2410c",
  },
  {
    id: "finance",
    symbol: "$",
    index: "05",
    name: { en: "Finance", zh: "金融" },
    natural: { en: "Gold", zh: "黄金" },
    human: { en: "Token", zh: "代币" },
    tech: { en: "Digital currency · Blockchains", zh: "数字货币 · 区块链" },
    applications: { en: "Capital · Trade · Settlement", zh: "资本 · 贸易 · 结算" },
    tagline: {
      en: "Money started as a metal and became a message.",
      zh: "钱，从一种金属，变成了一条消息。",
    },
    thesis: {
      en: "Every monetary system reaches for an unforgeable atom: cowrie shells, gold coins, central-bank ledgers, cryptographic tokens. Each step is a smaller, faster, more programmable unit of trust.",
      zh: "每一种货币系统都在寻找一个不可伪造的原子：贝壳、金币、央行账本、加密代币。每一步，都是更小、更快、更可编程的信任单元。",
    },
    scale: { en: "1 satoshi = 10⁻⁸ BTC", zh: "1 聪 = 10⁻⁸ BTC" },
    era: { en: "≈ 600 BCE — present", zh: "约公元前 600 — 至今" },
    history: [
      { year: "−600", en: "Lydia mints the first coins.", zh: "吕底亚铸造最早的硬币。" },
      { year: "1024", en: "Song dynasty issues paper jiaozi.", zh: "北宋发行『交子』纸币。" },
      { year: "1971", en: "Nixon ends gold convertibility. Money becomes pure information.", zh: "尼克松结束美元金本位。货币成为纯粹信息。" },
      { year: "2009", en: "Bitcoin genesis block.", zh: "比特币创世区块。" },
      { year: "2015", en: "Ethereum: programmable money.", zh: "以太坊：可编程的货币。" },
      { year: "2020s", en: "Stablecoins, CBDCs, tokenized real-world assets.", zh: "稳定币、央行数字货币、链上化的实物资产。" },
    ],
    body: {
      en: "Money's job is to compress every act of exchange into a portable, divisible, durable, recognizable, fungible token. Gold was the first one good enough at all five. Banknotes added portability at the cost of trust. Digital ledgers solved the trust problem with institutions; cryptographic tokens replace those institutions with mathematics. The result is the smallest unit of value in history: a satoshi is one hundred millionth of a bitcoin, transferable across continents in minutes. Finance is converging on the bit.",
      zh: "货币的任务，是把每一次交换压缩成一个便携、可分、耐久、可辨、可替换的代币。黄金，是第一个在这五点上都『勉强够用』的东西。纸币以信任为代价换来便携。数字账本用机构解决信任问题；加密代币则用数学替换这些机构。结果，是历史上最小的价值单位：一聪是比特币的一亿分之一，跨大陆几分钟就能转移。金融正在向比特收敛。",
    },
    future: {
      en: "Money becomes a feature of every object: streams of micropayments inside agent-to-agent commerce, programmable settlement bound to legal logic, real-world assets traded as composable tokens. The trillion-dollar question is who runs the rails.",
      zh: "货币将成为每一个物品的特征：智能体之间的微支付流、与法律逻辑绑定的可编程结算、作为可组合代币交易的实物资产。万亿美元级的问题，是谁来运营底层的轨道。",
    },
    quote: {
      text: {
        en: "Money is a matter of functions four: a medium, a measure, a standard, a store.",
        zh: "货币是四种功能：媒介、尺度、标准、储藏。",
      },
      author: { en: "Alfred Milnes, 1919", zh: "阿尔弗雷德·米尔恩斯，1919" },
    },
    links: [
      { title: { en: "Satoshi · Bitcoin whitepaper", zh: "中本聪 · 比特币白皮书" }, href: "https://bitcoin.org/bitcoin.pdf" },
      { title: { en: "Ferguson · The Ascent of Money", zh: "弗格森 · 货币崛起" }, href: "https://en.wikipedia.org/wiki/The_Ascent_of_Money" },
    ],
    color: "#d4a017",
  },
  {
    id: "culture",
    symbol: "✱",
    index: "06",
    name: { en: "Culture", zh: "文化" },
    natural: { en: "Meme", zh: "模因 (meme)" },
    human: { en: "Token / Asset", zh: "代币 / 文化资产" },
    tech: { en: "Generative models", zh: "生成式模型" },
    applications: { en: "Story · Identity · Belief", zh: "叙事 · 身份 · 信念" },
    tagline: {
      en: "Culture is what survives in heads.",
      zh: "文化，是留在人脑里的东西。",
    },
    thesis: {
      en: "If genes copy themselves through bodies, memes copy themselves through minds. Generative AI is the first technology that mass-produces them.",
      zh: "如果说基因通过身体复制，模因则通过心智复制。生成式 AI 是第一项能批量制造模因的技术。",
    },
    scale: { en: "1 idea, N minds", zh: "1 个观念，N 颗心智" },
    era: { en: "1976 — present", zh: "1976 — 至今" },
    history: [
      { year: "1976", en: "Dawkins coins meme in The Selfish Gene.", zh: "道金斯在《自私的基因》中提出 meme。" },
      { year: "1990s", en: "Internet forums industrialize memetic reproduction.", zh: "互联网论坛把模因复制工业化。" },
      { year: "2010s", en: "Algorithmic feeds optimize for spread.", zh: "算法信息流为传播而优化。" },
      { year: "2022", en: "Diffusion models, LLMs, voice clones — meme factories.", zh: "扩散模型、大语言模型、声音克隆 —— 模因工厂。" },
      { year: "2030s+", en: "Personalized myth. Synthetic ancestors. Custom canon.", zh: "个人化神话。合成祖先。定制经典。" },
    ],
    body: {
      en: "A culture is a collection of stories, gestures, and patterns that found a host willing to repeat them. Until recently, only people made culture. Now silicon makes it too: language models compose essays, image diffusers produce icons, music models invent songs, voice models impersonate the dead. The unit being mass-produced is the meme — a self-replicating idea — and the substrate is a token stream. The next century's most contested resource is not minerals or chips, but attention; and attention is paid to memes.",
      zh: "文化，是一组找到了愿意复述它们的宿主的故事、动作与模式。直到不久前，只有人在制造文化。现在，硅也在做：语言模型写文章、扩散模型造图像、音乐模型作曲、声音模型模仿逝者。被批量制造的单元，是模因 —— 自我复制的观念 —— 而其载体，是一条 token 流。下个世纪最具争夺性的资源，不是矿产或芯片，而是注意力 —— 而注意力，被支付给模因。",
    },
    future: {
      en: "Personalized culture: feeds, fictions, and even religions tuned per viewer. Old canons fragment; new ones emerge from collaborative pipelines of humans and models. Cultural capital becomes the ability to seed memes that survive long enough to matter.",
      zh: "个人化文化：每个人的信息流、虚构作品、甚至宗教，都被定制。旧的经典碎裂，新的经典从『人 + 模型』的协作管线中浮现。文化资本，将是『播下能活足够久的模因』的能力。",
    },
    quote: {
      text: {
        en: "The meme is a unit of cultural transmission, or a unit of imitation.",
        zh: "模因，是文化传递的单位，或模仿的单位。",
      },
      author: { en: "Richard Dawkins, 1976", zh: "理查德·道金斯，1976" },
    },
    links: [
      { title: { en: "The Selfish Gene", zh: "自私的基因" }, href: "https://en.wikipedia.org/wiki/The_Selfish_Gene" },
      { title: { en: "Memetics · Wikipedia", zh: "模因学 · 维基百科" }, href: "https://en.wikipedia.org/wiki/Memetics" },
    ],
    color: "#e8493b",
  },
  {
    id: "trade",
    symbol: "▣",
    index: "07",
    name: { en: "Trade", zh: "贸易" },
    natural: { en: "Crate · Bale · Cargo", zh: "板条箱 · 包裹 · 散货" },
    human: { en: "Container (TEU)", zh: "标准集装箱 (TEU)" },
    tech: { en: "Containerization · Logistics networks", zh: "集装箱化 · 物流网络" },
    applications: { en: "Globalization · Supply chains", zh: "全球化 · 供应链" },
    tagline: {
      en: "The box that ate the world.",
      zh: "吞下全球的那只铁箱。",
    },
    thesis: {
      en: "Globalization is not an ideology. It is a steel box, 20 feet long, that lets a port handle ten thousand of anything as if it were one of anything.",
      zh: "全球化不是一种意识形态。它是一个 20 英尺长的钢箱，让港口处理一万件东西，就像处理一件东西。",
    },
    scale: { en: "1 TEU ≈ 33 m³", zh: "1 TEU ≈ 33 立方米" },
    era: { en: "1956 — present", zh: "1956 — 至今" },
    history: [
      { year: "−2000", en: "Bronze Age long-distance trade.", zh: "青铜时代的长距离贸易。" },
      { year: "−130", en: "Silk Road opens between Han China and Rome.", zh: "丝绸之路连接汉朝与罗马。" },
      { year: "1602", en: "Dutch East India Company — first joint-stock multinational.", zh: "荷兰东印度公司 —— 第一家股份制跨国企业。" },
      { year: "1956", en: "Malcolm McLean ships the first containers on the Ideal X.", zh: "马尔科姆·麦克莱恩用 Ideal-X 运出第一批集装箱。" },
      { year: "1968", en: "ISO standardizes container dimensions.", zh: "ISO 标准化集装箱尺寸。" },
      { year: "2020s", en: "Autonomous ports, just-in-time supply chains, e-commerce flooding.", zh: "自动化港口、零库存供应链、电商洪流。" },
      { year: "2030s+", en: "Drone last-mile, autonomous shipping, on-shoring of compute and chips.", zh: "无人机末端配送、无人航运、算力与芯片回岸化。" },
    ],
    body: {
      en: "Before McLean, loading a ship took weeks of stevedores, breakage, and theft. After, it took hours of cranes. The unit cost of moving a kilogram across an ocean fell by an order of magnitude and stayed there. Every cheap T-shirt, every electronic device, every coffee bean you have touched passed through a container. The box is the most underrated atom of the 20th century — invisible, geopolitical, definitive.",
      zh: "麦克莱恩之前，装船是数周的码头工人、破损、被盗。之后，是几小时的吊机。把一公斤东西运过大洋的单位成本，掉了一个数量级，并就此固化。你触碰过的每一件廉价 T 恤、每一台电子设备、每一颗咖啡豆，都穿过过集装箱。这只铁箱，是 20 世纪最被低估的原子 —— 隐形、地缘的、决定性的。",
    },
    future: {
      en: "Logistics fragments back into smaller units — drone-sized parcels, microfulfillment, edge-printed goods. The container does not vanish; it becomes one layer in a stack that runs from container ships down to autonomous sidewalk robots.",
      zh: "物流将向下拆分成更小的单元 —— 无人机包裹、微仓履约、在地打印的商品。集装箱不会消失，它将成为一个堆栈中的一层 —— 这条堆栈从远洋货轮，一直延伸到自主送货机器人。",
    },
    quote: {
      text: {
        en: "The container is utterly without romance.",
        zh: "集装箱毫无浪漫可言。",
      },
      author: { en: "Marc Levinson, The Box", zh: "马克·莱文森，《集装箱》" },
    },
    links: [
      { title: { en: "Levinson · The Box", zh: "莱文森 · 集装箱" }, href: "https://en.wikipedia.org/wiki/The_Box:_How_the_Shipping_Container_Made_the_World_Smaller_and_the_World_Economy_Bigger" },
      { title: { en: "Containerization · Wikipedia", zh: "集装箱化 · 维基百科" }, href: "https://en.wikipedia.org/wiki/Containerization" },
    ],
    color: "#b87333",
  },
  {
    id: "spacetime",
    symbol: "✧",
    index: "08",
    name: { en: "Spacetime", zh: "时空" },
    natural: { en: "Planck quantum", zh: "普朗克量子" },
    human: { en: "Wormhole · Spacetime bubble (theoretical)", zh: "虫洞 · 时空泡（理论）" },
    tech: { en: "Cross-dimensional transport (speculative)", zh: "跨维传输装置（设想）" },
    applications: { en: "Travel beyond light · Time", zh: "超光速旅行 · 时间" },
    tagline: {
      en: "The frontier where the table runs out of paper.",
      zh: "这张表纸张用尽的边境。",
    },
    thesis: {
      en: "Matter, information, energy, and life have all been atomized. Spacetime itself is the last container — and nobody is sure what its smallest unit means.",
      zh: "物质、信息、能量、生命都已被原子化。时空本身，是最后一只容器 —— 而它的最小单位究竟意味着什么，没人确定。",
    },
    scale: { en: "ℓₚ ≈ 1.616 × 10⁻³⁵ m", zh: "普朗克长度 ≈ 1.616 × 10⁻³⁵ 米" },
    era: { en: "1916 — speculative", zh: "1916 — 仍属设想" },
    history: [
      { year: "1687", en: "Newton: absolute space and time.", zh: "牛顿：绝对的时间与空间。" },
      { year: "1905", en: "Einstein: time is local. Spacetime is one thing.", zh: "爱因斯坦：时间是局域的。时空是一体。" },
      { year: "1916", en: "General relativity. Mass bends geometry.", zh: "广义相对论。质量弯曲几何。" },
      { year: "1935", en: "Einstein–Rosen bridge (the original wormhole).", zh: "爱因斯坦–罗森桥（最早的虫洞）。" },
      { year: "1988", en: "Morris–Thorne traversable wormholes (on paper).", zh: "莫里斯–索恩可穿越虫洞（仅在纸上）。" },
      { year: "2020s", en: "Quantum-gravity programs probing emergent spacetime.", zh: "量子引力研究探索『涌现的时空』。" },
    ],
    body: {
      en: "Every other row of this table answers the question of its minimum unit. The spacetime row is honest about its uncertainty. The Planck length and Planck time are the natural candidates — scales below which our current physics simply stops describing things. Whether they are 'atoms' of geometry, or only the resolution at which our equations blur, is one of the open questions of physics. Wormholes, warp drives, and spacetime bubbles remain solutions on paper. The table includes this row not as prediction, but as a reminder: the project of atomization is not finished.",
      zh: "这张表的每一行，都回答了『最小单元是什么』的问题。时空这一行，对自身的不确定坦白以告。普朗克长度与普朗克时间，是最自然的候选 —— 在它们之下，我们的物理学就停止描述了。它们究竟是几何的『原子』，还是仅仅是我们方程的模糊分辨率，这是物理学的开放问题之一。虫洞、曲速引擎、时空泡，仍然只是纸面解。把这一行放进表中，不是预言，而是提醒：原子化这项工程，远未完成。",
    },
    future: {
      en: "If quantum gravity ever delivers a working theory, the implications cascade through every other row: energy becomes geometry, information becomes spacetime, computation becomes cosmology. The table folds in on itself.",
      zh: "如果量子引力终于交出一个工作理论，其后果将层层渗透到表中的每一行：能量成为几何、信息成为时空、计算成为宇宙学。整张表，会向内折叠。",
    },
    quote: {
      text: {
        en: "Space and time are modes by which we think and not conditions in which we live.",
        zh: "空间与时间，是我们用以思考的方式，而非我们身处的条件。",
      },
      author: { en: "Albert Einstein", zh: "阿尔伯特·爱因斯坦" },
    },
    links: [
      { title: { en: "Planck units · Wikipedia", zh: "普朗克单位 · 维基百科" }, href: "https://en.wikipedia.org/wiki/Planck_units" },
      { title: { en: "Wormhole · Wikipedia", zh: "虫洞 · 维基百科" }, href: "https://en.wikipedia.org/wiki/Wormhole" },
    ],
    color: "#7c3aed",
  },
  {
    id: "image",
    symbol: "▲",
    index: "09",
    name: { en: "Image", zh: "图像" },
    natural: { en: "Pixel · Voxel", zh: "像素 · 体素" },
    human: { en: "Triangle (mesh primitive)", zh: "三角形 (网格基元)" },
    tech: { en: "Computer graphics · Neural rendering", zh: "计算机图形 · 神经渲染" },
    applications: { en: "Animation · Games · Simulation · Cinema", zh: "动画 · 游戏 · 仿真 · 电影" },
    tagline: {
      en: "Every picture you have ever loved is a count of triangles.",
      zh: "你爱过的每一张图，都是三角形的计数。",
    },
    thesis: {
      en: "Photography pixelated the world. Computer graphics triangulated it. Neural rendering is teaching the triangles to compose themselves.",
      zh: "摄影把世界像素化。计算机图形把世界三角化。神经渲染，正在教三角形自己组合自己。",
    },
    scale: { en: "≈ 10⁹ triangles per AAA frame", zh: "≈ 每一帧 3A 游戏 10⁹ 个三角形" },
    era: { en: "1963 — present", zh: "1963 — 至今" },
    history: [
      { year: "1826", en: "Niépce: the first surviving photograph.", zh: "尼埃普斯：现存最早照片。" },
      { year: "1963", en: "Sketchpad. Computer graphics is born.", zh: "Sketchpad。计算机图形诞生。" },
      { year: "1995", en: "Toy Story. Triangles tell a feature-length story.", zh: "《玩具总动员》。三角形讲完一部长片。" },
      { year: "2018", en: "Real-time ray tracing reaches gamers.", zh: "实时光线追踪进入消费级显卡。" },
      { year: "2022", en: "Diffusion models render images without triangles.", zh: "扩散模型不靠三角形生成图像。" },
      { year: "2030s+", en: "Live volumetric worlds, neural radiance fields, fully synthetic cinema.", zh: "实时体积世界、神经辐射场、完全合成的电影。" },
    ],
    body: {
      en: "The image industry has run on two units. The pixel is the natural one — what a sensor measures, what a screen emits. The triangle is the engineered one — three points, one normal, easy to transform, easy to rasterize, easy to ship to a GPU by the billion. Every game, every Pixar film, every architectural visualization is, underneath, a count of triangles. Now neural rendering is changing the deal: instead of describing geometry, we describe a function that paints the geometry. The triangle does not disappear, but it acquires a cousin.",
      zh: "图像行业，跑在两个单元上。像素是自然单元 —— 传感器测它、屏幕发它。三角形是工程单元 —— 三点一面、易变换、易光栅化、能以十亿计推给 GPU。每一款游戏、每一部皮克斯电影、每一张建筑可视化，底下都是三角形的计数。如今神经渲染改写了规则：我们不再描述几何，而是描述一个『画出几何的函数』。三角形并未消失，但它有了一个表亲。",
    },
    future: {
      en: "Cinema, games, and design tools merge into a single neural pipeline. Worlds are generated, not drawn. Cameras become prompts. The triangle survives as a low-level interchange format, the way the bit survives below the token.",
      zh: "电影、游戏、设计工具将融合成一条神经管线。世界是生成的，而非绘制的。相机变成提示词。三角形，会作为一种低层交换格式存活下来 —— 就像比特在 token 之下存活。",
    },
    quote: {
      text: {
        en: "The most exciting phrase in science is not 'Eureka' but 'That's funny…'",
        zh: "科学中最激动人心的，不是『我找到了！』，而是『有意思……』。",
      },
      author: { en: "Isaac Asimov (frequently attributed)", zh: "艾萨克·阿西莫夫（常被引用）" },
    },
    links: [
      { title: { en: "Sutherland · Sketchpad", zh: "萨瑟兰 · Sketchpad" }, href: "https://en.wikipedia.org/wiki/Sketchpad" },
      { title: { en: "NeRF · Neural Radiance Fields", zh: "NeRF · 神经辐射场" }, href: "https://en.wikipedia.org/wiki/Neural_radiance_field" },
    ],
    color: "#0ea5e9",
  },
];

export const HERO = {
  title: { en: "Minimum Units", zh: "最小单元" },
  subtitle: { en: "The Atomism of Everything", zh: "万物原子论" },
  lede: {
    en: "If matter's smallest unit is the atom, biology's is the gene, information's is the token, culture's is the meme, energy's is the photon, and trade's is the container — then every domain has its atom. Civilizations advance by learning to count, copy, and rearrange them.",
    zh: "若物质的最小单元是原子、生物是基因、信息是 token、文化是模因、能量是光子、贸易是集装箱 —— 那么每一个领域都有它的原子。文明的进步，就是学会清点它们、复制它们、重新排列它们。",
  },
  cta: {
    primary: { en: "Open the Table", zh: "打开这张表" },
    secondary: { en: "Read the Thesis", zh: "阅读论纲" },
  },
};

export const PHILOSOPHY = {
  title: { en: "Three Movements", zh: "三个乐章" },
  body: {
    en: "Across every column of the table, civilization repeats the same three movements. First it discovers a domain — matter, life, information, value. Then it discovers that the domain has a smallest meaningful unit. Finally, it engineers a way to count, copy, and rearrange that unit at industrial scale. Each cycle compresses what used to be magic into what is now infrastructure.",
    zh: "纵观这张表的每一列，文明在重复同样的三个乐章。先是发现一个领域 —— 物质、生命、信息、价值。再发现这个领域有一个最小有意义单元。最后，建造一套能以工业规模清点、复制、重排这个单元的工程系统。每一次循环，都把昔日的魔法压缩为今日的基础设施。",
  },
  movements: [
    {
      n: "I",
      title: { en: "Discovery", zh: "发现" },
      body: {
        en: "A philosopher, monk, or empiricist notices that something can be divided. Atomos. Cell. Bit. Gene.",
        zh: "一位哲学家、僧侣或经验主义者注意到某物可以被分割。原子、细胞、比特、基因。",
      },
    },
    {
      n: "II",
      title: { en: "Measurement", zh: "度量" },
      body: {
        en: "Instruments arrive: balances, microscopes, spectrometers, sequencers, oscilloscopes. The unit becomes countable.",
        zh: "仪器到来：天平、显微镜、光谱仪、测序仪、示波器。最小单元变得可数。",
      },
    },
    {
      n: "III",
      title: { en: "Manipulation", zh: "操纵" },
      body: {
        en: "Engineers learn to rearrange the unit at scale. Industry. Computing. Genome editing. Tokenization.",
        zh: "工程师学会以规模重排最小单元。工业。计算。基因编辑。代币化。",
      },
    },
  ],
};

export const PATTERNS = {
  title: { en: "Patterns Across Domains", zh: "跨领域的共通规律" },
  items: [
    {
      title: { en: "Smaller is sovereign", zh: "更小者主权更大" },
      body: {
        en: "Whoever masters the smaller unit dominates the older one. Transistors over relays. Genes over breeds. Tokens over words.",
        zh: "掌握更小单元者，统治更大的旧单元。晶体管胜过继电器，基因胜过品种，token 胜过词语。",
      },
    },
    {
      title: { en: "Cost collapses by orders of magnitude", zh: "成本以数量级坍塌" },
      body: {
        en: "Once a unit is industrially produced, its per-unit cost falls by 100× to 10⁹×. Moore's law is the famous example; sequencing, solar, and AI inference are the recent ones.",
        zh: "一旦最小单元被工业化生产，其单位成本会下降百倍到十亿倍。摩尔定律是经典案例；测序、太阳能、AI 推理是近期实例。",
      },
    },
    {
      title: { en: "The unit becomes a protocol", zh: "最小单元变为协议" },
      body: {
        en: "Atoms standardize into the periodic table. Bits into TCP/IP. Genes into the four bases. Containers into ISO sizes. The unit forces a shared interface on everyone who wants to participate.",
        zh: "原子被标准化为元素周期表，比特为 TCP/IP，基因为四种碱基，集装箱为 ISO 尺寸。最小单元，迫使所有想参与的人，使用同一个接口。",
      },
    },
    {
      title: { en: "Politics shifts to the unit", zh: "政治转向最小单元" },
      body: {
        en: "Once a unit is in play, regulation, taxation, and warfare reorganize around it. The 20th century fought over barrels and bytes; the 21st is already fighting over tokens, genes, and watts.",
        zh: "一旦某个最小单元出现，监管、税收、战争都将围绕它重组。20 世纪争夺桶与字节，21 世纪已经在争夺 token、基因、瓦特。",
      },
    },
  ],
};

export const META = {
  siteName: { en: "Minimum Units", zh: "最小单元" },
  description: {
    en: "Every domain has its atom. A bilingual deep-dive into the minimum units of matter, information, energy, biology, finance, culture, trade, spacetime and image — and the technologies humans use to manipulate them.",
    zh: "每一个领域都有它的原子。中英双语的深度长文：解读物质、信息、能量、生物、金融、文化、贸易、时空、图像各自的最小单元，以及人类操纵它们的技术。",
  },
};
