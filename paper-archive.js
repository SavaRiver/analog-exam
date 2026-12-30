// Page numbers 1..count are questions. Supplementary pages follow separately.
window.PaperArchive=(()=>{
 const catalog={
  prob:[
   {"id":"p202","name":"2020–21 第二学期","count":3,"answers":3,"tag":"附答案","source":"b","key":"CACBCB"},
   {"id":"p201","name":"2020–21 第一学期","count":3,"answers":2,"tag":"附答案","source":"b","key":"DDACC"},
   {"id":"p192","name":"2019–20 第二学期","count":3,"answers":3,"tag":"附答案","source":"b","key":"CDBAC"},
   {"id":"p191","name":"2019–20 第一学期","count":2,"answers":3,"tag":"附答案","source":"b","key":"DDBCAD"},
   {"id":"p182","name":"2018–19 第二学期","count":2,"answers":3,"tag":"附答案","source":"b","key":"DCDBAD"},
   {"id":"p181","name":"2018–19 第一学期","count":3,"answers":3,"tag":"附答案","source":"b","key":"CCBCA"},
   {"id":"p172a","name":"2017–18 第二学期 A 卷","count":4,"answers":4,"tag":"附手写版","source":"d","note":"同卷另附手写作答，仅供参考。"},
   {"id":"p171b","name":"2017–18 第一学期 B 卷","count":4,"answers":0,"tag":"手写批注","source":"d","note":"12 月 8 日 · 概率论与数理统计，含手写作答。"},
   {"id":"p171a","name":"2017–18 第一学期 A 卷","count":4,"answers":0,"tag":"原卷","source":"d","note":"12 月 8 日 · 概率论与数理统计。"},
   {"id":"p171","name":"2017–18 第一学期 B 卷","count":4,"answers":0,"tag":"选择题有标注","source":"a","note":"11 月 10 日 · 概率论。与 12 月卷不同。"},
   {"id":"p162b","name":"2016–17 第二学期 B 卷","count":4,"answers":0,"tag":"手写批注","source":"d"},
   {"id":"p161b","name":"2016–17 第一学期 B 卷","count":4,"answers":0,"tag":"手写批注","source":"d"},
   {"id":"p161a","name":"2016–17 第一学期 A 卷","count":4,"answers":0,"tag":"概率论","source":"a"},
   {"id":"p152c","name":"2015–16 第二学期 C 卷","count":4,"answers":0,"tag":"手写批注","source":"d"},
   {"id":"p152a","name":"2015–16 第二学期 A 卷","count":2,"answers":0,"tag":"双页合印","source":"d","note":"原件四页合印在两张扫描图中。"},
   {"id":"p151","name":"2015–16 第一学期 A 卷","count":4,"answers":0,"tag":"卷内有解答","source":"d","note":"第七题原密度积分不为 1。参考解析说明了修正假设，结果与卷内作答不同。"},
   {"id":"p142","name":"2014–15 第二学期 A 卷","count":4,"answers":0,"tag":"原卷","source":"d"},
   {"id":"p141","name":"2014–15 第一学期 A 卷","count":4,"answers":0,"tag":"卷内有解答","source":"d"},
   {"id":"p132","name":"2013–14 第二学期 A 卷","count":4,"answers":0,"tag":"卷内有解答","source":"a"},
   {"id":"p131","name":"2013–14 第一学期 B 卷","count":4,"answers":0,"tag":"卷内有解答","source":"d"},
   {"id":"p121","name":"2012–13 第一学期 B 卷","count":4,"answers":0,"tag":"卷内有解答","source":"a"},
   {"id":"p112r","name":"2011–12 第二学期 A 卷","count":4,"answers":0,"tag":"重修班","source":"d"},
   {"id":"p112","name":"2011–12 第二学期 A 卷","count":4,"answers":0,"tag":"卷内有解答","source":"a"},
   {"id":"p111","name":"2011–12 第一学期 A 卷","count":4,"answers":0,"tag":"概率论","source":"a"},
   {"id":"p102","name":"2010–11 第二学期 A 卷","count":4,"answers":0,"tag":"卷内有解答","source":"a"},
   {"id":"p101a","name":"2010–11 第一学期 A 卷","count":4,"answers":0,"tag":"原卷","source":"d","note":"扫描件噪点较多，建议放大查看。"},
   {"id":"p101b","name":"2010–11 第一学期 B 卷","count":4,"answers":0,"tag":"概率论","source":"a","note":"11 月 12 日。另有一份卷头日期不同、题目相同的扫描件，合并收录。"},
   {"id":"p092","name":"2009–10 第二学期","count":4,"answers":0,"tag":"概率论","source":"a"},
   {"id":"p082","name":"2008–09 第二学期 A 卷","count":4,"answers":0,"tag":"原卷","source":"d"},
   {"id":"p081","name":"2008–09 第一学期 B 卷","count":4,"answers":0,"tag":"原卷","source":"d","note":"第三大题第 2 题缺少丙厂一等品率，题解以参数表示。"},
   {"id":"p071","name":"2007–08 第一学期 A 卷","count":4,"answers":0,"tag":"手写批注","source":"d"},
   {"id":"p062","name":"2006–07 第二学期 B 卷","count":4,"answers":0,"tag":"手写批注","source":"d"},
   {"id":"p061","name":"2006–07 第一学期 B 卷","count":5,"answers":0,"tag":"手写批注","source":"d","note":"共 5 页，含手写作答。"},
   {"id":"p052a","name":"2005–06 第二学期 A 卷","count":4,"answers":0,"tag":"原卷","source":"d"},
   {"id":"p052b","name":"2005–06 第二学期 B 卷","count":4,"answers":0,"tag":"概率论","source":"a"},
   {"id":"p051","name":"2005–06 第一学期 A 卷","count":4,"answers":0,"tag":"手写批注","source":"d"},
   {"id":"pdate","name":"12 月 28 日 A 卷","count":4,"answers":0,"tag":"日期存疑","source":"a","note":"卷头印有 2010–11 第二学期，考试日期却为 2013 年 12 月 28 日。保留原样，不据此认定学年。"},
   {"id":"p072","name":"2007–08 第二学期 A 卷","count":3,"answers":0,"tag":"残卷","source":"d","note":"仅能核实原卷前 3 页。两份合集在此处均混入其他试卷，未据此补题。"}
  ],
  mayuan:[
   {"id":"y25","name":"2025–26 第一学期 B 卷","count":3,"answers":0,"tag":"原卷照片","source":"","note":"2026 年 1 月 27 日 · 已旋转为横向。"},
   {"id":"y23","name":"2023–24 第一学期 B 卷","count":8,"answers":0,"tag":"文档整理版","source":"","note":"2024 年 1 月 10 日 · 由学长学姐的 Word 整理稿重新分页。单选第 21 题残缺，互动版按 99 分计。"},
   {"id":"y21","name":"2021–22 第一学期 A 卷","count":3,"answers":2,"tag":"附参考答案","source":"","note":"2022 年 1 月 10 日 · 随卷答案第 21、23 题与教材有出入，第 34 题存在争议，详见互动版解析。"},
   {"id":"y20","name":"2020–21 第一学期 A 卷","count":5,"answers":0,"tag":"1 月 13 日","source":"","note":"2021 年 1 月 13 日 · 与 1 月 9 日试题不同。"},
   {"id":"y20b","name":"2020–21 第一学期 A 卷","count":4,"answers":0,"tag":"1 月 9 日","source":"","note":"2021 年 1 月 9 日 · 与 1 月 13 日试题不同。"}
  ]
 }
 const sources={
  a:'《概率论往年题（05 年至 17 年）》 · 2017 级理学院严班 Johnson 整理',
  b:'《天津大学概率论与数理统计 1 考试真题解析（2018—2022 学年）》 · 天津大学数学学院概率统计课程组',
  d:'《概率论与数理统计（2020 年 9 月 9 日最新）》 · 历届同学整理',
  '':'天津大学历年马原期末试卷 · 历届同学整理'
 }
 const course=document.body.dataset.course,prob=course==='prob',items=catalog[course]
 const label=prob?'概率论':'马原',prefix='sr_archive1_'+course+'_'
 const esc=v=>String(v).replaceAll('&','&amp;').replaceAll('<','&lt;').replaceAll('>','&gt;').replaceAll('"','&quot;')
 const get=(key)=>{try{return localStorage.getItem(prefix+key)||''}catch{return ''}}
 const link=p=>'#archive/'+p.id
 const extra=p=>p.id==='p172a'?'手写版':'参考答案'
 const title=p=>p.name+' · '+p.tag
 function react(buddy,code,cls=''){
  if(!buddy)return ''
  return `<div class="reaction oa-react${cls?' '+cls:''}"><button type="button" class="mine" data-speak aria-label="点搭子听一句提示">${buddy.face()}</button><span data-react="${code}">${esc(buddy.reactionText(code))}</span></div>`
 }
 function entry(){
  return `<a class="oa-entry" href="#archive"><strong>${prob?'往年卷 · 2005–2021':'原卷对照 · 2020–2026'}</strong><span>${items.length} 份资料 · ${prob?'逐题解析 · 6 套选择题自测':'含 2021–22 随卷答案'}　→</span></a>`
 }
 function render(app,id,math,buddy){
  const p=items.find(x=>x.id===id)
  app.innerHTML='<section class="oa"></section>'
  const root=app.firstElementChild
  root.innerHTML=`<div class="oa-head"><a href="${p?'#archive':'#'}">← 返回${p?'卷库':label+'首页'}</a><span>${label}　/　历年卷库</span></div>`
  if(p)reader(root,p,math,buddy)
  else index(root)
  buddy?.say(2)
  scrollTo(0,0)
 }
 function index(root){
  const last=items.find(p=>p.id===get('last'))
  root.insertAdjacentHTML('beforeend',`
   <h1>${prob?'往年试卷':'原卷对照'}</h1>
   <p>${prob?'含《概率论》和《概率论与数理统计》不同版本。每卷均可按题号查看本站参考解析。另附的随卷答案、卷内解答和手写批注保留原貌，疑点见题解。':'五份卷面与互动题库逐一对应。切到互动卷，按题号查看已收录题目的解析。'}</p>
   ${last?'<a class="oa-resume" href="'+link(last)+'">接着看　'+title(last)+' →</a>':''}
   <div class="oa-tools"><label>按学年筛选　<select><option value="">全部 · ${items.length} 份</option>${[...new Set(items.map(x=>x.name.match(/^\d{4}–\d\d/)?.[0]).filter(Boolean))].sort().reverse().map(y=>'<option>'+y+'</option>').join('')}</select></label>
   <button data-oa-supp aria-pressed="false">有独立答案页</button></div>
   <div class="oa-grid"></div><p class="oa-help">感谢历届学长学姐整理和分享。卷库页码和笔记仅保存在当前浏览器，独立于互动题库进度及备份。</p>`)
  const grid=root.querySelector('.oa-grid'),year=root.querySelector('select'),supp=root.querySelector('[data-oa-supp]')
  function update(){
   const rows=items.filter(x=>x.name.startsWith(year.value)&&(supp.getAttribute('aria-pressed')!=='true'||(x.answers&&x.id!=='p172a')))
   grid.innerHTML=rows.map(x=>{
    const page=Number(get(x.id+'-page'))
    return `<a class="oa-tile" href="${link(x)}"><span>${x.tag}　·　${x.count} 页${x.answers?' + '+extra(x)+' '+x.answers+' 页':''}</span><strong>${x.name}</strong><small>${page?'继续第 '+page+' 页':x.key?'选择题自测 · '+x.key.length+' 题':'查看卷面'}　→</small></a>`
   }).join('')||'<p>没有符合条件的试卷，试试取消筛选。</p>'
  }
  year.onchange=update
  supp.onclick=()=>{supp.setAttribute('aria-pressed',String(supp.getAttribute('aria-pressed')!=='true'));update()}
  update()
 }
 function reader(root,p,math,buddy){
  const $=s=>root.querySelector(s)
  root.insertAdjacentHTML('beforeend',`
   <div class="oa-title"><h1>${p.name}</h1><strong>${p.tag}</strong></div>
   ${p.note?'<p>'+p.note+'</p>':''}
   <div class="oa-tools"><select aria-label="切换试卷">${items.map(x=>'<option value="'+x.id+'" '+(x===p?'selected':'')+'>'+title(x)+'</option>').join('')}</select>
   ${!prob?'<a href="#'+p.id+'">互动卷与解析 →</a>':'<button data-oa-sol>逐题解析 ↓</button>'}
   ${p.answers?'<button data-oa-extra aria-pressed="false">查看'+extra(p)+'</button>':''}
   </div>
   <div class="oa-nav"><button data-oa-prev>上页</button><span aria-live="polite"></span><button data-oa-next>下页</button><button data-oa-zoom aria-pressed="false">放大</button></div>
   <div class="oa-view" tabindex="0" aria-label="试卷图片，放大后可左右滑动"></div>
   <p class="oa-help">放大后可横向滑动。<a target="_blank" rel="noopener" data-oa-full>打开高清原图 ↗</a>　${sources[p.source]}</p>
   ${p.key?'<div class="oa-quiz"></div>':''}
   ${prob?'<details class="oa-explain"><summary>逐题解析 · 按原卷题号查看</summary><div></div></details>':react(buddy,6,'oa-card-react')}
   <label class="oa-help">本卷草稿 · 仅存当前浏览器，不计入互动题库进度及备份<textarea maxlength="6000" rows="3" placeholder="按题号记下答案或待复习的内容"></textarea></label>
   <p data-oa-warning role="alert" hidden>本地保存失败，请先复制草稿。</p>
   <div class="oa-tools"><a href="#archive">← 返回卷库</a><a href="#">返回${label}首页</a></div>`)
  function set(k,v){try{localStorage.setItem(prefix+k,v)}catch{$('[data-oa-warning]').hidden=false}}
  const view=$('.oa-view'),next=$('[data-oa-next]'),prev=$('[data-oa-prev]'),zoom=$('[data-oa-zoom]'),swap=$('[data-oa-extra]')
  const positions=[Math.min(p.count,Math.max(1,parseInt(get(p.id+'-page'),10)||1)),1]
  let side=0
  function show(){
   const page=positions[side],total=side?p.answers:p.count
   const name=(side?extra(p):'试题')+' '+page+' / '+total
   $('.oa-nav span').textContent=name
   next.disabled=page===total
   prev.disabled=page===1
   const img=new Image()
   img.alt=p.name+' '+name
   const path='old-papers/'+p.id+'-'+(page+(side?p.count:0))+'.webp'
   $('[data-oa-full]').href=path
   img.onerror=()=>{
    if(!view.contains(img))return
    const retry=document.createElement('button')
    retry.textContent='本页未加载，点此重试'
    retry.onclick=show
    view.replaceChildren(retry)
   }
   view.replaceChildren(img)
   img.src=path
   view.scrollLeft=0
   if(!side)set(p.id+'-page',page)
  }
  set('last',p.id)
  $('select').onchange=e=>{location.hash='#archive/'+e.target.value}
  next.onclick=()=>{positions[side]++;show()}
  prev.onclick=()=>{positions[side]--;show()}
  if(swap)swap.onclick=()=>{
   side=1-side
   swap.setAttribute('aria-pressed',String(!!side))
   swap.textContent=side?'返回试题':'查看'+extra(p)
   if(side){buddy?.say(5);buddy?.bounce(document.querySelector('.room .talk img'))}
   show()
  }
  zoom.onclick=()=>{
   const big=view.classList.toggle('oa-big')
   zoom.setAttribute('aria-pressed',String(big))
   zoom.textContent=big?'缩小':'放大'
  }
  view.onclick=e=>{if(e.target.tagName==='IMG')zoom.click()}
  const area=$('textarea')
  area.value=get(p.id+'-draft')
  area.oninput=()=>set(p.id+'-draft',area.value)
  if(p.key)quiz($('.oa-quiz'),p,set,buddy)
  if(prob){
   const panel=$('.oa-explain')
   panel.ontoggle=()=>{
    if(panel.open){
     buddy?.say(5)
     solutions(panel,p,math,buddy)
    }
   }
   $('[data-oa-sol]').onclick=()=>{
    panel.open=true
    panel.scrollIntoView({block:'start'})
    panel.querySelector('summary').focus({preventScroll:true})
   }
  }
  show()
 }
 function solutions(panel,p,math,buddy){
  const box=panel.querySelector('div')
  if(box.childElementCount)return
  const status=document.createElement('p')
  status.textContent='正在加载本卷解析…'
  box.append(status)
  async function load(){
   try{
    const response=await fetch('old-papers/'+p.id+'.json?v=1')
    if(!response.ok)throw Error()
    const rows=await response.json()
    if(!panel.isConnected)return
    const list=document.createElement('div')
    const all=document.createElement('button')
    all.textContent='展开全部解析'
    all.onclick=()=>{
     const unfold=!!list.querySelector('details:not([open])')
     for(const d of list.querySelectorAll('details'))d.open=unfold
    }
    for(const [heading,text] of rows){
     const d=document.createElement('details'),s=document.createElement('summary')
     s.textContent=heading.replace(/ · (?:[A-D]|A 或 D)$/,'')
     d.append(s)
     d.ontoggle=()=>{
      if(d.open&&!d.querySelector('p')){
       const body=document.createElement('p')
       const answer=heading.slice(s.textContent.length).replace(/^ · /,'')
       body.innerHTML=math((answer?'选 '+answer+'。':'')+text)
       d.append(body)
      }
      all.textContent=list.querySelector('details:not([open])')?'展开全部解析':'收起全部解析'
     }
     list.append(d)
    }
    status.textContent='本站整理 · '+rows.length+' 条参考解析。点题号查看解法。原卷批注仅供参考，遇到分歧请按题干验算。'
    if(buddy){
     status.insertAdjacentHTML('afterend',react(buddy,5))
     const img=box.querySelector('.oa-react img')
     requestAnimationFrame(()=>{if(img?.isConnected)buddy.bounce(img)})
    }
    const back=document.createElement('button')
    back.textContent='回到卷面 ↑'
    back.onclick=()=>panel.closest('.oa').querySelector('.oa-tools').scrollIntoView()
    box.append(all,list,back)
   }catch{
    status.textContent='解析加载失败，卷面和草稿仍可使用。'
    const retry=document.createElement('button')
    retry.textContent='重试加载解析'
    retry.onclick=()=>{retry.remove();status.textContent='正在重试…';load()}
    box.append(retry)
   }
  }
  load()
 }
 function quiz(box,p,set,buddy){
  const key=p.id+'-choices',picks=[...p.key].map((_,i)=>get(key)[i]||'-')
  box.innerHTML='<h2>选择题自测</h2><p>按原卷选择题序号作答。填空和大题请展开下方解析自评。</p>'+
   [...p.key].map((_,i)=>'<div class="oa-pick" role="group" aria-label="选择第 '+(i+1)+' 题"><b>'+(i+1)+'</b>'+[...'ABCD'].map(c=>'<button aria-pressed="false">'+c+'</button>').join('')+'<span></span></div>').join('')+
   '<div class="oa-tools"><button data-oa-grade>核对选择题</button><output></output></div><div class="oa-quiz-react" hidden></div>'
  const slot=box.querySelector('.oa-quiz-react')
  function paint(check){
   let correct=0,blank=0
   box.querySelectorAll('.oa-pick').forEach((row,i)=>{
    const ans=p.id==='p191'&&i===0?'A/D':p.key[i],ok=ans.includes(picks[i]),empty=picks[i]==='-'
    correct+=Number(ok);blank+=Number(empty)
    row.querySelector('span').textContent=check?(ok?'✓':empty?'未答':'答案 '+ans):''
    row.querySelectorAll('button').forEach(b=>{
     b.setAttribute('aria-pressed',String(b.textContent===picks[i]))
     b.onclick=()=>{
      picks[i]=picks[i]===b.textContent?'-':b.textContent
      set(key,picks.join(''))
      paint(false)
     }
    })
   })
   box.querySelector('output').textContent=check?'答对 '+correct+' / '+p.key.length+'　未答 '+blank:'已选 '+(p.key.length-blank)+' / '+p.key.length
   if(check&&buddy){
    const code=blank===p.key.length?5:correct===p.key.length||(blank===0&&correct*2>=p.key.length)?3:4
    buddy.say(code)
    slot.innerHTML=react(buddy,code)
    slot.hidden=false
    const img=slot.querySelector('img')
    requestAnimationFrame(()=>{if(img?.isConnected)buddy.bounce(img)})
   }else{
    slot.hidden=true
   }
  }
  box.querySelector('[data-oa-grade]').onclick=()=>paint(true)
  paint(false)
 }
 return {render,entry}
})()
