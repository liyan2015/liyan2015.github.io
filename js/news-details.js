/*
 * 课题组新闻：摘要 / 技术流程 / 关键结果 展开面板
 *
 * 内容来源：
 * - 各论文官方摘要及课题组知识库（/mnt/fanxiang_sata_1TB/hermes/wiki/）中的论文拆解笔记；
 * - 获奖/入选类条目仅复述新闻原文中的公开信息，并明确标注不涉及技术流程。
 * 论文结果由 news-results.js 按版本维护。
 */
(function () {
  "use strict";

  var NEWS_DETAILS = {
    "selectiveshield": {
      "abstract": "联邦学习（FL）在保护数据本地的同时，共享梯度仍可能被梯度反演攻击用于重建用户隐私。差分隐私（DP）与同态加密（HE）难以同时兼顾隐私、模型效用与系统开销，在 Non-IID 异构环境下尤为突出。SelectiveShield 提出一种轻量混合防御框架，自适应结合选择性 HE 与 DP，为数据分布异构的客户端提供个性化隐私保护。",
      "pipeline": [
        "客户端利用 Fisher 信息量化参数敏感度，在本地识别关键参数。",
        "客户端通过协同协商协议，就全局高敏感参数集合达成一致，并交由 HE 保护。",
        "仅对单个客户端关键、但未被共识覆盖的参数保留在本地，兼顾隐私保护与个性化。",
        "其余非关键参数采用按敏感度加权的自适应 DP 噪声保护。",
        "采用双服务器聚合设计，使聚合私钥不落地客户端。"
      ],
      "results": ["请参阅论文原文中的实验与分析。"]
    },

    "rise": {
      "abstract": "面向小语言模型（SLM）的后训练，强化学习（RL）常受限于成功探索不足，监督微调（SFT）则易产生刚性模仿、泛化较差；监督强化学习（SRL）在两者之间桥接，但现有方法在多轮交互环境中忽视推理质量，且过度依赖昂贵的专家 LLM。RISE 提出推理诱导的监督强化学习框架及专家协同训练机制。",
      "pipeline": [
        "将奖励拆分为推理段与动作段：推理段采用推理诱导的信息增益奖励，动作段采用与专家动作的序列相似度奖励，并分别归一化。",
        "引入跨段一致性奖励与自适应监督校正机制，缓解组内奖励全零导致的无信息梯度问题。",
        "联合训练 1.5B 规模的 Decision Maker（主决策器）与轻量 Verifier（动作可靠性校验器）。",
        "仅当 Verifier 判定决策不可靠时，才选择性调用专家 LLM。"
      ],
      "results": ["请参阅论文原文中的实验与分析。"]
    },

    "p3forecast": {
      "abstract": "多云部署与隐私合规使负载数据形成 Non-IID 孤岛，单一云厂商难以独立掌握用户负载模式。P3Forecast 提出基于联邦生成对抗网络（GAN）的个性化、隐私保护云负载预测框架，使各云在不共享原始负载数据的前提下协同训练预测模型。",
      "pipeline": [
        "设计对时间序列长度不敏感的 pattern-aware DTW，用于评估合成负载数据的质量与模式相似度。",
        "以 pattern-aware DTW 相似度作为联邦 GAN 的聚合权重，在各云本地生成增强数据，将 Non-IID 训练集补足为近似 IID。",
        "设计基于合成数据信息量综合评估的查询机制，筛选高价值合成样本参与训练。",
        "设计自适应学习率调整策略，对本地负载预测模型进行后训练并稳定收敛。"
      ],
      "results": ["请参阅论文原文中的实验与分析。"]
    },

    "shelora": {
      "abstract": "联邦微调使大语言模型（LLM）能够利用分散的私有数据，但客户端梯度仍可能被反演攻击恢复隐私。现有隐私技术通常带来性能下降与高计算、通信开销，难以适配数据分布与设备能力均异构的跨设备客户端。SHE-LoRA 将选择性同态加密（SHE）与低秩适配（LoRA）结合，实现高效隐私保护的联邦 LoRA 调优。",
      "pipeline": [
        "基于模型参数敏感度评估，客户端自适应协商并选择需要同态加密的参数子集。",
        "设计列感知安全聚合（column-aware secure aggregation）方法，保证聚合结果可正确还原。",
        "引入定制重参数化技术，使聚合结果对齐异构客户端的设备能力。",
        "在 LoRA 低秩适配流程中完成联邦训练与聚合。"
      ],
      "results": ["请参阅论文原文中的实验与分析。"]
    },

    "joint-workload": {
      "abstract": "跨多云部署的关键工作负载预测需要云厂商协作，但真实数据集显示负载高度异构、不同云厂商的模型偏好也高度异构。该工作提出基于联邦学习的联合隐私保护云负载预测框架，在不暴露私有负载数据的前提下，支持负载异构与模型偏好异构的协同训练。",
      "pipeline": [
        "设计基于 GAN 的虚拟负载数据集生成方法，通过时序感知特征校准同时建模负载的时间特征与资源使用计划特征，以缓解负载异构且不泄露隐私。",
        "设计由同质公共模型与异质个性化模型构成的混合本地模型，并基于联邦学习协同训练。",
        "设计基于知识蒸馏的后训练方法，利用私有负载知识与全局公共模型学到的共享知识训练个性化模型。"
      ],
      "results": ["请参阅论文原文中的实验与分析。"]
    },

    "sensecrypt": {
      "abstract": "选择性同态加密（Selective HE）通过全局掩码仅加密部分参数，本应以较低开销实现隐私保护并易于适配。但在数据分布与系统能力异构的跨设备场景中，全局掩码会加剧客户端 straggler 问题，并削弱 HE 开销收益。SenseCrypt 提出敏感度引导的选择性 HE 框架，按客户端自适应平衡安全性与 HE 开销。",
      "pipeline": [
        "利用模型参数敏感度可度量客户端数据分布相似性这一观察，设计隐私保护的客户端聚类方法，将数据分布相似的客户端聚为一簇。",
        "为簇内每个客户端计算严格无 straggler 的参数加密比例评分（受带宽、CPU 等瓶颈资源约束）。",
        "对每个客户端构建并求解多目标参数选择优化问题，在最小化 HE 开销的同时最大化模型安全，且不引起 straggling。"
      ],
      "results": ["请参阅论文原文中的实验与分析。"]
    },

    "tpam": {
      "abstract": "应用提供商（AP）在 JointCloud、联邦云与 InterCloud 等多云环境部署服务，产生大量需向 ISP 付费的跨云流量。现有固定价格机制缺乏市场效率，该工作提出基于 padding 的真实拍卖机制 TPAM，用于跨云链路带宽分配与定价。",
      "pipeline": [
        "基于线性规划为每个候选 AP 计算 padding 向量。",
        "设计基于 padding 的中标判定方法，确定获胜 AP，并将其与提供最低带宽价格的 ISP 匹配。",
        "针对 AP 设计基于临界值（critical-value）的定价策略，针对 ISP 设计基于边际成本的定价策略。",
        "机制支持 AP 赢得全部请求、赢得指定比例请求或未中标（得零）三种结果。"
      ],
      "results": ["请参阅论文原文中的实验与分析。"]
    },

    "pfrl-dm": {
      "abstract": "大规模云环境的负载数据日益复杂，联邦强化学习（FRL）可在不暴露私有数据的前提下协同训练任务调度器。但探索实验表明，跨云环境异构（资源规格、负载模式差异）会显著降低现有 FRL 的性能。该工作提出个性化 FRL 方法 PFRL-DM，实现异构环境下的协同任务调度。",
      "pipeline": [
        "建立考虑 CPU、内存等真实云资源规格与多源负载数据集的异构任务调度 RL 环境。",
        "客户端采用双 critic 网络 PPO：公共 critic 接收全局模型，本地 critic 保留本地经验，平衡全局与本地策略的影响。",
        "服务器端聚合器引入多头注意力权重，为每个客户端生成个性化聚合模型。",
        "在多种真实云负载上开展联邦协同训练与调度策略评估。"
      ],
      "results": ["请参阅论文原文中的实验与分析。"]
    },

    "mobirescue": {
      "abstract": "洪水灾害下救援队的有效调度至关重要，但现有方法要么无法处理洪水场景，要么无法准确估计救援请求分布并据此调整救援队搜索。MobiRescue 提出基于人群移动数据的救援队调度系统，最大化及时获救人数、最小化救援延迟与服务救援队数量。",
      "pipeline": [
        "基于 Hurricane Florence 期间城市级人群移动数据，分析自然与人口因素对灾害严重度及道路可通行性的影响。",
        "设计基于支持向量机（SVM）的救援请求分布预测方法，综合考虑灾害相关因素。",
        "设计基于欧拉路径的搜索路径确定方法，为救援队调度提供基础。",
        "设计基于强化学习（RL）的方法引导救援队搜索。",
        "设计基于多目标优化的方法，适应道路可通行性的动态变化。"
      ],
      "results": ["请参阅论文原文中的实验与分析。"]
    },

    "adaplDp": {
      "abstract": "联邦学习（FL）通过本地训练避免直接暴露数据，但模型权重更新仍可能泄露用户隐私。本地差分隐私（LDP）通过向客户端模型参数加噪提供保护，但现有 LDP-FL 缺乏在给定隐私预算下对噪声与效用的动态优化。AdapLDP-FL 研究 LDP 下的噪声优化，自适应调整每个客户端的噪声并校正模型漂移。",
      "pipeline": [
        "在给定隐私预算下设计噪声缩放器（noise scaler），自适应优化每个客户端的噪声大小。",
        "设计方向矩阵（direction matrix），在加噪后动态调整模型方向，缓解加噪引起的模型漂移。",
        "客户端本地训练、加噪与方向校正，服务器聚合并下发全局模型。"
      ],
      "results": ["请参阅论文原文中的实验与分析。"]
    },

    "robocharger": {
      "abstract": "配备充电器或可换电池的自主无人艇可作为移动能量 disseminator（MED），主动维持电动船的荷电状态（SoC）。现有方法要么无法让船舶连续运行、避免充电停机，要么无法直接用于城市级交通网络的充电器调度。RoboCharger 提出面向电动船充电的自主充电无人艇调度系统。",
      "pipeline": [
        "基于 MarineTraffic 的阿姆斯特丹运河城市级船舶移动数据，分析船舶移动的时空特征。",
        "设计基于 MinHash 与时空相似度比较的船舶流量估计方法。",
        "设计基于中国邮差问题（CPP）的 MED 巡航路线确定方法。",
        "构建并求解多目标优化问题，确定服务 MED 数量与各 MED 行驶路线，并维持船舶 SoC 高于零。"
      ],
      "results": ["请参阅论文原文中的实验与分析。"]
    },

    "abhe": {
      "abstract": "跨设备联邦学习（FL）可在异构客户端间隐私保护地协同训练模型，但梯度仍可能泄露信息，需采用同态加密（HE）。逐梯度加密与逐批加密在数据与系统能力异构的客户端上，分别导致训练时间显著延长或因梯度量化产生精度损失。该工作提出自适应批量 HE 框架。",
      "pipeline": [
        "利用卷积神经网络（CNN）的稀疏性，设计隐私保护的客户端数据相似性度量，将数据相似的客户端聚类。",
        "设计基于模糊逻辑的方法，根据系统能力为每个客户端确定兼顾开销与安全的 HE 密钥长度，并将密钥长度相同的客户端分到同一组。",
        "设计高效批量加密方法，实现精度无损的模型聚合。"
      ],
      "results": ["请参阅论文原文中的实验与分析。"]
    },

    "mobicharger": {
      "abstract": "动态无线充电技术使移动能量 disseminator（MED）可为行驶中的电动汽车（EV）充电，但现有面向无线传感器的充电调度方法无法直接用于城市级 EV-to-EV 动态无线充电。MobiCharger 提出移动无线充电器引导系统，确定服务 MED 数量及其最优路线。",
      "pipeline": [
        "基于大都市车辆移动数据集，结合 EV 当前轨迹与日常路线估计 EV 密度与 MED 覆盖巡航图。",
        "设计离线 MED 部署方法，利用多目标优化确定服务 MED 数量与每条 MED 的行驶路线。",
        "设计在线方法，利用强化学习（RL）在实时车流变化时调整 MED 部署。"
      ],
      "results": ["请参阅论文原文中的实验与分析。"]
    },

    "cdguide": {
      "abstract": "现有乘客需求推断方法无法刻画事故、天气等随机因素的影响，精度不足；现有出租车调度方法缺乏充电优化，无法直接用于电动出租车。CD-Guide 提出面向电动出租车的充电与调度引导方法。",
      "pipeline": [
        "分析大规模电动出租车数据，基于乘客起点建筑直方图选择并训练合适的历史需求数据，构建乘客需求推断模型。",
        "设计基于多目标优化的出租车引导方法。",
        "设计基于强化学习（RL）的出租车引导方法，最大化找到乘客的概率、尽量避免因充电错过乘客，并维持出租车连续服务。"
      ],
      "results": ["请参阅论文原文中的实验与分析。"]
    },

    "catcharger": {
      "abstract": "未来交通系统将以电动化公共交通为特征，电动汽车需在不因充电停机的情况下持续运行。行驶中无线充电（WPT）是解决方案，但如何在城市路网部署充电车道、在最小化部署成本的同时保障 EV 连续可运行，仍是挑战。CatCharger 是首个处理该问题的工作。",
      "pipeline": [
        "从多源城市车辆数据中观察路口（landmark）的车辆通过速度与日访问频率（交通属性）差异，识别部署选址的关键因素。",
        "使用熵最小化聚类方法将交通属性相似的路口分组，并从每组中选择更适合部署的候选路口。",
        "使用核密度估计（KDE）结合车辆移动推断每个路口的期望剩余能量。",
        "构建并求解优化问题，在保证各路口达到一定期望剩余电量的前提下最小化总部署成本。"
      ],
      "results": ["请参阅论文原文中的实验与分析。"]
    },

    "award-liujianmin-rhinobird-2026": {
      "abstract": "热烈祝贺课题组刘建敏同学成功入选 2026 年度腾讯犀牛鸟精英人才计划。该计划本年度最终入选 70 余名同学。",
      "pipeline": [
        "本条目为荣誉/人才计划入选类信息，不涉及技术流程。"
      ],
      "results": [
        "入选 2026 年度腾讯犀牛鸟精英人才计划（全国最终入选 70 余名）。"
      ]
    },

    "award-kuangyu-2025": {
      "abstract": "热烈祝贺课题组况宇同学荣获“电信学部 2025 学年优秀研究生”称号。",
      "pipeline": [
        "本条目为荣誉/获奖类信息，不涉及技术流程。"
      ],
      "results": [
        "获评“电信学部 2025 学年优秀研究生”。"
      ]
    },

    "award-liujianmin-ant-2025": {
      "abstract": "热烈祝贺课题组刘建敏同学获得蚂蚁集团“网络安全学院学生创新资助计划项目”支持。",
      "pipeline": [
        "本条目为荣誉/资助类信息，不涉及技术流程。"
      ],
      "results": [
        "获蚂蚁集团“网络安全学院学生创新资助计划项目”支持。"
      ]
    },

    "award-yangbin-2024": {
      "abstract": "热烈祝贺课题组杨斌同学荣获“电信学部 2024 学年优秀研究生”称号。",
      "pipeline": [
        "本条目为荣誉/获奖类信息，不涉及技术流程。"
      ],
      "results": [
        "获评“电信学部 2024 学年优秀研究生”。"
      ]
    },

    "award-hanjunhao-2024-grad": {
      "abstract": "热烈祝贺课题组韩军豪同学荣获“电信学部 2023-2024 学年研究生优秀毕业生”称号。",
      "pipeline": [
        "本条目为荣誉/获奖类信息，不涉及技术流程。"
      ],
      "results": [
        "获评“电信学部 2023-2024 学年研究生优秀毕业生”。"
      ]
    },

    "award-yongxin-2024": {
      "abstract": "热烈祝贺课题组雍欣同学获得西安交通大学基本科研业务费基础研究专项“自由探索学生类项目”支持。",
      "pipeline": [
        "本条目为荣誉/资助类信息，不涉及技术流程。"
      ],
      "results": [
        "获西安交通大学基本科研业务费基础研究专项“自由探索学生类项目”支持。"
      ]
    },

    "award-hanjunhao-2023": {
      "abstract": "热烈祝贺课题组韩军豪同学荣获“西安交通大学 2022-2023 学年优秀研究生”称号。",
      "pipeline": [
        "本条目为荣誉/获奖类信息，不涉及技术流程。"
      ],
      "results": [
        "获评“西安交通大学 2022-2023 学年优秀研究生”。"
      ]
    },

    "award-hanjunhao-2023-scholarship": {
      "abstract": "热烈祝贺课题组韩军豪同学荣获 2021 级硕士研究生国家奖学金。",
      "pipeline": [
        "本条目为荣誉/获奖类信息，不涉及技术流程。"
      ],
      "results": [
        "获 2021 级硕士研究生国家奖学金。"
      ]
    }
  };

  var panelCounter = 0;
  var lastExpandedPanel = null;

  var BIB_FILES = {
    "selectiveshield": "papers/journal/selectiveshield.bib",
    "rise": "papers/conference/iclr_yong_27.bib",
    "p3forecast": "papers/journal/p3forecast_jrnl.bib",
    "p3-ipdps": "papers/conference/ipdps_yu_25.bib",
    "shelora": "papers/conference/iclr_liu_26.bib",
    "joint-workload": "papers/journal/joint_jrnl.bib",
    "tpam": "papers/journal/truthful_jrnl.bib",
    "pfrl-dm": "papers/conference/icpp_yong_25.bib",
    "mobirescue": "papers/journal/mobirescue_jrnl.bib",
    "adaplDp": "papers/journal/adapldp-fl.bib",
    "abhe": "papers/journal/adaptiveBatchHE.bib",
    "mobicharger": "papers/journal/mobicharger_jrnl.bib",
    "cdguide": "papers/journal/cdguide_jrnl.bib",
    "catcharger": "papers/journal/catcharger_jrnl.bib",
    "robocharger": "papers/journal/roboat.bib",
    "shield-arxiv": "papers/journal/selectiveshield.bib"
  };

  /* 引用之外的解读/讨论（影响力面板）：每条含网页标题、网址、评价概括 */
  var NEWS_IMPACT = {
    "shelora": [
      {
        "title": "Flower Labs 在 LinkedIn 介绍 SHE-LoRA 的选择性加密方法",
        "url": "https://www.linkedin.com/feed/update/urn:li:activity:7539723187228495872",
        "note": "Flower Labs（2026-12-18）介绍了 SHE-LoRA 如何在不同算力的设备上保护模型更新，并引用了 OpenLLaMA-3B 的通信和加密开销对比结果。",
        "noteEn": "Flower Labs (2026-12-18) describes how SHE-LoRA protects model updates across devices with different compute budgets and highlights the reported communication and encryption costs on OpenLLaMA-3B.",
        "titleEn": "Flower Labs on selective encryption with SHE-LoRA"
      },
      {
        "title": "[ICLR 2026] 联邦大模型不上传数据就安全吗？SHE-LoRA 只加密敏感参数",
        "url": "https://mp.weixin.qq.com/s/t9z6E6Bk9BnLTyJ3clj5HQ",
        "note": "公众号「Edge Intelligence Learning」2026-12-18 长文：逐步讲解四步方法（加密列协商 → 列交换与分块选择性加密 → 明文/密文分组聚合 → 重参数化），引用 −99.87% 加密时间、−99.71% 通信量等数字，并单列半诚实攻击者假设与边界。",
        "noteEn": "Long-form Chinese article by the WeChat account 'Edge Intelligence Learning' (2026-12-18): walks through the four-step method and the reported -99.87% encryption time / -99.71% communication, and spells out the semi-honest threat model and its limits.",
        "titleEn": "[ICLR 2026] Is keeping data local enough? SHE-LoRA encrypts only sensitive parameters"
      },
      {
        "title": "[论文解读] SHE-LoRA: Selective Homomorphic Encryption for Federated Tuning with Heterogeneous LoRA",
        "url": "https://papernotes.org/ICLR2026/llm_safety/she-lora_selective_homomorphic_encryption_for_federated_tuning_with_heterogeneou/",
        "note": "AI Paper Notes 的 AI 辅助阅读笔记，梳理列交换、聚合方法与实验结果。",
        "noteEn": "This AI-assisted reading note covers column swapping, aggregation and the reported experimental results.",
        "titleEn": "Paper Notes · SHE-LoRA: Selective Homomorphic Encryption for Federated Tuning with Heterogeneous LoRA"
      }
    ],
    "adaplDp": [
      {
        "title": "知乎 · 通信相关论文开源代码本周推荐（2025-05-18）",
        "titleEn": "Zhihu · Weekly open-source picks in communications research (2025-05-18)",
        "url": "https://zhuanlan.zhihu.com/p/1907411243213517158",
        "note": "「网络与通信」将 AdapLDP-FL 列为当期首篇推荐，介绍其隐私保护与模型效用之间的权衡，并附上论文和开源代码。",
        "noteEn": "The weekly roundup lists AdapLDP-FL first, outlines the trade-off between privacy and model utility, and links to the paper and code."
      }
    ],
    "p3-ipdps": [
      {
        "title": "知乎 · IEEE IPDPS 2025 开源代码汇总",
        "titleEn": "Zhihu · Open-source projects at IEEE IPDPS 2025",
        "url": "https://zhuanlan.zhihu.com/p/1945606640654082420",
        "note": "「网络与通信」（2025-08-31）将 P3Forecast 会议版列为第 2 项，介绍其联邦生成对抗网络负载预测方法，并附上项目代码。",
        "noteEn": "This roundup (2025-08-31) lists the IPDPS paper as its second entry, summarizes how P3Forecast uses federated GANs to forecast workloads, and links to the code."
      }
    ],
    "abhe": [
      {
        "title": "知乎 · 通信相关论文开源代码本周推荐（2024-03-17）",
        "titleEn": "Zhihu · Weekly open-source picks in communications research (2024-03-17)",
        "url": "https://www.zhihu.com/en/article/687422331",
        "note": "「网络与通信」在第 9 项介绍了跨设备联邦学习中的自适应批量同态加密方法。该条目的代码标签与论文不符，项目代码请见上方“源代码”。",
        "noteEn": "Entry 9 covers adaptive batch homomorphic encryption for cross-device federated learning. The roundup’s code label does not match the paper. Use the Source Code button above for the project."
      }
    ],
    "deeptrack": [
      {
        "title": "ML Identifies Health Disparities — IEEE Computer Society Tech News",
        "titleEn": "ML Identifies Health Disparities — IEEE Computer Society Tech News",
        "url": "https://www.computer.org/publications/tech-news/research/ml-improving-pandemic-health-care/",
        "note": "IEEE Computer Society Tech News 专题（2022-02-07）：以 Black History Month 系列文章介绍 DeepTrack 用地理信息与机器学习识别健康差异的社会/结构决定因素，并转载论文摘要；属媒体专题报道，无独立技术评议。",
        "noteEn": "IEEE Computer Society Tech News feature (2022-02-07): part of its Black History Month series, it describes how DeepTrack uses geospatial data and machine learning to identify social and structural determinants of health disparities, and reprints the abstract."
      }
    ],
    "mobiambulance": [
      {
        "title": "Location Data in Action: MobiAmbulance — X-Mode",
        "titleEn": "Location Data in Action: MobiAmbulance — X-Mode",
        "url": "https://web.archive.org/web/20220928021519/https://xmode.io/location-data-in-action-mobi-ambulance/",
        "note": "数据提供方 X-Mode 的博客案例文章（Wayback 存档；原站已不可访问）：按「问题—方案—结果」介绍 MobiAmbulance 如何用人群移动数据为灾后救护车调度，并称其为首个面向动态灾变条件的救护车调度工作。",
        "noteEn": "Blog case study from the location-data provider X-Mode (Wayback archive; the original site is no longer reachable): explains MobiAmbulance in problem–solution–results form and calls it the first ambulance-dispatching work for dynamic catastrophic conditions."
      },
      {
        "title": "Announcing Picket: Location Data for Social Impact, from X-Mode",
        "titleEn": "Announcing Picket: Location Data for Social Impact, from X-Mode",
        "url": "https://web.archive.org/web/20231129113705/https://xmode.io/picket-xmode-data-for-good-social-impact/",
        "note": "X-Mode 发布 Picket 计划的博客文章（Wayback 存档）：文中以「向 UVA 学生提供数据、由学生设计出应急车辆数据驱动调度系统 MobiAmbulance」为例说明位置数据的公益用途；属顺带提及。",
        "noteEn": "X-Mode blog post announcing its Picket programme (Wayback archive): cites MobiAmbulance — a data-driven dispatching system for emergency vehicles designed by UVA students using X-Mode data — as an example of location data for social good; a passing mention."
      }
    ]
  };

  const en = window.PAPER_EN;
  const language = (zh, english) => en ? english : zh;
  var TABS = [
    { "key": "abstract", "label": language("摘要", "Abstract"), "tag": "p" },
    { "key": "pipeline", "label": language("技术流程", "Method"), "tag": "ol" },
    { "key": "results", "label": language("关键结果", "Key Results"), "tag": "ul" }
  ];


  function buildContent(key, data, tab, container, version) {
    var flow = (window.NEWS_FLOWS && window.NEWS_FLOWS[key]) || (window.PUB_FLOWS && window.PUB_FLOWS[key]);
    if (tab.key === "pipeline" && flow && window.FLOW_RENDERER) {
      var equations = window.NEWS_EQUATIONS && window.NEWS_EQUATIONS[version];
      if (!equations && window.PUB_EQUATIONS) equations = window.PUB_EQUATIONS[version];
      if (en) {
        const copy = en.papers[version];
        flow = {...flow, name:copy.name, lead:copy.lead, steps:flow.steps.map((step,i) =>
          ({...step, title:copy.steps[i][0], desc:copy.steps[i][1]}))};
      }
      return window.FLOW_RENDERER.render(flow, container, equations);
    }

    var value = data[tab.key];
    if (!value) {
      return false;
    }

    if (tab.tag === "p") {
      var p = document.createElement("p");
      p.textContent = value;
      container.appendChild(p);
      const links = window.PUB_RESOURCES?.[version];
      if (links?.length) {
        const nav = document.createElement('nav');
        nav.className = 'publication-resources';
        nav.setAttribute('aria-label',language('论文相关材料', 'Supplementary materials'));
        for (const [href,label] of links) {
          const a = document.createElement('a');
          a.href = href;
          a.textContent = en?.labels[label] || label;
          a.target = '_blank';
          a.rel = 'noopener noreferrer';
          nav.append(a);
        }
        container.append(nav);
      }
      return true;
    }

    var list = document.createElement(tab.tag);
    value.forEach(function (item) {
      var li = document.createElement("li");
      li.textContent = item;
      list.appendChild(li);
    });
    container.appendChild(list);
    return true;
  }

  function enhance(anchor) {
    const ownKey = anchor.dataset.news;
    const key = (window.PUB_ALIAS && window.PUB_ALIAS[ownKey]) || ownKey;
    const data = en?.papers[anchor.dataset.result || key] || NEWS_DETAILS[key] || (window.PUB_DETAILS && window.PUB_DETAILS[key]);
    if (!data) return;
    const host = document.createElement('div');
    host.className = 'news-detail';
    const actions = document.createElement('div');
    actions.className = 'news-detail-actions';
    actions.setAttribute('role','group');
    actions.setAttribute('aria-label',window.PUB_DETAILS ? language('论文详情', 'Paper details') : language('新闻详情', 'News details'));
    host.append(actions);
    anchor.closest('li').append(host);
    const entries = TABS.map(tab => {
      const button = document.createElement('button');
      const panel = document.createElement('section');
      panel.id = 'news-detail-panel-' + (++panelCounter);
      panel.className = 'news-detail-panel';
      panel.hidden = true;
      button.type = 'button';
      button.id = panel.id + '-toggle';
      button.className = 'news-detail-btn';
      button.textContent = tab.label;
      button.setAttribute('aria-controls',panel.id);
      button.setAttribute('aria-expanded','false');
      panel.setAttribute('aria-labelledby',button.id);
      actions.append(button);
      host.append(panel);
      function show(open) {
        if (open && !panel.firstChild) {
          const label = document.createElement('strong');
          label.textContent = tab.label;
          label.className = 'news-caption';
          panel.append(label);
          const rendered = tab.key === 'results' && window.renderNewsResults &&
            window.renderNewsResults(anchor.dataset.result || key, panel);
          if (!rendered) buildContent(key,data,tab,panel,anchor.dataset.result || key);
        }
        panel.hidden = !open;
        if (open) lastExpandedPanel = panel;
        if (open && tab.key === 'pipeline') window.FLOW_RENDERER?.fit(panel);
        button.classList.toggle('is-active',open);
        button.setAttribute('aria-expanded',String(open));
      }
      button.onclick = () => {
        const open = panel.hidden;
        if (host.classList.contains('news-multi')) {
          show(open);
          if (entries.every(e=>e.panel.hidden)) host.classList.remove('news-multi');
        } else entries.forEach(e=>e.show(open && e.panel===panel));
      };
      return {show,panel};
    });
    if (anchor.dataset.code) {
      const code = document.createElement('a');
      code.className = 'news-detail-btn news-code-btn';
      code.href = anchor.dataset.code;
      code.target = '_blank';
      code.rel = 'noopener noreferrer';
      code.textContent = language('源代码', 'Source Code');
      actions.append(code);
    }
    const bibKey = anchor.dataset.result || ownKey;
    const bibFile = (window.PUB_BIB_FILES && window.PUB_BIB_FILES[bibKey]) || BIB_FILES[bibKey] || BIB_FILES[key];
    if (bibFile) {
      const cite = document.createElement('button');
      const panel = document.createElement('section');
      panel.id = 'news-detail-panel-' + (++panelCounter);
      panel.className = 'news-detail-panel news-cite-panel';
      panel.hidden = true;
      cite.type = 'button';
      cite.id = panel.id + '-toggle';
      cite.className = 'news-detail-btn news-cite-btn';
      cite.textContent = language('我要引用', 'Cite');
      cite.setAttribute('aria-controls',panel.id);
      cite.setAttribute('aria-expanded','false');
      panel.setAttribute('aria-labelledby',cite.id);
      actions.append(cite);
      host.append(panel);
      let state = 'idle';
      function show(open) {
        if (open && state === 'idle') {
          state = 'loading';
          const label = document.createElement('strong');
          label.textContent = language('引用', 'Cite');
          label.className = 'news-caption';
          const pre = document.createElement('pre');
          pre.className = 'bib-source';
          pre.textContent = language('正在加载 BibTeX…', 'Loading BibTeX…');
          panel.append(label, pre);
          const fallback = () => {
            const embedded = window.NEWS_BIB_TEXT && window.NEWS_BIB_TEXT[bibFile];
            pre.textContent = embedded ? embedded : language('无法加载引用文件：', 'Could not load BibTeX from ') + bibFile;
            state = 'done';
          };
          const fill = text => { pre.textContent = text.trim(); state = 'done'; };
          if (window.fetch && location.protocol !== 'file:') {
            fetch(bibFile, {cache:'no-store'}).then(r => {
              if (!r.ok) throw new Error('HTTP ' + r.status);
              return r.text();
            }).then(text => /^\s*@\w+\s*[{(]/.test(text) ? fill(text) : fallback()).catch(fallback);
          } else {
            fallback();
          }
        }
        panel.hidden = !open;
        if (open) lastExpandedPanel = panel;
        cite.classList.toggle('is-active',open);
        cite.setAttribute('aria-expanded',String(open));
      }
      cite.onclick = () => {
        const open = panel.hidden;
        if (host.classList.contains('news-multi')) {
          show(open);
          if (entries.every(e=>e.panel.hidden)) host.classList.remove('news-multi');
        } else entries.forEach(e=>e.show(open && e.panel===panel));
      };
      entries.push({show,panel});
    }
    const impactKey = anchor.dataset.result || key;
    const impacts = NEWS_IMPACT[impactKey];
    if (impacts && impacts.length) {
      const impact = document.createElement('button');
      const panel = document.createElement('section');
      panel.id = 'news-detail-panel-' + (++panelCounter);
      panel.className = 'news-detail-panel news-impact-panel';
      panel.hidden = true;
      impact.type = 'button';
      impact.id = panel.id + '-toggle';
      impact.className = 'news-detail-btn news-impact-btn';
      impact.textContent = language('影响力', 'Impact');
      impact.setAttribute('aria-controls',panel.id);
      impact.setAttribute('aria-expanded','false');
      panel.setAttribute('aria-labelledby',impact.id);
      actions.append(impact);
      host.append(panel);
      let built = false;
      let sizeList;
      function show(open) {
        if (open && !built) {
          built = true;
          const label = document.createElement('strong');
          label.textContent = language('影响力', 'Impact');
          label.className = 'news-caption';
          const list = document.createElement('div');
          list.className = 'news-impact-list';
          list.tabIndex = 0;
          list.setAttribute('role', 'list');
          impacts.forEach(function (item) {
            const wrap = document.createElement('div');
            wrap.className = 'news-impact-item';
            wrap.setAttribute('role', 'listitem');
            const title = document.createElement('p');
            title.className = 'news-impact-title';
            const tlink = document.createElement('a');
            tlink.href = item.url;
            tlink.target = '_blank';
            tlink.rel = 'noopener noreferrer';
            tlink.textContent = (en && item.titleEn) || item.title;
            title.append(tlink);
            const note = document.createElement('p');
            note.className = 'news-impact-note';
            note.textContent = (en && item.noteEn) || item.note;
            wrap.append(title, note);
            list.append(wrap);
          });
          list.setAttribute('aria-labelledby', impact.id);
          panel.append(label, list);
          // Measure wrapped rows so the same number of entries fits at any width.
          if (list.children.length > 3) {
            const rows = Array.from(list.children).slice(0, 3);
            sizeList = () => {
              if (panel.hidden) return;
              const [first, second, third] = rows.map(row => row.getBoundingClientRect().height);
              list.style.maxHeight = Math.ceil(first + second + third / 2) + 'px';
            };
            const observer = new ResizeObserver(sizeList);
            rows.forEach(row => observer.observe(row));
          }
        }
        panel.hidden = !open;
        if (open) lastExpandedPanel = panel;
        if (open && sizeList) sizeList();
        impact.classList.toggle('is-active', open);
        impact.setAttribute('aria-expanded', String(open));
      }
      impact.onclick = () => {
        const open = panel.hidden;
        if (host.classList.contains('news-multi')) {
          show(open);
          if (entries.every(e=>e.panel.hidden)) host.classList.remove('news-multi');
        } else entries.forEach(e=>e.show(open && e.panel===panel));
      };
      entries.push({show,panel});
    }
    return open => {
      host.classList.toggle('news-multi',open);
      entries.forEach(e=>e.show(open));
    };
  }

  function installBackToTop() {
    const button = document.createElement('button');
    button.id = 'back-to-top';
    button.type = 'button';
    button.title = language('回到顶部', 'Back to top');
    button.setAttribute('aria-label',button.title);
    button.innerHTML = '<svg viewBox="0 0 24 24" aria-hidden="true"><path d="M4 3h16M5 14l7-7 7 7M12 7v14" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"/></svg><span>' + button.title + '</span>';
    function sync() { button.hidden = window.scrollY < 160; }
    button.onclick = () => {
      const reduce = matchMedia('(prefers-reduced-motion: reduce)').matches ? 'instant' : 'smooth';
      let target = (lastExpandedPanel && lastExpandedPanel.isConnected && !lastExpandedPanel.hidden) ? lastExpandedPanel : null;
      if (!target) {
        for (const panel of document.querySelectorAll('.news-detail-panel')) {
          if (!panel.hidden) { target = panel; break; }
        }
      }
      if (target) {
        target.scrollIntoView({block:'start',behavior:reduce});
        return;
      }
      const first = document.querySelector('#layout-content a');
      if(first) first.focus({preventScroll:true});
      window.scrollTo({top:0,left:0,behavior:reduce});
    };
    sync();
    document.body.append(button);
    window.addEventListener('scroll',sync,{passive:true});
    window.addEventListener('pageshow',sync);
  }

  function addControls(heading, items) {
    const group = document.createElement('span');
    group.className = 'news-all';
    group.setAttribute('role','group');
    group.setAttribute('aria-label',heading.textContent.trim());
    [language('全部展开', 'Expand all'),language('全部收起', 'Collapse all')].forEach((label,i)=>{
      const button = document.createElement('button');
      button.type = 'button';
      button.textContent = label;
      button.onclick = () => {
        items.forEach(setOpen=>setOpen(i===0));
        if (i===0) lastExpandedPanel = null;
      };
      group.append(button);
    });
    heading.append(group);
  }

  function init() {
    installBackToTop();
    const titles = new Set([language('课题组新闻', 'Recent News'), 'Conference Publications', 'Journal Publications']);
    const sections = new Map();
    let current;
    for (const node of document.querySelectorAll('#layout-content h2, #layout-content .news-extra')) {
      if (node.matches('h2')) {
        current = titles.has(node.textContent.trim()) ? node : null;
        continue;
      }
      const setOpen = enhance(node);
      if (!current || !setOpen) continue;
      if (!sections.has(current)) sections.set(current, []);
      sections.get(current).push(setOpen);
    }
    sections.forEach((items,heading)=>addControls(heading,items));
  }
  if (document.readyState === 'loading') document.addEventListener('DOMContentLoaded',init);
  else init();
})();
