// Shared by both paper-based courses. The answer keys on disk predate this UI.
window.StudySession=(()=>{
 'use strict'
 const $=s=>document.querySelector(s)
 const record=x=>x&&typeof x==='object'&&!Array.isArray(x)
 const esc=v=>String(v).replaceAll('&','&amp;').replaceAll('<','&lt;').replaceAll('>','&gt;').replaceAll('"','&quot;')
 function open(key,nested=false){
  const warn=()=>{$('#warn').hidden=false}
  const read=()=>{
   const raw=JSON.parse(localStorage.getItem(key)||'{}')
   if(!record(raw)||(nested&&raw.state!==undefined&&!record(raw.state)))throw Error('无法读取本地进度')
   return raw
  }
  let data={}
  try{data=read()}catch{warn()}
  const state=nested?(data.state??={}):data
  for(const id in state)if(!record(state[id]))delete state[id]
  let last=''
  try{last=(nested?data.last:localStorage.getItem(key+'_last'))||''}catch{warn()}
  const subscribers=new Set()
  function save(id,remember=true){
   if(remember)last=id
   try{
    // A stale tab must never replace all other questions with its own snapshot.
    const latest=read(),rows=nested?(latest.state??={}):latest
    if(state[id])rows[id]=state[id]
    else delete rows[id]
    if(nested&&remember)latest.last=last
    localStorage.setItem(key,JSON.stringify(latest))
    if(!nested&&remember)localStorage.setItem(key+'_last',last)
   }catch{warn()}
   window.dispatchEvent(new Event('study:progress'))
  }
  function sync(){
   try{
    const latest=read(),rows=nested?latest.state||{}:latest
    last=(nested?latest.last:localStorage.getItem(key+'_last'))||''
    const changes=[]
    for(const id of new Set([...Object.keys(state),...Object.keys(rows)])){
     if(JSON.stringify(state[id])===JSON.stringify(rows[id]))continue
     if(record(rows[id]))state[id]=rows[id];else delete state[id]
     changes.push(id)
    }
    if(changes.length)subscribers.forEach(cb=>cb(changes))
   }catch{warn()}
  }
  addEventListener('storage',e=>{if(!e.key||e.key===key||e.key===key+'_last')sync()})
  addEventListener('pageshow',e=>{if(e.persisted)sync()})
  return {state,save,get last(){return last},onSync:cb=>subscribers.add(cb)}
 }

 // Keep the current number visible without moving the page or resetting the answer sheet.
 let config,current='',pending=false
 const compact=matchMedia('(max-width:840px)')
 function follow(id,center=false){
  const b=config?.buttons.get(id)
  if(!b||!center&&current===id&&b.hasAttribute('aria-current'))return
  const a=b.parentElement,r=b.getBoundingClientRect(),v=a.getBoundingClientRect()
  const left=a.scrollLeft+(r.left+r.width/2-(v.left+v.right)/2)
  const top=a.scrollTop+(r.top+r.height/2-(v.top+v.bottom)/2)
  config.buttons.get(current)?.removeAttribute('aria-current')
  current=id
  b.setAttribute('aria-current','step')
  if(center||r.left<v.left||r.right>v.right)a.scrollLeft=left
  if(center||r.top<v.top||r.bottom>v.bottom)a.scrollTop=top
 }
 function jump(id){
  const target=document.getElementById(id)
  if(!target||!target.matches('#list article'))return
  target.dispatchEvent(new Event('study:jump',{bubbles:true}))
  target.scrollIntoView({block:'start',behavior:'instant'})
  target.tabIndex=-1
  target.focus({preventScroll:true})
  follow(id,true)
  // Resolve an offscreen card's estimated height without fighting a new gesture.
  if(!target.parentElement.classList.contains('long-paper'))return
  const top=target.getBoundingClientRect().top
  let frames=3
  const start=interaction
  requestAnimationFrame(function align(){
   if(start!==interaction||target!==document.activeElement||!target.isConnected)return
   const delta=target.getBoundingClientRect().top-top
   if(Math.abs(delta)>1)scrollBy({top:delta,behavior:'instant'})
   if(--frames)requestAnimationFrame(align)
  })
 }
 let interaction=0
 for(const type of ['pointerdown','wheel','touchmove','keydown'])addEventListener(type,()=>interaction++,{passive:true})
 function track(){
  if(pending||!config?.panel.isConnected)return
  pending=true
  requestAnimationFrame(()=>{
   pending=false
   if(!config?.panel.isConnected)return
   const y=compact.matches?Math.max(config.panel.getBoundingClientRect().bottom+32,innerHeight*.29):innerHeight*.28
   let lo=0,hi=config.rows.length-1
   while(lo<hi){
    const mid=(lo+hi)>>1
    if(document.getElementById(config.rows[mid].id).getBoundingClientRect().bottom<y)lo=mid+1
    else hi=mid
   }
   const item=config.rows[lo]
   if(item)follow(item.id)
  })
 }
 addEventListener('scroll',track,{passive:true})
 addEventListener('resize',track)
 function setText(el,text){if(el.textContent!==text)el.textContent=text}
 function numberStatus(b,status){
  if(b.className===status&&b.title)return
  const title=status==='good'?'已掌握':status==='bad'?'待复习':status==='started'?'已作答未评':'未作答'
  b.className=status
  b.title=title
  b.setAttribute('aria-label','第 '+b.textContent+' 题，'+title)
 }
 function sheet(rows,state,units,{score=false}={}){
  const panel=$('.console')
  if(!panel)return
  // Keep the same controls and their focus/scroll positions throughout an attempt.
  if(config?.panel!==panel||config.rows!==rows){
   $('#list')?.classList.toggle('long-paper',rows.length>24)
   panel.innerHTML='<div class="progress-head"><h3 aria-live="polite"></h3><button class="report-link" data-report>查漏报告</button></div>'+
    '<div class="tiny"></div><span class="bar"><i></i></span>'+
    '<div class="numbers">'+rows.map((q,i)=>'<button data-jump="'+q.id+'">'+(i+1)+'</button>').join('')+'</div>'+
    '<div class="legend tiny">绿色已掌握，橙色待复习。<br>蓝点表示已作答，仍需核对。</div><button class="goto" data-next></button>'
   const buttons=new Map(Array.from(panel.querySelectorAll('[data-jump]'),b=>[b.dataset.jump,b]))
   current=''
   config={panel,buttons,rows,units,score,max:rows.reduce((s,q)=>s+q.pt,0),
     count:panel.querySelector('h3'),summary:panel.querySelector('.tiny'),bar:panel.querySelector('.bar i'),next:panel.querySelector('[data-next]')}
  }
  const c=config
  c.state=state
  let miss=0,bad=0,points=0
  for(const q of rows){
   const a=state[q.id],m=a?.mark
   if(m==='good')points+=q.pt
   else if(m==='bad'){bad++;points+=a.score||0}
   else miss++
   numberStatus(c.buttons.get(q.id),m==='good'||m==='bad'?m:a?.pick||a?.draft?.trim()?'started':'')
  }
  const n=rows.length-miss
  setText(c.count,'已评 '+n+'/'+rows.length+'　漏 '+miss)
  setText(c.summary,(score?'得分 '+points+' / '+c.max+'　':'')+'待复习 '+bad)
  if(n!==c.n){c.bar.style.width=100*n/rows.length+'%';c.n=n}
  c.points=points
  const disabled=!miss&&!bad
  if(c.next.disabled!==disabled)c.next.disabled=disabled
  setText(c.next,miss?'定位未做 ↓':bad?'定位待复习 ↓':'全部掌握 ✓')
  track()
 }
 function next(){
  const {rows,state}=config
  const start=rows.findIndex(q=>q.id===current)
  const from=rows.slice(start+1).concat(rows.slice(0,start+1))
  const first=rows.find(q=>!state[q.id]?.mark)
  const target=first||from.find(q=>state[q.id]?.mark==='bad')
  if(target)jump(target.id);else report()
 }
 function report(){
  if(!config)return
  const {rows,state,units,score,points,max}=config
  const sets=[[],[],[],[]],topics=new Map()
  rows.forEach((q,i)=>{
   const v=state[q.id]||{}
   const slot=v.mark==='good'?3:v.mark==='bad'?2:v.draft?.trim()||v.pick?0:1
   sets[slot].push(i)
   if(slot===2){
    const name=units[q.unit]
    topics.set(name,(topics.get(name)||0)+1)
   }
  })
  const dlg=document.createElement('dialog')
  dlg.className='paper-report'
  dlg.setAttribute('aria-label','查漏报告')
  const left=sets[0].length+sets[1].length
  const stamp=left?'还有 '+left+' 题没核对':sets[2].length?'已全部核对，复习 '+sets[2].length+' 题':'全部掌握'
  dlg.innerHTML='<div class="report-top"><strong>查漏报告</strong><button aria-label="关闭" data-dismiss>×</button></div>'+
   '<h2>'+stamp+'</h2><p>'+(score?'已得 '+points+' / '+max+' 分　·　':'')+'已掌握 '+sets[3].length+' / '+rows.length+'</p>'+
   '<div class="report-meter">'+[3,2,0,1].map(i=>'<i class="s'+i+'" style="width:'+100*sets[i].length/rows.length+'%"></i>').join('')+'</div>'+
   sets.slice(0,3).map((group,j)=>group.length?'<section><b>'+['已写未评','还没作答','待复习'][j]+'　'+group.length+'</b><div class="report-items">'+group.map(i=>'<button data-to="'+i+'" class="s'+j+'">'+(i+1)+'</button>').join('')+'</div></section>':'').join('')+
   (topics.size?'<section><b>错题集中在</b><p>'+[...topics].sort((a,b)=>b[1]-a[1]).map(([name,n])=>esc(name)+' '+n+' 题').join('　·　')+'</p></section>':'')+
   '<p class="report-tip">点序号返回当前列表中对应的题。已选答案和草稿需核对或自评才计分。</p>'
  document.body.append(dlg)
  dlg.addEventListener('close',()=>dlg.remove(),{once:true})
  dlg.onclick=e=>{
   if(e.target===dlg||e.target.closest('[data-dismiss]'))dlg.close()
   const btn=e.target.closest('[data-to]')
   if(btn){dlg.close();jump(rows[+btn.dataset.to].id)}
  }
  dlg.showModal()
 }
 const copyIcon='<button type="button" data-link aria-label="复制原题链接" title="复制原题链接"><svg viewBox="0 0 24 24" width="19" height="19" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" aria-hidden="true"><path d="M10 14a5 5 0 0 0 7 0l4-4a5 5 0 0 0-7-7l-2 2M14 10a5 5 0 0 0-7 0l-4 4a5 5 0 0 0 7 7l2-2"/></svg></button>'
 document.addEventListener('click',async e=>{
  const b=e.target.closest('button')
  if(!b)return
  if(b.hasAttribute('data-report'))report()
  if(!b.hasAttribute('data-link'))return
  const id=b.closest('article').id,q=config.rows.find(q=>q.id===id)
  const url=new URL(location.href)
  url.search=''
  url.hash=(typeof q.p==='number'?'paper'+q.p:q.p?.id||'focus')+'/'+q.id
  try{
   await navigator.clipboard.writeText(url.href)
   b.textContent='已复制'
   setTimeout(()=>{b.innerHTML=icon},1500)
  }catch{prompt('复制原题链接',url.href)}
 })
 const icon=copyIcon.slice(copyIcon.indexOf('<svg'),copyIcon.indexOf('</button>'))
 function search(rows,keyword,fields){
  const clean=s=>s.normalize('NFKC').toLowerCase().replace(/[，。·、\\$\s{}]/g,'')
  const terms=keyword.trim().split(/\s+/).map(clean).filter(Boolean)
  if(!terms.length)return []
  return rows.filter(q=>{
   const txt=clean([...fields(q),q.body,...q.options,q.ans,...q.steps].join(' '))
   return terms.every(t=>txt.includes(t))
  })
 }
 function bindBuddy(refresh,picker){
  function sync(){
   if(picker.open)picker.close()
   refresh()
  }
  let mode=''
  new MutationObserver(()=>{
   const next=document.body.classList.contains('frog')?'frog':document.body.classList.contains('plain')?'plain':'star'
   if(mode!==next){mode=next;sync()}
  }).observe(document.body,{attributeFilter:['class']})
  addEventListener('pageshow',e=>{if(e.persisted)sync()})
  addEventListener('storage',e=>{if(!e.key||['sr_frog_buddy_v1','sr_study_buddy_v1'].includes(e.key))sync()})
  addEventListener('study:room',sync)
  addEventListener('study:cast',sync)
 }
 addEventListener('hashchange',()=>{config=null;current='';document.querySelector('.paper-report[open]')?.close()})
 addEventListener('keydown',e=>{
  if(e.key!=='/'||e.ctrlKey||e.altKey||e.metaKey||e.isComposing||e.target.closest('textarea,input,select,[contenteditable]')||$('dialog[open]'))return
  const button=$('[data-tab=search]')
  if(button){e.preventDefault();button.click();$('.lookup input')?.scrollIntoView({block:'center'})}
 })
 // Keep the exact five IDs in the URL. A reload restores the same round in this tab.
 function quick(course,pool){
  const key='sr_quick_'+course
  let checked=new Set(),batch='',rows=[],pending=new Set()
  const draw=group=>group.map(q=>[q,Math.random()]).sort((a,b)=>a[1]-b[1]).map(pair=>pair[0])
  function start(state){
   const source=typeof pool==='function'?pool():pool
   const fresh=source.filter(q=>!state[q.id]?.mark),wrong=source.filter(q=>state[q.id]?.mark==='bad')
   const done=source.filter(q=>state[q.id]?.mark==='good')
   const avoid=new Set(rows.map(q=>q.id))
   const order=group=>draw(group).sort((a,b)=>Number(avoid.has(a.id))-Number(avoid.has(b.id)))
   const picks=order(wrong).slice(0,2).concat(order(fresh))
   const five=picks.concat(order(wrong).filter(q=>!picks.includes(q)),order(done)).slice(0,5)
   const token=five.map(q=>q.id).join(',')+'~'+Date.now().toString(36)
   location.hash='quick/'+token
  }
  function load(param){
   const source=typeof pool==='function'?pool():pool
   const [part,token]=(param||'').split('~')
   const ids=part.split(',')
   if(!token||ids.length!==5||new Set(ids).size!==5)return null
   const set=ids.map(id=>source.find(q=>q.id===id))
   if(!set.every(Boolean))return null
   batch=param;rows=set
   checked=new Set();pending=new Set()
   try{
    const old=JSON.parse(sessionStorage.getItem(key))
    if(old?.batch===batch){checked=new Set(old.checked);pending=new Set(old.pending)}
   }catch{}
   return rows
  }
  const hidden=q=>!checked.has(q.id)&&!pending.has(q.id)
  function update(id,graded){
   if(!rows.some(q=>q.id===id))return
   const done=checked.size
   if(graded){checked.add(id);pending.delete(id)}
   else {checked.delete(id);pending.add(id)}
   try{sessionStorage.setItem(key,JSON.stringify({batch,checked:[...checked],pending:[...pending]}))}catch{}
   if(done<5&&checked.size===5)window.showMissionClear?.({id:course+':quick',repeat:true,sub:(course==='prob'?'概率论':'马原')+' · 五题快练'})
  }
  const visible=state=>Object.fromEntries(rows.map(q=>[q.id,checked.has(q.id)?state[q.id]:pending.has(q.id)?{pick:state[q.id]?.pick,draft:state[q.id]?.draft}:{}]))
  return {start,load,hidden,update,visible,graded:q=>checked.has(q.id)}
 }
 function maskDraft(el,q,s,mask){
  const t=el.querySelector('textarea')
  if(!t)return
  if(!mask||!s.draft){t.value=s.draft||'';return}
  t.value=''
  const old=document.createElement('details'),title=document.createElement('summary'),note=document.createElement('p')
  old.className='old-draft'
  title.textContent='查看上次草稿'
  note.textContent=s.draft
  old.append(title,note);t.before(old)
  t.placeholder='先独立重做。输入新草稿会替换本机旧稿。'
 }
 function markDraft(q,value){
  const n=config?.buttons.get(q.id)
  if(n&&!n.matches('.bad,.good'))numberStatus(n,value.trim()?'started':'')
 }
 // Optional art and dialogue can arrive after the question bank.
 function companions(getCast,picker,course){
  const backup=[['自习室','','做完记得检查漏题。','答对了。','看看这道题的解析。','先想一想，再对照解析。','回顾一下要点。']]
  const frog=()=>document.body.classList.contains('frog')
  const cast=()=>(frog()?window.frogCast:getCast())||backup
  function read(){
   try{
    for(const key of frog()?['sr_frog_buddy_v1']:['sr_study_buddy_v1','sr_prob_buddy_v1']){
     const v=localStorage.getItem(key)
     if(v!=null&&/^\d+$/.test(v)&&cast()[+v])return +v
    }
    if(!frog()){
     const old=JSON.parse(localStorage.getItem('sr_mayuan_tju_v1'))?.person
     if(Number.isInteger(old)&&cast()[old])return old
    }
   }catch{}
   return 0
  }
  let index=read(),tip=0
  const indexNow=()=>cast()[index]?index:0
  const face=(i=indexNow())=>{
   if(cast()===backup)return ''
   const src=frog()?'milk/'+String(i).padStart(2,'0')+'.webp':'study-stickers/'+(i+1)+'.svg?v=3'
   return '<img src="'+src+'" alt="'+esc(cast()[i][0])+'">'
  }
  const talk=window.StudyTalk
  let lastReaction
  function reactionText(i){
   const who=cast()[indexNow()]
   return lastReaction?.person===who&&lastReaction.code===i?lastReaction.text:who[i]
  }
  function say(i,message){
   const who=cast()[indexNow()]
   if(i===2){
    talk?.mount(who[0])
    lastReaction=null
   }
   const text=message??(i===2?talk?.greeting(who[0]):talk?.response(who,i))??who[i]
   if(i===3||i===4)lastReaction={person:who,code:i,text}
   if($('.speech strong'))$('.speech strong').textContent=who[0]
   if($('.speech span'))$('.speech span').textContent=text
   if($('#line'))$('#line').textContent=text
  }
  function dress(){
   const c=cast(),person=c[indexNow()]
   document.body.classList.toggle('no-cast',c===backup)
   const room=$('.room')
   if(room&&!$('.room .talk')){
    room.querySelector('details').insertAdjacentHTML('beforebegin','<button class="talk" data-speak aria-label="点击换一句台词"></button><div class="speech" aria-live="polite"><strong></strong><span></span></div><button class="switch" data-cast>换搭子</button>')
   }
   document.querySelectorAll('.mine,.room .talk').forEach(el=>el.innerHTML=face())
   document.querySelectorAll('[data-role]').forEach(el=>el.textContent=person[0]+'　/　'+person[1])
   document.querySelectorAll('[data-react]').forEach(el=>el.textContent=person[+el.dataset.react])
   if($('.pick'))$('.pick').textContent=(frog()?'挑选奶蛙　':'挑选搭子　')+c.length+' 款 ↗'
   if($('.room .switch'))$('.room .switch').textContent=frog()?'换奶蛙':'换搭子'
   say(2)
  }
  function bounce(el){
   if(!el?.animate||matchMedia('(prefers-reduced-motion: reduce)').matches)return
   el.getAnimations().forEach(a=>a.cancel())
   el.animate([{transform:'scale(1)'},{transform:'translateY(4px) scale(1.12,.84)'},{transform:'translateY(-9px) scale(.93,1.11) rotate(-5deg)'},{transform:'translateY(1px) scale(1.04,.97)'},{transform:'scale(1)'}],{duration:530,easing:'ease-out'})
   if(course==='prob')window.studySparkle?.(el)
  }
  function choose(){
   const c=cast()
   if(c===backup)return
   $('#pickhead').textContent=frog()?'选择奶蛙搭子':'选择刷题搭子'
   picker.querySelector('p').textContent=(frog()?'奶蛙家族':'刷题搭子')+'共 '+c.length+' 位。选择在三科间同步，两套主题分别保存。'
   $('#lineup').innerHTML=c.map(([name,job],i)=>'<button data-person="'+i+'" aria-pressed="'+(i===indexNow())+'">'+face(i)+'<b>'+esc(name)+'</b><small>'+esc(job)+'</small></button>').join('')
   picker.showModal()
   $('#lineup [aria-pressed=true]')?.scrollIntoView({block:'nearest'})
  }
  document.addEventListener('click',e=>{
   if(e.target===picker){picker.close();return}
   const b=e.target.closest('button')
   if(!b)return
   if(b.hasAttribute('data-cast'))choose()
   if(b.hasAttribute('data-speak')){
    const c=cast()[indexNow()],inReact=b.closest('article,.reaction')
    const prev=inReact?b.nextElementSibling.textContent:$('.speech span')?.textContent||$('#line')?.textContent
    let message=talk?.chat(c[0],course,[c[2],c[5],c[6]])||c[[6,5,2][tip++%3]]
    if(message===prev&&talk)message=talk.chat(c[0],course,[c[2],c[5],c[6]])
    if(inReact)b.nextElementSibling.textContent=message
    else say(5,message)
    bounce(b.querySelector('img'))
   }
   if(b.dataset.person===undefined||!picker.contains(b))return
   const v=Number(b.dataset.person)
   if(!cast()[v])return
   const changed=v!==index
   index=v;tip=0
   try{localStorage.setItem(frog()?'sr_frog_buddy_v1':'sr_study_buddy_v1',String(v))}catch{}
   if(changed)window.dispatchEvent(new Event('study:buddy'))
   picker.close();dress()
   bounce($('.hero-face img')||$('.talk img'))
  })
  bindBuddy(()=>{index=read();dress()},picker)
  return {dress,say,face,reactionText,bounce,acknowledge:bounce,isFrog:frog,activeCast:cast,activeIdx:indexNow}
 }
 return {open,companions,search,jump,report,next,sheet,copyIcon,quick,maskDraft,markDraft}
})()