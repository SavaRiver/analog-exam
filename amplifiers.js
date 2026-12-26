'use strict';
const topic='amplifiers';
const groups=[['三极管','共射','共集','共基'],['NMOS','共源','共漏','共栅'],['差分对','单入单出','单入双出','双入双出','双入单出'],['考题变式','旁路与负载','有限尾电阻']];
const single=[
['共射极','CE','BCE','反相','旁路电容把 E 端交流接地。基极电压升高，集电极电流增大，集电极电阻上的压降增大，C 端电压随之下降。',
 ['U_b=I_b r_{be}','-~beta I_b R_C~prime','-~dfrac{~beta R_C~prime}{r_{be}}','R_B~parallel r_{be}','R_C'],
 '室温下 @r_{be}~approx r_{bb}~prime+(1+~beta)~dfrac{26~,~mathrm{mV}}{I_{EQ}}@。若 @I_{EQ}@ 以 mA 代入，所得电阻单位是 Ω。'],
['共集电极','CC','BEC','同相 · 射极跟随','集电极接直流电源，中频下视为交流地。基极升高，射极跟着升高，输入电压等于管子基射间的电压加上输出电压。',
 ['U_{be}+U_o','(1+~beta)I_bR_E~prime','~dfrac{(1+~beta)R_E~prime}{r_{be}+(1+~beta)R_E~prime}','R_B~parallel[r_{be}+(1+~beta)R_E~prime]','R_E~parallel~dfrac{r_{be}+R_b^*}{1+~beta}'],
 '求输出电阻时，@R_b^*=R_B~parallel R_{sig}@。若由理想电压源直接驱动，@R_b^*=0@。电压增益略小于 1，常用于缓冲。'],
['共基极','CB','ECB','同相 · 输入电阻小','基极在交流下接地。射极电压升高，基射电压反而减小，集电极电流减小，C 端电压升高。',
 ['U_e=-I_b r_{be}','-~beta I_b R_C~prime','+~dfrac{~beta R_C~prime}{r_{be}}','R_E~parallel~dfrac{r_{be}}{1+~beta}','R_C'],
 '电流参考方向仍取流入基极。@U_{be}=U_b-U_e=-U_i@，输出式中也有负号，相除得到正增益。'],
['共源极','CS','GDS','反相','源极旁路电容使 S 端交流接地。栅压升高时漏电流增大，漏极电压随之下降。',
 ['U_g=U_{gs}','-g_m U_{gs}R_D~prime','-g_m R_D~prime','R_G','R_D'],
 '栅极电流近似为零，整个放大电路的输入电阻仍由栅极偏置网络决定。若直流特性为 @I_D=K(U_{GS}-U_T)^2@，则 @g_m=2K(U_{GSQ}-U_T)@。'],
['共漏极','CD','GSD','同相 · 源极跟随','漏极直接接电源。源极电压跟随栅极变化，控制电压是两者之差。',
 ['U_g=U_{gs}+U_o','g_m(U_i-U_o)R_S~prime','~dfrac{g_m R_S~prime}{1+g_m R_S~prime}','R_G','R_S~parallel~dfrac{1}{g_m}'],
 '把输出式右侧的 @U_o@ 移到左侧，即可得到增益。求输出电阻先取下负载，源极偏置电阻仍在。'],
['共栅极','CG','SDG','同相 · 输入电阻小','栅极交流接地，从源极输入。源极升高使栅源电压下降，漏电流减小，D 端电压升高。',
 ['U_s=-U_{gs}','-g_mU_{gs}R_D~prime','+g_mR_D~prime','R_S~parallel~dfrac{1}{g_m}','R_D'],
 '输入来自源极。由 @U_{gs}=-U_i@ 可知，受控源电流对输入电压的变化率为负。看入源极的电阻约为 @1/g_m@。']
];
const labels=['U_i','U_o','A_v','R_i','R_o'];
function rows(data,desc){return '<dl>'+data.map((f,i)=>`<div><dt>@${labels[i]}@</dt><dd>@${f}@</dd><dd class="sub">${desc[i]}</dd></div>`).join('')+'</dl>'}
function pair(prefix,i,title=''){return '<div class="grid">'+fig(prefix+i+'0',title+'原电路')+fig(prefix+i+'1',title+'中频小信号等效图')+'</div>'}
const defs='<p class="sub">以下取中频小信号，忽略晶体管输出电导及 MOS 体效应。直流电源交流接地，耦合与旁路电容视为短路。蓝色标输入，绿色标输出。</p>';
function lesson(i){
 if(i<6){
 let [name,code,t,phase,reason,params,note]=single[i],out=t[1];
 return `<section><h2>${name}放大电路 · ${code}</h2><div class="tags"><span>输入 ${t[0]}</span><span>输出 ${out}</span><span>公共端 ${t[2]}</span><span>${phase}</span></div><p>${reason}</p>${pair('a',i)}${defs}
 ${rows(params,['输入端对交流地的电压','接入负载后的输出电压','由 @A_v=U_o/U_i@ 得到','从输入端向放大器看','移去负载，独立信号源置零，保留受控源'])}
 <p>@R_${out}~prime=R_${out}~parallel R_L@，其中 @R_L@ 是外接负载。</p><div class="tip"><b>从图推公式</b><p>${note}</p></div></section>`
 }
 if(i<10){
 let di=i>=8,dual=i===7||i===8;
 let ui=di?'U_{i1}-U_{i2}':'U_{i1}',uo=dual?'U_{o1}-U_{o2}':'U_{o1}',g=dual?'-G':'-G/2';
 return `<section><h2>${groups[2][i-6]} · 对称差分对</h2><div class="tags"><span>@U_i=${ui}@</span><span>@U_o=${uo}@</span><span>@A_v=${g}@</span></div>
 <p>${di?'两端作纯差模驱动，左端加一半，右端加反向的一半。':'左端输入，右端交流接地。输入虽只加一侧，差模量仍由两管分担。'}${dual?'输出按左减右，两个反相变化相减，幅值加倍。':'输出从左侧对地取。改从右侧取，差模增益反号。'}</p>
 ${pair('a',i,'三极管 · ')}${pair('m',i,'NMOS · ')}
 <p class="sub">两管匹配，理想尾电流源的小信号支路开路（图中 ×），空载，无外接偏置电阻。忽略管子输出电导及体效应。</p>
 ${rows([ui,uo+'='+g.replace('/2','')+'U_i'+(dual?'':'/2'),g,'R_{id}',dual?'2R':'R'],[di?'两输入端电压相减':'右输入端交流接地',dual?'测两输出端之间的电压':'测左端对地电压','按图中参考方向取符号',di?'从两输入端之间看入':'从左端看入，右端接地',dual?'两侧输出电阻串联':'单侧输出电阻'])}
 <div class="box"><h3>把上面的符号换成器件参数</h3><p>三极管　@G=~dfrac{~beta R_C}{r_{be}}@，@R=R_C@，@R_{id}=2r_{be}@。</p><p>NMOS　@G=g_mR_D@，@R=R_D@，@R_{id}~to~infty@。</p></div>
 <div class="tip"><b>为什么有时除以 2？</b><p>每管得到的差模控制电压是 @~pm U_i/2@。左输出为 @-GU_i/2@，右输出为 @+GU_i/2@。是否除以 2 取决于输出取法。</p></div></section>`
 }
 if(i===10)return `<section><h2>旁路、信号源和负载</h2><h3>发射极或源极电阻未旁路</h3><p>先画交流通路。以下 @R_E@、@R_S@ 仅计没有被电容短接的部分。</p>
 <div class="box"><b>共射</b><p>@A_v=-~dfrac{~beta(R_C~parallel R_L)}{r_{be}+(1+~beta)R_E}@</p><p>@R_i=R_B~parallel [r_{be}+(1+~beta)R_E]@</p></div>
 <div class="box"><b>共源</b><p>@A_v=-~dfrac{g_m(R_D~parallel R_L)}{1+g_mR_S}@，@R_i=R_G@</p></div>
 <h3>信号源有内阻</h3><p>题目若求信号源到输出的增益，先乘输入分压比。</p><p>@A_{vs}=~dfrac{U_o}{U_{sig}}=A_v~dfrac{R_i}{R_{sig}+R_i}@</p>
 <h3>差分输出接负载</h3><p>单端对地接负载时，该侧使用 @R~parallel R_L@。双端之间跨接负载时，纯差模半电路每侧用 @R~parallel (R_L/2)@。直接耦合到下一级时，下一级输入电阻也会加载前一级。</p>
 <div class="tip">求 @R_o@ 时移去外接负载，独立源置零，保留源内阻和受控源。</div></section>`
 return `<section><h2>有限尾电阻与共模分量</h2><p>设两管匹配，公共发射极或源极到交流地的电阻为 @R_T@，输出空载。先分解两端输入。</p>
 <div class="box"><p>@U_{id}=U_{i1}-U_{i2}@</p><p>@U_{ic}=(U_{i1}+U_{i2})/2@</p><p>@U_o=A_{vd}U_{id}+A_{vc}U_{ic}@</p></div>
 <h3>从左端单出</h3><p>三极管每侧基极串联相同的 @R_b@，从外侧定义输入，令 @r=r_{be}+R_b@。</p>
 <p>@A_{vd}=-~dfrac{~beta R_C}{2r}@，@A_{vc}=-~dfrac{~beta R_C}{r+2(1+~beta)R_T}@</p>
 <p>NMOS 忽略体效应与输出电导。</p><p>@A_{vd}=-~dfrac{g_m R_D}{2}@，@A_{vc}=-~dfrac{g_m R_D}{1+2g_mR_T}@</p>
 <p>改为右端单出时，差模项变号，共模项同号。双端相减时，理想对称电路的共模项抵消。</p>
 <div class="tip"><b>只求共模输出时</b><p>只算 @U_{oc}=A_{vc}U_{ic}@。例如左端输入 6 mV、右端接地，若 @A_{vc}=-0.2@，则共模输出为 @-0.6~,~mathrm{mV}@。</p></div></section>`
}

