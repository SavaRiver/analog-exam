(()=>{
'use strict'
const units=['事件与概率','一维随机变量','二维随机变量','数字特征','大数定律与中心极限定理','抽样分布','参数估计','假设检验']
const maps=['penacony','luofu','okhema','belobog','snow','sanctum','amphoreus','planarcadia','express']
const cast=probCast
const all=probPapers.flatMap((paper,p)=>paper.qs.map(q=>({...q,p})))
const $=s=>document.querySelector(s),app=$('#app'),picker=$('#picker')
const key='sr_prob_tju_v1',BUDDY_KEY='sr_prob_buddy_v1',SHARED_KEY='sr_study_buddy_v1',FROG_KEY='sr_frog_buddy_v1'
let state={},active=[],route='',tab='papers',last='',tip=0,prevMissing=-1,previewIdx=0
try{state=JSON.parse(localStorage.getItem(key))||{};last=localStorage.getItem(key+'_last')||''}catch{$('#warn').hidden=false}
function readBuddy(){
 try{
  for(const k of [BUDDY_KEY,SHARED_KEY]){
   const v=localStorage.getItem(k)
   if(v!==null&&/^\d+$/.test(v)&&cast[+v])return +v
  }
  const my=JSON.parse(localStorage.getItem('sr_mayuan_tju_v1')||'null')
  if(my&&typeof my.person==='number'&&cast[my.person])return my.person
 }catch{}
 return 0
}
function readFrog(){
 try{const v=localStorage.getItem(FROG_KEY);if(v!==null&&/^\d+$/.test(v)&&window.frogCast?.[+v])return +v}catch{}
 return 0
}
let person=readBuddy(),frogPerson=readFrog()
const isFrog=()=>document.body.classList.contains('frog')&&Array.isArray(window.frogCast)
const activeCast=()=>isFrog()?window.frogCast:cast
const activeIdx=()=>isFrog()?frogPerson:person
const portrait=i=>isFrog()?'milk/'+String(i).padStart(2,'0')+'.webp':'study-stickers/'+(i+1)+'.svg?v=3'
const face=(i=activeIdx())=>`<img src="${portrait(i)}" alt="${activeCast()[i][0]}">`
const reduced=matchMedia('(prefers-reduced-motion: reduce)')
let sparks=[]
function scatter(el){
 if(!el||reduced.matches||!Element.prototype.animate)return
 const box=el.getBoundingClientRect()
 if(!box.width||box.top>innerHeight||box.bottom<0)return
 const x=box.left+box.width/2,y=box.top+box.height/2
 const palette=['#f6d896','#8ee5d0','#79b8ff','#ff9e8a']
 for(const old of sparks)old.cancel()
 sparks=[]
 for(let i=0;i<10;i++){
  const angle=(i/10+.03)*2*Math.PI,dist=38+Math.random()*20,size=i%3===0?5:8+Math.random()*5
  const p=document.createElement('i')
  p.className='prob-spark'+(i%3===0?' dot':'')
  p.setAttribute('aria-hidden','true')
  p.style.cssText=`width:${size}px;height:${size}px;left:${x-size/2}px;top:${y-size/2}px;color:${palette[i%palette.length]}`
  document.body.append(p)
  const at=(f,s)=>`translate(${Math.cos(angle)*dist*f}px,${Math.sin(angle)*dist*f-14*Math.sin(Math.PI*f)}px) rotate(${f*100}deg) scale(${s})`
  const a=p.animate([{transform:at(.2,0),opacity:0},{transform:at(.55,1),opacity:1,offset:.28},{transform:at(1,0),opacity:0}],{duration:520+Math.random()*180,easing:'ease-out',fill:'both'})
  a.oncancel=a.onfinish=()=>p.remove()
  sparks.push(a)
 }
}
function bounce(el){
 if(!el||reduced.matches)return
 el.getAnimations().forEach(a=>a.cancel())
 el.animate([{transform:'scale(1)'},{transform:'translateY(4px) scale(1.13,.84)'},{transform:'translateY(-9px) scale(.93,1.11) rotate(-5deg)'},{transform:'translateY(1px) scale(1.04,.97)'},{transform:'scale(1)'}],{duration:530,easing:'ease-out'})
 scatter(el)
}
const room=$('.room')
if(room){
 room.querySelector('details').insertAdjacentHTML('beforebegin',`<button class="talk" data-speak aria-label="点击换一句台词"></button><div class="speech" aria-live="polite"><strong></strong><span></span></div><button class="switch" data-cast>换搭子</button>`)
}
function say(i){
 const c=activeCast(),idx=activeIdx()
 const name=c[idx][0],line=c[idx][i]
 const st=$('.speech strong'),sp=$('.speech span')
 if(st)st.textContent=name
 if(sp)sp.textContent=line
 const bubble=$('#line')
 if(bubble)bubble.textContent=line
}
function dress(){
 const c=activeCast(),idx=activeIdx()
 const talk=$('.talk')
 if(talk)talk.innerHTML=face()
 document.querySelectorAll('.mine').forEach(el=>el.innerHTML=face())
 document.querySelectorAll('[data-role]').forEach(el=>el.textContent=c[idx][0]+'　/　'+c[idx][1])
 document.querySelectorAll('[data-react]').forEach(el=>el.textContent=c[idx][+el.dataset.react])
 const pk=$('.pick'),sw=$('.room .switch')
 if(pk)pk.textContent=(isFrog()?'挑选奶蛙　':'挑选搭子　')+c.length+' 款 ↗'
 if(sw)sw.textContent=isFrog()?'换奶蛙':'换搭子'
 say(2)
}
function choose(){
 const c=activeCast(),idx=activeIdx()
 $('#pickhead').textContent=isFrog()?'选择奶蛙搭子':'选择刷题搭子'
 picker.querySelector('p').textContent=isFrog()?'奶蛙家族共 17 位成员，呱！切换后三门课奶蛙版同步。':'共 41 位刷题搭子，台词为概率论与数理统计复习原创编写。'
 $('#lineup').innerHTML=c.map(([name,job],i)=>`<button data-person="${i}" aria-pressed="${i===idx}">${face(i)}<b>${name}</b><small>${job}</small></button>`).join('')
 picker.showModal()
 $('#lineup [aria-pressed=true]')?.scrollIntoView({block:'nearest'})
}
document.addEventListener('click',e=>{
 if(e.target===picker){picker.close();return}
 const b=e.target.closest('button')
 if(!b)return
 if(b.hasAttribute('data-cast'))choose()
 if(b.hasAttribute('data-speak')){
  const c=activeCast(),idx=activeIdx()
  if(b.closest('article')){
   const line=b.nextElementSibling
   line.textContent=c[idx][line.textContent===c[idx][6]?5:6]
  }else{
   say([6,5,2][tip++%3])
  }
  bounce(b.querySelector('img'))
 }
 if(b.dataset.person!==undefined){
  const v=Number(b.dataset.person);tip=0
  if(isFrog()){
   frogPerson=v
   try{localStorage.setItem(FROG_KEY,String(v))}catch{}
  }else{
   person=v
   try{localStorage.setItem(BUDDY_KEY,String(v));localStorage.setItem(SHARED_KEY,String(v))}catch{}
  }
  picker.close();dress()
  bounce($('.hero-face img')||$('.talk img'))
 }
})
new MutationObserver(()=>{frogPerson=readFrog();dress()}).observe(document.body,{attributeFilter:['class']})

const status=q=>state[q.id]?.mark
const count=(qs,mark)=>qs.filter(q=>status(q)===mark).length
const done=qs=>qs.length-count(qs,undefined)
const bar=qs=>'<span class="bar"><i style="width:'+100*done(qs)/(qs.length||1)+'%"></i></span>'
const pad=n=>String(n).padStart(2,'0')
const esc=s=>String(s).replaceAll('&','&amp;').replaceAll('<','&lt;').replaceAll('>','&gt;').replaceAll('"','&quot;')
const letters='ABCD'
function save(q){
 last=q.id
 try{localStorage.setItem(key,JSON.stringify(state));localStorage.setItem(key+'_last',last)}catch{$('#warn').hidden=false}
}
function math(s){
 return s.split('$').map((v,i)=>i%2?(window.katex?katex.renderToString(v,{throwOnError:true,strict:'ignore',trust:false}):esc(v)):v.replaceAll('&','&amp;').replaceAll('<','&lt;')).join('')
}
window.probRelayoutMath=()=>{if(active.length)render()}
function react(n){
 const c=activeCast(),idx=activeIdx()
 return `<div class="reaction"><button class="mine" data-speak aria-label="点搭子听一句提示">${face()}</button><span data-react="${n}">${esc(c[idx][n])}</span></div>`
}
function home(){
 const c=activeCast(),idx=activeIdx()
 let resume=all.find(q=>q.id===last),next=resume&&!status(resume)?resume:all.slice(all.indexOf(resume)+1).find(q=>!status(q))||all.find(q=>!status(q))
 const wrong=count(all,'bad'),left=all.length-done(all),pct=Math.round(100*done(all)/(all.length||1))
 app.innerHTML='<section class="banner"><div class="intro"><div class="kicker">✦　天津大学　 /　2021–2026 历年期末真题</div><h1>概率论与数理统计</h1><p>'+probPapers.length+' 套真题　·　'+units.length+' 个专题　·　已自评 '+done(all)+' / '+all.length+' 题（'+pct+'%）</p><div class="tools">'+
 '<a class="primary" href="#paper'+(next?.p||0)+'/'+(next?.id||all[0].id)+'">'+(last&&left?'继续刷题':left?'开始刷题':'重温真题')+'　→</a><a class="soft" href="#wrong">错题本　'+wrong+'</a><a class="soft" href="#todo">未做　'+left+'</a><button type="button" class="soft" data-clear-preview>✦ 通关幕</button></div></div>'+
 '<div class="ticket"><button class="hero-face mine" data-speak aria-label="点击搭子说话">'+face()+'</button><div><strong data-role>'+c[idx][0]+'　/　'+c[idx][1]+'</strong><div id="line">'+esc(c[idx][2])+'</div><button data-cast class="pick">'+(isFrog()?'挑选奶蛙　':'挑选搭子　')+c.length+' 款 ↗</button></div></div></section>'+
 '<div class="tabs"><button data-tab="papers">按试卷</button><button data-tab="units">按考点</button><button data-tab="search">搜题</button></div><div id="shelf"></div>'
 cards()
}
function cards(){
 document.querySelectorAll('[data-tab]').forEach(b=>{b.classList.toggle('on',b.dataset.tab===tab);b.setAttribute('aria-pressed',String(b.dataset.tab===tab))})
 const shelf=$('#shelf')
 if(tab==='search'){
  shelf.innerHTML='<form class="lookup"><input type="search" required maxlength="45" aria-label="关键词" placeholder="搜题干、考点、解析，如“泊松”“极大似然”“切比雪夫”"><button class="primary">搜索</button></form><p class="tiny">搜索全部 '+all.length+' 道历年真题与解析。</p>'
  shelf.querySelector('form').onsubmit=e=>{e.preventDefault();const s=$('.lookup input').value.trim();if(s)location.hash='find/'+encodeURIComponent(s)}
  $('.lookup input').focus({preventScroll:true})
  return
 }
 const papers=tab==='papers'
 shelf.innerHTML='<div class="grid">'+(papers?probPapers:units).map((v,i)=>{
  const qs=all.filter(q=>(papers?q.p:q.unit)===i)
  const pts=qs.reduce((a,q)=>a+q.pt,0)
  return '<a class="card" href="#'+(papers?'paper':'unit')+i+'" style="--art:url(scenery/'+maps[i%maps.length]+'-card.svg)"><div class="badge">'+(papers?'试卷':'专题')+'　'+pad(i+1)+'</div><h2>'+(papers?v.name:v)+'</h2><div class="tiny">'+qs.length+' 题　·　'+(papers?pts+' 分　·　选择 / 填空 / 解答':'覆盖 '+new Set(qs.map(q=>q.p)).size+' 套卷')+'</div><div class="row"><span>已自评 '+done(qs)+' / '+qs.length+'　 ·　错题 '+count(qs,'bad')+'</span><span class="go">→</span></div>'+bar(qs)+'</a>'
 }).join('')+'</div>'
}
function article(q,i){
 let kind=q.kind||(q.options.length?'选择':q.pt===3?'填空':'解答')
 return '<article class="q" id="'+q.id+'"><div class="row"><b>'+pad(i+1)+'　'+kind+' · '+q.pt+' 分</b><span>'+(route.startsWith('paper')?'':probPapers[q.p].name+'　')+'原题 '+q.num+'</span></div><p>'+math(q.body)+'</p>'+
 (q.options.length?'<div class="opts">'+q.options.map((o,j)=>'<button class="opt" data-pick="'+letters[j]+'"><b>'+letters[j]+'</b><span>'+math(o)+'</span></button>').join('')+'</div>':'<textarea aria-label="第 '+(i+1)+' 题草稿" rows="'+(kind==='填空'?2:4)+'" placeholder="写下答案或思路，也可以在纸上作答。"></textarea>')+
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
 const reactSpan=el.querySelector('.solution [data-react]')
 if(open&&reactSpan){
  const code=s.mark==='good'?3:s.mark==='bad'?4:5
  reactSpan.dataset.react=String(code)
  reactSpan.textContent=activeCast()[activeIdx()][code]
 }
}
function panel(){
 const points=active.reduce((v,q)=>v+(status(q)==='good'?q.pt:0),0),maxPts=active.reduce((v,q)=>v+q.pt,0),n=done(active),missing=active.length-n,wrong=count(active,'bad')
 if(active.length&&/^(paper|unit)\d+$/.test(route)){
  if(missing===0&&prevMissing>0)window.showMissionClear?.('prob:'+route)
  prevMissing=missing
  const rp=$('[data-clear-replay]')
  if(rp)rp.hidden=missing>0
 }
 $('.console').innerHTML='<h3 aria-live="polite">已评 '+n+'/'+active.length+'　错 '+wrong+'　漏 '+missing+'</h3>'+bar(active)+(route.startsWith('paper')?'<div class="tiny">自评得分　'+points+' / '+maxPts+'</div>':'')+'<div class="numbers">'+active.map((q,i)=>'<button class="'+(status(q)||'')+'" data-jump="'+q.id+'" aria-label="第 '+(i+1)+' 题，'+({good:'正确',bad:'错题'}[status(q)]||'未自评')+'">'+(i+1)+'</button>').join('')+'</div><div class="legend tiny">绿色已做对，橙色为错题。<br>仅写草稿仍算未做。</div><button class="goto" data-next '+(missing?'':'disabled')+'>'+(missing?'定位未做 ↓':'全部已评 ✓')+'</button>'
}
function jump(id){
 let el=$('#'+id)
 if(!el)return
 el.scrollIntoView({block:'start'})
 let num=document.querySelector('[data-jump="'+id+'"]')
 if(num)num.parentElement.scrollLeft=num.offsetLeft-40
}
function render(){
 const [r,param]=location.hash.slice(1).split('/')
 route=r
 let title='',pm=r.match(/^paper(\d+)$/),um=r.match(/^unit(\d+)$/)
 if(pm&&probPapers[+pm[1]]){let i=+pm[1];title=probPapers[i].name;active=all.filter(q=>q.p===i);tab='papers'}
 else if(um&&units[+um[1]]){let i=+um[1];title=units[i];active=all.filter(q=>q.unit===i);tab='units'}
 else if(r==='wrong'||r==='todo'){
  title=r==='wrong'?'错题本':'未做清单'
  active=all.filter(q=>status(q)===(r==='wrong'?'bad':undefined))
 }else if(r==='find'){
  tab='search'
  let kw=''
  try{kw=decodeURIComponent(param||'').slice(0,45).trim()}catch{}
  const low=kw.toLowerCase()
  title='搜索「'+kw+'」'
  active=low?all.filter(q=>[q.title,q.body,...q.options,q.ans,...q.steps].join(' ').toLowerCase().includes(low)):[]
 }else{
  active=[];document.body.classList.remove('studying');home();scrollTo(0,0);return
 }
 document.body.classList.add('studying')
 prevMissing=active.length-done(active)
 const canClear=/^(paper|unit)\d+$/.test(route)
 app.innerHTML='<section class="strip"><div><div class="kicker">概率论与数理统计　 /　'+active.length+' 题</div><h2>'+esc(title)+'</h2></div><div class="row">'+(canClear?'<button type="button" class="hsr-preview-btn" data-clear-replay '+(prevMissing?'hidden':'')+'>✦ 重温通关幕</button>':'')+'<a href="#" class="back">← 题库首页</a></div></section>'+
 (active.length?'<div class="layout"><aside class="console"></aside><div id="list">'+active.map(article).join('')+'<div class="row"><a class="back" href="#">返回题库</a><button class="primary" data-next>检查漏题 ↑</button></div></div></div>':'<div class="empty">'+(r==='wrong'?'还没有错题。':r==='find'?'没找到匹配题目，换个关键词试试。':'所有题都已自评。')+'<br><a href="#">返回试卷列表 →</a></div>')
 if(active.length){
  active.forEach(q=>{const t=$('#'+q.id+' textarea');if(t)t.value=state[q.id]?.draft||'';paint(q)})
  panel()
  say(r==='wrong'?6:2)
 }
 scrollTo(0,0)
 if(param&&r!=='find'&&active.some(q=>q.id===param))document.fonts.ready.then(()=>jump(param))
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
 if('clearPreview' in d){
  const keys=['prob:paper0','prob:unit3','prob:paper2','prob:unit7','prob:paper8','prob:unit2']
  window.showMissionClear?.({id:keys[previewIdx++%keys.length],force:true})
  return
 }
 if('clearReplay' in d){
  window.showMissionClear?.({id:'prob:'+route,force:true})
  return
 }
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
 if(d.act==='good'||d.act==='bad'){s.mark=d.act;say(d.act==='good'?3:4)}
 if(d.act==='show'){
  sol.hidden=!sol.hidden
  if(!sol.hidden){
   if(s.pick){s.mark=s.pick===q.ans?'good':'bad';say(s.mark==='good'?3:4)}
   const rcode=s.mark==='good'?3:s.mark==='bad'?4:5
   sol.innerHTML='<div class="row"><b>'+units[q.unit]+'　/　'+math(q.title)+'</b></div><strong>参考答案　'+math(q.ans)+'</strong><ol>'+q.steps.map((v,i)=>'<li '+(i?'hidden':'')+'>'+math(v)+'</li>').join('')+'</ol>'+(q.steps.length>1?'<button class="step" data-act="more">下一步 ↓</button> <button class="step" data-act="all">展开全部</button>':'')+react(rcode)
   bounce(sol.querySelector('.reaction img'))
  }
 }
 if(d.act==='more'||d.act==='all'){
  const rest=sol.querySelectorAll('li[hidden]')
  rest.forEach((li,i)=>{if(!i||d.act==='all')li.hidden=false})
  if(!sol.querySelector('li[hidden]'))sol.querySelectorAll('.step').forEach(x=>x.remove())
  return
 }
 save(q);paint(q);panel()
})
window.addEventListener('hashchange',render)
dress()
render()
})()
