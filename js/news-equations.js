// Per-step equations transcribed from the paper versions; see scratch/news-fix/equation-audit.md.
window.NEWS_EQUATIONS = {
  "selectiveshield": [
    {
      "step": 1,
      "label": "Fisher 信息",
      "ref": "式 (2)",
      "tex": "\\begin{aligned}I(\\theta)=&\\mathbb{E}_{x\\sim p(x\\mid\\theta)}\\big[(\\nabla_\\theta\\log p(x\\mid\\theta))\\\\&\\cdot(\\nabla_\\theta\\log p(x\\mid\\theta))^{\\top}\\big]\\end{aligned}"
    },
    {
      "step": 2,
      "label": "共识加密掩码",
      "ref": "式 (13)",
      "tex": "M_{\\mathrm{enc},j}^{t}=\\begin{cases}1,&\\frac{1}{|K^{t}|}\\sum_{n\\in K^{t}}M_{n,j}^{t}\\ge\\rho\\\\0,&\\text{otherwise}\\end{cases}"
    },
    {
      "step": 3,
      "label": "个性化保留区",
      "ref": "式 (14)",
      "tex": "M_{n,\\mathrm{pers}}^{t}=M_{n}^{t}\\odot(1-M_{\\mathrm{enc}}^{t})"
    },
    {
      "step": 4,
      "label": "全局模型更新",
      "ref": "式 (27)",
      "tex": "\\theta_{\\mathrm{global}}^{t}=\\theta_{\\mathrm{global}}^{t-1}+\\eta_{g}\\frac{1}{|K^{t}|}\\Delta\\theta_{\\mathrm{sum}}^{t}"
    }
  ],
  "shield-arxiv": [
    {
      "step": 1,
      "label": "Fisher 信息",
      "ref": "式 (2)",
      "tex": "\\begin{aligned}I(\\theta)=&\\mathbb{E}_{x\\sim p(x\\mid\\theta)}\\big[(\\nabla_\\theta\\log p(x\\mid\\theta))\\\\&\\cdot(\\nabla_\\theta\\log p(x\\mid\\theta))^{\\top}\\big]\\end{aligned}"
    },
    {
      "step": 2,
      "label": "共识加密集合",
      "ref": "式 (16)",
      "tex": "M_{\\mathrm{enc}}^{t}=\\left\\{j\\;\\middle|\\;\\frac{|\\{n\\in K^{t}\\mid j\\in M_{n}^{t}\\}|}{|K^{t}|}\\ge\\rho\\right\\}"
    },
    {
      "step": 3,
      "label": "个性化区域",
      "ref": "式 (17)",
      "tex": "M_{\\mathrm{pers}}^{t}=M_{n}^{t}\\setminus M_{\\mathrm{enc}}^{t}"
    },
    {
      "step": 4,
      "label": "密文聚合",
      "ref": "式 (23)",
      "tex": "c_{\\mathrm{agg}}^{t}=\\sum_{n\\in K^{t}}c_{n}^{t}"
    }
  ],
  "rise": [
    {
      "step": 1,
      "label": "推理诱导信息增益",
      "ref": "式 (4)",
      "tex": "g^{i}=\\bar{\\ell}_{\\theta_{\\mathrm{old}}}(a^{*}\\mid x,z^{i})-\\bar{\\ell}_{\\theta_{\\mathrm{old}}}(a^{*}\\mid x,\\varnothing)"
    },
    {
      "step": 2,
      "label": "分段优势",
      "ref": "式 (5)",
      "tex": "\\begin{aligned}A_{i}^{r}&=\\tilde r_{i}^{r}+\\mathbb{I}[\\tilde r_{i}^{a}>0\\wedge\\tilde r_{i}^{r}>0]\\tilde r_{i}^{a},\\\\A_{i}^{a}&=\\tilde r_{i}^{a}+\\mathbb{I}[\\tilde r_{i}^{a}>0\\wedge\\tilde r_{i}^{r}>0]\\tilde r_{i}^{r}\\end{aligned}"
    },
    {
      "step": 3,
      "label": "监督校正",
      "ref": "式 (20)",
      "tex": "\\begin{aligned}-C_{G}(\\theta)&=\\omega_{G}q(\\Delta_{\\theta}),\\\\q(x)&=\\operatorname{softplus}(-x)\\end{aligned}"
    },
    {
      "step": 4,
      "label": "专家校正权重",
      "ref": "式 (21)",
      "tex": "0\\le\\omega_{G}=1-\\max_{i}r_{i}^{a}\\le1"
    }
  ],
  "p3forecast": [
    {
      "step": 1,
      "label": "pattern-aware DTW",
      "ref": "式 (3)",
      "tex": "d(i,j)=\\begin{cases}|\\nabla x_{i}-\\nabla y_{j}|,&\\nabla x_{i}\\nabla y_{j}>0\\\\&\\vee\\ |\\nabla x_{i}-\\nabla y_{j}|<\\epsilon\\\\|x_{i}-y_{j}|,&\\text{otherwise}\\end{cases}"
    },
    {
      "step": 2,
      "label": "云模型聚合权重",
      "ref": "式 (4)",
      "tex": "\\alpha_{k}=\\frac{\\operatorname{DTW}_{p}^{-1}(x_{k},G_{k}(z))}{\\sum_{k=1}^{K}\\operatorname{DTW}_{p}^{-1}(x_{k},G_{k}(z))}"
    },
    {
      "step": 3,
      "label": "后训练目标",
      "ref": "式 (9)",
      "tex": "\\begin{aligned}\\min\\ &\\mathbb{E}_{s\\sim x_{k}}\\left[l_{\\mathrm{real}}(s;\\theta_{k})\\right]\\\\&+\\mathbb{E}_{s_{z}\\sim Q_{k}^{t}}\\left[w_{s_{z}}\\cdot l_{\\mathrm{syn}}(s_{z};\\theta_{k})\\right]\\end{aligned}"
    },
    {
      "step": 4,
      "label": "自适应学习率",
      "ref": "式 (12)",
      "tex": "\\eta_{k}=\\eta^{0}e^{-\\phi_{k}}"
    }
  ],
  "p3-ipdps": [
    {
      "step": 1,
      "label": "pattern-aware DTW",
      "ref": "式 (3)",
      "tex": "d(i,j)=\\begin{cases}|\\nabla x_{i}-\\nabla y_{j}|,&\\nabla x_{i}\\nabla y_{j}>0\\\\&\\vee\\ |\\nabla x_{i}-\\nabla y_{j}|<\\epsilon\\\\|x_{i}-y_{j}|,&\\text{otherwise}\\end{cases}"
    },
    {
      "step": 2,
      "label": "云模型聚合权重",
      "ref": "式 (4)",
      "tex": "\\alpha_{k}=\\frac{\\operatorname{DTW}_{p}^{-1}(x_{k},G_{k}^{t}(z))}{\\sum_{k=1}^{K}\\operatorname{DTW}_{p}^{-1}(x_{k},G_{k}^{t}(z))}"
    },
    {
      "step": 3,
      "label": "GAN 模型聚合",
      "ref": "式 (5)",
      "tex": "\\mathcal{D}^{t}\\leftarrow\\sum_{k=1}^{K}\\alpha_{k}^{t}\\mathcal{D}_{k}^{t},\\quad G^{t}\\leftarrow\\sum_{k=1}^{K}\\alpha_{k}^{t}G_{k}^{t}"
    },
    {
      "step": 4,
      "label": "自适应学习率",
      "ref": "式 (7)",
      "tex": "\\eta_{k}=\\eta^{0}e^{-\\mu_{k}\\phi_{k}}"
    }
  ],
  "shelora": [
    {
      "step": 1,
      "label": "参数敏感度",
      "ref": "式 (2)",
      "tex": "\\Omega(W_{ij})=|W_{ij}|\\cdot\\|x_{j}\\|_{2}"
    },
    {
      "step": 2,
      "label": "加密预算覆盖",
      "ref": "§3.2 行内式",
      "tex": "k_{i}=\\lfloor n\\gamma_{i}\\rfloor"
    },
    {
      "step": 3,
      "label": "适配器聚合",
      "ref": "式 (10)",
      "tex": "\\Delta W=\\sum_{i=1}^{N}\\tau_{i}B_{i}A_{i}"
    },
    {
      "step": 4,
      "label": "重参数化",
      "ref": "式 (15)",
      "tex": "\\Delta W=\\Delta W_{\\mathrm{plain}}+\\Delta W_{\\mathrm{cipher}}"
    }
  ],
  "joint-workload": [
    {
      "step": 1,
      "label": "虚拟数据生成目标",
      "ref": "式 (1)",
      "tex": "\\begin{aligned}&\\min_{\\omega_{g}}\\max_{\\omega_{d}}V(\\omega_{d},\\omega_{g})\\\\&\\quad=\\mathbb{E}_{x\\sim P_{k}}[l(f_{k}(x),y)]\\\\&\\quad+\\mathbb{E}_{x\\sim P_{v}}[l(f_{k}(x),y)]\\\\&\\quad+\\lambda\\mathbb{E}_{y}d(P_{k}(\\phi(x)\\mid y),\\\\&\\qquad\\qquad P_{v}(\\phi(x)\\mid y))\\end{aligned}"
    },
    {
      "step": 2,
      "label": "个人模型损失",
      "ref": "式 (2)",
      "tex": "L_{\\omega_{k}^{0}}=\\frac{1}{n}\\sum_{i=1}^{n}(y_{i}-\\tilde y_{i})^{2}"
    },
    {
      "step": 4,
      "label": "知识蒸馏损失",
      "ref": "式 (4)",
      "tex": "L_{\\omega_{k}^{0}}^{*}=(1-\\mu)L_{\\omega_{k}^{0}}+\\mu D_{\\mathrm{MSE}}(O^{*},O_{k}^{0})"
    }
  ],
  "sensecrypt": [
    {
      "step": 1,
      "label": "敏感度相似度",
      "ref": "§3.1 行内式",
      "tex": "\\operatorname{sim}(\\Gamma_{i},\\Gamma_{j})=\\sum_{k=1}^{N^{w}}(\\gamma_{k}^{i}-\\gamma_{k}^{j})^{2}"
    },
    {
      "step": 2,
      "label": "加密预算",
      "ref": "§3.2 行内式",
      "tex": "\\alpha_{i}=\\frac{\\min\\{r_{i},v_{i}\\}}{\\max_{j=1}^{N_{c}}|\\min\\{r_{j},v_{j}\\}|}"
    },
    {
      "step": 3,
      "label": "参数选择优化",
      "ref": "式 (4)(5)(9)",
      "tex": "\\begin{aligned}\\min f_{1}(X_{i})&=\\sum_{k=1}^{N^{w}}x_{ik},\\quad\\max f_{2}(X_{i})=\\sum_{k=1}^{N^{w}}x_{ik}\\gamma_{k}^{i}\\\\\\text{s.t. }&x_{ik}\\in\\{0,1\\},\\quad\\text{Constraints (6)–(8)}\\end{aligned}"
    },
    {
      "step": 4,
      "label": "联盟掩码",
      "ref": "算法 1 行内式",
      "tex": "\\widehat{X}=\\bigcup_{i=1}^{N_{c}}X_{i}"
    }
  ],
  "pfrl-dm": [
    {
      "step": 1,
      "label": "状态定义",
      "ref": "式 (1)",
      "tex": "S=(S_{VM},S_{vCPU},S_{Queue})"
    },
    {
      "step": 2,
      "label": "双 critic 价值",
      "ref": "式 (14)",
      "tex": "\\begin{aligned}V^{\\pi_{\\theta_{n}^{k}}}(s_{n})=&\\alpha V_{\\phi_{n}^{k}}(s_{n}(t))\\\\&+(1-\\alpha)V_{\\psi_{n}^{k}}(s_{n}(t))\\end{aligned}"
    },
    {
      "step": 3,
      "label": "注意力权重",
      "ref": "式 (18)",
      "tex": "\\begin{aligned}\\operatorname{Attention}(Q,K,V)=&\\operatorname{softmax}\\left(\\frac{QK^{\\top}}{\\sqrt d}\\right)V\\end{aligned}"
    },
    {
      "step": 4,
      "label": "多头聚合",
      "ref": "式 (19)",
      "tex": "\\begin{aligned}&\\operatorname{MultiHead}(Q,K,V)=\\\\&\\operatorname{Concat}(\\operatorname{head}_{1},\\ldots,\\operatorname{head}_{h})W^{O}\\end{aligned}"
    }
  ],
  "mobirescue": [
    {
      "step": 1,
      "label": "救援请求分布",
      "ref": "式 (2)",
      "tex": "\\widehat n_{e_{i}}=\\sum_{q\\in Q_{e_{i}}}f(p_{q},h_{q})"
    },
    {
      "step": 2,
      "label": "搜索路径目标",
      "ref": "式 (7)",
      "tex": "\\operatorname{maximize}\\sum_{r_{u}\\in R}\\sum_{e_{i}\\in r_{u}}l_{e_{i}}\\frac{\\widehat n_{e_{i}}}{|Q_{e_{i}}|}N_{e_{i}}"
    },
    {
      "step": 3,
      "label": "RL 奖励函数",
      "ref": "式 (5)",
      "tex": "r(s_{t},a_{t},s_{t+1})=\\alpha N^{q}-\\beta T^{d}-\\gamma N^{m}"
    },
    {
      "step": 4,
      "label": "救援队数量目标",
      "ref": "式 (6)",
      "tex": "\\operatorname{minimize}\\sum_{r_{u}\\in R}N_{u}"
    }
  ],
  "adaplDp": [
    {
      "step": 1,
      "label": "模型增量",
      "ref": "式 (11)",
      "tex": "\\begin{aligned}\\widehat\\omega_{i}(t)&=\\omega_{i}(t)-\\omega_{i}(t-1),\\\\\\widehat\\omega_{g}(t)&=\\omega_{g}(t)-\\omega_{g}(t-1)\\end{aligned}"
    },
    {
      "step": 2,
      "label": "噪声尺度更新",
      "ref": "式 (9)",
      "tex": "\\begin{aligned}c_{i}(t)&\\leftarrow c_{i}(t-1)-\\bar c(t-1)\\\\&+\\frac{1}{K\\eta}\\|\\omega_{g}(t-1)-\\omega_{i}(t)\\|^{2}\\end{aligned}"
    },
    {
      "step": 3,
      "label": "方向校正",
      "ref": "式 (12)",
      "tex": "\\begin{aligned}\\omega_{i}(t)&=\\alpha\\Lambda_{i}(t)\\cdot\\widetilde\\omega_{i}(t)\\\\\\Lambda_{i}(t)&=\\frac{\\widehat\\omega_{i}(t)\\cdot\\widehat\\omega_{g}(t)}{\\|\\widehat\\omega_{i}(t)\\|\\|\\widehat\\omega_{g}(t)\\|}\\end{aligned}"
    },
    {
      "step": 4,
      "label": "服务器聚合",
      "ref": "式 (13)",
      "tex": "\\omega_{g}(t)=\\frac{1}{n}\\sum_{i=1}^{n}\\omega_{i}(t),\\quad\\bar c(t)=\\frac{1}{n}\\sum_{i=1}^{n}c_{i}(t)"
    }
  ],
  "abhe": [
    {
      "step": 1,
      "label": "稀疏度余弦相似度",
      "ref": "§V-A 行内式",
      "tex": "\\operatorname{simCos}(V_{i},V_{j})=\\frac{V_{i}\\cdot V_{j}}{\\|V_{i}\\|\\|V_{j}\\|}"
    },
    {
      "step": 2,
      "label": "模糊密钥档位",
      "ref": "§V-B 行内式",
      "tex": "K_{i}\\in\\{2048,\\ldots,7168\\}"
    },
    {
      "step": 3,
      "label": "批量编码",
      "ref": "式 (3)",
      "tex": "p_{F,I}=p_{F}\\times10^{K}"
    },
    {
      "step": 4,
      "label": "聚合后还原",
      "ref": "式 (10)",
      "tex": "y^{j}=p_{\\mathrm{sum}}^{j}-m\\cdot\\alpha"
    }
  ],
  "mobicharger": [
    {
      "step": 1,
      "label": "EV 出现概率",
      "ref": "式 (1)",
      "tex": "\\begin{aligned}&P(t_{s}-t_{c}<T_{i}^{k}<t_{e}-t_{c})\\\\&=F(t_{e}-t_{c};K_{i},Q_{i})-F(t_{s}-t_{c};K_{i},Q_{i})\\end{aligned}"
    },
    {
      "step": 2,
      "label": "EV 遭遇目标",
      "ref": "式 (4)",
      "tex": "\\operatorname{maximize}\\sum_{r_{k}\\in R}\\sum_{e_{i}\\in r_{k}}\\frac{N_{k}^{m}}{l_{r_{k}}}l_{e_{i}}d_{v_{e_{i}}}^{v}"
    },
    {
      "step": 3,
      "label": "MED 数量目标",
      "ref": "式 (3)",
      "tex": "\\operatorname{minimize}\\sum_{r_{k}\\in R}N_{k}^{m}"
    },
    {
      "step": 4,
      "label": "在线 RL 奖励",
      "ref": "式 (17)",
      "tex": "r(s_{t},a_{t},s_{t+1})=\\alpha N^{v}-\\beta T^{d}-\\gamma N^{m}"
    }
  ],
  "cdguide": [
    {
      "step": 1,
      "label": "卡方距离",
      "ref": "§IV-B 行内式",
      "tex": "\\chi_{j}^{2}=\\frac{1}{2}\\sum_{k=1}^{N_{B}}\\frac{(h_{c,k}-h_{j,k})^{2}}{h_{c,k}+h_{j,k}}"
    },
    {
      "step": 2,
      "label": "需求推断",
      "ref": "式 (4)",
      "tex": "h^{c}(n+1)=H(n+1)w^{*}"
    },
    {
      "step": 3,
      "label": "SoC 约束",
      "ref": "式 (15)",
      "tex": "\\begin{aligned}\\mathrm{SoC}_{j}=&\\mathrm{SoC}+\\sum_{g_{i}\\in\\widetilde G}r\\tau_{i}^{c}x_{i}y_{i}+\\sum_{k=n+2}^{j-1}rTz_{k}\\\\&-\\sum_{k=n+2}^{j-1}\\tilde c_{e_{k}}T(1-z_{k})>\\mathrm{SoC}_{\\min}\\end{aligned}"
    },
    {
      "step": 4,
      "label": "联合优化目标",
      "ref": "式 (17)",
      "tex": "\\begin{aligned}\\min\\ &D_{m}^{s}+D_{m}^{l},\\quad\\max\\ D_{p}\\\\\\text{s.t.}\\ &x_{i},y_{i},z_{k}\\in\\{0,1\\}\\\\&\\text{Constraints (13)–(16)}\\end{aligned}"
    }
  ],
  "catcharger": [
    {
      "step": 1,
      "label": "充电车道长度",
      "ref": "式 (1)",
      "tex": "L_{i}=\\frac{E_{\\min}}{r}v_{i}"
    },
    {
      "step": 2,
      "label": "属性熵",
      "ref": "式 (3)",
      "tex": "H(F)=-\\sum p(f)\\log_{2}p(f)"
    },
    {
      "step": 3,
      "label": "期望剩余能量",
      "ref": "式 (12)",
      "tex": "\\mathrm{SOC}_{j}=\\sum_{i=0}^{|LM_{g}|-1}\\hat f(d_{i,j})\\mathrm{SOC}(d_{i,j})x_{i}"
    },
    {
      "step": 4,
      "label": "部署成本目标",
      "ref": "式 (18)",
      "tex": "\\operatorname{minimize}\\sum_{lm_{i}\\in LM_{g}}\\omega^{0}x_{i}L_{i}"
    }
  ]
};