const questions=[
 ...single.map(([name,code,t,phase,why],i)=>{
 let opts=i<3?['共基极','共射极','共集电极']:['共漏极','共栅极','共源极'];
 return ['看图认组态','按中频交流通路判断，图中是哪种组态？','a'+i+'0',opts,opts.indexOf(name),'输入从 '+t[0]+' 端加，输出从 '+t[1]+' 端取，公共端是 '+t[2]+'。|'+why,i]
 }),
 ...['单入单出','单入双出','双入双出','双入单出'].map((name,j)=>{
 let i=j+6,dual=j===1||j===2;
 return ['差分对','理想尾源、匹配、空载，按图示方向取输出。令 '+(j%2?'@G=g_mR_D@':'@G=~beta R_C/r_{be}@')+'，接法和增益是？',(j%2?'m':'a')+i+'0',['双入双出，@-G@','单入单出，@-G/2@','双入单出，@-G/2@','单入双出，@-G@'],[1,3,0,2][j],(j<2?'右端接地，单端输入。':'左右两端均输入，差模量取左减右。')+'|'+(dual?'输出取左减右。@(-GU_i/2)-(+GU_i/2)=-GU_i@。':'左管控制电压的差模分量为 @U_i/2@。只取左输出，增益为 @-G/2@。'),i]
 }),
 ['负载','图中 @~beta=99@，@r_{be}=2.8~,~mathrm{k}~Omega@，@R_C=6~,~mathrm{k}~Omega@，@R_L=3~,~mathrm{k}~Omega@。求带载电压增益。','a01',['−212.1','+70.7','−70.7','−106.1'],2,'集电极交流负载为 @6~parallel3=2@（kΩ）。|@A_v=-99~times2/2.8~approx-70.7@。',0],
 ['输出电阻','图中 @~beta=99@，@r_{be}=2~,~mathrm{k}~Omega@，@R_E=2~,~mathrm{k}~Omega@。理想电压源驱动，求 @R_o@。','a11',['约 20 Ω','约 2 kΩ','约 200 kΩ','取决于负载'],0,'移去负载，输入电压源短路。从 E 看入管内约为 @2000/100=20~Omega@。|再与发射极电阻并联得约 @19.8~Omega@。',1],
 ['输入电阻','忽略栅极电流，图中 @R_S=1~,~mathrm{k}~Omega@，@g_m=4~,~mathrm{mS}@。求输入电阻。','a51',['无穷大','1 kΩ','250 Ω','200 Ω'],3,'从源极看入管内约为 @1/g_m=250~Omega@。|并联源极电阻得 @1000~parallel250=200~Omega@。',5],
 ['跟随器','图中 @g_m=2~,~mathrm{mS}@，@R_S=R_L=4~,~mathrm{k}~Omega@。求电压增益。','a40',['4','0.8','−4','1.25'],1,'@R_S~prime=2~,~mathrm{k}~Omega@，于是 @g_mR_S~prime=4@。|@A_v=4/(1+4)=0.8@，同相且小于 1。',4],
 ['跨接负载','两集电极间跨接 @R_L=8~,~mathrm{k}~Omega@，每侧 @R_C=4~,~mathrm{k}~Omega@。差模半电路每侧总交流负载是多少？','a80',['8 kΩ','4 kΩ','2 kΩ','2.67 kΩ'],2,'差模下跨接负载的中点为交流地。|每侧用 @R_C~parallel(R_L/2)=4~parallel4=2@（kΩ）。',10],
 ['共模输出','左端输入 5 mV，右端接地。单端差模增益为 50，共模增益为 −0.3。只求共模输出。','',['−0.75 mV','−1.5 mV','250 mV','249.25 mV'],0,'先取平均 @U_{ic}=2.5~,~mathrm{mV}@。|共模输出为 @-0.3~times2.5=-0.75@（mV）。本问只要求这一项。',11],
 ['未旁路电阻','把图中源极旁路电容去掉。已知 @g_m=2~,~mathrm{mS}@，@R_S=1~,~mathrm{k}~Omega@，@R_D~parallel R_L=3~,~mathrm{k}~Omega@。此时 @A_v@ 为多少？','a30',['−6','+6','+2','−2'],3,'源极电阻留在交流通路中，引入负反馈。|@A_v=-6/(1+2)=-2@。',10],
 ['差分端口','理想尾源、匹配且无外接偏置电阻。图中的差模输入电阻与双端输出电阻依次为多少？','a81',['@r_{be},R_C@','@2r_{be},2R_C@','@2r_{be},R_C@','@r_{be}/2,2R_C@'],1,'两基极之间经两个 @r_{be}@ 串联。|输出端之间经交流地串联两个 @R_C@。',8]
];
