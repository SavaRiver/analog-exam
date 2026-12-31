(()=>{
'use strict'
if(!window.StudySession||typeof probPapers==='undefined')return
const units=['事件与概率','一维随机变量','二维随机变量','数字特征','大数定律与中心极限定理','抽样分布','参数估计','假设检验']
const maps=['penacony','luofu','okhema','belobog','snow','sanctum','amphoreus','planarcadia','express']
const all=probPapers.flatMap((paper,p)=>paper.qs.map(q=>({...q,p})))
const kinds=['选择','填空','解答']
const kindOf=q=>q.kind||(q.options.length?'选择':q.pt===3?'填空':'解答')
const quick=StudySession.quick('prob',all)
const $=s=>document.querySelector(s),app=$('#app'),picker=$('#picker')
const book=StudySession.open('sr_prob_tju_v1'),{state}=book
const {dress,say,face,reactionText,acknowledge,isFrog,activeCast,activeIdx}=StudySession.companions(()=>typeof probCast==='undefined'?null:probCast,picker,'prob')
let active=[],route='',activeTitle='',tab='papers',prevMissing=-1,previewIdx=0,retry=new Set(),searchTerm=''
const isRight=(q,v)=>v===q.ans||(!!q.altAns&&v===q.altAns)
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
window.studySparkle=scatter
const status=q=>state[q.id]?.mark
const count=(qs,mark)=>qs.filter(q=>status(q)===mark).length
const done=qs=>qs.length-count(qs,undefined)
const bar=qs=>'<span class="bar"><i style="width:'+100*done(qs)/(qs.length||1)+'%"></i></span>'
const pad=n=>String(n).padStart(2,'0')
const esc=s=>String(s).replaceAll('&','&amp;').replaceAll('<','&lt;').replaceAll('>','&gt;').replaceAll('"','&quot;')
const letters='ABCD'
function save(q,remember=true){book.save(q.id,remember)}
const texCache=new Map()
function formula(v,defer=false){
 if(defer||!window.katex)return '<span class="math-pending" data-tex="'+esc(v)+'">'+esc(v)+'</span>'
 if(texCache.has(v))return texCache.get(v)
 try{
  const html=katex.renderToString(v,{throwOnError:true,strict:'ignore',trust:false})
  if(texCache.size>=320)texCache.delete(texCache.keys().next().value)
  texCache.set(v,html)
  return html
 }catch{return '<code class="math-raw">'+esc(v)+'</code>'}
}
function math(s,defer=false){return s.split('$').map((v,i)=>i%2?formula(v,defer):esc(v)).join('')}
// Typeset nearby questions first. Leave controls, drafts and selection untouched.
let near
function typeset(card){
 if(!card?.isConnected||!window.katex)return
 near?.unobserve(card)
 for(const el of card.querySelectorAll('[data-tex]'))el.outerHTML=formula(el.dataset.tex)
}
function typesetAll(){
 if(!window.katex)return
 near?.disconnect()
 for(const el of app.querySelectorAll('[data-tex]'))el.outerHTML=formula(el.dataset.tex)
}
function loadMath(){
 if(!window.katex||!app.querySelector('[data-tex]'))return
 if(active.length<=24||!window.IntersectionObserver)return typesetAll()
 near?.disconnect()
 near=new IntersectionObserver(entries=>{
  for(const entry of entries)if(entry.isIntersecting)typeset(entry.target)
 },{rootMargin:'1250px 0px'})
 for(const card of app.querySelectorAll('article.q')){
  if(!card.querySelector('[data-tex]'))continue
  if(card.contains(document.activeElement))typeset(card)
  else near.observe(card)
 }
}
app.addEventListener('study:jump',e=>typeset(e.target))
addEventListener('beforeprint',typesetAll)
window.probRelayoutMath=()=>{
 if(!window.katex)return
 const anchor=document.activeElement?.closest('article')||document.elementFromPoint(innerWidth/2,innerHeight/2)?.closest('article')
 const y=anchor?.getBoundingClientRect().top
 loadMath()
 if(anchor)scrollBy({top:anchor.getBoundingClientRect().top-y,behavior:'instant'})
}
const mathAlert=$('#formula-warning')
function mathFailed(){if(mathAlert)mathAlert.hidden=false}
if(window.mathUnavailable)mathFailed()
document.querySelector('script[src^="katex/katex.min.js"]')?.addEventListener('error',mathFailed)
if(mathAlert)mathAlert.querySelector('button').onclick=()=>{
 const retry=document.createElement('script')
 retry.src='katex/katex.min.js?retry='+Date.now()
 const button=mathAlert.querySelector('button')
 button.disabled=true
 retry.onload=()=>{mathAlert.hidden=true;button.disabled=false;window.probRelayoutMath()}
 retry.onerror=()=>{button.disabled=false;retry.remove()}
 document.head.append(retry)
}
function react(n){
 return `<div class="reaction"><button class="mine" data-speak aria-label="点搭子听一句提示">${face()}</button><span data-react="${n}">${esc(reactionText(n))}</span></div>`
}
function home(){
 const c=activeCast(),idx=activeIdx()
 const last=book.last
 const resume=all.find(q=>q.id===last),next=resume&&!status(resume)?resume:all.slice(all.indexOf(resume)+1).find(q=>!status(q))||all.find(q=>!status(q))
 const wrong=count(all,'bad'),left=all.length-done(all)
 app.innerHTML='<section class="banner"><div class="intro"><div class="kicker">✦　天津大学　 /　2005–2026 历年期末真题</div><h1>概率论与数理统计</h1><p>'+probPapers.length+' 套真题 · '+units.length+' 个专题 · 已评 '+done(all)+' / '+all.length+' 题</p><div class="tools">'+
 '<a class="primary" href="#paper'+(next?.p||0)+'/'+(next?.id||all[0].id)+'">'+(last&&left?'继续刷题':left?'开始刷题':'重温真题')+'　→</a><button type="button" class="soft" data-quick>五题快练</button><button type="button" class="soft" data-clear-preview>✦ 通关幕</button></div></div>'+
 '<div class="ticket"><button class="hero-face mine" data-speak aria-label="点击搭子说话">'+face()+'</button><div><strong data-role>'+c[idx][0]+'　/　'+c[idx][1]+'</strong><div id="line">'+esc(c[idx][2])+'</div><button data-cast class="pick">'+(isFrog()?'挑选奶蛙　':'挑选搭子　')+c.length+' 款 ↗</button></div></div></section>'+
 '<div class="rail"><a href="#wrong">错题本 <b>'+wrong+'</b></a><a href="#stars">收藏 <b>'+all.filter(q=>state[q.id]?.star).length+'</b></a><a href="#todo">未做 <b>'+left+'</b></a><button data-backup>三科进度 ↗</button></div>'+
 '<div class="tabs"><button data-tab="papers">按试卷</button><button data-tab="units">按考点</button><button data-tab="kinds">按题型</button><button data-tab="search">搜题</button></div><div id="shelf"></div>'
 say(2)
 cards()
}
function cards(){
 document.querySelectorAll('[data-tab]').forEach(b=>{b.classList.toggle('on',b.dataset.tab===tab);b.setAttribute('aria-pressed',String(b.dataset.tab===tab))})
 const shelf=$('#shelf')
 if(tab==='search'){
  shelf.innerHTML='<form class="lookup"><input type="search" required maxlength="45" aria-label="关键词" placeholder="搜题干、考点、解析，如“泊松”“极大似然”“切比雪夫”"><button class="primary">搜索</button></form><p class="tiny">搜索全部 '+all.length+' 道历年真题与解析。</p>'
  shelf.querySelector('form').onsubmit=e=>{e.preventDefault();const s=$('.lookup input').value.trim();if(s)location.hash='find/'+encodeURIComponent(s)}
  $('.lookup input').value=searchTerm
  $('.lookup input').focus({preventScroll:true})
  return
 }
 const papers=tab==='papers',byKind=tab==='kinds'
 shelf.innerHTML='<div class="grid">'+(papers?probPapers:byKind?kinds:units).map((v,i)=>{
  const qs=all.filter(q=>byKind?kindOf(q)===v:(papers?q.p:q.unit)===i)
  const pts=qs.reduce((a,q)=>a+q.pt,0)
  const kindList=papers?[...new Set(qs.map(kindOf))].join(' / '):''
  return '<a class="card" href="#'+(papers?'paper':byKind?'kind':'unit')+i+'" style="--art:url(scenery/'+maps[i%maps.length]+'-card.svg)"><div class="badge">'+(papers?'试卷':byKind?'题型':'专题')+'　'+pad(i+1)+'</div><h2>'+(papers?v.name:byKind?v+'题':v)+'</h2><div class="tiny">'+qs.length+' 题　·　'+(papers?pts+' 分　·　'+kindList:'覆盖 '+new Set(qs.map(q=>q.p)).size+' 套卷')+'</div><div class="row"><span>已自评 '+done(qs)+' / '+qs.length+'　 ·　错题 '+count(qs,'bad')+'</span><span class="go">→</span></div>'+bar(qs)+'</a>'
 }).join('')+'</div>'
}
function article(q,i){
 const kind=kindOf(q),defer=active.length>24&&i>=4&&!!window.IntersectionObserver
 return '<article class="q" id="'+q.id+'"><div class="row"><b>'+pad(i+1)+'　'+kind+' · '+q.pt+' 分</b><span>'+(route.startsWith('paper')?'':probPapers[q.p].name+'　')+'原题 '+q.num+'</span>'+StudySession.copyIcon+'<button class="star" data-act="star" aria-label="收藏第 '+(i+1)+' 题"></button></div><p>'+math(q.body,defer)+'</p>'+
 (q.options.length?'<div class="opts">'+q.options.map((o,j)=>'<button class="opt" data-pick="'+letters[j]+'"><b>'+letters[j]+'</b><span>'+math(o,defer)+'</span></button>').join('')+'</div>':'<textarea maxlength="6000" aria-label="第 '+(i+1)+' 题草稿" rows="'+(kind==='填空'?2:4)+'" placeholder="写下答案或思路，也可以在纸上作答。"></textarea>')+
 '<div class="marks"><button class="solve" data-act="show" aria-expanded="false">'+(q.options.length?'核对答案':'查看解析')+'</button><button data-act="good">做对了</button><button data-act="bad">加入错题</button><button class="reset" data-act="reset">重做</button></div><div class="solution" hidden></div></article>'
}
function paint(q){
 const el=$('#'+q.id),s=route==='quick'&&retry.has(q.id)?{star:state[q.id]?.star}:state[q.id]||{},open=!el.querySelector('.solution').hidden
 el.querySelectorAll('.opt').forEach(b=>{
  const v=b.dataset.pick,chosen=!retry.has(q.id)&&s.pick===v
  b.className='opt'+(open&&isRight(q,v)?' right':chosen?open?' wrong':' sel':'')
  b.setAttribute('aria-pressed',String(chosen))
 })
 const star=el.querySelector('.star')
 star.textContent=s.star?'★':'☆'
 star.setAttribute('aria-pressed',String(!!s.star))
 const mark=el.querySelector('.marks')
 const obj=!!q.options.length,pick=retry.has(q.id)?'':s.pick
 mark.children[0].textContent=open?'收起解析':obj?(pick?'核对答案':'直接看解析'):'查看解析'
 mark.children[0].setAttribute('aria-expanded',String(open))
 mark.children[1].hidden=obj
 mark.children[2].hidden=obj
 mark.children[1].className=s.mark==='good'?'yes':''
 mark.children[2].className=s.mark==='bad'?'no':''
 mark.children[1].textContent=s.mark==='good'?'✓ 满分':'全对'
 mark.children[2].textContent=s.mark==='bad'&&!s.score?'已记错题':'没答出'
 let info=mark.querySelector('.points')
 if(!info){
  info=document.createElement('span')
  info.className='points'
  mark.insertBefore(info,mark.children[3])
  if(!obj){
   info.innerHTML='<label>自评 <select aria-label="第 '+q.num+' 题得分"><option value="">选分</option>'+Array.from({length:q.pt+1},(_,i)=>'<option value="'+i+'">'+i+' 分</option>').join('')+'</select></label>'
  }
 }
 if(obj)info.textContent=pick?(open?(s.mark==='good'?'✓ 答对了':'✗ 你选了 '+pick):'已选 '+pick):open?'仅查看，未判分':''
 else info.querySelector('select').value=retry.has(q.id)||route==='quick'&&!quick.graded(q)?'':s.mark==='good'?q.pt:s.mark==='bad'?s.score||0:''
 mark.querySelector('.reset').hidden=!(s.mark||s.pick||open||s.draft)
 const reactSpan=el.querySelector('.solution [data-react]')
 if(open&&reactSpan){
  const code=retry.has(q.id)?5:s.mark==='good'?3:s.mark==='bad'?4:5
  reactSpan.dataset.react=String(code)
  reactSpan.textContent=reactionText(code)
 }
}
function panel(){
 const missing=active.length-done(active)
 if(active.length&&/^(paper|unit)\d+$/.test(route)){
  if(missing===0&&prevMissing>0)window.showMissionClear?.({id:'prob:'+route,sub:'概率论 · '+activeTitle})
  prevMissing=missing
  const rp=$('[data-clear-replay]')
  if(rp)rp.hidden=missing>0
 }
 StudySession.sheet(active,route==='quick'?quick.visible(state):state,units,{score:route.startsWith('paper')||route==='quick'})
}
const jump=StudySession.jump
function render(){
 near?.disconnect()
 const [r,param]=location.hash.slice(1).split('/')
 route=r
 if(r==='archive'){
  const idx=param?probPapers.findIndex(p=>p.id===param):-1
  location.replace(idx>=0?'#paper'+idx:'#');return
 }
 let title='',note='',pm=r.match(/^paper(\d+)$/),um=r.match(/^unit(\d+)$/)
 if(pm&&probPapers[+pm[1]]){let i=+pm[1];title=probPapers[i].name;note=probPapers[i].note||'';active=all.filter(q=>q.p===i);tab='papers'}
 else if(um&&units[+um[1]]){let i=+um[1];title=units[i];active=all.filter(q=>q.unit===i);tab='units'}
 else if(/^kind[0-2]$/.test(r)){const k=kinds[+r[4]];tab='kinds';title=k+'题';active=all.filter(q=>kindOf(q)===k)}
 else if(r==='wrong'||r==='todo'||r==='stars'){
  title=r==='wrong'?'错题本':r==='stars'?'收藏夹':'未做清单'
  active=all.filter(q=>r==='stars'?state[q.id]?.star:status(q)===(r==='wrong'?'bad':undefined))
 }else if(r==='quick'){
  active=quick.load(param)
  if(!active){active=[];location.replace('#');return}
  title='五题快练'
 }else if(r==='find'){
  tab='search'
  let kw=''
  try{kw=decodeURIComponent(param||'').slice(0,45).trim()}catch{}
  searchTerm=kw
  title='搜索「'+kw+'」'
  active=StudySession.search(all,kw,q=>[q.title,units[q.unit],probPapers[q.p].name,kindOf(q)+'题'])
 }else{
  active=[];activeTitle='';document.body.classList.remove('studying');home();scrollTo(0,0);return
 }
 activeTitle=title
 document.body.classList.add('studying')
 retry=new Set(active.filter(q=>r==='wrong'||r==='quick'&&quick.hidden(q)).map(q=>q.id))
 prevMissing=active.length-done(active)
 const canClear=/^(paper|unit)\d+$/.test(route)
 app.innerHTML='<section class="strip"><div><div class="kicker">概率论与数理统计　 /　'+active.length+' 题</div><h2>'+esc(title)+'</h2></div><div class="row">'+(r==='quick'?'<button class="soft" data-quick>换一组</button>':'')+(canClear?'<button type="button" class="hsr-preview-btn" data-clear-replay '+(prevMissing?'hidden':'')+'>✦ 重温通关幕</button>':'')+'<a href="#" class="back">← 题库首页</a></div>'+(note?'<div class="tiny">'+esc(note)+'</div>':'')+'</section>'+
 (active.length?'<div class="layout"><aside class="console"></aside><div id="list">'+active.map(article).join('')+'<div class="row"><a class="back" href="#">返回题库</a><button class="primary" data-report>查漏报告 ↑</button></div></div></div>':'<div class="empty">'+(r==='wrong'?'还没有错题。':r==='stars'?'点题目右上角的星标，就能把它加入收藏。':r==='find'?'没找到匹配题目，换个关键词试试。':'所有题都已自评。')+'<br><a href="#">返回试卷列表 →</a></div>')
 if(active.length){
  active.forEach(q=>{StudySession.maskDraft(document.getElementById(q.id),q,state[q.id]||{},retry.has(q.id));paint(q)})
  panel()
  if(active.length>24)loadMath()
  say(r==='wrong'?6:2)
 }
 scrollTo(0,0)
 if(param&&r!=='find'&&active.some(q=>q.id===param))document.fonts.ready.then(()=>jump(param))
}
app.addEventListener('input',e=>{
 if(!e.target.matches('article.q textarea'))return
 const q=active.find(q=>q.id===e.target.closest('article').id)
 ;(state[q.id]??={}).draft=e.target.value
 if(route==='quick'&&(retry.has(q.id)||quick.graded(q))){retry.delete(q.id);quick.update(q.id,false);panel()}
 save(q)
 const el=e.target.closest('article'),s=state[q.id]
 el.querySelector('.reset').hidden=!(s.draft||s.mark||!el.querySelector('.solution').hidden)
 StudySession.markDraft(q,e.target.value)
})
app.addEventListener('click',e=>{
 const b=e.target.closest('button')
 if(!b)return
 const d=b.dataset
 if('quick' in d){quick.start(state);return}
 if(d.tab){tab=d.tab;cards();return}
 if('clearPreview' in d){
  const keys=['prob:paper0','prob:unit3','prob:paper2','prob:unit7','prob:paper8','prob:unit2']
  window.showMissionClear?.({id:keys[previewIdx++%keys.length],force:true})
  return
 }
 if('clearReplay' in d){
  window.showMissionClear?.({id:'prob:'+route,sub:'概率论 · '+activeTitle,force:true})
  return
 }
 if(d.jump){jump(d.jump);return}
 if('next' in d){StudySession.next();return}
 if(!d.pick&&!d.act)return
 const el=b.closest('article')
 if(!el)return
 const q=active.find(q=>q.id===el.id),s=state[q.id]??={},sol=el.querySelector('.solution')
 if(d.act==='star'){s.star=!s.star;save(q,false);paint(q);return}
 if(d.pick){
  if(!retry.has(q.id)&&s.pick===d.pick)return
  retry.delete(q.id);s.pick=d.pick;sol.hidden=true
  if(route==='quick')quick.update(q.id,false)
  if(s.mark!=='bad'){delete s.mark;delete s.score}
 }
 if(d.act==='reset'){
  if(s.draft&&!confirm('清空这道题的草稿和自评记录？'))return
  el.querySelector('.old-draft')?.remove()
  if(route==='quick')quick.update(q.id,false)
  state[q.id]={star:!!s.star};retry.delete(q.id);sol.hidden=true
  if(el.querySelector('textarea'))el.querySelector('textarea').value=''
 }
 if(d.act==='good'||d.act==='bad'){grade(q,d.act==='good'?q.pt:0)}
 if(d.act==='show'){
  sol.hidden=!sol.hidden
  if(!sol.hidden){
   if(s.pick&&!retry.has(q.id))grade(q,isRight(q,s.pick)?q.pt:0)
   const rcode=retry.has(q.id)?5:s.mark==='good'?3:s.mark==='bad'?4:5
   sol.innerHTML='<div class="row"><b>'+units[q.unit]+'　/　'+math(q.title)+'</b></div><strong>参考答案　'+math(q.ans)+(q.altAns?'（或 '+esc(q.altAns)+'，见解析）':'')+'</strong><ol>'+q.steps.map((v,i)=>'<li '+(i?'hidden':'')+'>'+math(v)+'</li>').join('')+'</ol>'+(q.steps.length>1?'<button class="step" data-act="more">下一步 ↓</button> <button class="step" data-act="all">展开全部</button>':'')+react(rcode)
   const img=sol.querySelector('.reaction img')
   requestAnimationFrame(()=>{if(img?.isConnected)acknowledge(img)})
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
function grade(q,score){
 const s=state[q.id]??={}
 if(route==='quick')quick.update(q.id,true)
 s.score=score;s.mark=score===q.pt?'good':'bad'
 retry.delete(q.id)
 say(s.mark==='good'?3:4)
}
app.addEventListener('change',e=>{
 if(!e.target.matches('.points select')||e.target.value==='')return
 const q=active.find(q=>q.id===e.target.closest('article').id)
 grade(q,Number(e.target.value));save(q);paint(q);panel()
})
book.onSync(ids=>{
 if(!active.length){if($('#shelf')&&tab!=='search')home();return}
 for(const q of active)if(ids.includes(q.id)){
  const el=document.getElementById(q.id),t=el.querySelector('textarea')
  if(t&&t!==document.activeElement)t.value=state[q.id]?.draft||''
  el.querySelector('.solution').hidden=true
  paint(q)
 }
 panel()
})
window.addEventListener('hashchange',render)
dress()
render()
})()
