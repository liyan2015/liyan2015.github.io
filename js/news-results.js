// Independently keyed results allow preprints and later versions to differ.
(() => {
  const records = {
  "selectiveshield": {
    "title": "每轮通信量（α = 0.1）与训练总时间降幅（20% 加密）",
    "columns": [
      "数据集",
      "MaskCrypt → SelectiveShield（MB/轮）",
      "总时间降幅"
    ],
    "rows": [
      [
        "CIFAR-10",
        "423.7 → 172.6",
        "17.92%"
      ],
      [
        "Fashion‑MNIST",
        "94.2 → 32.8",
        "9.71%"
      ]
    ],
    "note": "通信量取 α = 0.1。总时间降幅相对 MaskCrypt，按 20% 加密配置比较，CIFAR-10 训练 200 轮，Fashion-MNIST 训练 100 轮。",
    "source": "修订稿 · 图 7、8",
    "url": "https://ieeexplore.ieee.org/document/11865341",
    "id": 20,
    "view": "paired",
    "highlight": "在 Fashion-MNIST 上（α = 0.1），SelectiveShield 将每轮通信量从 MaskCrypt 的 94.2 MB 降至 32.8 MB，减少 65.2%。"
  },
  "rise": {
    "title": "ALFWorld 成功率 · 4 次独立运行的均值 ± 标准差",
    "columns": [
      "方法",
      "分布内（%）",
      "分布外（%）"
    ],
    "rows": [
      [
        "RSRL+SR",
        "69.04 ± 1.46",
        "66.86 ± 1.26"
      ],
      [
        "专家大模型",
        "74.64 ± 1.85",
        "73.67 ± 1.86"
      ],
      [
        "RISE",
        "73.38 ± 1.84",
        "69.96 ± 0.81"
      ]
    ],
    "note": "4 次独立运行，点为均值，横线为 ±1 个标准差。分布内 140 个任务，分布外 134 个任务。",
    "source": "投稿版 · 表 1",
    "url": "https://openreview.net/forum?id=Z7Tw747ReZ",
    "id": 1,
    "view": "error",
    "highlight": "在 ALFWorld 分布外任务上，RISE 的平均成功率为 69.96%，高于 RSRL+SR 的 66.86%，低于专家大模型的 73.67%。"
  },
  "p3forecast": {
    "title": "P3Forecast · TPDS 期刊版",
    "columns": [
      "对照方法",
      "Q+P 预测精度提升"
    ],
    "rows": [
      [
        "pFedMe",
        "23.7%"
      ],
      [
        "FedProx",
        "33.9%"
      ],
      [
        "FedAvg",
        "37.3%"
      ],
      [
        "WPMixer",
        "41.2%"
      ],
      [
        "GRU",
        "64.5%"
      ]
    ],
    "note": "合并测试集，按各云平均。论文以 Q+P 的 RMSE 归一化，列出相对精度提升。",
    "source": "图 11 及正文",
    "url": "https://ieeexplore.ieee.org/document/11561545",
    "id": 2,
    "view": "bar",
    "highlight": "在合并测试集上，P3Forecast Q+P 的跨云平均预测精度较 pFedMe 提升 23.7%，较 GRU 提升 64.5%。"
  },
  "shelora": {
    "title": "每轮通信开销降幅 · 两种基线下的范围",
    "columns": [
      "模型",
      "通信开销降幅"
    ],
    "rows": [
      [
        "OpenLLaMA-3B",
        "98.18%–99.71%"
      ],
      [
        "BERT-Large",
        "98.18%–98.78%"
      ]
    ],
    "note": "每个区间的两端对应全量 CKKS 加密和 MaskCrypt 两种基线下的降幅，不表示统计误差。",
    "source": "图 8 及正文",
    "url": "https://openreview.net/forum?id=PWChrnrw7Z",
    "id": 3,
    "view": "range",
    "min": 97,
    "ticks": 3,
    "highlight": "与全量 CKKS 加密和 MaskCrypt 相比，SHE-LoRA 在两种模型上的每轮通信开销均至少降低 98.18%。"
  },
  "joint-workload": {
    "title": "多云联合预测 · 均方误差",
    "columns": [
      "对照方法",
      "预测 MSE 降幅"
    ],
    "rows": [
      [
        "VHL",
        "57.7%"
      ],
      [
        "TGAN + FedAvg",
        "61.2%"
      ],
      [
        "FedAvg",
        "64.1%"
      ]
    ],
    "note": "按各云平均，均方误差（MSE）越低越好。",
    "source": "表 III 及正文",
    "url": "https://ieeexplore.ieee.org/document/11301927",
    "id": 4,
    "view": "bar",
    "highlight": "与 VHL 和 FedAvg 相比，联合预测方法的跨云平均均方误差分别降低 57.7% 和 64.1%。"
  },
  "shield-arxiv": {
    "title": "SelectiveShield · 预印本",
    "columns": [
      "数据分布",
      "MaskCrypt",
      "SelectiveShield"
    ],
    "rows": [
      [
        "α = 0.2",
        "0.642",
        "0.648"
      ],
      [
        "α = 0.5",
        "0.566",
        "0.587"
      ],
      [
        "α = 1",
        "0.748",
        "0.752"
      ],
      [
        "独立同分布",
        "0.759",
        "0.757"
      ]
    ],
    "note": "CIFAR-10 准确率，固定 τ = 0.2。α 为狄利克雷分布参数，数值按原表保留。",
    "source": "表 3",
    "url": "https://arxiv.org/abs/2508.04265",
    "id": 5,
    "view": "line",
    "highlight": "在 CIFAR-10 上固定 τ = 0.2 时，SelectiveShield 在三组非独立同分布实验中均优于 MaskCrypt，独立同分布时略低。"
  },
  "sensecrypt": {
    "title": "SenseCrypt · 跨设备训练时间",
    "columns": [
      "对照方法",
      "训练时间降幅"
    ],
    "rows": [
      [
        "MaskCrypt",
        "58.4%–62.7%"
      ],
      [
        "全量 Paillier 加密",
        "81.4%–88.7%"
      ]
    ],
    "note": "系统异构及系统与数据同时异构两种场景。区间为实验范围。",
    "source": "预印本 · 图 3a、4a",
    "url": "https://arxiv.org/abs/2508.04100",
    "id": 6,
    "view": "range",
    "min": 40,
    "ticks": 3,
    "highlight": "在系统异构和双重异构场景中，SenseCrypt 较 MaskCrypt 缩短训练时间 58.4%–62.7%，较全量加密缩短 81.4%–88.7%。"
  },
  "tpam": {
    "title": "TPAM · 跨云带宽拍卖",
    "columns": [
      "理论性质",
      "证明结论"
    ],
    "rows": [
      [
        "参与者激励",
        "满足真实性和个体理性"
      ],
      [
        "收支约束",
        "满足预算平衡"
      ],
      [
        "效率与计算",
        "具有渐进效率，计算可行"
      ]
    ],
    "note": "表中性质由论文在其拍卖模型下证明。另以真实轨迹驱动的仿真评估机制表现。",
    "source": "论文摘要",
    "url": "https://ieeexplore.ieee.org/document/11058338",
    "id": 7,
    "view": "table",
    "highlight": "TPAM 在论文设定的跨云带宽拍卖模型中同时满足真实性、个体理性和预算平衡，并具有渐进效率。"
  },
  "pfrl-dm": {
    "title": "PFRL-DM · 异构云任务调度",
    "columns": [
      "调度指标",
      "相对 MFPO 的表现"
    ],
    "rows": [
      [
        "平均响应时间",
        "更短"
      ],
      [
        "平均完工时间",
        "更短"
      ],
      [
        "平均资源利用率",
        "更高"
      ]
    ],
    "note": "与 MFPO 比较。10 个客户端的混合负载测试。表中为总体趋势。",
    "source": "摘要、图 16–19",
    "url": "https://liyan2015.github.io/papers/conference/icpp_yong_25.pdf",
    "id": 19,
    "view": "table",
    "highlight": "在 10 个云客户端的混合负载测试中，PFRL-DM 相比 MFPO 缩短了平均响应和完工时间，同时提高了资源利用率。"
  },
  "mobirescue": {
    "title": "MobiRescue · 洪灾救援调度",
    "columns": [
      "评价指标",
      "论文报告结果"
    ],
    "rows": [
      [
        "及时响应请求总数",
        "较对照方法平均增加约 43.4%"
      ],
      [
        "救援时效",
        "MR_RL 的用时短于 MR_RL+Opt"
      ]
    ],
    "note": "基于飓风 Florence 期间的移动数据。请求数统计及时获得服务的请求。",
    "source": "图 13、14、17",
    "url": "https://ieeexplore.ieee.org/document/11002616",
    "id": 9,
    "view": "table",
    "highlight": "在飓风 Florence 期间的移动数据实验中，MobiRescue 及时响应的救援请求数较对照方法平均增加约 43.4%。"
  },
  "adaplDp": {
    "title": "CNN 分类 · ε 取 4、6、8 时的平均提升",
    "columns": [
      "数据集",
      "准确率提升"
    ],
    "rows": [
      [
        "CIFAR-10",
        "8.5%"
      ],
      [
        "MNIST",
        "4.8%"
      ],
      [
        "Fashion-MNIST",
        "9.5%"
      ]
    ],
    "note": "CNN 模型，与 LDP-FL 在相同隐私预算下比较。ε 取 4、6、8，图示论文报告的平均提升。",
    "source": "表 I 及正文",
    "url": "https://ieeexplore.ieee.org/document/10851366",
    "id": 10,
    "view": "bar",
    "max": 10,
    "highlight": "在相同隐私预算下，AdapLDP-FL 相比 LDP-FL 在三个数据集上均提高了分类准确率，其中 Fashion-MNIST 平均提升 9.5%。"
  },
  "p3-ipdps": {
    "title": "P3Forecast · IPDPS 会议版",
    "columns": [
      "对照方法",
      "预测精度提升"
    ],
    "rows": [
      [
        "FedProx",
        "19.5%"
      ],
      [
        "FedAvg",
        "22.4%"
      ],
      [
        "GRU",
        "46.7%"
      ]
    ],
    "note": "各云使用各自最优的后训练参数 μₖ。图示论文报告的跨云平均相对提升。",
    "source": "图 9 及正文",
    "url": "https://liyan2015.github.io/papers/conference/ipdps_yu_25.pdf",
    "id": 17,
    "view": "bar",
    "highlight": "各云分别采用最优后训练参数时，P3Forecast 的跨云平均预测精度较 FedProx 提升 19.5%，较 GRU 提升 46.7%。"
  },
  "robocharger": {
    "title": "RoboCharger · 电动船补能",
    "columns": [
      "指标",
      "相对变化"
    ],
    "rows": [
      [
        "全天平均荷电状态（SoC）",
        "提高约 42%"
      ],
      [
        "船舶充电次数",
        "增加约 53%"
      ]
    ],
    "note": "基于阿姆斯特丹运河船舶轨迹，比较对象为论文所用既有调度方法。",
    "source": "论文摘要",
    "url": "https://ieeexplore.ieee.org/document/10463158",
    "id": 12,
    "view": "bar",
    "highlight": "在阿姆斯特丹运河船舶轨迹实验中，RoboCharger 较既有调度方法将全天平均荷电状态提高约 42%，充电次数增加约 53%。"
  },
  "abhe": {
    "title": "自适应批量加密 · 双重异构场景",
    "columns": [
      "指标",
      "逐参数加密 / 批量加密"
    ],
    "rows": [
      [
        "100 轮训练用时",
        "超过 31 倍"
      ],
      [
        "单轮通信开销",
        "超过 45 倍"
      ]
    ],
    "note": "数据和设备同时异构。对照为逐参数 Paillier 加密，倍数按对照开销除以本文开销计算。",
    "source": "图 16 及正文",
    "url": "https://ieeexplore.ieee.org/document/10275042",
    "id": 13,
    "view": "table",
    "highlight": "在数据和设备同时异构时，自适应批量加密较逐参数 Paillier 加密实现超过 31 倍的训练加速，单轮通信量降至对照的 1/45 以下。"
  },
  "mobicharger": {
    "title": "MobiCharger · 车对车动态充电",
    "columns": [
      "指标",
      "论文报告结果"
    ],
    "rows": [
      [
        "车队荷电状态（原文 medium SoC）",
        "MC_RL、MC_Opt 提高约 50%"
      ],
      [
        "车辆充电次数",
        "MC_RL 增加近 100%"
      ]
    ],
    "note": "城市车辆轨迹实验。充电次数比较 MC_RL 与 Schedule、MORP。",
    "source": "图 13、14",
    "url": "https://ieeexplore.ieee.org/document/9864082",
    "id": 14,
    "view": "table",
    "highlight": "在城市车辆轨迹实验中，采用 MobiCharger 在线策略 MC_RL 的车辆充电次数较 Schedule 和 MORP 增加近 100%。"
  },
  "cdguide": {
    "title": "CD-Guide · 电动出租车调度",
    "columns": [
      "指标",
      "相对变化"
    ],
    "rows": [
      [
        "服务乘客总数",
        "增加 100%"
      ],
      [
        "车队最低荷电状态（SoC）",
        "提高 75%"
      ]
    ],
    "note": "基于真实出租车数据。最低电量指标比较 CD-Guide 两种策略与 PrivateHunt、Baseline。",
    "source": "摘要、图 16–18",
    "url": "https://ieeexplore.ieee.org/document/9852187",
    "id": 15,
    "view": "bar",
    "highlight": "在真实出租车数据实验中，CD-Guide 较对照方法将服务乘客总数提高 100%，车队最低荷电状态提高 75%。"
  },
  "catcharger": {
    "title": "CatCharger · 无线充电车道选址",
    "columns": [
      "比较条件",
      "可运行车辆比例增幅"
    ],
    "rows": [
      [
        "相同部署成本",
        "12.5%"
      ],
      [
        "增大 β（工作日）",
        "约 12.5%"
      ],
      [
        "增大 β（周末）",
        "约 75%"
      ]
    ],
    "note": "指标为日末仍可运行的车辆比例。后两行比较路线权重参数 β 增大前后的变化。",
    "source": "期刊版摘要、图 13",
    "url": "https://par.nsf.gov/servlets/purl/10310328",
    "id": 18,
    "view": "table",
    "highlight": "在部署成本相同的条件下，CatCharger 使一天结束时仍可运行的电动汽车比例较既有方法提高 12.5%。"
  }
};
  // Percent labels and coordinates come from the same source cells.
  function plot(block, r, make) {
    const en = !!window.PAPER_EN;
    const fig = make(block, 'figure');
    fig.className = 'result-plot';
    make(fig, 'figcaption', r.title);
    function add(parent, name, value, tag='div') {
      const el = make(parent, tag, value);
      el.className = 'rp-' + name;
      return el;
    }
    function axis(label, lo, hi, intervals) {
      add(fig, 'unit', label);
      const line=add(fig,'axis');
      for(let j=0;j<=intervals;j++) {
        const label=add(line,'tick',String(+(lo+(hi-lo)*j/intervals).toFixed(2)),'span');
        label.style.left=`${100*j/intervals}%`;
      }
      return x=>`${100*(x-lo)/(hi-lo)}%`;
    }
    function row(name,value,lo,hi,point,color='') {
      const item=add(fig,'row');
      add(item,'label',name);
      const rail=add(item,'rail');
      const mark=add(rail,point==null?'bar':'interval');
      mark.style.left=lo;
      mark.style.width=`calc(${hi} - ${lo})`;
      if(color) mark.style.backgroundColor=color;
      if(point!=null && point!=='range') {
        const dot=add(rail,'dot');
        dot.style.left=point;
      }
      add(item,'value',value);
    }
    if(r.view==='bar') {
      const x=axis(en ? r.columns[1].replace(/ *\(%\)$/, '') + ' (%)' : (r.columns[1]==='相对变化'?'相对增幅':r.columns[1])+'（%）',0,r.max || 100,4);
      r.rows.forEach(([label,value])=>row(label,value,'0%',x(parseFloat(value.match(/[\d.]+/)[0])),null));
    } else if(r.view==='paired') {
      const x=axis(en ? 'Communication per round (MB)' : '每轮通信量（MB）',0,500,5);
      r.rows.forEach(([name,values,change])=>{
        const [before,after]=values.split(' → ');
        add(fig,'group',en ? `${name} · Total time reduced by ${change}` : `${name}　总时间降低 ${change}`);
        row('MaskCrypt',before,'0%',x(+before),null,'#577690');
        row('SelectiveShield',after,'0%',x(+after),null);
      });
    } else if(r.view==='range') {
      const x=axis(en ? r.columns[1].replace(/ *\(%\)$/, '') + ' (%)' : r.columns[1]+'（%）',r.min,100,r.ticks);
      r.rows.forEach(([label,value])=>{
        const [a,b]=value.split('–').map(parseFloat);
        row(label,value,x(a),x(b),'range');
      });
    } else if(r.view==='error') {
      const x=axis(en ? 'Task success rate (%)' : '任务成功率（%）',60,80,4);
      for(const index of [1,2]) {
        add(fig,'group',r.columns[index].split(en ? ' (%)' : '（')[0]);
        r.rows.forEach(values=>{
          const [mean,sd]=values[index].split(' ± ').map(Number);
          row(values[0],values[index],x(mean-sd),x(mean+sd),x(mean));
        });
      }
    } else if(r.view==='line') {
      add(fig,'unit','准确率 · 横轴为狄利克雷分布参数 α');
      const legend=add(fig,'legend');
      add(legend,'key','▼  SelectiveShield','span');
      add(legend,'key','▲  MaskCrypt','span');
      const area=add(fig,'line');
      const y=v=>100*(.8-v)/.3;
      for(const val of [.5,.6,.7,.8]) {
        const rule=add(area,'rule');rule.style.top=y(val)+'%';
        add(rule,'scale',val.toFixed(1),'span');
      }
      const series=r.rows.slice(0,-1);
      const xs=series.map(a=>parseFloat(a[0].split('=')[1]));
      const x=j=>10+80*(xs[j]-xs[0])/(xs.at(-1)-xs[0]);
      const svg=document.createElementNS('http://www.w3.org/2000/svg','svg');
      svg.setAttribute('viewBox','0 0 100 100');svg.setAttribute('preserveAspectRatio','none');
      svg.setAttribute('aria-hidden','true');area.append(svg);
      for(const index of [1,2]) {
        const path=document.createElementNS(svg.namespaceURI,'polyline');
        path.setAttribute('points',series.map((a,j)=>`${x(j)},${y(+a[index])}`).join(' '));
        path.setAttribute('fill','none');path.setAttribute('stroke',index===2?'#a42a44':'#386987');
        path.setAttribute('stroke-width','2');path.setAttribute('vector-effect','non-scaling-stroke');
        if(index===1) path.setAttribute('stroke-dasharray','5 4');svg.append(path);
        series.forEach((a,j)=>{
          const mark=add(area,index===2?'high':'low');
          mark.style.left=x(j)+'%';mark.style.top=y(+a[index])+'%';
          add(mark,'number',a[index],'span');
          if(index===1) add(area,'alpha',String(xs[j]),'span').style.left=x(j)+'%';
        });
      }
      const iid=r.rows.at(-1);
      add(fig,'iid',`${iid[0]}　SelectiveShield ${iid[2]}　MaskCrypt ${iid[1]}`);
    }
  }
  window.renderNewsResults = function (key, panel) {
    const source = records[key] || window.PUB_RESULTS?.[key];
    const r = window.PAPER_EN ? {...source,...window.PAPER_EN.papers[key]} : source;
    if (!r) return false;
    const make = (parent, tag, value) => {
      const el = document.createElement(tag);
      if (value !== undefined) el.textContent = value;
      parent.appendChild(el);
      return el;
    };
    const block = make(panel, 'div');
    block.className = 'paper-results';
    make(block,'p',r.highlight).className='result-highlight';
    if (r.view !== 'table') {
      plot(block,r,make);
      return true;
    }
    const table = make(block, 'table');
    make(table, 'caption', r.title);
    const head = table.createTHead().insertRow();
    r.columns.forEach(text => { make(head, 'th', text).scope = 'col'; });
    const body = table.createTBody();
    r.rows.forEach(values => {
      const tr = body.insertRow();
      make(tr, 'th', values[0]).scope = 'row';
      values.slice(1).forEach(value => make(tr, 'td', value));
    });
    return true;
  };
})();
