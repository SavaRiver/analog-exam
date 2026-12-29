/* Common reading, self-assessment, search and review tools. No user data leaves the browser. */
(()=>{
'use strict'
const {bank,sections}=window.studyIndex
const page=document.body.dataset.page
const here=location.pathname.split('/').pop()||'index.html'
const local=bank.filter(q=>q.file===here)
const $=(selector,root=document)=>root.querySelector(selector)
const $$=(selector,root=document)=>Array.from(root.querySelectorAll(selector))
const make=(tag,cl,html='')=>{
 const n=document.createElement(tag)
 n.className=cl
 n.innerHTML=html
 return n
}
const icon=(d)=>`<svg viewBox="0 0 24 24" aria-hidden="true"><path d="${d}"/></svg>`
const star=icon('M12 2 15 8.4 22 9.5 17 14.6 18.2 22 12 18.5 5.8 22 7 14.6 2 9.5 9 8.4Z')
const share=icon('M10 14a5 5 0 0 0 7 0l4-4a5 5 0 0 0-7-7l-2 2M14 10a5 5 0 0 0-7 0l-4 4a5 5 0 0 0 7 7l2-2')
const menu=icon('M4 6h1m4 0h11M4 12h1m4 0h11M4 18h1m4 0h11')
const xIcon=icon('M6 6l12 12M6 18 18 6')
const viewKey='sr_me_progress_v2',studyKey='sr_desk_v1',lastKey='sr_desk_last_v1',paperKey='sr_final_2026_a_v1'
const native={'amplifiers.html':'sr_topic_amplifiers_v1','oscillators.html':'sr_topic_oscillators_v1','final-2026.html':paperKey,'topology.html':'sr_board_topo_v1','oscillation.html':'sr_board_osc_v1'}
const supported=[viewKey,studyKey,lastKey,...Object.values(native)]
const memory={}
const message=make('div','desk-toast')
message.setAttribute('role','status')
document.body.append(message)
let timer
function toast(t){
 message.textContent=t;message.classList.add('visible')
 clearTimeout(timer);timer=setTimeout(()=>message.classList.remove('visible'),2400)
}
const isObject=a=>a!==null&&typeof a==='object'&&!Array.isArray(a)
function read(key){
 try{
  const value=JSON.parse(localStorage.getItem(key))
  if(isObject(value))return value
 }catch{}
 return memory[key]||{}
}
function write(key,data){
 memory[key]=data
 try{localStorage.setItem(key,JSON.stringify(data));return true}
 catch{toast('本机存储不可用，当前更改仅保留在本页');return false}
}
let snapshot
function sync(){
 snapshot=Object.fromEntries(supported.map(key=>[key,read(key)]))
}
sync()
const info=q=>snapshot[studyKey][q.id]||{}
const link=q=>q.file+'#'+q.anchor
const auto=q=>q.type==='互动'||q.type==='期末A卷'
const label=q=>q.m?(q.type==='真题'?'#'+q.id+' · ':q.type==='教材'?'':q.id+' · ')+q.label:q.label
const checks=q=>q.check?.split('|')||[]
const checked=q=>checks(q).filter((_,i)=>info(q).bits & (1<<i)).length
function result(q){
 const row=snapshot[native[q.file]]?.[q.i]
 const ans=q.type==='互动'?row:q.type==='期末A卷'?row?.ok:undefined
 return auto(q)?(ans===true?'done':ans===false?'review':''):info(q).mark
}
function seen(q){
 if(q.m)return Array.isArray(snapshot[viewKey]['M'+q.m])&&snapshot[viewKey]['M'+q.m].some(x=>String(x)===q.id)
 if(auto(q))return !!result(q)
 return !!snapshot[native[q.file]]['q'+q.i]
}
function partial(q){
 return !!q.check&&checked(q)>0&&checked(q)<checks(q).length
}
function saveEntry(q,patch){
 const entries=read(studyKey)
 const entry={...entries[q.id],...patch}
 if(!entry.bits&&!entry.mark&&!entry.star&&!entry.note)delete entries[q.id]
 else entries[q.id]=entry
 write(studyKey,entries)
 snapshot[studyKey]=entries
}
function remember(q){
 if(!q||snapshot[lastKey].id===q.id)return
 snapshot[lastKey]={id:q.id}
 write(lastKey,snapshot[lastKey])
}
const main=bank.filter(q=>q.m)
let prevStationDone=page==='station'?local.filter(seen).length:0
let bulkOpening=false
function refresh(){
 if(page==='home'){
  const done=main.filter(seen).length
  $('#totalDone').textContent=done
  $('#totalBar').style.width=100*done/main.length+'%'
  for(const z of $$('.zone')){
   const rows=main.filter(q=>'M'+q.m===z.dataset.mid)
   const count=rows.filter(seen).length
   $('[data-done]',z).textContent=count
   $('[data-bar]',z).style.width=100*count/rows.length+'%'
  }
  $('#n-review').textContent=bank.filter(q=>result(q)==='review').length
  $('#n-star').textContent=bank.filter(q=>info(q).star).length
  $('#n-partial').textContent=bank.filter(partial).length
  $('#unseen').textContent='未看 '+(main.length-done)
  const last=bank.find(q=>q.id===snapshot[lastKey].id)
  const next=last||main.find(q=>!seen(q))||main[0]
  const resume=$('#resume')
  resume.href=link(next)
  resume.textContent=last?'继续 '+(next.m?(next.type==='真题'?'#':'')+next.id:next.label.replace('2026–27 ',''))+' →':done?'接着练习 →':'开始刷题 →'
  resume.title=next.title
  const paper=bank.filter(q=>q.type==='期末A卷'&&seen(q)).length
  $('#paper-note').textContent=paper?'已核对 '+paper+' / 20 · 继续练习':'20 题 · 在线作答与 PDF'
 }
 if(page==='station'){
  const count=local.filter(seen).length
  $('#zdone').textContent=count
  $('#zbar').style.width=100*count/local.length+'%'
  if(!bulkOpening&&local.length&&count===local.length&&prevStationDone<local.length){
   window.showMissionClear?.('analog:M'+local[0].m)
  }
  prevStationDone=count
  const replay=$('[data-clear-station]')
  if(replay)replay.hidden=count<local.length
  for(const q of local){
   const card=document.getElementById(q.anchor)
   card.classList.toggle('done',seen(q))
   const i=local.indexOf(q)
   const shortcut=$$('[data-jump]')[i]
   if(shortcut){
    shortcut.dataset.mark=result(q)||(seen(q)?'seen':'')
    shortcut.title=q.title
    shortcut.setAttribute('aria-label',label(q)+' '+q.title+' '+statusText(q))
   }
  }
 }
 for(const bar of $$('.desk-tools'))paint(bar,bank.find(q=>q.id===bar.dataset.id))
}
const statusText=q=>result(q)==='review'?'待订正':result(q)==='done'?'已掌握':seen(q)?'看过':''

function paint(bar,q){
 const record=info(q)
 for(const b of $$('[data-flag]',bar)){
  const flag=b.dataset.flag
  const on=flag==='star'?!!record.star:result(q)===flag
  b.setAttribute('aria-pressed',on)
  if(flag==='star')b.title=on?'移出收藏':'加入收藏'
  if(flag==='review')b.textContent=on?'待订正':'记错题'
  if(flag==='done')b.textContent=on?'已掌握':'掌握了'
 }
 const n=checks(q).length
 const details=$('details',bar)
 $('summary',details).textContent=(n?'核对 '+checked(q)+'/'+n+' · ':'')+(record.note?'有笔记':'笔记')
 details.classList.toggle('incomplete',partial(q))
 $$('input',bar).forEach((c,i)=>{c.checked=!!(record.bits&(1<<i))})
 const field=$('textarea',bar)
 if(document.activeElement!==field)field.value=record.note||''
}
function install(container,q,where='prepend'){
 if(!q)return
 const bar=make('div','desk-tools',`<div class="desk-flags">
 <button type="button" data-flag="star" aria-label="收藏">${star}</button>
 ${auto(q)?'':'<button type="button" data-flag="review">记错题</button><button type="button" data-flag="done">掌握了</button>'}
 <button type="button" class="copy-link" title="复制题目链接" aria-label="复制题目链接">${share}</button>
 </div>
 <details class="desk-memo"><summary></summary><div class="memo-area">
 ${q.check?'<strong>逐项核对</strong><div class="desk-checks">'+checks(q).map(t=>'<label><input type="checkbox">'+t+'</label>').join('')+'</div>':''}
 <label>我的笔记 <small>仅存在本机</small><textarea rows="2" maxlength="1600" placeholder="记下容易漏的条件或算错的步骤"></textarea></label>
 </div></details>`)
 bar.dataset.id=q.id
 for(const b of $$('[data-flag]',bar)){
  b.onclick=()=>{
   const flag=b.dataset.flag
   remember(q)
   saveEntry(q,flag==='star'?{star:!info(q).star}:{mark:result(q)===flag?'':flag})
   refresh()
  }
 }
 $('.copy-link',bar).onclick=async()=>{
  const url=new URL(link(q),location.href).href
  try{await navigator.clipboard.writeText(url);toast('题目链接已复制')}
  catch{prompt('复制这道题的链接',url)}
 }
 bar.addEventListener('input',ev=>{
  remember(q)
  if(ev.target.matches('textarea'))saveEntry(q,{note:ev.target.value})
  else saveEntry(q,{bits:$$('input',bar).reduce((sum,c,i)=>sum+(c.checked?1<<i:0),0)})
  paint(bar,q)
 })
 container[where](bar)

 paint(bar,q)
}
function modal(title,cls,html){
 const box=make('dialog','desk-modal '+cls,`<div class="desk-title"><strong>${title}</strong><button type="button" aria-label="关闭">${xIcon}</button></div>${html}`)
 box.setAttribute('aria-label',title)
 document.body.append(box)
 $('.desk-title button',box).onclick=()=>box.close()
 box.addEventListener('click',e=>{if(e.target===box)box.close()})
 return box
}
const fold=s=>s.toLowerCase().normalize('NFKC').replace(/[\s·_，、—–-]/g,'').replace(/震荡/g,'振荡').replace(/滞回/g,'迟滞').replace(/阈值/g,'门限').replace(/运算放大器/g,'运放').replace(/场效应管|mosfet/g,'mos').replace(/三极管/g,'bjt').replace(/正弦波振荡/g,'振荡')
const textIndex=new Map(bank.map(q=>[q,fold([label(q),q.title,q.tags,sections[q.m-1],q.check,q.anchor,q.id].filter(Boolean).join(' '))]))
const filters={all:'全部',review:'错题本',star:'收藏',partial:'漏答',note:'笔记',fresh:'未看',done:'已掌握'}
const types=['真题','课件','自测','教材','期末A卷','专项自测','互动']
const choose=modal('搜题与复习','desk-find',`<div class="find-controls">
 <input aria-label="搜索题目" type="search" placeholder="搜差分、功放、2026、#41、E28…" autocomplete="off">
 <div class="find-filters">${Object.entries(filters).map(([key,name])=>`<button data-view="${key}">${name}</button>`).join('')}</div>
 <div class="find-select">
 <select aria-label="题目来源"><option value="">全部来源</option>${types.map(t=>`<option>${t}</option>`).join('')}</select>
 <select aria-label="分章范围"><option value="">所有章节与专项</option><option value="modules">十章题库</option>${sections.map((s,i)=>`<option value="${i+1}">${i+1} · ${s}</option>`).join('')}</select>
 </div><div class="find-total" role="status"></div></div>
 <div class="find-list"></div>`)
const input=$('input',choose),[source,chapter]=$$('select',choose),list=$('.find-list',choose)
let view='all'
function renderList(){
 const term=input.value.trim()
 const words=term.split(/\s+/).map(fold)
 const number=term.match(/^(?:#|q|第)?(\d{1,2})题?$/i)
 const rows=bank.filter(q=>{
  if(source.value&&source.value!==q.type)return false
  if(chapter.value==='modules'?!q.m:chapter.value&&+chapter.value!==q.m)return false
  if(view==='star'&&!info(q).star||view==='partial'&&!partial(q)||view==='note'&&!info(q).note?.trim()||view==='fresh'&&seen(q))return false
  if(['done','review'].includes(view)&&result(q)!==view)return false
  if(number)return q.id===String(+number[1])
  return words.every(w=>textIndex.get(q).includes(w)||fold(info(q).note||'').includes(w))
 })
 for(const el of $$('[data-view]',choose))el.setAttribute('aria-pressed',el.dataset.view===view)
 $('.find-total',choose).textContent=rows.length+' 题'+(view==='partial'?' · 已开始但还没勾完的清单':view==='review'?' · 含 A 卷和互动练习的待订正题':'')
 list.replaceChildren()
 list.scrollTop=0
 const frag=document.createDocumentFragment()
 for(const q of rows){
  const a=make('a','find-row')
  a.href=link(q)
  const line=make('small','')
  line.textContent=[label(q),sections[q.m-1],info(q).star?'★':'',statusText(q),partial(q)?'核对 '+checked(q)+'/'+checks(q).length:''].filter(Boolean).join(' · ')
  const name=make('span','')
  name.textContent=q.title
  a.append(line,name)
  if(info(q).note){
   const note=make('small','result-note')
   note.textContent=info(q).note
   a.append(note)
  }
  a.onclick=e=>{
   if(e.ctrlKey||e.metaKey||e.shiftKey)return
   choose.close()
   remember(q)
   if(q.file===here&&location.hash==='#'+q.anchor){
    e.preventDefault()
    if(auto(q))window.dispatchEvent(new Event('hashchange'))
    else goHash()
   }
  }
  frag.append(a)
 }
 list.append(frag)
 if(!rows.length)list.append(make('div','desk-empty',(view==='partial'?'没有未勾完的题。开启真题核对清单后，这里会列出还漏了小问的题。':view==='review'?'还没有匹配的错题。点「记错题」，或在互动题中答错后再来看。':'没有找到匹配的题，换个关键词或放宽范围试试。')+'<br><button type="button">查看全部题目</button>'))
}
function openFind(which='all',type='',scope=''){
 sync();input.value='';source.value=type;chapter.value=scope;view=which
 renderList()
 if(!choose.open)choose.showModal()
 if(which==='all'&&!type&&!scope)input.focus()
 else $('.desk-title button',choose).focus()
}
choose.addEventListener('input',renderList)
choose.addEventListener('click',ev=>{
 const b=ev.target.closest('button')
 if(!b)return
 if(b.dataset.view){view=b.dataset.view;renderList()}
 if(b.closest('.desk-empty'))openFind()
})
input.onkeydown=e=>{if(e.key==='Enter'&&!e.isComposing)$('a',list)?.click()}
document.addEventListener('keydown',e=>{
 if(e.key==='/'&&!e.ctrlKey&&!e.metaKey&&!e.altKey&&!$('dialog[open],.fb-mask.show')&&!e.target.closest('input,textarea,select,[contenteditable]')){
  e.preventDefault();openFind()
 }
})

function backup(){
 const box=modal('进度备份','desk-backup',`<div class="backup-body">
 <p>把十章题库、专项、期末 A 卷的进度、笔记与草稿保存为 JSON。换设备或换浏览器时，在首页导入这个文件。</p>
 <p>备份含个人笔记，请自己保管。五题快练按轮练习，不计入题库。</p>
 <button class="export-study">导出备份</button>
 <label class="file-study">选择备份文件<input type="file" accept=".json,application/json" hidden></label>
 <div role="status"></div>
 <button class="import-study" hidden>确认合并并刷新</button></div>`)
 const field=$('input',box),status=$('[role=status]',box),commit=$('.import-study',box)
 let imported
 function download(){
  sync()
  const data={app:'analog-exam',version:1,date:new Date().toISOString(),records:snapshot}
  const url=URL.createObjectURL(new Blob([JSON.stringify(data)],{type:'application/json'}))
  const a=document.createElement('a')
  a.href=url;a.download='analog-study-'+data.date.slice(0,10)+'.json'
  a.click();setTimeout(()=>URL.revokeObjectURL(url),2000)
 }
 function merge(data){
  // Copy only known question ids and typed fields. A file cannot supply arbitrary storage keys or HTML.
  if(data?.app!=='analog-exam'||data.version!==1||!isObject(data.records)||!supported.every(k=>isObject(data.records[k])))throw Error('格式无效')
  const raw=data.records,out=structuredClone(snapshot)
  for(const q of bank){
   const v=raw[studyKey][q.id]
   if(isObject(v)){
    const prev=info(q)
    const r={star:!!prev.star||v.star===true,mark:prev.mark||(['done','review'].includes(v.mark)?v.mark:''),note:prev.note||(typeof v.note==='string'?v.note.slice(0,1600):''),bits:(prev.bits||0)|(Number(v.bits)&((1<<checks(q).length)-1))}
    out[studyKey][q.id]=r
   }
   if(q.m){
    const m='M'+q.m
    if(Array.isArray(raw[viewKey][m])&&raw[viewKey][m].map(String).includes(q.id)&&!seen(q)){
     if(!Array.isArray(out[viewKey][m]))out[viewKey][m]=[]
     out[viewKey][m].push(q.id)
    }
   }else{
    const k=native[q.file],i=auto(q)?q.i:'q'+q.i,x=raw[k][i]
    if(k===paperKey&&isObject(x)){
     const item={}
     if(typeof x.ok==='boolean')item.ok=x.ok
     if(typeof x.pick==='string'&&/^[ABCD]$/.test(x.pick))item.pick=x.pick
     if(typeof x.text==='string')item.text=x.text
     if(Object.keys(item).length)out[k][i]={...item,...out[k][i]}
    }else if(typeof x==='boolean'&&(out[k][i]===undefined||!auto(q)&&x))out[k][i]=x
   }
  }
  if(!out[lastKey].id&&bank.some(q=>q.id===raw[lastKey].id))out[lastKey]={id:raw[lastKey].id}
  return out
 }
 $('.export-study',box).onclick=download
 field.onchange=async()=>{
  commit.hidden=true
  const file=field.files[0]
  if(!file)return
  try{
   if(file.size>10e6)throw Error()
   imported=JSON.parse(await file.text());sync();merge(imported)
   status.textContent='文件已识别。合并看过的题、勾选项和收藏。作答、笔记和掌握状态冲突时保留本机记录。'
   commit.hidden=false
  }catch{status.textContent='无法识别该文件，请使用本站导出的 JSON 备份。'}
  field.value=''
 }
 commit.onclick=()=>{
  sync()
  const merged=merge(imported)
  const before=supported.map(k=>[k,localStorage.getItem(k)])
  try{
   for(const k of supported)localStorage.setItem(k,JSON.stringify(merged[k]))
  }catch{
   for(const [k,v] of before){
    try{if(v===null)localStorage.removeItem(k);else localStorage.setItem(k,v)}catch{}
   }
   status.textContent='空间不足或浏览器限制了存储，请检查后重试。';return
  }
  location.reload()
 }
 box.addEventListener('close',()=>box.remove())
 box.showModal()
}
function goHash(){
 const q=local.find(row=>'#'+row.anchor===location.hash)
 if(!q)return
 remember(q)
 const target=document.getElementById(q.anchor)
 if(!target)return
 if(result(q)==='review')$('details',target).open=false
 target.scrollIntoView({block:'start',behavior:'instant'})
}
function observeReading(){
 // A reflow or "collapse all" must not overwrite the last intentional question.
 let pending=0,scrolling=false
 const beginScroll=()=>{scrolling=true}
 const anchor=()=>{
  if(!scrolling||document.hidden||$('dialog[open],.fb-mask.show'))return
  const y=innerHeight*.4
  const row=local.find(q=>{
   const r=document.getElementById(q.anchor).getBoundingClientRect()
   return r.top<=y&&r.bottom>=y
  })
  if(row)remember(row)
 }
 for(const type of ['wheel','touchmove'])addEventListener(type,beginScroll,{passive:true})
 addEventListener('keydown',e=>{if(['ArrowUp','ArrowDown','PageUp','PageDown','Home','End',' '].includes(e.key))beginScroll()})
 addEventListener('scroll',()=>{
  if(!scrolling)return
  clearTimeout(pending)
  pending=setTimeout(()=>{anchor();scrolling=false},150)
 },{passive:true})
 addEventListener('pointerdown',e=>{
  scrolling=false
  const card=e.target.closest('article,.q')
  if(card)remember(local.find(q=>q.anchor===card.id))
 })
 addEventListener('pagehide',anchor)
 for(const q of local){
  const card=document.getElementById(q.anchor)
  install(card,q,'append')
  card.addEventListener('focusin',()=>remember(q))
  $('details',card).addEventListener('toggle',e=>{
   if(!e.target.open)return
   if(q.m){
    const p=read(viewKey),key='M'+q.m
    const seenIds=new Set((Array.isArray(p[key])?p[key]:[]).map(String))
    if(seenIds.has(q.id))return
    seenIds.add(q.id)
    p[key]=Array.from(seenIds)
    write(viewKey,p)
   }
   sync();refresh()
  })
 }
 addEventListener('hashchange',goHash)
 if(location.hash)requestAnimationFrame(goHash)
}
function setupZoom(){
 const box=modal('题图','desk-zoom','<div class="zoom-canvas"><img alt=""></div><div class="zoom-foot"><button>放大</button><button>缩小</button><button>适应窗口</button></div>')
 const img=$('img',box),wrap=$('.zoom-canvas',box)
 let ratio=1,base=0
 function scale(value){
  const newRatio=Math.min(5,Math.max(1,value))
  const x=(wrap.scrollLeft+wrap.clientWidth/2)/ratio
  const y=(wrap.scrollTop+wrap.clientHeight/2)/ratio
  ratio=newRatio
  img.style.width=base*ratio+'px'
  wrap.scrollLeft=x*ratio-wrap.clientWidth/2
  wrap.scrollTop=y*ratio-wrap.clientHeight/2
  $$('.zoom-foot button',box).forEach((btn,i)=>btn.disabled=i?ratio===1:ratio===5)
 }
 function fit(){
  if(!box.open||!img.naturalWidth)return
  base=Math.min(wrap.clientWidth,wrap.clientHeight*img.naturalWidth/img.naturalHeight)
  scale(1)
 }
 img.onload=fit;img.onclick=()=>scale(ratio>1?1:2.5)
 addEventListener('resize',fit)
 $$('.zoom-foot button',box).forEach((b,i)=>b.onclick=()=>scale([ratio+1,ratio-1,1][i]))
 for(const pic of $$('.qfig img')){
  pic.tabIndex=0;pic.setAttribute('role','button');pic.title='放大题图'
  pic.setAttribute('aria-label','放大题图 '+pic.alt)
  pic.onkeydown=e=>{if(['Enter',' '].includes(e.key)){e.preventDefault();pic.click()}}
  pic.onclick=()=>{
   img.src=pic.src;img.alt=pic.alt
   $('.desk-title strong',box).textContent=pic.closest('article')?.querySelector('.qid')?.textContent+' · 题图'
   box.showModal();fit()
  }
 }
}
if(page==='home'||page==='station'){
 const chibi=$('#chibi')
 chibi.onkeydown=e=>{if(['Enter',' '].includes(e.key)){e.preventDefault();chibi.click()}}
 $('.topbar').append($('.view-picker'))
}
if(page==='home'){
 $('[data-backup]').onclick=backup
 const cta=$('.hero-cta')
 if(cta){
  let pIdx=0
  const keys=['analog:M1','analog:M2','analog:M4','analog:M6','analog:M7','analog:M8','analog:M9','analog:M10']
  const btn=make('button','hsr-preview-btn hsr-hero-btn','✦ 通关幕')
  btn.type='button';btn.title='预览章节通关动画'
  btn.onclick=()=>window.showMissionClear?.({id:keys[pIdx++%keys.length],force:true})
  cta.append(btn)
 }
}else{
 const nav=make('div','desk-nav',`<button data-find="all">${menu} 全站搜题</button><button data-find="review">错题本</button><button data-find="star">收藏</button>`)
 if(page==='station'){
  const map=make('details','desk-map',`<summary>本章题号</summary><div>${local.map(q=>`<a href="#${q.anchor}" data-jump>${q.id.replace(/^B/,'')}</a>`).join('')}</div></details>`)
  map.addEventListener('click',e=>{
   if(e.target.closest('a')){
    map.open=false
    if(e.target.hash===location.hash)goHash()
   }
  })
  nav.prepend(map)
  if(local.length){
   const replay=make('button','hsr-preview-btn','✦ 重温通关幕')
   replay.type='button';replay.dataset.clearStation='1'
   replay.hidden=local.filter(seen).length<local.length
   replay.onclick=()=>window.showMissionClear?.({id:'analog:M'+local[0].m,force:true})
   nav.append(replay)
  }
  $('.track').after(nav)
  const rows=$$('details.ans')
  $('#openAll').onclick=()=>{bulkOpening=true;rows.forEach(d=>d.open=true);bulkOpening=false;sync();prevStationDone=local.filter(seen).length;refresh()}
  $('#closeAll').onclick=()=>rows.forEach(d=>d.open=false)
  setupZoom()
 }else{
  const target=$('nav')||$('header')||$('h1')
  target?.after(nav)
  const missionMap={'final-2026.html':'analog:final','amplifiers.html':'analog:amplifiers','oscillators.html':'analog:oscillators'}
  const mid=missionMap[here]
  if(mid&&local.length){
   let prevLocal=local.filter(seen).length
   document.addEventListener('click',()=>setTimeout(()=>{
    sync()
    const now=local.filter(seen).length
    if(now===local.length&&prevLocal<local.length)window.showMissionClear?.(mid)
    prevLocal=now
   },60),true)
  }
 }
 if(page==='station'||page==='board')observeReading()
 else{
  function attach(key){
   const q=local.find(q=>q.anchor===key)
   const host=page==='paper'?$('#question'):$('#main section')
   if(!host||!q)return
   sync()
   install(host,q,'append')
   remember(q)
  }
  addEventListener('desk-question',e=>attach(e.detail))
  if(page==='paper')attach('exam-'+(current+1))
  else attach(location.hash.slice(1))
 }
}
for(const b of $$('[data-find]'))b.onclick=()=>openFind(b.dataset.find,b.dataset.type||'',b.dataset.scope||'')
function reload(){
 sync()
 refresh()
 if(choose.open)renderList()
}
addEventListener('storage',e=>{if(!e.key||supported.includes(e.key))reload()})
addEventListener('pageshow',reload)
refresh()
})()
