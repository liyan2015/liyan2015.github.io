// Only use expressions located in the corresponding paper version. Page numbers refer to the source PDF.
window.NEWS_FLOWS = {
  "selectiveshield": {
    "name": "SelectiveShield",
    "lead": "同一份敏感度评分，如何决定哪些参数加密、留在本地或加噪上传？",
    "focus": 3,
    "steps": [
      {
        "title": "识别敏感参数",
        "art": "selectiveshield/0",
        "desc": "各客户端按 Fisher 信息评估参数敏感度，标出本地关键位置。"
      },
      {
        "title": "汇总客户端投票",
        "art": "selectiveshield/1",
        "desc": "统计每个位置被选中的比例。达到共识阈值的参数进入加密区。"
      },
      {
        "title": "分配三种保护方式",
        "art": "selectiveshield/2",
        "desc": "共识参数加密，本地特有的关键参数不上传，其余参数按敏感度加噪。"
      },
      {
        "title": "双服务器聚合",
        "art": "selectiveshield/3",
        "desc": "两台服务器分工完成聚合与解密，将更新后的模型发回客户端。"
      }
    ]
  },
  "rise": {
    "name": "RISE",
    "lead": "把推理和动作分开评分，让专家只介入校验器判为不可靠的决策。",
    "focus": 2,
    "steps": [
      {
        "title": "拆分交互轨迹",
        "art": "rise/0",
        "desc": "将每轮输出拆成推理和动作，分别判断思考过程与执行选择。"
      },
      {
        "title": "分别计算优势",
        "art": "rise/1",
        "desc": "推理看信息增益，动作看与专家的相似度。两组奖励各自归一化。"
      },
      {
        "title": "补充监督信号",
        "art": "rise/2",
        "desc": "组内奖励全零时引入监督校正，并检查推理与动作是否一致。"
      },
      {
        "title": "按需调用专家",
        "art": "rise/3",
        "desc": "决策模型先提出动作。校验通过就执行，否则请求专家指导。"
      }
    ]
  },
  "p3forecast": {
    "name": "P3Forecast",
    "lead": "先判断合成负载是否保留真实的时间模式，再决定各云模型的聚合权重。",
    "focus": 2,
    "steps": [
      {
        "title": "对齐负载模式",
        "art": "p3forecast/0",
        "desc": "对齐真实与合成序列的峰谷，减少序列长短对质量评价的影响。"
      },
      {
        "title": "按质量聚合",
        "art": "p3forecast/1",
        "desc": "依据模式相似度分配权重，让合成质量影响全局生成模型。"
      },
      {
        "title": "补充本地样本",
        "art": "p3forecast/2",
        "desc": "各云利用生成器补充本地缺少的负载模式，缓解数据分布差异。"
      },
      {
        "title": "训练本地预测器",
        "art": "p3forecast/3",
        "desc": "根据合成样本的信息量筛选训练数据，并自适应调整学习率。"
      }
    ]
  },
  "shelora": {
    "name": "SHE-LoRA",
    "lead": "先协商要保护的列，再对齐聚合位置，让不同秩的客户端共同微调。",
    "focus": 3,
    "steps": [
      {
        "title": "协商敏感列",
        "art": "shelora/0",
        "desc": "各端评估参数敏感度，协商需要加密的列，控制加密规模。"
      },
      {
        "title": "集中加密列",
        "art": "shelora/1",
        "desc": "通过列交换将选中位置集中排列，仅对选中部分执行同态加密。"
      },
      {
        "title": "按列对齐聚合",
        "art": "shelora/2",
        "desc": "按原始列的对应关系汇总更新，避免交换后把不同列相加。"
      },
      {
        "title": "适配设备秩",
        "art": "shelora/3",
        "desc": "将聚合结果重新分解为各端能够训练的低秩因子。"
      }
    ]
  },
  "joint-workload": {
    "name": "联合负载预测",
    "lead": "不同云可以使用不同预测模型，只让结构相同的公共部分参与联邦聚合。",
    "focus": 2,
    "steps": [
      {
        "title": "合成虚拟负载",
        "art": "joint-workload/0",
        "desc": "根据时间特征与资源使用计划校准合成负载，补充训练样本。"
      },
      {
        "title": "分离两类模型",
        "art": "joint-workload/1",
        "desc": "公共模型采用统一结构，个人模型保留各云自己的架构选择。"
      },
      {
        "title": "聚合公共知识",
        "art": "joint-workload/2",
        "desc": "只上传并聚合公共模型的更新，私有负载数据保留在本地。"
      },
      {
        "title": "蒸馏到个人模型",
        "art": "joint-workload/3",
        "desc": "以全局公共模型为教师，结合本地负载训练个人预测器。"
      }
    ]
  },
  "sensecrypt": {
    "name": "SenseCrypt",
    "lead": "用参数敏感度识别相似客户端，再按每台设备的资源上限选择加密位置。",
    "focus": 3,
    "steps": [
      {
        "title": "按敏感度分簇",
        "art": "sensecrypt/0",
        "desc": "比较敏感度向量，通过近邻传播聚类识别数据分布相近的客户端。"
      },
      {
        "title": "估计加密容量",
        "art": "sensecrypt/1",
        "desc": "结合带宽和计算能力，估计客户端在不拖慢同组训练时能加密的比例。"
      },
      {
        "title": "在预算内选参",
        "art": "sensecrypt/2",
        "desc": "以二元变量标记加密位置，在预算内权衡敏感参数覆盖与加密开销。"
      },
      {
        "title": "聚合受保护更新",
        "art": "sensecrypt/3",
        "desc": "利用同态加法合并受保护的更新，将聚合结果发回客户端。"
      }
    ]
  },
  "tpam": {
    "name": "TPAM",
    "lead": "用填充向量处理成组的跨云带宽请求，分别为买方与卖方定价。",
    "focus": 2,
    "steps": [
      {
        "title": "汇集跨云请求",
        "art": "tpam/0",
        "desc": "应用方提交多条链路的需求，并指定可接受的分配比例。"
      },
      {
        "title": "求解填充向量",
        "art": "tpam/1",
        "desc": "为候选应用方求解线性规划，将填充向量用于中标判定。"
      },
      {
        "title": "匹配带宽供应商",
        "art": "tpam/2",
        "desc": "根据填充规则选出中标请求，为其匹配报价最低的可用供应商。"
      },
      {
        "title": "分别计算支付",
        "art": "tpam/3",
        "desc": "应用方按临界值付费，供应商按边际成本获得支付。"
      }
    ]
  },
  "pfrl-dm": {
    "name": "PFRL-DM",
    "lead": "用两套价值网络保留本地经验，让每个云获得不同的聚合模型。",
    "focus": 2,
    "steps": [
      {
        "title": "构建异构环境",
        "art": "pfrl-dm/0",
        "desc": "根据各云的计算资源、内存与任务负载，构建不同的调度环境。"
      },
      {
        "title": "双网络评估策略",
        "art": "pfrl-dm/1",
        "desc": "本地训练同时参考公共与本地价值网络，平衡共享经验和环境差异。"
      },
      {
        "title": "计算注意力权重",
        "art": "pfrl-dm/2",
        "desc": "服务器通过多头注意力估计各来源模型对目标客户端的贡献。"
      },
      {
        "title": "下发个性化模型",
        "art": "pfrl-dm/3",
        "desc": "各云接收自己的聚合结果，在本地调度任务并采集新轨迹。"
      }
    ]
  },
  "mobirescue": {
    "name": "MobiRescue",
    "lead": "在洪水改变道路通行条件时，同时调整救援队数量和搜索路线。",
    "focus": 4,
    "steps": [
      {
        "title": "预测救援需求",
        "art": "mobirescue/0",
        "desc": "结合人口、自然与道路特征，估计哪些路段更可能出现救援请求。"
      },
      {
        "title": "规划覆盖路径",
        "art": "mobirescue/1",
        "desc": "从可通行路段构建搜索图，利用欧拉路径方法规划覆盖路线。"
      },
      {
        "title": "动态引导搜索",
        "art": "mobirescue/2",
        "desc": "救援队依据实时环境和请求分布，通过强化学习选择搜索动作。"
      },
      {
        "title": "调整队伍与路线",
        "art": "mobirescue/3",
        "desc": "道路状态变化后重新分配队伍，兼顾及时响应、救援延迟与队伍数量。"
      }
    ]
  },
  "adaplDp": {
    "name": "AdapLDP-FL",
    "lead": "在给定隐私预算下，既调节各端的噪声大小，也校正更新方向。",
    "focus": 3,
    "steps": [
      {
        "title": "比较模型差异",
        "art": "adaplDp/0",
        "desc": "各端从同一全局模型出发，以私有数据训练并计算本地偏移。"
      },
      {
        "title": "调整噪声尺度",
        "art": "adaplDp/1",
        "desc": "噪声缩放器根据模型差异调整噪声幅度，适应各端需求。"
      },
      {
        "title": "校正更新方向",
        "art": "adaplDp/2",
        "desc": "比较扰动后更新与全局方向的夹角，校正偏离方向的更新。"
      },
      {
        "title": "聚合校正结果",
        "art": "adaplDp/3",
        "desc": "服务器聚合各端校正后的模型，并向参与训练的设备广播。"
      }
    ]
  },
  "abhe": {
    "name": "自适应批量加密",
    "lead": "先按客户端能力分组，再把多条梯度打包，减少重复加密。",
    "focus": 3,
    "steps": [
      {
        "title": "比较稀疏度",
        "art": "abhe/0",
        "desc": "从卷积网络提取稀疏度向量，结合欧氏距离和余弦距离分簇。"
      },
      {
        "title": "选择密钥档位",
        "art": "abhe/1",
        "desc": "通过模糊规则为不同设备分配密钥长度，将同档客户端归组。"
      },
      {
        "title": "批量编码梯度",
        "art": "abhe/2",
        "desc": "对梯度平移并定点编码，按容量拼接多个数值，再整体加密。"
      },
      {
        "title": "组内密文聚合",
        "art": "abhe/3",
        "desc": "同组聚合后解密并拆分数值，恢复各位置的梯度和。"
      }
    ]
  },
  "mobicharger": {
    "name": "MobiCharger",
    "lead": "离线规划决定派多少辆充电车，在线策略根据实时车流修正路线。",
    "focus": 3,
    "steps": [
      {
        "title": "推断车辆密度",
        "art": "mobicharger/0",
        "desc": "结合当前轨迹与稳定出行惯例，估计各时段的路段车辆密度。"
      },
      {
        "title": "生成巡航路线",
        "art": "mobicharger/1",
        "desc": "根据车辆分布构造巡航图，为移动充电车生成候选路径。"
      },
      {
        "title": "优化初始部署",
        "art": "mobicharger/2",
        "desc": "权衡充电车数量和可服务车辆数，同时考虑电动汽车剩余电量。"
      },
      {
        "title": "在线修正部署",
        "art": "mobicharger/3",
        "desc": "车流偏离预期时，强化学习策略结合服务机会与行驶距离调整部署。"
      }
    ]
  },
  "cdguide": {
    "name": "CD-Guide",
    "lead": "把找乘客和安排充电放在同一次决策中，减少充电造成的服务损失。",
    "focus": 4,
    "steps": [
      {
        "title": "筛选相似历史日",
        "art": "cdguide/0",
        "desc": "对比乘客起点附近的建筑类型分布，筛选与当前时段相似的数据。"
      },
      {
        "title": "推断乘客需求",
        "art": "cdguide/1",
        "desc": "用筛选后的历史样本训练回归模型，估计各区域的乘客需求。"
      },
      {
        "title": "过滤不可达区域",
        "art": "cdguide/2",
        "desc": "结合车辆剩余电量与路程，排除电量不足以到达的候选区域。"
      },
      {
        "title": "联合调度与充电",
        "art": "cdguide/3",
        "desc": "通过多目标优化和强化学习，选择服务区域并决定是否立即充电。"
      }
    ]
  },
  "catcharger": {
    "name": "CatCharger",
    "lead": "同样长的充电车道，车辆行驶越慢，获得的能量越多。",
    "focus": 1,
    "steps": [
      {
        "title": "提取路口特征",
        "art": "catcharger/0",
        "desc": "在功率和车道长度相同时，低速通行延长充电时间。再统计路口访问频率。"
      },
      {
        "title": "聚类筛选路口",
        "art": "catcharger/1",
        "desc": "按通过速度与访问频率聚类，在各组内优先选取低速、高频路口。"
      },
      {
        "title": "评估剩余能量",
        "art": "catcharger/2",
        "desc": "用核密度估计推断车辆到达情况，评估候选布局下的期望剩余能量。"
      },
      {
        "title": "决定部署位置",
        "art": "catcharger/3",
        "desc": "在满足剩余能量要求的前提下，用整数规划选择总成本最低的部署方案。"
      }
    ]
  },
  "robocharger": {
    "name": "RoboCharger",
    "lead": "从运河中的船流分布出发，联合规划充电艇的数量与巡航路线。",
    "focus": 3,
    "steps": [
      {
        "title": "分析船舶轨迹",
        "art": "robocharger/0",
        "desc": "按水道和时间段分析阿姆斯特丹运河的船舶移动记录。"
      },
      {
        "title": "估计水道流量",
        "art": "robocharger/1",
        "desc": "以 MinHash 估计集合相似度，结合时空特征推断各水域的船流。"
      },
      {
        "title": "构造覆盖航线",
        "art": "robocharger/2",
        "desc": "将服务水域表示为图，用中国邮差问题生成覆盖目标水道的巡航路线。"
      },
      {
        "title": "联合调度充电艇",
        "art": "robocharger/3",
        "desc": "根据流量确定出动艇数和各艇路线，维持电动船的剩余电量。"
      }
    ]
  }
};
window.NEWS_EQUATIONS = {
  "selectiveshield": {
    "step": 3,
    "label": "个性化掩码",
    "page": 7,
    "number": 14,
    "tex": "M_{n,\\mathrm{pers}}^t=M_n^t\\odot(\\mathbf{1}-M_{\\mathrm{enc}}^t)"
  },
  "shield-arxiv": {
    "step": 3,
    "label": "个性化参数集合",
    "page": 5,
    "number": 17,
    "tex": "M_{\\mathrm{pers}}^t=M_n^t\\setminus M_{\\mathrm{enc}}^t"
  },
  "rise": {
    "step": 2,
    "label": "推理带来的信息增益",
    "page": 4,
    "number": 4,
    "tex": "g^i=\\bar\\ell_{\\theta_{\\mathrm{old}}}(a^*\\mid x,z^i)-\\bar\\ell_{\\theta_{\\mathrm{old}}}(a^*\\mid x,\\emptyset)"
  },
  "p3forecast": {
    "step": 4,
    "label": "期刊版学习率",
    "page": 11,
    "number": 12,
    "tex": "\\eta_k=\\eta^0 e^{-\\phi_k}"
  },
  "p3-ipdps": {
    "step": 4,
    "label": "会议版学习率",
    "page": 7,
    "number": 7,
    "tex": "\\eta_k=\\eta^0 e^{-\\mu_k\\varphi_k}"
  },
  "shelora": {
    "step": 1,
    "label": "参数敏感度估计",
    "page": 3,
    "number": 2,
    "tex": "\\Omega(W_{ij})=|W_{ij}|\\cdot\\lVert x_j\\rVert_2"
  },
  "joint-workload": {
    "step": 4,
    "label": "知识蒸馏损失",
    "page": 8,
    "number": 4,
    "tex": "L^*_{\\omega_k^{\\prime}}=(1-\\mu)L_{\\omega_k^{\\prime}}+\\mu D_{\\mathrm{MSE}}(O^*,O_k^{\\prime})"
  },
  "sensecrypt": {
    "step": 1,
    "label": "参数置零前后的损失变化",
    "page": 2,
    "number": 1,
    "tex": "\\boldsymbol\\Gamma(\\mathbf w)=|\\mathcal L(\\mathbf W)-\\mathcal L(\\mathbf W_{-\\mathbf w})|"
  },
  "pfrl-dm": {
    "step": 2,
    "label": "双价值网络的加权估计",
    "page": 7,
    "number": 14,
    "tex": "V^{\\pi_{\\theta_n^k}}(s_n)=\\alpha V_{\\phi_n^k}(s_n(t))+(1-\\alpha)V_{\\psi_n^k}(s_n(t))"
  },
  "mobirescue": {
    "step": 3,
    "label": "救援调度奖励",
    "page": 10,
    "number": 5,
    "tex": "r(s_t,a_t,s_{t+1})=\\alpha N^q-\\beta T^d-\\gamma N^m"
  },
  "adaplDp": {
    "step": 3,
    "label": "方向校正",
    "page": 8,
    "number": 12,
    "tex": "\\omega_i(t)=\\alpha\\Lambda_i(t)\\cdot\\overset{\\scriptscriptstyle\\cdots}{\\omega}_i(t)"
  },
  "abhe": {
    "step": 3,
    "label": "梯度平移",
    "page": 10,
    "number": 2,
    "tex": "p_i^j=x_i^j+\\alpha"
  },
  "mobicharger": {
    "step": 3,
    "label": "最小化移动充电车数量",
    "page": 9,
    "number": 3,
    "tex": "\\operatorname{minimize}\\ \\sum_{r_k\\in R}N_k^m"
  },
  "cdguide": {
    "step": 2,
    "label": "下一时段的乘客需求",
    "page": 8,
    "number": 4,
    "tex": "h^c(n+1)=H(n+1)w^*"
  },
  "catcharger": {
    "step": 1,
    "label": "驶过充电车道获得的能量",
    "page": 3,
    "number": 0,
    "tex": "E=L\\cdot r/v"
  }
};
