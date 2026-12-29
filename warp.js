/* 星穹刷题列车 · 全站成就与星琼跃迁系统（纯站内复习激励玩具，无真实道具或充值） */
(()=>{
'use strict'
const KEY='sr_warp_v1'

// 6 × 5★ 光锥 · 8 × 4★ 奇物 · 10 × 3★ 补给
const POOL=[
 // 5★
 {id:'lc1',r:5,type:'光锥 · 存护',ico:'🛡️',name:'零漏题的誓约',desc:'每道大题先写等号占位，最后一小问绝不溜走。'},
 {id:'lc2',r:5,type:'光锥 · 同谐',ico:'⚡',name:'深度负反馈护盾',desc:'环路增益足够深时，考场紧张波动衰减为 1/(1+AF)。'},
 {id:'lc3',r:5,type:'光锥 · 智识',ico:'📊',name:'正态分布的祝福',desc:'愿你的成绩稳稳落在均值右侧三个标准差之外。'},
 {id:'lc4',r:5,type:'光锥 · 记忆',ico:'📜',name:'真理门前再会',desc:'重点条文铭刻纸页，下笔千言皆中采分点。'},
 {id:'lc5',r:5,type:'光锥 · 巡猎',ico:'🌊',name:'反相积分的律动',desc:'方波为正三角波降，斜率单位永不手抖写错。'},
 {id:'lc6',r:5,type:'光锥 · 开拓',ico:'🌟',name:'成为昨日的明天',desc:'所有熬过的长夜与算过的草稿，都会在交卷那刻发光。'},
 // 4★
 {id:'cu1',r:4,type:'奇物',ico:'🖊️',name:'永不丢负号的红笔',desc:'共射反相、反相积分，自动在最前面补好负号。'},
 {id:'cu2',r:4,type:'奇物',ico:'🧮',name:'满电卡西欧 991',desc:'考前绝不没电，科学计数法永不差一千倍。'},
 {id:'cu3',r:4,type:'奇物',ico:'🔭',name:'积分限透视目镜',desc:'一眼看穿二维联合密度的三角形与抛物线边界。'},
 {id:'cu4',r:4,type:'奇物',ico:'🖍️',name:'“不属于”荧光笔',desc:'选择题里藏着的“错误的是”，自动亮起警示灯。'},
 {id:'cu5',r:4,type:'奇物',ico:'🔔',name:'双电源提醒铃',desc:'看到乙类 OCL 功放自动叮咚：供电功率记得乘 2！'},
 {id:'cu6',r:4,type:'奇物',ico:'🧭',name:'分位数上侧罗盘',desc:'左尾右尾双侧检验，临界值永不查反方向。'},
 {id:'cu7',r:4,type:'奇物',ico:'🎫',name:'帕姆的防漏检票钳',desc:'交卷前 15 分钟自动巡检单位、回差与占空比。'},
 {id:'cu8',r:4,type:'奇物',ico:'🐑',name:'小伊卡的静心绒球',desc:'遇到压轴大题先捏三下，心率瞬间回归稳态。'},
 // 3★
 {id:'sp1',r:3,type:'补给',ico:'☕',name:'姬子的手冲咖啡',desc:'微苦提神，适合连刷两套真题后小憩。'},
 {id:'sp2',r:3,type:'补给',ico:'🎟️',name:'帕姆的车票夹',desc:'把每张草稿纸和错题都收得整整齐齐。'},
 {id:'sp3',r:3,type:'补给',ico:'🍰',name:'橡木蛋糕卷',desc:'流萤推荐的考前甜点，补充脑力。'},
 {id:'sp4',r:3,type:'补给',ico:'📝',name:'加厚演算草稿本',desc:'画微变等效图和积分区域绝不洇墨。'},
 {id:'sp5',r:3,type:'补给',ico:'✏️',name:'黑塔的自动铅笔',desc:'0.5mm 不断芯，画波形直线一次成型。'},
 {id:'sp6',r:3,type:'补给',ico:'🔖',name:'智库金属书签',desc:'汪汪丹整理，随时翻回上次卡壳的那一题。'},
 {id:'sp7',r:3,type:'补给',ico:'📷',name:'三月七的拍立得',desc:'咔嚓！定格全对那一瞬的好心情。'},
 {id:'sp8',r:3,type:'补给',ico:'🍵',name:'太卜司摸鱼茶杯',desc:'青雀严选：刷完五题，合法喝口热茶。'},
 {id:'sp9',r:3,type:'补给',ico:'👾',name:'银狼的防错贴纸',desc:'贴在桌角提醒：AF 是环路，Af 才是闭环。'},
 {id:'sp10',r:3,type:'补给',ico:'🌿',name:'风堇的蒸汽护眼贴',desc:'刷题太晚记得闭眼敷一敷，保护视力。'}
]
const byId=new Map(POOL.map(x=>[x.id,x]))
const byRarity={5:POOL.filter(x=>x.r===5),4:POOL.filter(x=>x.r===4),3:POOL.filter(x=>x.r===3)}

function loadJSON(k,fb){try{const v=JSON.parse(localStorage.getItem(k));return v&&typeof v==='object'?v:fb}catch{return fb}}
function readStore(){
 const def={claimed:{},earnedQ:0,earnedR:0,jades:0,pity5:0,pity4:0,pulls:0,starlight:0,bag:{},equipped:'',pokes:0,night:false,switched:false}
 const raw=temporary||loadJSON(KEY,{})
 for(const key in def){
  const v=raw[key]
  if(typeof def[key]==='number'&&Number.isSafeInteger(v)&&v>=0)def[key]=v
  if(typeof def[key]==='boolean'&&v===true)def[key]=true
 }
 for(const item of POOL){
  const n=raw.bag?.[item.id]
  if(Number.isSafeInteger(n)&&n>0)def.bag[item.id]=n
 }
 if(byId.has(raw.equipped)&&def.bag[raw.equipped])def.equipped=raw.equipped
 if(raw.claimed&&typeof raw.claimed==='object')def.claimed=raw.claimed
 return def
}
let temporary=null
let store=readStore()
function saveStore(){
 try{localStorage.setItem(KEY,JSON.stringify(store));temporary=null}
 catch{temporary=store}
}

// 统计模电、概率论、马原三门课真实刷题进度
function collectStats(){
 // 模电
 const mProg=loadJSON('sr_me_progress_v2',{})
 const mDesk=loadJSON('sr_desk_v1',{})
 const mFinal=loadJSON('sr_final_2026_a_v1',{})
 const mAmp=loadJSON('sr_topic_amplifiers_v1',{})
 const mOsc=loadJSON('sr_topic_oscillators_v1',{})
 const mBT=loadJSON('sr_board_topo_v1',{})
 const mBO=loadJSON('sr_board_osc_v1',{})
 let aDone=0,aRight=0
 const touched=new Set()
 for(const arr of Object.values(mProg))if(Array.isArray(arr))for(const id of arr)touched.add(String(id))
 for(const [id,v] of Object.entries(mDesk)){
  if(v?.mark==='done')aRight++
  if(['done','review'].includes(v?.mark))touched.add(id)
 }
 for(const [prefix,rows] of [['topology',mBT],['oscillation',mBO]]){
  for(const [i,v] of Object.entries(rows))if(v===true&&/^q\d+$/.test(i))touched.add(prefix+'-'+(Number(i.slice(1))+1))
 }
 aDone=touched.size
 for(const v of Object.values(mFinal))if(v&&typeof v.ok==='boolean'){aDone++;if(v.ok)aRight++}
 for(const v of [...Object.values(mAmp),...Object.values(mOsc)])if(typeof v==='boolean'){aDone++;if(v)aRight++}


 // 概率论
 const prob=loadJSON('sr_prob_tju_v1',{})
 let pDone=0,pRight=0
 for(const v of Object.values(prob))if(v?.mark){pDone++;if(v.mark==='good')pRight++}

 // 马原
 const my=loadJSON('sr_mayuan_tju_v1',{}).state||{}
 let yDone=0,yRight=0
 for(const v of Object.values(my))if(v?.mark){yDone++;if(v.mark==='good')yRight++}

 // 通关章节数
 const clears=Object.keys(loadJSON('sr_mission_cleared_v1',{})).length
 const courses=(aDone>0?1:0)+(pDone>0?1:0)+(yDone>0?1:0)
 const has5=POOL.some(x=>x.r===5&&store.bag[x.id]>0)
 return {
  totalDone:aDone+pDone+yDone,
  totalRight:aRight+pRight+yRight,
  courses,clears,has5,
  pokes:store.pokes||0,
  pulls:store.pulls||0,
  night:!!store.night,
  switched:!!store.switched
 }
}

const ACHS=[
 {id:'welcome',ico:'🚂',name:'初次登车',desc:'登上星穹刷题列车（赠十连体验星琼）',reward:1600,cur:()=>1,max:1},
 {id:'q1',ico:'✏️',name:'第一道题',desc:'在任意科目完成第 1 道题',reward:60,cur:s=>s.totalDone,max:1},
 {id:'q10',ico:'📘',name:'渐入佳境',desc:'全站累计完成 10 道题',reward:100,cur:s=>s.totalDone,max:10},
 {id:'q30',ico:'📚',name:'笔耕不辍',desc:'全站累计完成 30 道题',reward:160,cur:s=>s.totalDone,max:30},
 {id:'q80',ico:'🧭',name:'题海领航员',desc:'全站累计完成 80 道题',reward:320,cur:s=>s.totalDone,max:80},
 {id:'q150',ico:'🌌',name:'星海开拓者',desc:'全站累计完成 150 道题',reward:480,cur:s=>s.totalDone,max:150},
 {id:'r10',ico:'🎯',name:'十拿九稳',desc:'累计答对或掌握 10 道题',reward:120,cur:s=>s.totalRight,max:10},
 {id:'r50',ico:'🏅',name:'百发百中',desc:'累计答对或掌握 50 道题',reward:240,cur:s=>s.totalRight,max:50},
 {id:'cross3',ico:'🌠',name:'全科制霸',desc:'模电、概率论、马原三门课均刷过题',reward:200,cur:s=>s.courses,max:3},
 {id:'clear1',ico:'✨',name:'星轨初成',desc:'首次通关任意一章、专题或整套真题',reward:160,cur:s=>s.clears,max:1},
 {id:'clear3',ico:'👑',name:'三界留名',desc:'累计通关 3 个章节、专题或整套真题',reward:320,cur:s=>s.clears,max:3},
 {id:'poke10',ico:'🐾',name:'Duang Duang 爱好者',desc:'戳刷题搭子头像 10 次',reward:80,cur:s=>s.pokes,max:10},
 {id:'switch1',ico:'🎭',name:'新搭子报道',desc:'在搭子面板切换过一次刷题搭子',reward:80,cur:s=>s.switched?1:0,max:1},
 {id:'night',ico:'🦉',name:'长夜列车乘客',desc:'在 23:00–05:00 时段仍坚持自习',reward:120,cur:s=>s.night?1:0,max:1},
 {id:'pull10',ico:'☄️',name:'首次十连',desc:'累计完成 10 次星穹跃迁',reward:160,cur:s=>s.pulls,max:10},
 {id:'gold1',ico:'🌟',name:'欧气降临',desc:'在跃迁中首次抽出 5★ 金光光锥',reward:160,cur:s=>s.has5?1:0,max:1}
]

// 高水位结算：每新增 1 题 +10 星琼，每新增答对/掌握 1 题 +5 星琼
let notifiedReady=new Set()
function syncProgress(silent=false){
 store=readStore()
 const hrNow=new Date().getHours()
 let changed=false
 if(!store.night&&(hrNow>=23||hrNow<5)){store.night=true;changed=true}
 const st=collectStats()
 if(st.totalDone>store.earnedQ){
  store.jades+=(st.totalDone-store.earnedQ)*10
  store.earnedQ=st.totalDone;changed=true
 }
 if(st.totalRight>store.earnedR){
  store.jades+=(st.totalRight-store.earnedR)*5
  store.earnedR=st.totalRight;changed=true
 }
 if(changed)saveStore()
 const ready=ACHS.filter(a=>!store.claimed[a.id]&&a.cur(st)>=a.max)
 if(!silent){
  for(const a of ready){
   if(!notifiedReady.has(a.id)){
    notifiedReady.add(a.id)
    if(a.id!=='welcome')showToast(a)
   }
  }
 }else{
  ready.forEach(a=>notifiedReady.add(a.id))
 }
 updateFab(ready.length)
 return {st,ready}
}

// 顶部成就达成浮条
let toastEl=null,toastTimer=0
function showToast(a){
 if(document.body.classList.contains('plain'))return
 if(!toastEl){
  toastEl=document.createElement('div')
  toastEl.className='warp-toast'
  toastEl.setAttribute('role','status')
  document.body.append(toastEl)
 }
 toastEl.innerHTML=`<div class="wt-ico">${a.ico}</div><div><b>成就达成 · ${a.name}</b><small>打开「跃迁」领取 +${a.reward} 星琼</small></div>`
 requestAnimationFrame(()=>toastEl.classList.add('show'))
 clearTimeout(toastTimer)
 toastTimer=setTimeout(()=>toastEl?.classList.remove('show'),3600)
}

// 左下角悬浮入口
const fab=document.createElement('button')
fab.type='button'
fab.className='warp-fab'
fab.setAttribute('aria-label','打开星琼成就与跃迁面板')
fab.innerHTML='<span class="wf-star">✦</span><span class="wf-num">0</span><span>跃迁</span><i class="wf-dot" aria-hidden="true"></i>'
const compact=matchMedia('(max-width: 1390px)')
function mountFab(){
 const room=document.querySelector('.room')
 const slot=compact.matches&&room?room:document.body
 if(fab.parentElement!==slot)slot.append(fab)
}
mountFab()
compact.addEventListener('change',mountFab)
window.addEventListener('study:room',mountFab)

function updateFab(readyCount){
 fab.querySelector('.wf-num').textContent=String(store.jades)
 fab.classList.toggle('has-claim',readyCount>0)
 const eq=byId.get(store.equipped)
 fab.title=(eq?'已装备「'+eq.name+'」 · ':'')+'星琼 '+store.jades+(readyCount?' · 有 '+readyCount+' 个成就待领取':'')
}

// 抽卡核心（5★ 25 抽大保底，18 抽起软保底；4★ 10 抽必出）
function rollOne(){
 store.pity5++;store.pity4++;store.pulls++
 const rate5=store.pity5>=25?1:store.pity5>=18?0.06+(store.pity5-17)*0.12:0.06
 let r=3
 const u=Math.random()
 if(u<rate5){r=5;store.pity5=0;store.pity4=0}
 else if(store.pity4>=10||u<rate5+0.18){r=4;store.pity4=0}
 const bucket=byRarity[r]
 // 优先略微偏向未拥有的 5★，提升复习站抽卡体验
 const unowned=r===5?bucket.filter(x=>!store.bag[x.id]):[]
 const candidates=unowned.length&&Math.random()<0.65?unowned:bucket
 const pick=candidates[Math.floor(Math.random()*candidates.length)]
 const isNew=!store.bag[pick.id]
 store.bag[pick.id]=(store.bag[pick.id]||0)+1
 const dupStar=isNew?0:(r===5?40:r===4?12:2)
 store.starlight+=dupStar
 if(r===5&&!store.equipped)store.equipped=pick.id
 return {item:pick,isNew,dupStar}
}

// 弹窗 UI
let modal=null,curTab='warp',lastPulls=null,animating=false
function ensureModal(){
 if(modal)return modal
 modal=document.createElement('dialog')
 modal.className='warp-modal'
 modal.setAttribute('aria-label','星穹成就与跃迁')
 modal.innerHTML=`<div class="wm-shell">
  <div class="wm-head">
   <div class="wm-title"><h2>✦ 星穹跃迁与成就</h2><span class="wm-eq" hidden></span></div>
   <div class="wm-res"><span class="wm-pill"><i>✦</i><b data-jades>0</b> 星琼</span><span class="wm-pill"><i>✴</i><b data-sl>0</b> 星芒</span><button type="button" class="wm-close" aria-label="关闭">×</button></div>
  </div>
  <div class="wm-tabs" role="tablist">
   <button type="button" role="tab" data-wtab="warp" aria-selected="true">星穹跃迁</button>
   <button type="button" role="tab" data-wtab="ach" aria-selected="false">成就奖励<span class="tab-badge" data-ach-badge hidden></span></button>
   <button type="button" role="tab" data-wtab="bag" aria-selected="false">图鉴与兑换</button>
  </div>
  <div class="wm-body"></div>
 </div>`
 document.body.append(modal)
 modal.querySelector('.wm-close').onclick=()=>modal.close()
 modal.addEventListener('click',e=>{
  if(e.target===modal){modal.close();return}
  const b=e.target.closest('button')
  if(!b)return
  if(b.dataset.wtab){curTab=b.dataset.wtab;renderModal();return}
  if(b.dataset.pull){doPull(Number(b.dataset.pull));return}
  if(b.dataset.claim){claimAch(b.dataset.claim);return}
  if(b.hasAttribute('data-claim-all')){claimAll();return}
  if(b.dataset.equip){
   store=readStore()
   if(!byId.has(b.dataset.equip)||!store.bag[b.dataset.equip])return
   store.equipped=store.equipped===b.dataset.equip?'':b.dataset.equip
   saveStore();renderModal();return
  }
  if(b.dataset.redeem){
   store=readStore()
   const it=byId.get(b.dataset.redeem)
   const cost=it?.r===5?60:20
   if(!it||store.bag[it.id]||it.r<4||store.starlight<cost)return
   store.starlight-=cost
   store.bag[it.id]=(store.bag[it.id]||0)+1
   if(!store.equipped)store.equipped=it.id
   saveStore();syncProgress(true);renderModal();return
  }
 })
 return modal
}

function claimAch(id){
 const {st}=syncProgress(true)
 const a=ACHS.find(x=>x.id===id)
 if(!a||store.claimed[id]||a.cur(st)<a.max)return
 store.claimed[id]=1
 store.jades+=a.reward
 saveStore()
 syncProgress(true)
 renderModal()
}
function claimAll(){
 const {ready}=syncProgress(true)
 if(!ready.length)return
 for(const a of ready){store.claimed[a.id]=1;store.jades+=a.reward}
 saveStore()
 syncProgress(true)
 renderModal()
}

function doPull(n){
 if(animating)return
 store=readStore()
 const cost=n*160
 if(store.jades<cost)return
 store.jades-=cost
 const results=Array.from({length:n},()=>rollOne())
 saveStore()
 syncProgress(false)
 lastPulls=results
 const maxR=Math.max(...results.map(x=>x.item.r))
 const reduced=matchMedia('(prefers-reduced-motion: reduce)').matches
 if(reduced){renderModal();return}
 animating=true
 renderModal(maxR)
 setTimeout(()=>{animating=false;renderModal()},1080)
}

function renderModal(cometR=0){
 const m=ensureModal()
 const {st,ready}=syncProgress(true)
 m.querySelector('[data-jades]').textContent=String(store.jades)
 m.querySelector('[data-sl]').textContent=String(store.starlight)
 const eqEl=m.querySelector('.wm-eq'),eq=byId.get(store.equipped)
 eqEl.hidden=!eq
 if(eq)eqEl.textContent='佩戴中：'+eq.ico+' '+eq.name
 const badge=m.querySelector('[data-ach-badge]')
 badge.hidden=!ready.length
 badge.textContent=String(ready.length)
 m.querySelectorAll('[data-wtab]').forEach(b=>b.setAttribute('aria-selected',String(b.dataset.wtab===curTab)))
 const body=m.querySelector('.wm-body')
 if(temporary&&!m.querySelector('[data-temp]'))m.querySelector('.wm-head').insertAdjacentHTML('afterend','<small data-temp role="status" style="display:block;padding:8px 16px;color:#fff;background:#8a3a24">本机存储不可用。此页的星琼和收藏变更将在离开后丢失。</small>')

 if(curTab==='warp'){
  const owned5=byRarity[5].filter(x=>store.bag[x.id]>0).length
  const ownedAll=POOL.filter(x=>store.bag[x.id]>0).length
  let stageHtml=''
  if(cometR){
   const label=cometR===5?'✦ 金光显现 · 五星降临 ✦':cometR===4?'✦ 紫光闪烁 · 奇物显现 ✦':'✦ 跃迁进行中… ✦'
   stageHtml=`<div class="warp-stage r${cometR}"><div class="warp-comet r${cometR}"><div class="beam"></div><div class="flare"></div><span>${label}</span></div></div>`
  }else if(lastPulls){
   const maxR=Math.max(...lastPulls.map(x=>x.item.r))
   stageHtml=`<div class="warp-stage r${maxR}"><div class="warp-results${lastPulls.length===1?' single':''}">${lastPulls.map((x,i)=>`<button type="button" class="w-card r${x.item.r}" data-equip="${x.item.id}" style="animation-delay:${i*55}ms" title="点击佩戴或卸下">${x.isNew?'<span class="wc-tag">NEW</span>':''}<div class="wc-stars">${'★'.repeat(x.item.r)}</div><div class="wc-ico">${x.item.ico}</div><b>${x.item.name}</b><small>${x.item.type}</small>${x.dupStar?`<span class="wc-dup">+${x.dupStar} 星芒</span>`:''}</button>`).join('')}</div></div>`
  }else{
   stageHtml=`<div class="warp-stage"><div style="text-align:center;color:#b8c8df;font-size:14px;line-height:1.9">刷模电、概率论、马原均可自动积攒星琼（每题 +10，答对再 +5）。<br>去「成就奖励」领取 <b style="color:#f7d983">登车礼 1600 星琼</b> 即可先来一发十连！</div></div>`
  }
  body.innerHTML=`<div class="warp-banner">
   <div class="wb-kicker">✦ 模拟考场 · 复习限定跃迁</div>
   <h3>星穹复习卡池 · 考场护身光锥</h3>
   <p>每 25 抽至少一件 5★，每 10 抽至少一件 4★ 或以上。所有刷题搭子均可免费选择。</p>
   <div class="warp-pity"><span>距 5★ 保底：<b>${25-store.pity5}</b> 抽</span><span>距 4★ 及以上保底：<b>${10-store.pity4}</b> 抽</span><span>已收集图鉴：<b>${ownedAll}/${POOL.length}</b>（5★ ${owned5}/${byRarity[5].length}）</span><span>累计跃迁：<b>${store.pulls}</b> 次</span></div>
   <div class="warp-actions">
    <button type="button" class="warp-btn soft" data-pull="1" ${store.jades<160||animating?'disabled':''}>跃迁 1 次 <small>✦ 160</small></button>
    <button type="button" class="warp-btn" data-pull="10" ${store.jades<1600||animating?'disabled':''}>跃迁 10 次 <small>✦ 1600</small></button>
   </div>
  </div>${stageHtml}<p class="wm-note">纯站内复习激励玩具：无真实星琼与实物发放，无任何充值，数据仅保存于本机浏览器。</p>`
 }else if(curTab==='ach'){
  const doneCnt=ACHS.filter(a=>store.claimed[a.id]).length
  body.innerHTML=`<div class="ach-bar"><span>已领取成就 <b>${doneCnt} / ${ACHS.length}</b>　·　跨模电、概率论、马原累计完成 <b>${st.totalDone}</b> 题</span>${ready.length?`<button type="button" class="ach-act" data-claim-all>一键领取全部 (${ready.reduce((v,a)=>v+a.reward,0)} 星琼)</button>`:''}</div>
  <div class="ach-grid">${ACHS.map(a=>{
   const val=Math.min(a.cur(st),a.max),ok=val>=a.max,cl=!!store.claimed[a.id]
   return `<div class="ach-card${cl?' claimed':ok?' ready':''}">
    <div class="ach-ico">${a.ico}</div>
    <div class="ach-info"><b>${a.name}</b><small>${a.desc}（${val}/${a.max}）</small><div class="ach-prog"><i style="width:${100*val/a.max}%"></i></div></div>
    ${cl?'<span class="ach-act done">已领取</span>':ok?`<button type="button" class="ach-act" data-claim="${a.id}">+${a.reward} ✦</button>`:`<span class="ach-act lock">+${a.reward} ✦</span>`}
   </div>`
  }).join('')}</div><p class="wm-note">之前已经刷完的题目已自动折算进星琼与成就进度。</p>`
 }else{
  const sec=(r,title,cost)=>`<div class="bag-sec"><h4><span>${title}</span><small>${byRarity[r].filter(x=>store.bag[x.id]>0).length} / ${byRarity[r].length}</small></h4><div class="bag-grid">${byRarity[r].map(x=>{
   const cnt=store.bag[x.id]||0,eq=store.equipped===x.id
   return `<div class="bag-item r${r}${cnt?'':' locked'}">
    <div class="bag-top"><span class="bi-ico">${x.ico}</span><b>${x.name}</b><span class="bi-cnt">${cnt?'×'+cnt:'未收集'}</span></div>
    <p>${x.desc}</p>
    <div class="bag-foot">${cnt?`<button type="button" class="${eq?'on':''}" data-equip="${x.id}">${eq?'已佩戴 ✓':'佩戴护身符'}</button>`:cost?`<button type="button" data-redeem="${x.id}" ${store.starlight<cost?'disabled':''}>星芒兑换 (${cost} ✴)</button>`:'<button type="button" disabled>跃迁获取</button>'}</div>
   </div>`
  }).join('')}</div></div>`
  body.innerHTML=sec(5,'⭐⭐⭐⭐⭐ 考场光锥（60 星芒可自选兑换）',60)+sec(4,'⭐⭐⭐⭐ 复习奇物（20 星芒可自选兑换）',20)+sec(3,'⭐⭐⭐ 列车补给',0)+'<p class="wm-note">重复抽到收藏品会自动转化为星芒，可在图鉴中直接兑换未收集的光锥与奇物。</p>'
 }
}

fab.onclick=()=>{
 const {ready}=syncProgress(true)
 if(ready.length&&!store.claimed.welcome)curTab='ach'
 const m=ensureModal()
 renderModal()
 m.showModal()
}

// 监听全站刷题点击、戳搭子、换搭子与跨页存储更新
let scanTimer=0
function scheduleScan(){clearTimeout(scanTimer);scanTimer=setTimeout(()=>syncProgress(false),160)}
document.addEventListener('click',e=>{
 if(e.target.closest('.room .buddy,.room .talk,.hero-face,.reaction .mine,#chibi')){
  store=readStore()
  store.pokes++
  saveStore()
 }
 scheduleScan()
},true)
addEventListener('study:buddy',()=>{
 store=readStore()
 if(!store.switched){store.switched=true;saveStore()}
 scheduleScan()
})
addEventListener('study:progress',scheduleScan)
addEventListener('change',scheduleScan)
addEventListener('toggle',scheduleScan,true)
addEventListener('pageshow',scheduleScan)
window.addEventListener('storage',e=>{
 if(e.key===KEY&&modal?.open&&!animating)renderModal()
 else if(!e.key||e.key.startsWith('sr_')&&e.key!=='sr_room_id_v1')scheduleScan()
})
syncProgress(true)
})()
