// 日常更新在这里完成。en 是英文，zh 是中文。修改文字时保留引号和逗号。
const profile = {
  name: "Honghu Zhou",
  chineseName: "周竑虎",
  email: "honghuzh@outlook.com",
  github: "https://github.com/Honghuzh",
  cv: "assets/Honghu_Zhou_CV.pdf",
  // 更换头像可直接覆盖同名图片，或在此填写新路径。留空显示爱丁堡插画。
  portrait: "assets/portrait.webp",
  introduction: {
    en: "I study how AI agents plan, use tools, and recover from mistakes. My research interests include reinforcement learning for agents and multimodal reasoning.",
    zh: "我关注 AI 智能体如何规划任务、使用工具，以及在出错后调整下一步行动。我的研究兴趣包括智能体强化学习和多模态推理。"
  },
  background: {
    en: "I earned my MSc in Artificial Intelligence at the University of Edinburgh and my BSc in Network Engineering at Southwest University.",
    zh: "我在爱丁堡大学获得人工智能硕士学位，本科就读于西南大学网络工程专业。"
  }
};

// projects 中每个大括号对应一个项目，按这里的顺序展示。link 可以留空。
const projects = [
  {
    title: "ShopPilot",
    image: "assets/shoppilot.webp",
    link: "",
    tools: ["ShopSimulator", "LoRA", "GRPO"],
    summary: {
      en: "Training a shopping agent to track product requirements and stay within budget across multiple turns.",
      zh: "训练购物智能体，让它在多轮搜索、比较和下单过程中始终记住规格要求与预算。"
    },
    detail: {
      en: [
        "A shopping agent can finish a transaction and still fail the task. It may pick the right item in the wrong size, or lose track of the budget while comparing alternatives.",
        "I’m building a training pipeline that combines supervised fine-tuning with GRPO. In ShopSimulator, I trace the agent’s actions to find where it starts repeating searches, issues an invalid action, or stops before buying.",
        "I evaluate the final purchase against the original request and train on the agent’s actions, keeping simulator observations out of the loss."
      ],
      zh: [
        "完成交易并不代表完成任务。智能体可能选对了商品却买错了尺寸，也可能在比较候选商品时忘记了预算。",
        "我在 ShopSimulator 中结合监督微调和 GRPO 训练购物智能体，并逐步检查交互轨迹，定位重复搜索、无效操作和未购买就终止等问题。",
        "评估时，我按用户最初的要求核对实际购买结果。训练时只对智能体生成的动作计算损失，屏蔽来自模拟器的观察内容。"
      ]
    }
  },
  {
    title: "Bear Agent",
    image: "assets/bear.webp",
    link: "",
    tools: ["Python", "MCP", "JSON-RPC"],
    summary: {
      en: "Building a coding assistant that can resume long tasks without losing track of files, tools, or earlier decisions.",
      zh: "扩展开源编程助手，让它能恢复长任务，并保留文件位置、工具结果和先前的决策。"
    },
    detail: {
      en: [
        "When a coding agent reads a large codebase, a single tool response can crowd earlier decisions out of its context. I’m extending an open-source assistant to keep a compact record of the task and store large outputs on disk.",
        "Read-only subagents explore the repository and plan changes. Before editing, the assistant checks whether the file has changed since it was last read. Saved sessions let the agent resume work with references to the original files."
      ],
      zh: [
        "在大型代码库中，一次工具调用的输出就可能挤掉先前的决策。我在开源编程助手上加入按 token 预算压缩上下文的机制，把较大的工具输出保存在磁盘中，保留与任务相关的摘要和引用。",
        "只读子智能体负责探索仓库、制定计划。助手编辑前会检查文件在读取后是否发生变化，并通过保存和恢复会话继续之前的工作。"
      ]
    }
  },
  {
    title: "Perceive-Then-Plan",
    image: "assets/frozenlake.webp",
    link: "https://github.com/Honghuzh/Visual-Spatial-Planning",
    linkLabel: { en: "Benchmark fork on GitHub", zh: "在 GitHub 查看基准测试的分叉仓库" },
    tools: ["Qwen2.5-VL-3B", "FrozenLake", "GRPO"],
    summary: {
      en: "Teaching a vision-language model to read a frozen lake map and plan a route around the holes.",
      zh: "训练视觉语言模型识别冰湖地图中的冰面和陷阱，再规划一条通往终点的路线。"
    },
    detail: {
      en: [
        "On FrozenLake, a wrong move can start with a misread tile or a poor route choice. At the University of Edinburgh, I worked on a curriculum that separates these two skills.",
        "We first trained Qwen2.5-VL-3B to describe the board, then moved on to multi-step planning with supervised fine-tuning and GRPO. I used reasoning traces to examine where the model’s interpretation of the board diverged from its actions."
      ],
      zh: [
        "在 FrozenLake 中，走错一步可能是看错了地图，也可能是选错了路线。在爱丁堡大学，我参与设计了一套分阶段训练流程，分别研究这两种能力。",
        "我们先让 Qwen2.5-VL-3B 理解棋盘状态，再通过监督微调和 GRPO 训练多步规划能力。我根据推理记录，分析模型对地图的描述与实际行动从哪一步开始出现偏差。"
      ]
    }
  }
];

// 论文题目、作者和期刊信息保留原文。
const publications = [
  {
    title: "Laplacian Eigenmaps Dimensionality Reduction Based on Clustering-Adjusted Similarity",
    authors: "Honghu Zhou and Jun Wang",
    venue: "Algorithms, 12(10), 210",
    year: "2019",
    doi: "10.3390/a12100210",
    summary: {
      en: "Two points can be close together yet belong to different clusters. We used distances between cluster centers to adjust the graph that Laplacian Eigenmaps uses for dimensionality reduction.",
      zh: "两个样本即使彼此靠近，也可能属于不同的簇。我们引入聚类中心之间的距离，调整拉普拉斯特征映射在降维时使用的相似度图。"
    },
    bibtex: `@article{zhou2019laplacian,
  title = {Laplacian Eigenmaps Dimensionality Reduction Based on Clustering-Adjusted Similarity},
  author = {Zhou, Honghu and Wang, Jun},
  journal = {Algorithms},
  year = {2019},
  volume = {12},
  number = {10},
  pages = {210},
  doi = {10.3390/a12100210}
}`
  }
];

const education = [
  {
    school: { en: "University of Edinburgh", zh: "爱丁堡大学" },
    degree: { en: "MSc in Artificial Intelligence", zh: "人工智能硕士" },
    location: { en: "Edinburgh, UK", zh: "英国，爱丁堡" },
    dates: "2024–2025",
    link: "https://www.ed.ac.uk/"
  },
  {
    school: { en: "Southwest University", zh: "西南大学" },
    degree: { en: "BSc in Network Engineering", zh: "网络工程学士" },
    location: { en: "Chongqing, China", zh: "中国，重庆" },
    dates: "2016–2020",
    link: "https://www.swu.edu.cn/"
  }
];
