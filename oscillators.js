'use strict';
const topic='oscillators';
const groups=[['判振','起振条件','RC 移相','文氏桥'],['选频','LC 三点式','变压器反馈','频率计算']];
const notes=[
 ['三节高通 · 相位满足','橙点 E₁ 升高 → 第一管的基射电压减小 → C₁ 电位升高 → 第二管的 C₂ 电位降低。','放大通路反相。三节高通可在某一频率合计超前 180°，绕一圈回到同相。'],
 ['两节高通 · 相位不满足','从 E₁ 到第一管集电极同相，从第二管基极到集电极反相。','放大部分还需要 180°。两节 RC 高通在有限正频率的总相移达不到 180°。'],
 ['射极跟随 · 相位满足','橙点 B₁ 升高 → C₁ 电位降低 → 第二管射极 E₂ 电位降低。','第一级共射反相，第二级共集同相。三节高通可再补 180°。'],
 ['差分对 · 相位不满足','左管基极升高 → 左管电流增大 → 右管电流减小 → 右管集电极电位升高。','从左基极到右集电极同相。三节低通在有限正频率不能再给出 0° 或 360° 的相移。'],
 ['电容三点式 · 相位满足','E–B 是电容 C₁，E–C 是电容 C₂，B–C 是电感 L。','两只电容串联后与电感构成选频回路。'],
 ['接法有误 · 相位不满足','E–B 是电容 C₁，E–C 是电感 L，B–C 是电容 C₂。','与 E 相连的两个元件类型不同。交换右边的 L 和上方的 C₂，可改成电容三点式。'],
 ['电感三点式 · 相位满足','E–B 是电感 L₁，E–C 是电感 L₂，B–C 是电容 C₀。','即使基极交流接地，也要先找发射极。忽略互感时两只电感串联相加。'],
 ['接法有误 · 相位不满足','E–B 是电容 C₀，E–C 是电感 L₂，B–C 是电感 L₁。','交换左边的 C₀ 和上方的 L₁，可使与 E 相连的两支都为电感。'],
 ['返回信号反向 · 负反馈','假设 B 升高，共射放大使 C 降低。C 接初级有点端，无点端接地，初级有点端相对无点端为负。','次级有点端相对地也为负，返回 B 的信号减弱原扰动。仅反接一个绕组可以改变极性。'],
 ['返回信号同向 · 正反馈','假设 B 升高，C 降低。初级有点端接地，无点端接 C，因此有点端相对无点端为正。','次级有点端升高，返回 B 后加强原扰动。若谐振处环路增益幅值大于 1，就能起振。']
];
function keyFig(i){return i<4?'r'+i:'l'+(i-4)}
function gallery(a,b){return '<div class="grid">'+notes.slice(a,b).map(([heading,why,how],j)=>`<div>${fig(keyFig(a+j),'图 '+(j+1)+' · '+heading)}<p>${why}</p><p class="sub">${how}</p></div>`).join('')+'</div>'}
function slider(id,title,min,max,val,step,unit){return `<label>${title}<input type="range" id="${id}" min="${min}" max="${max}" value="${val}" step="${step}"><span><strong id="${id}Val">${val}</strong> ${unit}</span></label>`}
function lesson(i){
 if(i===0)return `<section><h2>一个小扰动，绕一圈后会怎样？</h2>
 <ol class="steps"><li><b>先看直流通路。</b>管子要有合适的静态工作点，交流信号也要有完整的反馈通路。</li>
 <li><b>再看相位。</b>用正反馈记号，选频处 @~angle AF=2k~pi@。假设起点电压升高，沿环路回到此处也应升高。</li>
 <li><b>最后看幅值。</b>起振要求小信号 @~lvert AF~rvert>1@。稳幅后有效环路增益幅值为 1。题干若只给电路图，通常只能判断相位是否允许。</li></ol>
 <div class="box"><h3>试一试 · 同频信号绕行 6 圈</h3><label>总相移<select id="phase"><option value="0">0° 或 360°</option><option value="180">180°</option></select></label>
 ${slider('gain','环路增益幅值',0.5,1.5,1.2,0.05,'')}
 <div id="trace"></div><output id="result" aria-live="polite"></output><p class="sub">初始幅值取 1。图中为逐圈返回量，省略非线性限幅，仅用于判断该频率能否起振。</p></div>
 <div class="tip"><b>从哪一极看出去？</b><p>共射 B → C 反相，共集 B → E 同相，共基 E → C 同相。对称差分对从左 B 到左 C 反相，从左 B 到右 C 同相。</p></div>
 <p>下面的练习按中频模型处理，忽略器件附加相移。RC、LC 讨论正弦振荡。方波和三角波由门限翻转产生，可看页尾的波形演示。</p></section>`;
 if(i===1)return `<section><h2>RC 移相 · 先追橙点到青点</h2><p>先判断放大通路是否反相，再从青点沿 RC 网络走回橙点。串 C、对地 R 为高通，串 R、对地 C 为低通。忽略偏置网络对相位的额外影响。</p><div class="tip"><b>一节高通有多少度？</b><p>对未加载的一阶高通，@~varphi=90^~circ-~arctan(~omega RC)@。截止频率处是 45°，趋近直流时相移才趋近 90°，此时输出也趋近零。级间有负载时，各节相移不一定相等。</p></div>${gallery(0,4)}</section>`;
 if(i===2)return `<section><h2>文氏桥 · 调电阻，看能否起振</h2><p>输出经串联 RC 到同相端，同相端再经并联 RC 接地。两组 R、C 各自相等时，选频处反馈同相，@F=1/3@。</p>
 <div class="box"><p>@f_0=~dfrac{1}{2~pi RC}@，@A=1+~dfrac{R_f}{R_g}@</p><p>反相端经 @R_g=10~,~mathrm{k}~Omega@ 接地，@R_f@ 接输出。</p>
 ${slider('rf','反馈电阻',10,40,22,1,'kΩ')}${slider('res','选频电阻',1,50,10,1,'kΩ')}${slider('cap','选频电容',1,100,10,1,'nF')}
 <output id="result" aria-live="polite"></output></div>
 <div class="tip"><b>起振与稳幅分开答</b><p>起振时 @A>3@，即 @R_f>2R_g@。稳幅后 @A=3@。若增益始终过大且没有合适的稳幅环节，输出可能削顶。</p></div></section>`;
 if(i===3)return `<section><h2>LC 三点式 · 先圈出 E</h2><p>把三个端点两两配对，分别读出 E–B、E–C 和 B–C 之间的元件。各图为 NPN 交流等效电路，假设偏置合适，忽略互感和寄生参数。</p>
 <div class="tip"><b>射同余异</b><p>接发射极的两支电抗同性质，剩下的 B–C 一支性质相反。两电容接 E 为电容三点式，两电感接 E 为电感三点式。这个判据只检查基本三点式的相位条件。</p></div>${gallery(4,8)}</section>`;
 if(i===4)return `<section><h2>变压器反馈 · 先比有点端与无点端</h2><p>两个绕组有点端相对各自无点端的电压同相。图中绕组旁的小黑点表示同名端。先假设基极升高，沿共射级到集电极，再沿绕组回到基极。</p>${gallery(8,10)}<div class="tip">只反接一组绕组会反转反馈极性。两组同时反接，相对极性不变。</div></section>`;
 return `<section><h2>LC 谐振频率 · 先等效再代入</h2><p>忽略分布参数、互感与器件负载的影响。</p><div class="grid"><div>${fig('l0','电容三点式')}<p>@C_{eq}=~dfrac{C_1C_2}{C_1+C_2}@</p><p>300 pF 与 600 pF 串联得到 200 pF。</p></div><div>${fig('l2','电感三点式')}<p>@L_{eq}=L_1+L_2@</p><p>40 μH 与 60 μH 串联得到 100 μH。</p></div></div>
 <div class="box"><h3>@f_0=~dfrac{1}{2~pi~sqrt{L_{eq}C_{eq}}}@</h3>
 ${slider('ind','等效电感',5,200,50,5,'μH')}${slider('pf','等效电容',10,800,200,10,'pF')}
 <output id="result" aria-live="polite"></output></div><p>变压器反馈振荡器按初级并联谐振支路计算。单位换算时，μH 乘 @10^{-6}@，pF 乘 @10^{-12}@。</p></section>`
}
function updateLab(){
 const result=$('#result');if(!result)return;
 let get=id=>{let v=+$('#'+id).value;if($('#'+id+'Val'))$('#'+id+'Val').textContent=v;return v};
 function run(){
 if($('#gain')){
 const g=get('gain'),pos=get('phase')===0,values=Array.from({length:7},(_,i)=>(pos?g:-g)**i),scale=44/Math.max(1,...values.map(Math.abs));
 $('#trace').innerHTML=`<svg style="width:100%;max-height:185px" viewBox="0 0 350 139" role="img" aria-label="逐圈返回信号的相对值"><path d="M0 60H350" stroke="#94877c"/>${values.map((v,i)=>`<rect x="${i*50+12}" y="${60-Math.max(0,v)*scale}" width="26" height="${Math.abs(v)*scale}" rx="2" fill="${v>0?'#08766a':'#ba552e'}"/><text text-anchor="middle" x="${i*50+25}" y="123" font-size="12">${i} 圈</text>`).join('')}</svg>`;
 result.textContent=!pos?'每圈都会反向，该频率不满足相位条件。':g>1?'同相且幅值增长，可以起振。':g===1?'处于临界状态，微小信号不会自行增长。':'同相但逐圈衰减，不能起振。';
 }else if($('#rf')){
 let a=1+get('rf')/10,f=1e6/(2*Math.PI*get('res')*get('cap'));
 result.textContent=`选频 ${f.toFixed(1)} Hz　A = ${a.toFixed(1)}　AF = ${(a/3).toFixed(2)}　${a>3?'可起振':a===3?'临界，已有振荡可维持':'不能起振'}`
 }else {let f=1/(2*Math.PI*Math.sqrt(get('ind')*get('pf')*1e-18));result.textContent='谐振频率约 '+(f>=1e6?(f/1e6).toFixed(3)+' MHz':(f/1000).toFixed(1)+' kHz')}
 }
 root.querySelectorAll('select,input').forEach(x=>x.oninput=run);run()
}

