(()=>{
'use strict'
const units=['事件与概率','一维随机变量','二维随机变量','数字特征','大数定律与中心极限定理','抽样分布','参数估计','假设检验']
const maps=['penacony','luofu','okhema','belobog','snow','sanctum','amphoreus','planarcadia']
const all=probPapers.flatMap((paper,p)=>paper.qs.map(q=>({...q,p})))
const $=s=>document.querySelector(s),app=$('#app'),key='sr_prob_tju_v1'
let state={},active=[],route='',tab='papers',last=''
try{state=JSON.parse(localStorage.getItem(key))||{};last=localStorage.getItem(key+'_last')||''}catch{$('#warn').hidden=false}
const status=q=>state[q.id]?.mark
const count=(qs,mark)=>qs.filter(q=>status(q)===mark).length
const done=qs=>qs.length-count(qs,undefined)
const bar=qs=>'<span class="bar"><i style="width:'+100*done(qs)/qs.length+'%"></i></span>'
const pad=n=>String(n).padStart(2,'0')
const letters='ABCD'
function save(q){
 last=q.id
 try{localStorage.setItem(key,JSON.stringify(state));localStorage.setItem(key+'_last',last)}catch{$('#warn').hidden=false}
}
function math(s){
 return s.split('$').map((v,i)=>i%2?katex.renderToString(v,{throwOnError:true,strict:'ignore',trust:false}):v.replaceAll('&','&amp;').replaceAll('<','&lt;')).join('')
}
function home(){
 let resume=all.find(q=>q.id===last),next=resume&&!status(resume)?resume:all.slice(all.indexOf(resume)+1).find(q=>!status(q))||all.find(q=>!status(q))
 const wrong=count(all,'bad'),left=all.length-done(all)
 app.innerHTML='<section class="banner"><div class="kicker">✦　天津大学　 /　期末真题</div><h1>概率论与数理统计</h1><p>4 套试卷　·　8 个专题　·　已自评 '+done(all)+' / '+all.length+' 题</p><div class="tools">'+
 '<a class="primary" href="#paper'+(next?.p||0)+'/'+(next?.id||all[0].id)+'">'+(last&&left?'继续刷题':left?'开始刷题':'重温真题')+'　→</a><a class="soft" href="#wrong">错题本　'+wrong+'</a><a class="soft" href="#todo">未做　'+left+'</a></div>'+
 '<div class="orbit" style="--pct:'+100*done(all)/all.length+'%"><div><strong>'+Math.round(100*done(all)/all.length)+'%</strong><span class="tiny">自评进度</span></div></div></section>'+
 '<div class="tabs"><button data-tab="papers">按试卷</button><button data-tab="units">按考点</button></div><div class="grid"></div>'
 cards()
}
function cards(){
 const papers=tab==='papers'
 document.querySelectorAll('[data-tab]').forEach(b=>{b.classList.toggle('on',b.dataset.tab===tab);b.setAttribute('aria-pressed',String(b.dataset.tab===tab))})
 $('.grid').innerHTML=(papers?probPapers:units).map((v,i)=>{
 const qs=all.filter(q=>(papers?q.p:q.unit)===i)
 return '<a class="card" href="#'+(papers?'paper':'unit')+i+'" style="--art:url(scenery/'+maps[i]+'-card.svg)"><div class="badge">'+(papers?'试卷':'专题')+'　'+pad(i+1)+'</div><h2>'+(papers?v.name:v)+'</h2><div class="tiny">'+qs.length+' 题　·　'+(papers?'100 分　·　选择 / 填空 / 解答':'覆盖 '+new Set(qs.map(q=>q.p)).size+' 套卷')+'</div><div class="row"><span>已自评 '+done(qs)+' / '+qs.length+'　 ·　错题 '+count(qs,'bad')+'</span><span class="go">→</span></div>'+bar(qs)+'</a>'
 }).join('')
}
function article(q,i){
 let kind=q.options.length?'选择':q.pt===3?'填空':'解答'
 return '<article class="q" id="'+q.id+'"><div class="row"><b>'+pad(i+1)+'　'+kind+' · '+q.pt+' 分</b><span>'+(route.startsWith('paper')?'':probPapers[q.p].name+'　')+'原题 '+q.num+'</span></div><p>'+math(q.body)+'</p>'+
 (q.options.length?'<div class="opts">'+q.options.map((o,j)=>'<button class="opt" data-pick="'+letters[j]+'"><b>'+letters[j]+'</b><span>'+math(o)+'</span></button>').join('')+'</div>':'<textarea aria-label="第 '+(i+1)+' 题草稿" rows="'+(q.pt===3?2:4)+'" placeholder="写下答案或思路，也可以在纸上作答。"></textarea>')+
 '<div class="marks"><button class="solve" data-act="show" aria-expanded="false">'+(q.options.length?'核对答案':'查看解析')+'</button><button data-act="good">做对了</button><button data-act="bad">加入错题</button><button class="reset" data-act="reset">重做</button></div><div class="solution" hidden></div></article>'
}
function paint(q){
 const el=$('#'+q.id),s=state[q.id]||{},open=!el.querySelector('.solution').hidden
 el.querySelectorAll('.opt').forEach(b=>{
 let v=b.dataset.pick
 b.className='opt'+(open&&v===q.ans?' right':s.pick===v?open?' wrong':' sel':'')
 b.setAttribute('aria-pressed',String(s.pick===v))
 })
 const mark=el.querySelector('.marks')
 mark.children[0].textContent=open?'收起解析':q.options.length?'核对答案':'查看解析'
 mark.children[0].setAttribute('aria-expanded',String(open))
 mark.children[1].className=s.mark==='good'?'yes':''
 mark.children[2].className=s.mark==='bad'?'no':''
 mark.children[1].textContent=s.mark==='good'?'✓ 已做对':'做对了'
 mark.children[2].textContent=s.mark==='bad'?'已记错题':'加入错题'
 mark.children[3].hidden=!(s.mark||s.pick||open||s.draft)
}
function panel(){
 const points=active.reduce((v,q)=>v+(status(q)==='good'?q.pt:0),0),n=done(active),missing=active.length-n,wrong=count(active,'bad')
 $('.console').innerHTML='<h3 aria-live="polite">已评 '+n+'/'+active.length+'　错 '+wrong+'　漏 '+missing+'</h3>'+bar(active)+(route.startsWith('paper')?'<div class="tiny">自评得分　'+points+' / 100</div>':'')+'<div class="numbers">'+active.map((q,i)=>'<button class="'+(status(q)||'')+'" data-jump="'+q.id+'" aria-label="第 '+(i+1)+' 题，'+({good:'正确',bad:'错题'}[status(q)]||'未自评')+'">'+(i+1)+'</button>').join('')+'</div><div class="legend tiny">绿色已做对，橙色为错题。<br>仅写草稿仍算未做。</div><button class="goto" data-next '+(missing?'':'disabled')+'>'+(missing?'定位未做 ↓':'全部已评 ✓')+'</button>'
}
function jump(id){
 let el=$('#'+id)
 if(!el)return
 el.scrollIntoView({block:'start'})
 let num=document.querySelector('[data-jump="'+id+'"]')
 if(num)num.parentElement.scrollLeft=num.offsetLeft-40
}
function render(){
 const [r,id]=location.hash.slice(1).split('/')
 route=r
 let title=''
 if(/^paper[0-3]$/.test(r)){let i=+r.at(-1);title=probPapers[i].name;active=all.filter(q=>q.p===i);tab='papers'}
 else if(/^unit[0-7]$/.test(r)){let i=+r.at(-1);title=units[i];active=all.filter(q=>q.unit===i);tab='units'}
 else if(r==='wrong'||r==='todo'){
 title=r==='wrong'?'错题本':'未做清单'
 active=all.filter(q=>status(q)===(r==='wrong'?'bad':undefined))
 }else{active=[];home();scrollTo(0,0);return}
 app.innerHTML='<section class="strip"><div><div class="kicker">概率论与数理统计　 /　'+active.length+' 题</div><h2>'+title+'</h2></div><a href="#" class="back">← 题库首页</a></section>'+
 (active.length?'<div class="layout"><aside class="console"></aside><div id="list">'+active.map(article).join('')+'<div class="row"><a class="back" href="#">返回题库</a><button class="primary" data-next>检查漏题 ↑</button></div></div></div>':'<div class="empty">'+(r==='wrong'?'还没有错题。':'所有题都已自评。')+'<br><a href="#">返回试卷列表 →</a></div>')
 if(active.length){
 active.forEach(q=>{const t=$('#'+q.id+' textarea');if(t)t.value=state[q.id]?.draft||'';paint(q)})
 panel()
 }
 scrollTo(0,0)
 if(id&&active.some(q=>q.id===id))document.fonts.ready.then(()=>jump(id))
}
app.addEventListener('input',e=>{
 if(!e.target.matches('textarea'))return
 const q=active.find(q=>q.id===e.target.closest('article').id)
 ;(state[q.id]??={}).draft=e.target.value
 save(q);paint(q)
})
app.addEventListener('click',e=>{
 const b=e.target.closest('button')
 if(!b)return
 const d=b.dataset
 if(d.tab){tab=d.tab;cards();return}
 if(d.jump){jump(d.jump);return}
 if('next' in d){let q=active.find(q=>!status(q));if(q)jump(q.id);else scrollTo(0,0);return}
 const el=b.closest('article')
 if(!el)return
 const q=active.find(q=>q.id===el.id),s=state[q.id]??={},sol=el.querySelector('.solution')
 if(d.pick){s.pick=d.pick;sol.hidden=true;if(s.mark!=='bad')delete s.mark}
 if(d.act==='reset'){
 if(s.draft&&!confirm('清空这道题的草稿和自评记录？'))return
 delete state[q.id];sol.hidden=true
 if(el.querySelector('textarea'))el.querySelector('textarea').value=''
 }
 if(d.act==='good'||d.act==='bad')s.mark=d.act
 if(d.act==='show'){
 sol.hidden=!sol.hidden
 if(!sol.hidden){
 if(s.pick)s.mark=s.pick===q.ans?'good':'bad'
 sol.innerHTML='<div class="row"><b>'+units[q.unit]+'　/　'+q.title+'</b></div><strong>参考答案　'+math(q.ans)+'</strong><ol>'+q.steps.map((v,i)=>'<li '+(i?'hidden':'')+'>'+math(v)+'</li>').join('')+'</ol>'+(q.steps.length>1?'<button class="step" data-act="more">下一步 ↓</button> <button class="step" data-act="all">展开全部</button>':'')
 }
 }
 if(d.act==='more'||d.act==='all'){
 const rest=sol.querySelectorAll('li[hidden]')
 rest.forEach((li,i)=>{if(!i||d.act==='all')li.hidden=false})
 if(!sol.querySelector('li[hidden]'))sol.querySelectorAll('button').forEach(x=>x.remove())
 return
 }
 save(q);paint(q);panel()
})
window.addEventListener('hashchange',render)
render()
})()