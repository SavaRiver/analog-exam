(()=>{
'use strict'
if(!window.StudySession||typeof mayuanBank==='undefined')return
const {papers,cards,cast}=mayuanBank
const $=s=>document.querySelector(s)
const app=$('#app'),scope=$('#scope'),picker=$('#picker')
const units=['导论','世界的物质性及发展规律','实践与认识','人类社会及其发展规律','资本主义的本质及规律','资本主义的发展及其趋势','社会主义的发展及其规律','共产主义与人类解放']
const art=['express','penacony','belobog','luofu','okhema','herta','sanctum','planarcadia']
const all=papers.flatMap(p=>p.qs.map(q=>({...q,p})))
const library=[...all,...cards], byId=new Map(library.map(q=>[q.id,q]))
const eligible=all.filter(q=>!q.skip&&(q.unit<6||q.options.length))
const quick=StudySession.quick('mayuan',eligible)
const letters='ABCDEFG', pad=n=>String(n).padStart(2,'0')
const esc=s=>String(s).replaceAll('&','&amp;').replaceAll('<','&lt;').replaceAll('>','&gt;').replaceAll('"','&quot;')
const book=StudySession.open('sr_mayuan_tju_v1',true),{state}=book
const {dress,say,face,reactionText,bounce,isFrog,activeCast,activeIdx}=StudySession.companions(()=>cast,picker,'mayuan')
const entry=q=>state[q.id]||{}
const count=(list,mark)=>list.filter(q=>entry(q).mark===mark).length
const done=list=>list.length-count(list,undefined)
const progress=list=>`<span class="bar"><i style="width:${100*done(list)/(list.length||1)}%"></i></span>`
let active=[],route='',view='papers',prevMiss=-1,previewIdx=0,searchTerm=''
$('#range').onclick=()=>scope.showModal()
$('#start-focus').onclick=()=>{scope.close();location.hash='focus'}
const unitName=i=>i?'第'+'〇一二三四五六七'[i]+'章':'导论'
const card=(url,badge,title,sub,list,i)=>`<a class="card" href="#${url}" style="--art:url(scenery/${art[i%8]}-card.svg)"><div class="badge">${badge}</div><h2>${title}</h2><div class="tiny">${sub}</div><div class="row"><span>已评 ${done(list)} / ${list.length}　·　待复习 ${count(list,'bad')}</span><span class="go">→</span></div>${progress(list)}</a>`
function home(){
 const previous=byId.get(book.last)
 const next=previous&&(!entry(previous).mark)?previous:null
 const first=next||all.slice(all.indexOf(previous)+1).find(q=>!entry(q).mark)||all.find(q=>!entry(q).mark)||all[0]
 const resume=first.p?first.p.id:'focus'
 app.innerHTML=`<section class="banner"><div class="intro"><div class="kicker">✦　天津大学　 /　期末复习</div><h1>马克思主义基本原理</h1>
 <p>${papers.length} 份试卷　·　${all.length} 道真题　·　已评 ${done(all)} 题</p>
 <div class="tools"><a class="primary" href="#${resume}/${first.id}">${previous?'继续刷题':'从最新卷开始'} →</a><a class="soft" href="#balance">均衡练习 20 题</a><button type="button" class="soft" data-quick>五题快练</button><button type="button" class="soft" data-clear-preview>✦ 通关幕</button></div></div>
 <div class="ticket"><button class="hero-face mine" data-speak aria-label="点击搭子说话">${face()}</button><div><strong data-role>${activeCast()[activeIdx()][0]}　/　${activeCast()[activeIdx()][1]}</strong><div id="line">${esc(activeCast()[activeIdx()][2])}</div><button data-cast class="pick">${isFrog()?'挑选奶蛙　':'挑选搭子　'}${activeCast().length} 款 ↗</button></div></div></section>
 <a class="focus" href="#focus"><span class="stamp">重点<br>背诵</span><span><strong>劳动力商品与剩余价值</strong><small>4.2.2　/　4.2.3　 ·　已掌握 ${count(cards,'good')} / ${cards.length} 张</small></span><span class="go">→</span></a>
 <div class="rail"><a href="#wrong">错题本 <b>${count(library,'bad')}</b></a><a href="#stars">收藏 <b>${library.filter(q=>entry(q).star).length}</b></a><a href="#todo">未做真题 <b>${all.length-done(all)}</b></a><button data-backup>三科进度 ↗</button></div>
 <div class="tabs"><button data-tab="papers">历年卷</button><button data-tab="chapters">按章节</button><button data-tab="kinds">按题型</button><button data-tab="search">搜题</button></div><div id="shelf"></div>`
 say(2)
 shelves()
}
function shelves(){
 document.querySelectorAll('[data-tab]').forEach(b=>{b.classList.toggle('on',b.dataset.tab===view);b.setAttribute('aria-pressed',String(b.dataset.tab===view))})
 const main=$('#shelf')
 if(view==='search'){
  main.innerHTML='<form class="lookup"><input type="search" required maxlength="45" aria-label="关键词" placeholder="搜题干、选项、解析，如“剩余价值”"><button class="primary">搜索</button></form><p class="tiny">搜索全部真题与背诵卡，保留原卷题号。</p>'
  main.querySelector('form').onsubmit=e=>{e.preventDefault();const s=$('.lookup input').value.trim();if(s)location.hash='find/'+encodeURIComponent(s)}
  $('.lookup input').value=searchTerm
  $('.lookup input').focus({preventScroll:true})
  return
 }
 let html=''
 if(view==='papers'){
  html=papers.map((p,i)=>card(p.id,p.date,p.name,p.qs.length+' 题　·　'+p.max+' 分　·　'+(p.id==='y25'?'含判断题':p.id==='y23'?'缺单选第 21 题':'含辨析、论述'),p.qs,i)).join('')
 }else if(view==='chapters'){
  html=units.map((unit,i)=>{
    const list=eligible.filter(q=>q.unit===i)
    return card('u'+i,(i?unitName(i):'基础')+(i>=6?'　/　小题为主':''),unit,list.length+' 题　·　按课堂纪要筛选',list,i)
  }).join('')
 }else{
  html=kinds.map((kind,i)=>{
   const list=eligible.filter(q=>q.type===kind)
   return card('t'+i,'题型 '+pad(i+1),kind+'题',list.length+' 题　·　按课堂纪要筛选',list,i)
  }).join('')
 }
 main.innerHTML=(view==='papers'&&window.PaperArchive?PaperArchive.entry():'')+'<div class="grid">'+html+'</div>'
}
const kinds=['单选','多选','判断','辨析','简答','论述']
function collection(r,param){
 const p=papers.find(p=>p.id===r)
 if(p){view='papers';return [all.filter(q=>q.p===p),p.name+' · '+p.date,p.note]}
 if(/^u[0-7]$/.test(r)){view='chapters';return [eligible.filter(q=>q.unit===+r[1]),units[+r[1]],'依据 12 月 23 日纪要筛选，点击顶部查看范围。']}
 if(/^t[0-5]$/.test(r)){view='kinds';const kind=kinds[+r[1]];return [eligible.filter(q=>q.type===kind),kind+'题专项','按本次范围筛选。多选题须选中全部正确选项才得分。']}
 switch(r){
 case 'quick':{
  const qs=quick.load(param)
  if(qs)return [qs,'五题快练','按课堂范围抽题，优先复习错题。核对后更新原题记录。']
  return
 }
 case 'focus':return [cards,'重点背诵 · 4.2.2 与 4.2.3','据课堂纪要编排，参照 2023 年版教材第 204–222 页整理。先试着复述，再逐条看要点。']
 case 'balance':{
  const qs=[1,11,2,14,3,15,6,17,7,19,8,20,22,27,23,28,34,42,36,46].map(n=>byId.get('y25-'+n))
  return [qs,'均衡练习 · 20 题','从最新卷选取哲学和政治经济学各 10 题。与原卷共享作答记录。']
 }
 case 'wrong':return [library.filter(q=>entry(q).mark==='bad'),'错题本','选项已遮住，重新提交答对或自评满分后移出错题本。']
 case 'stars':return [library.filter(q=>entry(q).star),'收藏夹','点题目右上角的星号，可以加入或移出收藏夹。']
 case 'todo':return [all.filter(q=>!entry(q).mark),'未做真题','仅写草稿或勾选选项仍属未做。核对答案或自评得分后完成。']
 case 'find':{
   view='search'
   let keyword=''
   try{keyword=decodeURIComponent(param||'').slice(0,45).toLowerCase()}catch{}
   searchTerm=keyword
   return [StudySession.search(library,keyword,q=>[units[q.unit],q.type,q.p?.name,q.num]),'搜索「'+keyword+'」','按原题顺序排列，包含范围外的历史题。']
 }
 }
}
let reveals=new Map(),retry=new Set()
function source(q){
 return q.p?(q.p.id===route?'':q.p.date+'　')+'原题 '+q.num:'第 '+q.num+' 目　/　教材 '+(q.num==='4.2.2'?'204–206':'206–222')+' 页'
}
function article(q,i){
 const s=entry(q),isCard=!q.p
 return `<article class="q${isCard?' memo':''}" id="${q.id}">
 <div class="row"><b>${pad(i+1)}　${q.type}${q.pt?' · '+q.pt+' 分':''}</b><span>${source(q)}</span>
 ${StudySession.copyIcon}<button class="star" aria-pressed="${!!s.star}" data-act="star" aria-label="收藏第${i+1}题">${s.star?'★':'☆'}</button></div>
 ${q.skip?'<div class="alert">纪要列为不考　'+q.skip+'</div>':''}
 ${q.check?'<div class="alert">此题有校订说明，见解析。</div>':''}
 <p>${esc(q.body)}</p>
 ${q.options.length?'<div class="opts '+(q.type==='多选'?'multi':'')+'">'+q.options.map((o,j)=>`<button class="opt" data-pick="${letters[j]}"><b>${q.type==='判断'?'':letters[j]}</b><span>${esc(o)}</span></button>`).join('')+'</div>':
 `<textarea aria-label="第${i+1}题草稿" maxlength="6000" rows="${isCard?2:4}" placeholder="${isCard?'先口述，或写下记得的关键词…':'可以在纸上作答，或在此写草稿，自动保存在本机。'}">${esc(s.draft||'')}</textarea>`}
 <div class="marks"></div><div class="solution" hidden></div></article>`
}
function selected(q){return retry.has(q.id)?'':entry(q).pick||''}
function answer(q){return q.type==='判断'?q.options[letters.indexOf(q.ans)]:q.ans}
function react(n){
 return `<div class="reaction"><button class="mine" data-speak aria-label="点搭子听一句提示">${face()}</button><span data-react="${n}">${esc(reactionText(n))}</span></div>`
}
function paint(q){
 const el=$('#'+q.id),s=entry(q),n=reveals.get(q.id)||0,open=n>0
 const obj=q.options.length>0,card=!q.p,pick=selected(q)
 el.querySelectorAll('.opt').forEach(b=>{
  const k=b.dataset.pick,chosen=pick.includes(k),correct=q.ans.includes(k)
  b.className='opt'+(open&&correct?' right':open&&chosen?' wrong':chosen?' sel':'')
  b.setAttribute('aria-pressed',String(chosen))
 })
 const star=el.querySelector('.star')
 star.textContent=s.star?'★':'☆'
 star.setAttribute('aria-pressed',String(!!s.star))
 const reviewed=s.mark&&!retry.has(q.id)&&(route!=='quick'||quick.graded(q))
 const summary=card?(s.mark==='good'?'已掌握':'待复习'):(s.score+' / '+q.pt+' 分')
 const label=open?'收起解析':obj?'核对答案':card?'揭晓思路':'查看要点'
 el.querySelector('.marks').innerHTML=`<button class="solve" data-act="show" aria-expanded="${open}" ${obj&&!pick&&!open?'disabled':''}>${label}</button>
 ${obj&&!open&&!pick?'<button data-act="peek">直接看解析</button>':''}
 ${obj&&pick&&!open?'<span class="picked">已选 '+(q.type==='判断'?q.options[letters.indexOf(pick)]:pick)+'</span>':''}
 ${reviewed?'<b class="grade '+s.mark+'">'+summary+'</b>':''}
 ${s.mark||s.pick||s.draft||open?'<button data-act="reset" class="reset">重做</button>':''}`
 const sol=el.querySelector('.solution')
 sol.hidden=!open
 if(!open){sol.innerHTML='';return}
 const correct=pick===q.ans,checked=!!pick&&obj
 const result=checked?(correct?'答对了':'再看一次'):(card?'背诵提纲':'参考答案')
 const actions=card?'<button class="yes" data-grade="1">已掌握</button><button class="no" data-grade="0">再背一次</button>':
 `<label>自评 <select aria-label="自评得分"><option value="">选分</option>${Array.from({length:q.pt+1},(_,i)=>`<option ${reviewed&&s.score===i?'selected':''} value="${i}">${i} 分</option>`).join('')}</select></label><button class="yes" data-grade="${q.pt}">全部答对</button><button class="no" data-grade="0">没答出</button>`
 sol.innerHTML=`<div class="row"><b>${card?'第四章':unitName(q.unit)}　/　${result}</b>${obj&&checked&&!correct?'<span>你的答案　'+(q.type==='判断'?q.options[letters.indexOf(pick)]:pick)+'</span>':''}</div>
 <strong>${obj?'参考答案　':''}${esc(answer(q))}</strong>
 ${!checked&&obj?'<div class="unscored">本次仅看解析，没有新增得分。</div>':''}
 <ol>${q.steps.slice(0,n).map(v=>'<li>'+esc(v)+'</li>').join('')}</ol>
 ${n<q.steps.length?`<button class="step" data-act="more">下一点　${n}/${q.steps.length}</button> <button class="step" data-act="all">全部展开</button>`:''}
 ${!obj?'<div class="marks grading">'+actions+'</div>':''}
 ${react(checked?(correct?3:4):reviewed?(s.mark==='good'?3:4):5)}`
}
function panel(){
 const miss=active.length-done(active)
 const clearId=/^(?:y25|y23|y21|y20b?|u[0-7]|balance|focus)$/.test(route)?'mayuan:'+route:''
 if(clearId&&active.length){
  if(miss===0&&prevMiss>0)window.showMissionClear?.(clearId)
  prevMiss=miss
  const rp=$('[data-clear-replay]')
  if(rp)rp.hidden=miss>0
 }
 StudySession.sheet(active,route==='quick'?quick.visible(state):state,units,{score:active.every(q=>q.p)&&!['wrong','todo','stars','find'].includes(route)})
}
const jump=StudySession.jump
function render(){
 const [r,param]=location.hash.slice(1).split('/')
 route=r
 if(r==='archive'&&window.PaperArchive){
  view='papers';active=[];document.body.classList.add('studying')
  PaperArchive.render(app,param,null,{face,say,reactionText,bounce});return
 }
 reveals=new Map()
 retry=new Set()
 const set=collection(r,param)
 document.body.classList.toggle('studying',!!set)
 if(!set){active=[];home();scrollTo(0,0);return}
 const [list,title,note]=set
 active=list
 prevMiss=active.length-done(active)
 const hasClear=/^(?:y25|y23|y21|y20b?|u[0-7]|balance|focus)$/.test(route)
 if(r==='wrong'||r==='quick')retry=new Set(list.filter(q=>r==='wrong'||quick.hidden(q)).map(q=>q.id))
 app.innerHTML=`<section class="strip"><div><div class="kicker">马原　/　${active.length} ${r==='focus'?'张':'题'}</div><h2>${esc(title)}</h2></div><div class="row">${r==='quick'?'<button class="soft" data-quick>换一组</button>':''}${hasClear?`<button type="button" class="hsr-preview-btn" data-clear-replay ${prevMiss?'hidden':''}>✦ 重温通关幕</button>`:''}${window.PaperArchive&&papers.some(p=>p.id===r)?'<a class="soft" href="#archive/'+r+'">查看原卷</a>':''}<a class="back" href="#">← 马原首页</a></div><div class="tiny">${esc(note)}</div></section>
 ${active.length?`<div class="layout"><aside class="console"></aside><div id="list">${list.map(article).join('')}<div class="row"><a class="back" href="#">返回马原首页</a><button class="primary" data-report>查漏报告 ↑</button></div></div></div>`:'<div class="empty">'+(r==='find'?'没找到匹配项，换个短词试试。':r==='todo'?'真题都已自评。':'这里暂时没有题目。')+'<br><a href="#">返回马原首页 →</a></div>'}`
 if(active.length){active.forEach(q=>{StudySession.maskDraft(document.getElementById(q.id),q,entry(q),retry.has(q.id));paint(q)});panel();say(r==='focus'?5:r==='wrong'?6:2)}
 scrollTo(0,0)
 if(param&&r!=='find'&&active.some(q=>q.id===param))requestAnimationFrame(()=>jump(param))
}
function changed(q){
 book.save(q.id);paint(q);panel()
}
function grade(q,score){
 const s=state[q.id]??={}
 s.mark=score===(q.pt||1)?'good':'bad'
 s.score=q.pt?score:0
 if(route==='quick')quick.update(q.id,true)
 retry.delete(q.id)
 say(s.mark==='good'?3:4)
}
app.addEventListener('input',e=>{
 if(!e.target.matches('article.q textarea'))return
 const q=byId.get(e.target.closest('article').id),s=state[q.id]??={}
 s.draft=e.target.value
 if(route==='quick'&&(retry.has(q.id)||quick.graded(q))){retry.delete(q.id);quick.update(q.id,false);panel()}
 StudySession.markDraft(q,s.draft)
 book.save(q.id)
 const marks=e.target.closest('article').querySelector('.marks')
 if(!marks.querySelector('.reset')&&s.draft&&!reveals.has(q.id))paint(q)
})
app.addEventListener('change',e=>{
 if(!e.target.matches('.grading select')||!e.target.value)return
 const q=byId.get(e.target.closest('article').id)
 grade(q,Number(e.target.value));changed(q)
})
app.addEventListener('click',e=>{
 const b=e.target.closest('button')
 if(!b)return
 const d=b.dataset
 if('quick'in d){quick.start(state);return}
 if('clearPreview'in d){
  const keys=['mayuan:u2','mayuan:focus','mayuan:y25','mayuan:u7','mayuan:y21','mayuan:u3']
  window.showMissionClear?.({id:keys[previewIdx++%keys.length],force:true})
  return
 }
 if('clearReplay'in d){
  window.showMissionClear?.({id:'mayuan:'+route,force:true})
  return
 }
 if(d.tab){view=d.tab;shelves();return}
 if(d.jump){jump(d.jump);return}
 if('next'in d){StudySession.next();return}
 const el=b.closest('article')
 if(!el||!(d.pick||d.act||'grade'in d))return
 const q=byId.get(el.id),s=state[q.id]??={}
 if(d.act==='star'){
  s.star=!s.star;b.setAttribute('aria-pressed',String(s.star));b.textContent=s.star?'★':'☆';book.save(q.id,false);return
 }
 if(d.pick){
  const p=selected(q),k=d.pick
  if(p===k&&q.type!=='多选')return
  s.pick=q.type==='多选'?(p.includes(k)?p.replace(k,''):[...p,k].sort().join('')):k
  retry.delete(q.id)
  if(route==='quick')quick.update(q.id,false)
  if(s.mark==='good'){delete s.mark;delete s.score}
  reveals.delete(q.id)
 }else if(d.act==='reset'){
  if(s.draft&&!confirm('清空这一题的草稿和得分？收藏会保留。'))return
  state[q.id]={star:s.star}
  el.querySelector('.old-draft')?.remove()
  if(route==='quick')quick.update(q.id,false)
  if(el.querySelector('textarea'))el.querySelector('textarea').value=''
  reveals.delete(q.id);retry.delete(q.id)
 }else if(d.act==='show'||d.act==='peek'){
  if(reveals.has(q.id))reveals.delete(q.id)
  else{
   const pick=selected(q)
   if(pick&&q.options.length)grade(q,pick===q.ans?q.pt:0)
   reveals.set(q.id,q.options.length?q.steps.length:1)
  }
 }else if(d.act==='more'||d.act==='all'){
  reveals.set(q.id,d.act==='all'?q.steps.length:reveals.get(q.id)+1);paint(q);return
 }else if('grade'in d)grade(q,Number(d.grade))
 else return
 changed(q)
 if(reveals.has(q.id))bounce(el.querySelector('.reaction img'))
})
book.onSync(ids=>{
 if(!active.length){if($('#shelf')&&view!=='search')home();return}
 for(const q of active)if(ids.includes(q.id)){
  const t=document.getElementById(q.id).querySelector('textarea')
  if(t&&t!==document.activeElement)t.value=entry(q).draft||''
  reveals.delete(q.id)
  paint(q)
 }
 panel()
})
window.addEventListener('hashchange',render)
dress()
render()
})()