const questions=[
 ...notes.slice(0,4).map(([s,a,b],i)=>['RC 移相','从橙点到青点的放大通路是否反相？沿 RC 网络返回后，是否满足正弦振荡相位条件？',keyFig(i),['反相，满足','同相，满足','反相，不满足','同相，不满足'],[0,2,0,3][i],a+'|'+b,1]),
 ...notes.slice(4,8).map(([s,a,b],i)=>['LC 三点式','按交流等效图判断相位。若接法有误，应怎样调整？','l'+i,['满足，电感三点式','不满足，交换左支和上支','满足，电容三点式','不满足，交换右支和上支'],[2,3,0,1][i],a+'|'+b,3]),
 ...notes.slice(8).map(([s,a,b],i)=>['变压器反馈','若 B 端电压升高，C 端和反馈回 B 端的电压依次怎样变化？','l'+(i+4),['升高、升高','降低、升高','升高、降低','降低、降低'],i?1:3,a+'|'+b,4]),
 ['相位与增益','在图示谐振频率，测得小信号环路增益幅值为 1.5。能否起振？','l4',['能，幅值已足够','不能，反馈极性错误','不能，幅值必须等于 1'],1,notes[8][1]+'|幅值再大也不能弥补这里的反馈极性错误。',4],
 ['起振条件','图中选频点的小信号环路增益幅值由 0.8 提高到 1.2，其他条件不变。判断起振情况。','l5',['都能','都不能','原来不能，调整后能','原来能，调整后不能'],2,notes[9][1]+'|相位满足后再查增益。0.8 会使小扰动衰减，1.2 能使它逐圈增大。',0],
 ['频率计算','图中 @C_1=300~,~mathrm{pF}@、@C_2=600~,~mathrm{pF}@、@L=50~,~mu~mathrm{H}@。估算振荡频率。','l0',['1.59 MHz','0.75 MHz','10 MHz','159 kHz'],0,'两只电容串联，等效电容为 200 pF。|@f_0=1/(2~pi~sqrt{LC_{eq}})~approx1.59~,~mathrm{MHz}@。',5],
 ['频率计算','图中 @L_1=40~,~mu~mathrm{H}@、@L_2=60~,~mu~mathrm{H}@、@C_0=400~,~mathrm{pF}@。忽略互感，估算频率。','l2',['5 MHz','79.6 kHz','1.62 MHz','796 kHz'],3,'两电感等效为 @100~,~mu~mathrm{H}@。|@f_0=1/(2~pi~sqrt{L_{eq}C_0})~approx796~,~mathrm{kHz}@。',5],
 ['文氏桥','等值 RC 文氏桥的同相放大器中，反相端对地电阻为 10 kΩ。哪个反馈电阻能使小信号起振？','',['10 kΩ','18 kΩ','20 kΩ','22 kΩ'],3,'选频点 @F=1/3@，需要 @1+R_f/R_g>3@。|因此 @R_f>20~,~mathrm{k}~Omega@，等号只达到临界条件。',2],
 ['文氏桥','文氏桥两组 @R=10~,~mathrm{k}~Omega@、@C=10~,~mathrm{nF}@。选频点和该点反馈系数分别为多少？','',['10 kHz，1/3','1.59 kHz，1/3','1.59 kHz，3','159 Hz，1/2'],1,'@RC=10^{-4}~,~mathrm{s}@，@f_0=1/(2~pi RC)@。|此时网络相移为零，反馈系数为 1/3。',2],
 ['一阶高通','未加载的一阶 RC 高通，在截止频率处输出相对输入的相移为多少？','',['超前 90°','滞后 45°','超前 45°','同相'],2,'截止处 @~omega RC=1@，相移为 @90^~circ-45^~circ=45^~circ@。|只有在频率趋近零时相移才趋近 90°。',1],
 ['稳幅','采用正反馈记号，正弦振荡已经稳定，基波有效环路增益应满足什么条件？','',['幅值为 1，总相移为 360° 的整数倍','幅值大于 1，总相移为 180°','幅值小于 1，总相移为 0°','放大器增益必须为 1'],0,'稳定时信号绕一圈回到原来的幅值和相位。|条件约束的是环路增益 AF，放大器自身的增益取决于反馈系数。',0]
];
