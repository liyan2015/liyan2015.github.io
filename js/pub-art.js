// Scene vocabulary for Publications. Reuse the homepage's SVG primitives and palette.
window.drawPublicationStep = function(scene, tools) {
  const {rect,dot,line,text,box,arrow,repeat,shape,at,bolt,car,lock,person,pin,road,wave,model,bars,cloud,matrix,nodes,meter,curve,blue,red,teal,grey,ink,gold,pale,white}=tools;
  function network(mode) {
    const nodes=[[24,47],[58,18],[65,66],[104,39],[144,16],[146,65],[181,37]];
    line('M24 47L58 18 104 39 144 16 181 37 146 65 104 39 65 66 24 47M58 18L65 66M144 16L146 65',grey,2);
    if(mode==='groups'||mode==='replicas') {dot(46,42,36,pale);dot(161,41,35,'#dbeee9')}
    if(mode==='search'||mode==='parallel') line('M24 47L58 18 104 39 144 16 181 37',blue,3);
    if(mode==='parallel') line('M24 47L65 66 104 39 146 65 181 37',teal,3);
    nodes.forEach(([x,y],n)=>dot(x,y,6,n===6?red:n<3?blue:teal));
    if(mode==='fail') line('M45 10L81 73M78 10L42 72',red,4);
    if(mode==='replicas') [1,3,5].forEach(n=>file(...nodes[n]));
    if(mode==='search')pin(181,36,red);
  }
  function file(x,y){rect(x-10,y-11,20,23,blue,3);line(`M${x-5} ${y-5}h10m-10 5h10m-10 5h6`,white,1.6)}
  function station(x,y){rect(x-10,y-15,20,30,teal,3);bolt(x,y);line(`M${x+10} ${y-6}q12 0 8 15v-4`,ink,2)}
  function cross(x,y){rect(x-4,y-11,8,22,red);rect(x-11,y-4,22,8,red)}
  function grid(){repeat(6,x=>repeat(3,y=>rect(14+30*x,7+23*y,27,20,[pale,'#d6eae4',grey][(x+y)%3])))}
  function clock(x,y){dot(x,y,17,blue);dot(x,y,14,white);line(`M${x} ${y-10}v10l8 4`,ink,2)}
  function path(c=teal){line('M10 62H101V18H191m-7 -5 7 5-7 5',c,3)}
  function radio(x,y){[8,14,20].forEach(r=>line(`M${x-r} ${y}q${r} ${-r*1.4} ${r*2} 0`,teal,2))}
  function exchange(a,b){box(44,42,a,blue,76);box(160,42,b,teal,76);arrow(85,34,118);line('M118 50H85l5 -4m-5 4 5 4',gold)}
  function lanes(){road();line('M10 62H94M110 18H191',teal,8);[44,139].forEach((x,n)=>bolt(x,n?18:62))}
  function timeline(){line('M14 40H190',grey,3);[24,75,125,175].forEach((x,i)=>{dot(x,40,6,i%2?teal:blue);clock(x,i%2?61:19)})}
  const scenes={
    traces(){road();path();line('M34 8V62H170V74',blue,2,'4 4');car(49,55,blue)},
    heat(){grid();[[30,16],[65,42],[159,33],[167,48],[39,32],[127,62]].forEach(([x,y],j)=>dot(x,y,j%2?8:11,j%2?gold:red))},
    pickup(){road();car(53,55,blue,true);person(101,32,red);person(167,49,red);arrow(78,48,96)},
    pair(){car(37,40,blue,true);car(164,40,teal,true);line('M63 40H141',gold,3,'5 4');bolt(102,39)},
    fleet(){road();car(48,15,teal,true);car(123,60,blue,true);car(163,17,teal,true)},
    route(){road();path();car(50,56,blue,true);pin(170,18,red)},
    demand(){grid();[30,85,108,146,161].forEach((x,i)=>person(x,18+23*(i%3),i%2?red:blue))},
    charge(){station(46,38);line('M65 47H90V57H114',teal);car(133,48,blue,true);meter(99,14,56,teal)},
    taxi(){car(36,35,gold,true);clock(100,35);station(166,35);line('M14 67H185',grey);line('M81 67H120',teal,6)},
    sites(){grid();[30,88,165].forEach((x,i)=>station(x,22+i*19))},
    coverage(){road();[41,115,169].forEach((x,i)=>{dot(x,i===1?50:30,25,'#d5ebe4');station(x,i===1?50:30)})},
    lane(){lanes();car(61,53,blue,true);car(156,12,teal,true)},
    choose(){road();line('M9 62H95M105 18H190',grey,9);line('M34 62H94',teal,9);bolt(68,62);pin(170,18,red)},
    prices(){car(37,38,blue,true);arrow(62,39,92);dot(112,39,15,gold);text(112,39,'¥',white);station(165,39)},
    game(){exchange('充电服务商','电动车')},
    slots(){[15,40,65].forEach((y,i)=>{car(30,y,[blue,gold,teal][i],true);line(`M57 ${y}H188`,grey,6);line(`M${60+i*39} ${y}h42`,teal,6)})},
    flood(){road();repeat(4,i=>line(`M6 ${31+i*5}q12 -6 24 0t24 0t24 0t24 0t24 0t24 0t24 0t24 0`,blue,2));pin(34,23,red);pin(170,70,red)},
    med(){road();path();car(40,56,white);cross(40,49);cross(170,18)},
    reach(){road();line('M10 62H34V18H191',teal,3);line('M90 51L112 73M112 51L90 73',red,3);person(171,16,blue)},
    rescue(){road();pin(101,26,red);car(44,55,blue);car(157,55,teal);line('M66 50L96 30M133 50L107 30',ink,2,'3 3')},
    dispatch(){car(33,40,blue);arrow(60,38,86);clock(107,39);arrow(130,38,154);cross(175,38)},
    traffic(){road();[33,81,130,176].forEach((x,i)=>car(x,16,i===3?gold:red));car(61,59,teal)},
    speed(){line('M41 63A61 56 0 0 1 163 63',grey,9);line('M41 63A61 56 0 0 1 113 8',teal,9);line('M102 63L125 19',red,4);dot(102,63,7,ink)},
    convoy(){line('M6 60H198',grey,4);[32,100,168].forEach(x=>{car(x,42,blue);radio(x,20)});arrow(55,40,76);arrow(123,40,144)},
    driver(){person(30,40,blue);arrow(48,39,77);clock(102,39);arrow(126,39,150);car(177,39,teal)},
    relay(){road();[29,99,173].forEach((x,i)=>{car(x,52,i===2?teal:blue);file(x,20)});arrow(47,21,81);arrow(117,21,155)},
    detour(){road();line('M9 18H191',red,3,'3 4');line('M9 18H34V62H170V18H191',teal,3);car(99,56,teal)},
    region(){grid();line('M10 62H100V17H185',blue,3,'4 3');pin(100,35,red)},
    mask(){road();dot(101,40,30,'#d7ece9');person(101,42,ink);[[72,20],[124,21],[135,62],[75,62]].forEach(p=>dot(...p,6,teal))},
    privacy(){person(33,40,blue);arrow(55,39,81);lock(101,37);arrow(121,39,147);pin(171,50,teal)},
    health(){grid();cross(42,28);cross(131,53);person(158,17,blue);person(73,55,teal)},
    features(){matrix(11,20,5,[0,3],teal);arrow(85,38,115);model(136,18,blue,4)},
    factors(){[18,42,66].forEach((y,i)=>{box(49,y,['社区','社会','饮食'][i],blue,62);line(`M81 ${y}L129 42`,teal)});cross(148,42)},
    compare(){matrix(14,16,5,[0,4],teal,4);matrix(124,16,5,[1,2],red,4);line('M101 13V71',grey,2,'3 4')},
    history(){timeline()},
    visits(){grid();[31,62,123,153].forEach((x,i)=>pin(x,[30,68,45,31][i],i===3?red:blue))},
    files(){[21,43,65].forEach((y,i)=>{file(36,y);line(`M49 ${y}L96 43`,grey)});arrow(96,43,126);model(139,23,teal,4)},
    matching(){[17,42,67].forEach((y,i)=>{const c=[red,blue,teal][i];person(33,y,c);line(`M50 ${y}L145 ${84-y}`,c);file(165,84-y)})},
    index(){file(26,42);arrow(48,41,77);model(84,22,teal,4);arrow(130,41,151);person(174,41,blue)},
    credit(){[31,101,171].forEach((x,i)=>{person(x,60,blue);repeat(i+1,j=>rect(x-11,38-j*8,22,6,gold,3))});arrow(48,60,80);arrow(118,60,149)},
    goal(){exchange('转发策略','激励分配')},
    contact(){person(36,41,blue);person(164,41,teal);radio(102,33);line('M50 49H150',grey,3,'5 4');file(102,49)},
    groups(){network('groups')},search(){network('search')},replicas(){network('replicas')},parallel(){network('parallel')},fail(){network('fail')},network(){network('base')}
  };
  scenes[scene]();
};
