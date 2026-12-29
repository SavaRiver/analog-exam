// Portable progress only. Do not import unrelated localStorage, device IDs or wallet balances.
(()=>{
 'use strict'
 const seen='sr_me_progress_v2',desk='sr_desk_v1',last='sr_desk_last_v1',paper='sr_final_2026_a_v1'
 const sources={amplifiers:'sr_topic_amplifiers_v1',oscillators:'sr_topic_oscillators_v1','final-2026':paper,topology:'sr_board_topo_v1',oscillation:'sr_board_osc_v1'}
 const oldKeys=[seen,desk,last,...Object.values(sources)]
 const prob='sr_prob_tju_v1',my='sr_mayuan_tju_v1',resume=prob+'_last'
 const keys=[...oldKeys,prob,resume,my]
 const obj=v=>v&&typeof v==='object'&&!Array.isArray(v)
 const isText=x=>typeof x==='string'&&x.length>0
 const board=route=>route==='topology'||route==='oscillation'
 const pickKey=(r,i)=>board(r)?'q'+i:i
 const read=()=>{
  const rows={}
  for(const k of keys){
   const raw=localStorage.getItem(k)
   if(k===resume){rows[k]=raw||'';continue}
   const value=raw===null?{}:JSON.parse(raw)
   if(!obj(value))throw Error('数据格式异常')
   rows[k]=value
  }
  if(rows[my].state!==undefined&&!obj(rows[my].state))throw Error('进度格式异常')
  return rows
 }
 function merge(data,out){
  const src=data?.records
  if(data?.app!=='analog-exam'||![1,2].includes(data.version)||!obj(src)||!oldKeys.every(k=>obj(src[k])))throw Error('格式无效')
  if(data.version===2&&(!obj(src[prob])||!obj(src[my])||!obj(src[my].state??{})))throw Error('格式无效')
  const {a,p,m}=window.studyMap
  for(const [id,r,i,bits] of a){
   const x=src[desk][id]
   if(obj(x)){
    const item=out[desk][id]||{}
    if(x.star===true)item.star=true
    if(!item.mark&&['done','review'].includes(x.mark))item.mark=x.mark
    if(!item.note&&isText(x.note))item.note=x.note.slice(0,1600)
    if(bits&&Number.isInteger(x.bits))item.bits=(item.bits||0)|(x.bits&((1<<bits)-1))
    if(Object.keys(item).length)out[desk][id]=item
   }
   if(typeof r==='number'){
    const unit='M'+r
    if(Array.isArray(src[seen][unit])&&src[seen][unit].some(x=>String(x)===id)){
     const ids=out[seen][unit]??=[]
     if(!ids.some(x=>String(x)===id))ids.push(id)
    }
   }else{
    const k=sources[r],sub=pickKey(r,i),item=src[k][sub]
    if(k===paper&&obj(item)){
     const clean={}
     if(typeof item.ok==='boolean')clean.ok=item.ok
     if(Number.isInteger(item.score)&&item.score>=0&&item.score<=14)clean.score=item.score
     if(/^[A-D]$/.test(item.pick)&&typeof item.pick==='string')clean.pick=item.pick
     if(isText(item.text))clean.text=item.text.slice(0,30000)
     if(Object.keys(clean).length&&!out[k][sub]?.text&&out[k][sub]?.ok===undefined)out[k][sub]=clean
    }else if(typeof item==='boolean'&&k!==paper&&(out[k][sub]===undefined||board(r)&&item))out[k][sub]=item
   }
  }
  if(!out[last].id&&a.some(q=>q[0]===src[last].id))out[last]={id:src[last].id}
  if(data.version===1)return out
  function answers(rows,from,to){
   for(const [id,,pt,options,multi] of rows){
    const x=from[id]
    if(!obj(x))continue
    const mine=to[id]||{}
    if(x.star===true)mine.star=true
    const busy=mine.mark||mine.pick||mine.draft
    if(!busy){
     if(!options&&isText(x.draft))mine.draft=x.draft.slice(0,6000)
     const letters='ABCDEFG'.slice(0,options)
     if(options&&isText(x.pick)&&x.pick.length<=(multi?options:1)&&[...x.pick].every(k=>letters.includes(k)))mine.pick=[...new Set(x.pick)].sort().join('')
     if(['good','bad'].includes(x.mark)){
      mine.mark=x.mark
      mine.score=x.mark==='good'?pt:!options&&Number.isInteger(x.score)&&x.score>0&&x.score<pt?x.score:0
     }
    }
    if(Object.keys(mine).length)to[id]=mine
   }
  }
  answers(p,src[prob],out[prob])
  answers(m,src[my].state||{},out[my].state??={})
  if(!out[resume]&&p.some(q=>q[0]===src[resume]))out[resume]=src[resume]
  if(!out[my].last&&m.some(q=>q[0]===src[my].last))out[my].last=src[my].last
  return out
 }
 function commit(out){
  const before=new Map(keys.map(k=>[k,localStorage.getItem(k)])),touched=[]
  try{
   for(const k of keys){
    const next=k===resume?out[k]:JSON.stringify(out[k])
    if(next===before.get(k)||(!before.get(k)&&(next===''||next==='{}')))continue
    localStorage.setItem(k,next)
    touched.push(k)
   }
  }catch(e){
   for(const k of touched.reverse()){
    try{if(before.get(k)===null)localStorage.removeItem(k);else localStorage.setItem(k,before.get(k))}catch{}
   }
   throw e
  }
 }
 function courses(s){
  const {a,p,m}=window.studyMap
  const analog=a.map(([id,r,i])=>{
   const base=s[desk][id]||{},chapter=typeof r==='number',x=s[sources[r]]?.[pickKey(r,i)]
   const read=chapter?(s[seen]['M'+r]||[]).some(k=>String(k)===id):board(r)?x===true:false
   const ok=chapter||board(r)?base.mark==='done'?true:base.mark==='review'?false:null:r==='final-2026'?x?.ok:x
   const link=chapter?'module-M'+r+'.html#'+i:r+'.html#'+(board(r)?'self-':r==='final-2026'?'exam-':'quiz-')+(i+1)
   return {id,link,done:read||typeof ok==='boolean',bad:ok===false,star:base.star}
  })
  const result=(file,qs,state)=>qs.map(([id,r])=>{
   const x=state[id]||{}
   return {id,link:file+'.html#'+r+'/'+id,done:!!x.mark,bad:x.mark==='bad',star:x.star}
  })
  const math=result('probability',p,s[prob])
  const politics=result('mayuan',m,s[my].state||{})
  return [
   ['模电','章节、专项与期末卷',analog,s[last].id,'index.html#review','看过或自评'],
   ['概率论','历年真题',math,s[resume],'probability.html#wrong','已评'],
   ['马原','真题与背诵卡',politics,s[my].last,'mayuan.html#wrong','已评']
  ].map(([name,label,rows,prev,wrong,verb])=>{
   const n=rows.filter(q=>q.done).length,bad=rows.filter(q=>q.bad).length,star=rows.filter(q=>q.star).length
   const recent=rows.find(q=>q.id===prev)
   const next=recent||rows.find(q=>!q.done)||rows[0]
   return {name,label,n,bad,star,wrong,verb,total:rows.length,url:next.link,recent:!!recent}
  })
 }
 function center(){
  const dlg=document.createElement('dialog')
  dlg.className='study-center'
  dlg.setAttribute('aria-label','三科进度与备份')
  dlg.innerHTML='<div class="sc-head"><div><small>本机学习记录</small><h2>三科进度与备份</h2></div><button data-close aria-label="关闭">×</button></div>'+
   '<div class="sc-grid"></div><div class="sc-file"><h3>换设备继续刷题</h3><p>导出三科的作答、草稿、收藏、错题和笔记，在另一浏览器导入。备份包含个人内容，请妥善保管。</p>'+
   '<div class="sc-actions"><button class="export-study">导出三科备份</button><button class="choose-study">导入备份</button><input type="file" accept=".json,application/json" hidden></div>'+
   '<p role="status"></p><button class="import-study" hidden>确认合并并刷新</button>'+
   '<small>兼容旧版模电备份。合并保留本机冲突的作答与草稿。快练、搭子、主题、通关和跃迁记录不随备份转移。</small></div>'
  const get=s=>dlg.querySelector(s),status=get('[role=status]'),confirm=get('.import-study'),field=get('input')
  let imported=null
  const fail='本地存储受限或记录格式异常。请检查浏览器设置和可用空间。'
  try{
   const stats=courses(read())
   get('.sc-grid').innerHTML=stats.map((c,i)=>
    '<section><div class="sc-course"><h3>'+c.name+'</h3><span>'+c.label+'</span></div><div class="sc-data">'+c.verb+' <b>'+c.n+'</b> / '+c.total+'　·　收藏 '+c.star+'</div>'+
    '<div class="sc-meter"><i style="width:'+100*c.n/c.total+'%"></i></div><div class="sc-actions"><a href="'+c.url+'">'+(c.recent?'回到上次':'开始练习')+' →</a>'+
    (c.bad?'<a href="'+c.wrong+'">待复习 '+c.bad+'</a>':'<span>暂无错题</span>')+'</div></section>'
   ).join('')
  }catch{get('.sc-grid').textContent=fail}
  get('.export-study').onclick=()=>{
   try{
    const packet={app:'analog-exam',version:2,date:new Date().toISOString(),records:read()}
    const link=document.createElement('a')
    link.download='三科刷题进度-'+packet.date.slice(0,10)+'.json'
    link.href=URL.createObjectURL(new Blob([JSON.stringify(packet)],{type:'application/json'}))
    dlg.append(link);link.click();link.remove()
    setTimeout(()=>URL.revokeObjectURL(link.href),15000)
    status.textContent='已生成 JSON 备份，请在下载列表中确认。'
   }catch{status.textContent=fail}
  }
  get('.choose-study').onclick=()=>field.click()
  field.onchange=async()=>{
   confirm.hidden=true
   const file=field.files[0]
   if(!file)return
   try{
    if(file.size>12e6)throw Error('文件过大')
    imported=JSON.parse(await file.text())
    const check=courses(merge(imported,read()))
    status.textContent=(imported.version===1?'旧版模电备份':'三科备份')+'，合并后预计完成 '+check.map(c=>c.name+' '+c.n).join('、')+'。已有作答优先，新收藏和已勾选项目会合并。'
    confirm.hidden=false
   }catch{status.textContent='无法读取。请选本站导出的 JSON 备份，并确认浏览器允许本地存储。'}
   field.value=''
  }
  confirm.onclick=()=>{
   try{commit(merge(imported,read()));location.reload()}catch{status.textContent=fail}
  }
  dlg.onclick=e=>{
   if(e.target===dlg||e.target.closest('[data-close]'))dlg.close()
   const a=e.target.closest('a')
   if(a&&!a.download){
    dlg.close()
    if(a.href===location.href)dispatchEvent(new Event('hashchange'))
   }
  }
  dlg.onclose=()=>dlg.remove()
  document.body.append(dlg)
  dlg.showModal()
 }
 document.addEventListener('click',e=>{
  if(e.target.closest('[data-backup]')){
   if(!window.studyMap){alert('三科进度索引暂未加载，请检查网络后刷新。');return}
   center()
  }
 })
})()
