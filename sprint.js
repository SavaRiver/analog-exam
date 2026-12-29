(() => {
'use strict'
// Each template supplies the question, unit, numerical answer, derivation and a worked example.
const examples=[
 (a,b)=>['功放 · 从供电反推',`理想乙类 OCL，电源 ±${a} V，负载 ${b} Ω。正弦输出时两路总供电功率为 ${2*a} / π W，求负载功率。`,'W',b/2,
 'I_{om}=\\frac{\\pi P_V}{2V_{CC}}=1\\,\\mathrm{A},\\quad P_o=\\frac{I_{om}^2 R_L}{2}','两路电源各供半周。先由实测功率确定当前峰值，再求正弦波的平均功率。','module-M6.html#q18'],
 (a,b)=>['反馈 · 有限开环增益',`电压串联负反馈，开环增益 A = ${a*10}，反馈系数 F = 1/${b}，求精确闭环电压增益。`,'倍',10*a/(1+10*a/b),
 `A_f=\\frac{A}{1+AF}=\\frac{${10*a}}{1+${10*a}/${b}}`,'先算环路增益 AF，再把 A 除以反馈深度。直接取 1/F 会有误差。','module-M7.html#E32'],
 (a,b)=>['差分对 · 共模输出',`左端输入 ${a} mV，右端接地，单端共模增益为 −0.${b}。只求共模信号对输出的贡献。`,'mV',-a*b/20,
 'u_{oc}=A_{vc}\\frac{u_{i1}+u_{i2}}{2}','单端输入也含共模。先求两输入的平均值，再乘带符号的共模增益。','amplifiers.html#quiz-16'],
 (a,b)=>['波形 · 反相积分器',`同相端接地，R = ${a} kΩ，C = 0.1 μF。输入恒为 +${b} V，线性工作时输出斜率是多少？`,'V/ms',-10*b/a,
 `k=-\\frac{u_i}{RC}=-\\frac{${b}}{${a}\\times 0.1}`,'kΩ 乘 μF 得 ms。正输入对应负斜率，斜率决定方向。','triangle-wave.html'],
 (a,b)=>['振荡 · 等值文氏桥',`RC 文氏桥两臂参数对应相同，R = ${a} kΩ，C = ${b} nF。求选频频率。`,'kHz',1000/(2*Math.PI*a*b),
 'f_0=\\frac{1}{2\\pi RC}','kΩ 乘 nF 得 μs，倒数是 MHz。换成 kHz 还要乘 1000。','oscillation.html#self-6'],
 (a,b)=>['放大器 · 信号源内阻',`信号源内阻 ${b} kΩ，输入电阻 ${a} kΩ，带载端口增益为 −50。求源电压增益。`,'倍',-50*a/(a+b),
 'A_{vs}=A_v\\frac{R_i}{R_i+R_s}','输入分压后，增益的绝对值变小，反相的符号保留。','topology.html#self-13'],
 (a,b)=>['场效应管 · 带载增益',`共源级源极交流接地，忽略输出电导。跨导 2 mS，漏极电阻 ${a} kΩ，负载 ${b} kΩ。求带载增益。`,'倍',-2*a*b/(a+b),
 'A_v=-g_m(R_D\\parallel R_L)','先将负载和漏极电阻并联，再乘跨导。共源级反相。','topology.html#self-5'],
 (a,b)=>['迟滞比较器 · 回差',`上门限 +${a} V，下门限 −${b} V。求回差电压。`,'V',a+b,
 '\\Delta U_T=U_{T+}-U_{T-}','减去负的下门限，相当于加上它的绝对值。','module-M9.html#E44'],
 (a,b)=>['空载与带载 · 输出电阻',`保持输入不变，空载输出幅值 ${a} V，接入 ${b} kΩ 负载后为 ${a-2} V。求输出电阻。`,'kΩ',2*b/(a-2),
 'R_o=R_L\\left(\\frac{U_{oc}}{U_L}-1\\right)','外接负载与输出电阻分压，空载幅值放在分子。','module-M2.html#q7'],
 (a,b)=>['矩形波 · 高电平占空比',`一个周期为 ${a} ms。0 到 1 ms 为高电平，1 到 ${b} ms 为低电平，随后又回到高电平直至周期末。求高电平占空比。`,'%',100*(1+a-b)/a,
 `D=\\frac{1+(${a}-${b})}{${a}}\\times100\\%`,'高电平分成两段，把开头和结尾两段的时间相加。','module-M9.html#q35']
]
if(typeof module!=='undefined'&&module.exports){module.exports=examples;return}
const $=s=>document.querySelector(s)
$('.topbar').append($('.view-picker'))
const key='sr_sprint_session_v1'
const draw=arr=>arr[Math.floor(Math.random()*arr.length)]
function fresh(){
 const ids=examples.map((_,i)=>i)
 return {pos:0,rows:Array.from({length:5},()=>{
  const id=draw(ids)
  ids.splice(ids.indexOf(id),1)
  return {id,a:draw([10,12,14,16,18,20]),b:draw([2,4,5,6,8]),value:''}
 })}
}
let run=fresh()
try{
 const r=JSON.parse(sessionStorage.getItem(key))
 if(r?.rows?.length===5&&Number.isInteger(r.pos)&&r.rows[r.pos]&&r.rows.every(x=>[x.id,x.a,x.b].every(Number.isInteger)&&examples[x.id]&&typeof x.value==='string'))run=r
}catch{}
const save=()=>{try{sessionStorage.setItem(key,JSON.stringify(run))}catch{}}
function parse(v){
 const s=v.trim().normalize('NFKC').replace('−','-').replace(',','.')
 return /^[+-]?(?:\d+\.?\d*|\.\d+)(?:e[+-]?\d+)?$/i.test(s)?Number(s):NaN
}
const near=(n,v)=>Math.abs(n-v)<=.00500001
let prevDone=run.rows.filter(q=>q.ok!==undefined).length
function render(){
 const {rows,pos}=run,x=rows[pos]
 const [title,text,unit,v,math,why,link]=examples[x.id](x.a,x.b)
 const done=rows.filter(q=>q.ok!==undefined).length, right=rows.filter(q=>q.ok).length
 if(done===5&&prevDone<5)window.showMissionClear?.({id:'analog:sprint',repeat:true})
 prevDone=done
 const ready=x.ok!==undefined
 $('#score').textContent=`答对 ${right} · 待订正 ${done-right} · 未答 ${5-done}`
 $('#steps').innerHTML=rows.map((q,i)=>`<button aria-current="${i===pos}" aria-label="第 ${i+1} 题，${q.ok?'已答对':q.ok===false?'待订正':'未答'}" class="${q.ok?'right':q.ok===false?'wrong':''}" data-index="${i}">${i+1}</button>`).join('')
 const n=parse(x.value)
 const feedback=x.ok?'答对了':near(-n,v)?'大小正确，检查正负号':near(n/1000,v)||near(n*1000,v)?'相差一千倍，检查单位':'再核对一下'
 $('#work').innerHTML=`<small>第 ${pos+1} 题　/　共 5 题</small><h2>${title}</h2><p class="question-text">${text}</p>
 <div class="answer-line"><input id="value" inputmode="decimal" aria-label="答案，单位${unit}" autocomplete="off" maxlength="24" placeholder="填数值" ${ready?'disabled':''}><span>${unit}</span>
 ${ready?'':'<button type="button" id="sign" aria-label="切换正负号">±</button>'}</div>
 <div id="notice" role="status"></div>
 ${ready?`<div role="status" class="explain ${x.ok?'':'miss'}"><h3>${feedback} · ${+v.toFixed(3)} ${unit}</h3><div class="math">${window.katex?katex.renderToString(math):math}</div><p>${why}</p></div>`:''}
 <div class="actions">${ready?'<button type="button" id="again">重做本题</button>':'<button class="primary">核对答案</button>'}
 ${ready&&done===5?'':'<button type="button" id="next" class="'+(ready?'primary':'')+'">'+(ready?'下一道未答题 →':'先跳过')+'</button>'}
 <a href="${link}">对照例题 →</a></div>`
 const field=$('#value')
 field.value=x.value
 field.oninput=()=>{x.value=field.value;save()}
 if(!ready)$('#sign').onclick=()=>{
  field.value=field.value.startsWith('-')?field.value.slice(1):'-'+field.value.replace(/^\+/,'')
  field.oninput();field.focus()
 }
 if(ready)$('#again').onclick=()=>{delete x.ok;x.value='';render();$('#value').focus()}
 if($('#next'))$('#next').onclick=()=>{
  const next=Array.from({length:4},(_,i)=>(pos+i+1)%5).find(i=>rows[i].ok===undefined)
  run.pos=next??(pos+1)%5;render()
 }
 $('#summary').hidden=done!==5
 $('#summary').innerHTML=`<h3>本轮答对 ${right} / 5</h3><p>${right===5?'五题都做对了。可以换一组参数再试。':'重做会保留相同参数，方便你重新推导。'}</p>${rows.map((q,i)=>q.ok===false?`<button data-retry="${i}">重做第 ${i+1} 题</button>`:'').join('')}<button id="another">新一组</button>`
 $('#another').onclick=()=>{run=fresh();render()}
 save()
}
$('#steps').onclick=e=>{if(e.target.dataset.index!==undefined){run.pos=+e.target.dataset.index;render()}}
$('#summary').onclick=e=>{
 if(e.target.dataset.retry===undefined)return
 run.pos=+e.target.dataset.retry;$('#again').click()
}
$('#new').onclick=()=>{
 if(run.rows.some(q=>q.value)&&!confirm('换一组会结束当前练习。确定继续？'))return
 run=fresh();render()
}
$('#work').onsubmit=e=>{
 e.preventDefault()
 const x=run.rows[run.pos]
 if(x.ok!==undefined)return
 const v=parse(x.value)
 if(!x.value.trim()||!Number.isFinite(v)){$('#notice').textContent='请填入有效数值，单位已经标好。';return}
 x.ok=near(v,examples[x.id](x.a,x.b)[3])
 render()
}
render()
})()
