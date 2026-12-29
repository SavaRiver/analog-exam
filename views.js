(() => {
// The companion script loads after the question bank. Keep fast completions until it is ready.
window.showMissionClear ??= function pendingClear(spec){
  window.addEventListener('study:room',()=>{
    if(window.showMissionClear!==pendingClear)window.showMissionClear?.(spec)
  },{once:true})
}
const key = 'sr_view_mode'
const modes = {star:'星穹版', plain:'正常版', frog:'奶蛙版'}
const root = document.documentElement
const initialTitle = document.title
var PLAIN_RULES=[
  ['.hero .brand', '按知识点分类 · 10 个模块'],
  ['.hero h1 em', '分章练习'],
  ['.topbar .back', '← 目录'],
  ['.track .lbl', '看过解析']
];
function applyView(mode){
  const plain = mode !== 'star';
  document.body.classList.toggle('frog', mode === 'frog');
  document.body.classList.toggle('plain', plain);
  document.querySelectorAll('.topbar .brand:not(.hero .brand)').forEach(function(el){
    if(!el.hasAttribute('data-star-txt')) el.setAttribute('data-star-txt', el.textContent);
    if(plain){
      var lnk=el.closest('.topbar') && el.closest('.topbar').querySelector('.back');
      el.textContent = lnk ? '✦ 仪器电子学 1 · 模电真题' : '✦ 仪器电子学 1 · 模电真题刷题';
    } else el.textContent=el.getAttribute('data-star-txt');
  });
  PLAIN_RULES.forEach(function(r){
    document.querySelectorAll(r[0]).forEach(function(el){
      if(!el.hasAttribute('data-star-txt')) el.setAttribute('data-star-txt', el.textContent);
      if(el.matches('.hero .brand') && !el.getAttribute('data-star-txt').length) return;
      if(plain){ el.textContent = (typeof r[1]==='function') ? r[1](el) : r[1]; }
      else el.textContent = el.getAttribute('data-star-txt');
    });
  });
  document.querySelectorAll('.zone .znum').forEach(function(n){
    if(!n.hasAttribute('data-star-txt')) n.setAttribute('data-star-txt', n.textContent);
    if(plain){ var num=(n.getAttribute('data-star-txt').match(/\d+/)||[''])[0]; n.textContent='模块 '+num; }
    else n.textContent=n.getAttribute('data-star-txt');
  });
  document.querySelectorAll('html[data-title-star] footer').forEach(function(f){
    if(f.childElementCount)return
    if(!f.hasAttribute('data-star-txt')) f.setAttribute('data-star-txt', f.textContent);
    if(plain) f.textContent=f.getAttribute('data-star-txt').replace(/\s*·\s*星穹刷题列车.*$/,'');
    else f.textContent=f.getAttribute('data-star-txt');
  });
  document.querySelectorAll('.mhead .meta').forEach(function(m){
    if(!m.hasAttribute('data-star-txt')) m.setAttribute('data-star-txt', m.innerHTML);
    if(plain){
      var tmp=document.createElement('div'); tmp.innerHTML=m.getAttribute('data-star-txt');
      tmp.querySelectorAll('.locpill').forEach(function(p){p.remove();});
      m.innerHTML=tmp.innerHTML;
    } else m.innerHTML=m.getAttribute('data-star-txt');
  });
  if(mode==='frog'){
    const hero=document.querySelector('.hero h1 em')
    if(hero) hero.textContent='奶蛙自习室'
  }
  const logo=document.querySelector('body[data-course] header .logo')
  if(logo){
    if(!logo.dataset.starHtml) logo.dataset.starHtml=logo.innerHTML
    if(mode==='frog') logo.innerHTML='<img src="milk/00.webp" alt="" style="width:28px;height:28px;object-fit:contain">奶蛙自习室'
    else if(plain) logo.textContent='天津大学 · 复习题库'
    else logo.innerHTML=logo.dataset.starHtml
  }
  document.title=(plain ? root.dataset.titlePlain : root.dataset.titleStar) || (plain?initialTitle.split(' · ')[0]+' · 复习题库':initialTitle)
  if(mode==='frog') document.title+=' · 奶蛙版'
  picker.querySelectorAll('button').forEach(b=>b.setAttribute('aria-pressed', String(b.dataset.mode===mode)))
  current=mode
  syncVideo()
}

const picker=document.createElement('div')
picker.className='view-picker'
picker.setAttribute('role','group')
picker.setAttribute('aria-label','页面主题')
for(const [mode,label] of Object.entries(modes)){
  const button=document.createElement('button')
  button.type='button'
  button.dataset.mode=mode
  button.textContent=label
  button.addEventListener('click',()=>choose(mode,button))
  picker.append(button)
}
const ch=document.querySelector('body[data-course] header')
if(ch) ch.insertBefore(picker, ch.lastElementChild)
else document.body.prepend(picker)
let current, transition, revision=0
const reduced=matchMedia('(prefers-reduced-motion: reduce)')
function readMode(){
  try{
    const saved=localStorage.getItem(key)
    if(Object.prototype.hasOwnProperty.call(modes,saved)) return saved
  }catch{}
  return 'star'
}
function choose(mode,button){
  const id=++revision
  transition?.skipTransition()
  if(button) try{localStorage.setItem(key,mode)}catch{}
  if(mode===current) return
  function update(){
    if(id!==revision) return
    // Keep the visible question anchored when a header or card changes height.
    const anchor=scrollY>100 && document.elementFromPoint(innerWidth/2,innerHeight/3)?.closest('article.q,.card,.xcard,.zone,.sheet,details')
    const top=anchor && anchor.getBoundingClientRect().top
    applyView(mode)
    if(anchor) scrollBy({top:anchor.getBoundingClientRect().top-top,behavior:'instant'})
  }
  if(!button || reduced.matches || !document.startViewTransition) return update()
  const r=button.getBoundingClientRect()
  const x=r.left+r.width/2, y=r.top+r.height/2
  const radius=Math.hypot(Math.max(x,innerWidth-x),Math.max(y,innerHeight-y))
  root.style.setProperty('--reveal-at',x+'px '+y+'px')
  root.style.setProperty('--reveal-size',Math.ceil(radius)+'px')
  transition=document.startViewTransition(update)
  transition.ready.catch(()=>{}) // Rapid selections can skip a pending snapshot.
}
// Family portraits and silent footage sourced from https://milkyfrog.com/#family
const family = ['奶蛙','小奶蛙','奶蛋','奶鼠','奶粉','奶狗','奶豆','奶屎','豆奶','奶鸡','奶格玛','奶猫','奶鱼','大耳奶兜','奶神','奶天使','奶跳蛙']
function portrait(el,id){
  if(!el) return
  el.style.setProperty('--family','url("milk/'+String(id).padStart(2,'0')+'.webp")')
  el.style.setProperty('--family-name','" · '+family[id]+'"')
}
document.querySelectorAll('.zone').forEach(el=>portrait(el,Number(el.dataset.mid.slice(1))))
const moduleId=location.pathname.match(/module-M(\d+)\.html$/)
if(moduleId) portrait(document.querySelector('.mhead'),Number(moduleId[1]))
document.querySelectorAll('.mock-link,.wave-link').forEach((el,i)=>portrait(el,[14,11,12,13,15][i]))

const hero=document.querySelector('.hero')
let syncVideo=()=>{}
if(hero){
  const button=document.createElement('button')
  button.className='frog-player'
  button.type='button'
  const video=document.createElement('video')
  video.loop=video.muted=video.playsInline=true
  video.disablePictureInPicture=true
  video.setAttribute('aria-hidden','true')
  button.append(video)
  hero.append(button)
  let visible=false, paused=reduced.matches
  syncVideo=()=>{
    button.title=paused?'播放奶蛙大笑':'暂停奶蛙大笑'
    button.setAttribute('aria-label',button.title)
    if(current!=='frog'||paused||!visible||document.hidden) return video.pause()
    if(!video.src) video.src='naiwa.mp4'
    video.play().catch(e=>{
      if(e.name!=='AbortError'){paused=true;syncVideo()}
    })
  }
  video.addEventListener('playing',()=>video.classList.add('loaded'))
  button.onclick=()=>{paused=!paused;syncVideo()}
  reduced.addEventListener('change',()=>{paused=reduced.matches;syncVideo()})
  document.addEventListener('visibilitychange',syncVideo)
  if(window.IntersectionObserver)new IntersectionObserver(([entry])=>{visible=entry.isIntersecting;syncVideo()}).observe(button)
}

applyView(readMode())
addEventListener('storage',e=>{if(e.key===key) choose(readMode())})
addEventListener('pageshow',e=>{if(e.persisted) choose(readMode())})
})()
