// Illustrations are schematic. All labels are placed in the SVG coordinate system.
(() => {
  const en=window.PAPER_EN;
  const red='#af304a', blue='#29658c', teal='#107969', grey='#c9d7e0', ink='#21394c';
  const esc = s=>s.replaceAll('&','&amp;').replaceAll('<','&lt;').replaceAll('>','&gt;');
  function illustration(step) {
    const [paper,n]=step.art.split('/');
    const i=Number(n);
    let svg='';
    const rect=(x,y,w,h,c,r=2)=>svg+=`<rect x="${x}" y="${y}" width="${w}" height="${h}" rx="${r}" fill="${c}"/>`;
    const dot=(x,y,r,c)=>svg+=`<circle cx="${x}" cy="${y}" r="${r}" fill="${c}"/>`;
    const line=(path,c=blue,w=2,dash='none')=>svg+=`<path d="${path}" fill="none" stroke="${c}" stroke-width="${w}" stroke-linecap="round" stroke-linejoin="round" stroke-dasharray="${dash}"/>`;
    const text=(x,y,t,c=ink)=>svg+=`<text x="${x}" y="${y+4}" text-anchor="middle" font-size="${en ? 11 : 12}" fill="${c}">${esc(en?.labels[t] ?? t)}</text>`;
    function box(x,y,t,c=blue,w=74){rect(x-w/2,y-11,w,22,c,5);text(x,y,t,'white');}
    function arrow(x,y,end){line(`M${x} ${y}H${end}m-5 -4l5 4-5 4`,ink,1.5);}
    const repeat=(n,fn)=>Array.from({length:n},(_,i)=>fn(i));
    const gold='#bf7724', pale='#d6e6ee', white='#fff';
    const shape=(d,c)=>svg+=`<path d="${d}" fill="${c}"/>`;
    const at=(x,y,fn)=>{svg+=`<g transform="translate(${x} ${y})">`;fn();svg+='</g>'};
    const footer=t=>text(102,90,t);
    function bolt(x,y){at(x,y,()=>shape('M1 -9L-7 2H-1L-3 10L7 -2H1L4 -9','#ffbf36'))}
    function car(x,y,c,electric=false){at(x,y,()=>{
      shape('M-15 0L-9 -9H7L15 0Z',c);rect(-20,-2,40,12,c,4);rect(-9,-7,8,5,white);rect(1,-7,6,5,white);
      [-12,12].forEach(a=>{dot(a,10,4,ink);dot(a,10,1.6,white)});if(electric)bolt(0,4);
    })}
    function boat(x,y,c){at(x,y,()=>{shape('M-21 0H22L12 10H-14Z',c);rect(-11,-10,21,10,c);rect(-7,-8,12,5,white);line('M-23 13q6 -4 12 0t12 0t12 0t12 0',blue,1.4)})}
    function lock(x,y){at(x,y,()=>{line('M-6 0V-5a6 6 0 0 1 12 0V0',ink,2.6);rect(-10,-1,20,15,teal,3);dot(0,5,2,white);line('M0 6v4',white,1.5)})}
    function person(x,y,c){dot(x,y-6,4,c);rect(x-6,y,12,9,c,4)}
    function pin(x,y,c){dot(x,y-10,8,c);shape(`M${x-7} ${y-6}l7 11 7-11Z`,c);dot(x,y-10,3,white)}
    function road(){for(const p of ['M8 18H196M8 62H196','M34 6V74M101 6V74M170 6V74'])line(p,grey,9)}
    function wave(x,y,c,shift=0){at(x,y,()=>line(`M0 0h${14+shift}l8 -17 11 24 10 -10 15 3 12 -13 12 13h12`,c,2.4))}
    function model(x,y,c,r=3){at(x,y,()=>{repeat(r,j=>rect(0,j*10,39,8,c,2));repeat(r,j=>dot(6,4+j*10,1.8,white))})}
    function bars(x,y,v,c){v.forEach((h,j)=>rect(x+12*j,y-h,9,h,c,1))}
    function cloud(x,y,c){at(x,y,()=>{dot(-10,0,10,c);dot(1,-6,13,c);dot(13,0,10,c);rect(-10,-3,23,13,c);line('M-6 -2h15m-15 5h15',white,1.6)})}
    function merge(label,color=teal){[15,40,65].forEach((y,j)=>{model(16,y-9,[blue,teal,red][j],2);line(`M58 ${y}L94 40`,grey,2+j)});arrow(94,40,128);model(139,21,color,4);footer(label)}
    function fork(a,b,c){box(39,40,a,blue,70);line('M74 40H90V19H106M90 40V61H106',ink,1.5);[19,61].forEach((y,j)=>{arrow(103,y,115);box(158,y,j?c:b,j?red:teal,80)})}
    function matrix(x,y,cols,active,c=red,rows=3){repeat(rows,r=>repeat(cols,j=>rect(x+13*j,y+13*r,11,11,active.includes(j)?c:grey)))}
    function nodes(x,y,colors){colors.forEach((c,j)=>dot(x+24*j,y,8,c))}
    function meter(x,y,l,c){rect(x,y,77,10,grey,5);rect(x,y,l,10,c,5)}
    function curve(x,w,c){line(`M${x-w} 63C${x-14} 63 ${x-20} 15 ${x} 15S${x+14} 63 ${x+w} 63`,c,2.4)}
    function key(x,y,c){dot(x,y,9,c);dot(x,y,4,white);line(`M${x+9} ${y}h23v6m-8 -6v5`,c,4)}
    const scenes={
      selectiveshield:[
        ()=>{bars(32,68,[42,14,53,24,12,20,10,13,9,19,24,15],grey);[0,2].forEach(j=>rect(32+12*j,68-[42,53][j/2],9,[42,53][j/2],red));line('M23 34H182',red,1.3,'4 4');footer('Fisher 得分靠前的参数')},
        ()=>{['101000','100100','101000','101000'].forEach((s,r)=>{text(29,13+r*19,['甲','乙','丙','共识'][r]);[...s].forEach((v,j)=>rect(49+23*j,7+r*19,19,12,v==='1'?(r===3?teal:red):grey))});footer('示例 · 至少两票入选')},
        ()=>{matrix(10,9,6,[0,2],teal,1);rect(49,9,11,11,red);line('M15 25L31 43M41 25L31 43M55 25L100 43M81 25L165 43',grey);lock(31,53);model(82,47,red,2);[0,1,2,3,4,5,6].forEach(j=>dot(143+j*7,55+[1,-5,9,0,-8,4,-3][j],2.8,blue));text(31,86,'加密');text(102,86,'留本地');text(165,86,'加噪')},
        ()=>{model(12,21,blue,4);lock(43,46);arrow(60,40,91);model(98,21,teal,4);key(146,39,gold);text(36,82,'聚合端');text(118,82,'解密端')}
      ],
      rise:[
        ()=>{box(49,20,'观察环境');box(157,20,'选择工具',teal);repeat(9,j=>rect(14+j*20,43,16,21,j<6?blue:teal));text(65,84,'推理',blue);text(164,84,'动作',teal)},
        ()=>{bars(19,66,[12,29,52,22,42],blue);bars(122,66,[38,12,24,51,33],teal);line('M13 35H83M115 35H186',ink,1,'3 3');text(47,86,'信息增益');text(151,86,'动作相似度')},
        ()=>{nodes(24,39,[grey,grey,grey]);[24,48,72].forEach(x=>text(x,39,'0'));arrow(87,39,116);person(142,38,red);line('M156 39l7 7 15 -19',teal,4);text(48,79,'全零奖励');text(152,79,'专家示范')},
        ()=>{fork('动作校验','直接执行','专家介入');footer('仅在不可靠时求助')}
      ],
      p3forecast:[
        ()=>{line('M72 12L82 49M83 36L93 73M120 16L130 53',grey,1.5,'3 3');wave(50,29,blue);wave(50,66,red,10);text(22,26,'真实');text(en ? 25 : 22,63,'合成');footer('比较峰谷的时序模式')},
        ()=>{[16,42,68].forEach((y,j)=>{cloud(31,y+4,blue);line(`M57 ${y}L137 42`,teal,[2,6,3][j])});model(143,24,teal,4);footer('线越粗，聚合权重越高')},
        ()=>{box(39,40,'生成器');arrow(78,40,93);wave(98,27,blue);wave(98,65,teal);footer('补充本地缺少的负载模式')},
        ()=>{wave(9,49,blue);line('M106 10V70',grey);line('M103 49l22 -19 18 12 18 -24 29 20',red,2.6,'5 4');text(52,84,'历史');text(151,84,'预测',red)}
      ],
      shelora:[
        ()=>{matrix(9,9,6,[1,4],blue,2);matrix(9,49,6,[1,3],red,2);arrow(91,40,115);matrix(121,21,6,[1,4],teal);footer('协商待保护的列')},
        ()=>{matrix(13,14,5,[1,4]);arrow(82,34,115);matrix(126,14,5,[0,1],teal);lock(138,57);footer('交换列位置，集中加密')},
        ()=>{[8,48].forEach(y=>matrix(15,y,5,[1,3],blue,2));line('M85 21L109 40 85 61',ink);arrow(109,40,125);matrix(130,21,5,[1,3],teal);footer('同一原始位置相加')},
        ()=>{matrix(13,21,4,[0,1,2,3],blue);line('M67 40H94V21H115M94 40V61H115',grey);matrix(118,8,2,[0,1],teal,2);matrix(118,47,5,[0,1,2,3,4],red,2);footer('分别适配不同的秩')}
      ],
      'joint-workload':[
        ()=>{box(43,18,'时间特征');box(43,61,'资源计划',teal);line('M80 18L96 40 80 61',ink);wave(100,45,red);footer('生成虚拟负载')},
        ()=>{[18,122].forEach((x,j)=>{cloud(x+20,23,blue);model(x,42,j?red:teal,j?3:2)});line('M62 22H118',blue,2,'4 3');footer('共享公共结构，各自建模')},
        ()=>{[32,102,172].forEach(x=>{line(`M${x} 53L102 25`,blue);model(x-19,55,blue,1);model(x-19,66,x===32?red:teal,1)});cloud(102,23,blue);footer('只上传蓝色公共部分')},
        ()=>{model(18,11,blue,6);arrow(67,42,130);text(98,25,'蒸馏');model(144,26,teal);text(38,85,'公共教师');text(164,85,'个人模型')}
      ],
      sensecrypt:[
        ()=>{[8,107].forEach((x,j)=>{rect(x,6,89,70,j?'#fae5e7':pale,10);repeat(3,r=>bars(x+17,25+r*22,j?[5,14,8,16,4]:[15,5,14,5,13],j?red:blue))});footer('敏感度相似的客户端同簇')},
        ()=>{text(33,21,'算力');text(33,54,'带宽');meter(60,16,72,blue);meter(60,49,40,red);line('M100 9V68',ink,1,'3 3');text(165,54,'瓶颈',red);footer('按较紧的资源限制定预算')},
        ()=>{bars(15,61,[13,42,21,53,26,18],blue);arrow(92,39,118);matrix(127,32,5,[1,3],teal,1);lock(158,62);footer('在限额内优先保护敏感位置')},
        ()=>{lock(29,19);lock(29,58);line('M42 20L88 40 42 59',grey);dot(94,40,12,blue);text(94,40,'+',white);arrow(110,40,145);lock(165,39);footer('在密文上完成加法')}
      ],
      tpam:[
        ()=>{[22,63].forEach((y,j)=>{cloud(28,y,blue);cloud(173,y,teal);line(`M54 ${y}H147`,red,j?3:7)});footer('多条链路组成一份请求')},
        ()=>{bars(16,65,[28,46,19,36,25],blue);arrow(81,41,117);bars(125,65,[47,54,34,48,51],gold);bars(125,65,[28,46,19,36,25],blue);footer('金色表示填充量')},
        ()=>{cloud(31,42,blue);[15,41,67].forEach((y,j)=>{line(`M55 40L137 ${y}`,j===1?teal:grey,j===1?4:1.5);box(167,y,['报价高','最低价','报价高'][j],j===1?teal:blue,56)});footer('匹配可用带宽')},
        ()=>{fork('双边定价','临界值','边际成本');footer('应用方付费，供应商收款')}
      ],
      'pfrl-dm':[
        ()=>{[14,81,148].forEach((x,j)=>{model(x,9,blue,j+1);bars(x,68,[10+j*4,21-j*3,8+j*3],teal)});footer('机器规格与任务负载不同')},
        ()=>{box(42,19,'公共评价');box(42,61,'本地评价',red);line('M80 19L102 40 80 61',ink);arrow(101,40,127);box(164,40,'策略',teal,62);footer('两套评价共同指导更新')},
        ()=>{[15,41,67].forEach((y,j)=>{[24,58].forEach((v,k)=>line(`M40 ${y}L165 ${v}`,k?red:blue,j===k?5:1));dot(40,y,8,ink)});[24,58].forEach((y,j)=>dot(165,y,10,j?red:blue));footer('不同目标端关注不同来源')},
        ()=>{cloud(102,20,ink);[26,102,178].forEach((x,j)=>{line(`M102 32L${x} 54`,grey);model(x-19,54,[red,teal,blue][j],2)});footer('每个云接收自己的模型')}
      ],
      mobirescue:[
        ()=>{road();shape('M5 49Q45 18 92 49T199 36V75H5Z','#8ecce2aa');[[34,60],[101,59],[170,19]].forEach(([x,y])=>pin(x,y,red));footer('预测洪水中的求助位置')},
        ()=>{road();line('M34 62V18H170V62',teal,4);line('M95 56l12 12m0 -12l-12 12',red,4);pin(170,62,red);footer('绕开阻断路段')},
        ()=>{road();line('M34 62H101V18H170',teal,4);car(38,55,red);person(171,13,red);arrow(120,18,150);footer('根据实时路况选择方向')},
        ()=>{road();car(34,14,red);car(171,58,teal);line('M56 18H100V48',red,3);line('M148 62H126V30',teal,3);person(101,58,red);person(126,18,teal);footer('重分配救援队与服务范围')}
      ],
      adaplDp:[
        ()=>{model(18,23,blue);model(146,23,teal);line('M64 39H139M64 34V44M139 34V44',ink);text(102,23,'差异');text(38,76,'全局');text(165,76,'本地')},
        ()=>{curve(102,85,blue);curve(102,32,red);line('M10 64H194',grey);footer('按客户端调整噪声尺度')},
        ()=>{line('M82 68L19 18',red,2,'4 3');line('M82 68L146 14m-8 0h8v8',teal,3);arrow(82,68,188);line('M43 25Q84 -4 120 19l-8 1m8 -1l-3 -7',ink,1.6);text(39,55,'偏离',red);text(166,36,'校正',teal);footer('与全局更新保持锐角')},
        ()=>merge('合并方向校正后的模型')
      ],
      abhe:[
        ()=>{[8,45].forEach((y,j)=>{matrix(11,y,5,j?[1,3]:[0,1,2,4],blue,2);matrix(122,y,5,j?[1,3]:[0,1,2,4],teal,2);line(`M78 ${y+12}h39`,grey,2,'3 3')});footer('比较不同网络层的稀疏度')},
        ()=>{[14,41,68].forEach((y,j)=>{meter(12,y-5,27+j*20,blue);key(118,y,teal);repeat(j+1,r=>rect(156+r*10,y-5,7,10,gold))});footer('按设备能力分配密钥档位')},
        ()=>{nodes(23,39,[blue,red,teal]);arrow(84,39,117);rect(123,24,72,30,ink);[blue,red,teal].forEach((c,j)=>rect(128+j*21,28,19,22,c));footer('多个梯度编码为一个批次')},
        ()=>{[10,48].forEach(y=>{matrix(11,y,4,[0,1,2,3],blue,2);lock(77,y+10)});line('M92 21L115 40 92 59',ink);arrow(115,40,133);matrix(139,26,4,[0,1,2,3],teal,2);footer('同组聚合，再拆分梯度')}
      ],
      mobicharger:[
        ()=>{road();line('M9 62H192',red,13);[30,85,140].forEach(x=>car(x,55,blue));car(101,13,blue);footer('识别车辆密集路段')},
        ()=>{road();line('M34 62V18H170V62H34',teal,4);arrow(78,18,118);car(34,55,teal,true);footer('让巡航路线覆盖高需求区')},
        ()=>{road();line('M18 18H101V61',blue,4);line('M129 62H170V18',teal,4);car(34,13,blue,true);car(170,55,teal,true);footer('同时决定车辆数及路线')},
        ()=>{road();line('M34 62H171',red,3,'4 3');line('M34 62H101V18H170',teal,4);car(35,56,teal,true);car(145,13,blue);footer('根据新车流改道')}
      ],
      cdguide:[
        ()=>{[12,120].forEach((x,j)=>{bars(x,62,j?[23,49,17,32,21]:[20,47,21,35,19],j?teal:blue);text(x+30,79,j?'当前':'历史')});text(96,39,'≈');footer('')},
        ()=>{road();[20,43,64,150].forEach(x=>person(x,39,red));car(100,55,gold);footer('估计区域候车需求')},
        ()=>{road();dot(77,40,37,'#399c8435');car(67,42,gold);pin(100,34,teal);pin(169,51,red);footer('按剩余电量筛选目的地')},
        ()=>{car(32,40,gold);line('M55 40H90V17H127M90 40V64H127',blue);person(138,17,red);bolt(138,63);text(175,17,'接客');text(175,63,'充电');footer('统筹载客与补能时机')}
      ],
      catcharger:[
        ()=>{rect(7,20,190,48,ink);line('M10 45H194',white,1,'6 5');rect(46,49,111,14,teal);car(91,36,blue,true);[59,116,142].forEach(x=>bolt(x,56));footer('慢速通过，充电时间更长')},
        ()=>{line('M29 7V69H191',ink);[[48,20],[70,29],[59,39],[118,51],[147,39],[165,58]].forEach(([x,y],j)=>dot(x,y,6,j<3?red:blue));text(14,19,'频');text(14,36,'率');text(167,84,'车速');text(73,84,'低速高频',red)},
        ()=>{curve(93,78,blue);line('M10 64H193',grey);line('M93 13V66',red,2,'4 3');text(154,22,'期望值',red);footer('估计车辆剩余能量')},
        ()=>{road();line('M34 17h46M114 62h56',teal,12);bolt(57,17);bolt(142,62);footer('只在选中路段铺设充电道')}
      ],
      robocharger:[
        ()=>{line('M14 54Q60 0 104 42T190 18','#a9d9ec',26);[33,89,156].forEach((x,j)=>boat(x,[32,26,51][j],blue));footer('从船舶轨迹提取水道流量')},
        ()=>{dot(80,38,34,'#30679966');dot(122,38,34,'#af304a66');[[63,38],[101,26],[101,50],[143,38]].forEach(([x,y])=>dot(x,y,5,ink));footer('以集合重叠程度估计相似性')},
        ()=>{const canal='M20 18H180V62H20V18M101 18V62';line(canal,'#a9d9ec',23);line(canal,blue,2,'4 4');boat(51,15,teal);arrow(120,62,155);footer('巡航路线覆盖目标水道')},
        ()=>{rect(5,26,194,46,'#d4edf6',10);boat(47,40,teal);boat(156,40,blue);bolt(100,40);arrow(69,40,86);arrow(114,40,132);text(47,85,'充电艇');text(156,85,'电动船')}
      ],
      dtn:[
        ()=>{[[28,30],[65,58],[103,24],[142,48],[178,72]].forEach(([x,y],j)=>dot(x,y,8,j%2?teal:blue));line('M28 30L65 58M103 24L142 48M65 58L142 48M142 48L178 72',grey,1.6,'3 3');dot(65,58,12,red);footer('节点接触与相遇记录')},
        ()=>{line('M17 72C42 18 70 78 99 31S151 30 188 14',blue,2.4);[[28,60],[65,40],[101,31],[138,27],[175,18]].forEach(([x,y],j)=>{dot(x,y,5,j===3?red:teal);text(x,y-12,['A','B','C','D','E'][j],ink)});footer('移动轨迹与转发路径')},
        ()=>{[44,91,138].forEach((x,j)=>{rect(x-15,22,30,38,j===0?teal:blue,4);[0,1,2].forEach(r=>rect(x-8,29+r*9,16,5,'#ffffff99',1))});arrow(60,40,75);arrow(107,40,122);text(44,84,'待转发');text(91,84,'副本');text(138,84,'中继');footer('消息副本与优先级')},
        ()=>{bars(22,67,[22,41,18,49,30,54],blue);line('M115 18V67M115 67H188',ink,1.5);line('M121 55C135 48 143 30 158 36S174 22 184 25',teal,2);text(155,84,'时延 / 成功率');footer('时延与成功率评估')}
      ],
      data:[
        ()=>{rect(14,17,176,54,'#edf4f8',5);[[28,30],[55,46],[87,27],[118,52],[150,33],[174,43]].forEach(([x,y],j)=>dot(x,y,4,j%2?red:blue));[0,1,2].forEach(j=>rect(30+43*j,58,29,5,grey,1));footer('多源数据与地理特征')},
        ()=>{matrix(19,12,7,[1,3,5],teal,4);line('M130 18V66M130 18H186',ink,1.2);bars(140,65,[20,37,29,46,24],blue);text(153,84,'差异与关联');footer('关联特征与差异识别')},
        ()=>{[20,62,104].forEach((x,j)=>{dot(x,32,7,j?teal:blue);person(x,31,j?blue:grey)});arrow(34,38,49);arrow(76,38,91);bars(128,67,[24,48,33,55,41],red);text(38,84,'样本');text(153,84,'因素得分');footer('时序与因素分析')},
        ()=>{bars(20,68,[27,44,21,52,36],blue);bars(114,68,[38,29,47,35,51],teal);text(40,84,'基线');text(150,84,'所提方法');footer('多场景评估')}
      ]
    };
    if (step.scene) {
      window.drawPublicationStep(step.scene, {rect,dot,line,text,box,arrow,repeat,shape,at,bolt,car,lock,person,pin,road,wave,model,bars,cloud,matrix,nodes,meter,curve,blue,red,teal,grey,ink,gold,pale,white});
    } else scenes[paper][i]();
    return `<svg class="flow-art" viewBox="0 0 204 100" role="img" aria-label="${esc(step.title)}${en ? ' diagram' : '示意图'}">${svg}</svg>`;
  }
  function fitFormula(box) {
    const tex = box.querySelector('.formula-tex');
    if (!tex || !box.clientWidth) return;
    const key = box.clientWidth + '|' + (tex.dataset.tex || '');
    if (box.dataset.fitKey === key && box.scrollWidth <= box.clientWidth + 1) return;
    let fs = 13;
    box.style.fontSize = fs + 'px';
    while (fs > 9 && box.scrollWidth > box.clientWidth + 1) {
      fs -= 0.5;
      box.style.fontSize = fs + 'px';
    }
    box.dataset.fitKey = key;
  }

  function render(flow,container,equations){
    const eqByStep = new Map((equations || []).map(e => [e.step, e]));
    const chart=document.createElement('div');
    chart.className='flowchart';
    chart.innerHTML=`<div class="flowchart-head"><b>${esc(flow.name)}</b>${esc(flow.lead)}</div>
      <div class="flowchart-scroll" tabindex="0" role="region" aria-label="${esc(flow.name)} ${en ? 'method' : '技术流程'}">
        <div class="flowchart-track">${flow.steps.map((s,i)=>{
          const eq = eqByStep.get(i+1);
          return `<article class="flow-card${i+1===flow.focus?' focus-step':''}" data-step="${i+1}">
          <div class="flow-step-title"><span>0${i+1}</span>${esc(s.title)}</div>
          ${illustration(s)}
          <p class="flow-card-desc">${esc(s.desc)}</p>${eq ? `
          <div class="flow-card-formula" data-step="${i+1}"><div class="formula-tex"></div><span class="formula-ref">${esc(en ? en.reference(eq.ref) : '原文'+eq.ref)}</span></div>` : ''}</article>`;
        }).join('')}</div>
      </div>`;
    chart.querySelectorAll('.flow-card-formula').forEach(box => {
      const eq = eqByStep.get(Number(box.dataset.step));
      if (!eq || !eq.tex) return;
      const texBox = box.querySelector('.formula-tex');
      texBox.dataset.tex = eq.tex;
      box.classList.add('tex2jax_ignore');
      if (window.katex) {
        katex.render(eq.tex, texBox, {displayMode:true, output:'htmlAndMathml', trust:false, throwOnError:false});
      } else texBox.textContent = eq.tex;
      box.addEventListener('copy', event => {
        const selection = window.getSelection();
        if (selection && box.contains(selection.anchorNode) && box.contains(selection.focusNode)) {
          event.clipboardData.setData('text/plain', eq.tex);
          event.preventDefault();
        }
      });
    });
    const scroller=chart.querySelector('.flowchart-scroll');
    const nav=document.createElement('div');
    nav.className='flow-nav';
    nav.innerHTML=en ? '<span>Scroll through steps</span><button type="button" aria-label="Previous step">←</button><button type="button" aria-label="Next step">→</button>' : '<span>横向浏览</span><button type="button" aria-label="向左查看步骤">←</button><button type="button" aria-label="向右查看步骤">→</button>';
    const [prev,next]=nav.querySelectorAll('button');
    function update(){
      prev.disabled=scroller.scrollLeft<1;
      next.disabled=scroller.scrollLeft+scroller.clientWidth>=scroller.scrollWidth-1;
    }
    function move(direction){
      const cards=chart.querySelectorAll('article');
      scroller.scrollBy({left:direction*(cards[1].offsetLeft-cards[0].offsetLeft)});
    }
    prev.onclick=()=>move(-1);
    next.onclick=()=>move(1);
    scroller.before(nav);
    scroller.addEventListener('scroll',update,{passive:true});
    let lastWidth=0;
    new ResizeObserver(() => {
      update();
      const width=scroller.clientWidth;
      if (width && lastWidth!==width) fitAll();
      lastWidth=width;
    }).observe(scroller);
    const fitAll=()=>{chart.querySelectorAll('.flow-card-formula').forEach(fitFormula);};
    container.append(chart);
    requestAnimationFrame(()=>{fitAll();requestAnimationFrame(fitAll);});

    return true;
  }
  // Text can gain width after KaTeX fonts arrive, even when the panel width stays fixed.
  document.fonts?.addEventListener('loadingdone', () => {
    requestAnimationFrame(() => document.querySelectorAll('.flow-card-formula').forEach(fitFormula));
  });
  window.FLOW_RENDERER={render, fit(panel) { panel.querySelectorAll('.flow-card-formula').forEach(fitFormula); }};
})();
