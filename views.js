(() => {
const key = 'sr_view_mode'
const modes = {star:'星穹版', plain:'正常版', frog:'奶蛙版'}
const root = document.documentElement
const initialTitle = document.title
var PLAIN_RULES=[
  ['.hero .brand', '按知识点分类 · 10 个模块'],
  ['.hero h1 em', '按知识点分类'],
  ['.hero .sub', '天津大学《模拟电子技术基础 1》历年期末真题（2018–19 / 2019–20 / 2020–21 的 A、B 卷与备用卷，+ 2025–26 第 1 学期《模拟电子技术基础 2》回忆版 8 道大题），按姬清影 166 集知识点分成 10 个模块。点进去刷题，「解锁解析」看完整分步解答（LaTeX 公式），看过一题进度就涨一格。每个模块还收了老师 PPT 课件例题与练习；《仪器电子学1》习题目录 42 题按章归入 7 个模块，用的是《学习辅导与习题解答》原书裁剪（题干 + 解答合一，C 节）。'],
  ['.topbar .back', '← 目录'],
  ['.track .lbl', function(el){ return document.querySelector('.hero') ? '刷题进度' : '本模块进度'; }]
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
  document.querySelectorAll('.mhead .sub, .hero .brand').forEach(function(){});
  document.querySelectorAll('html[data-title-star] footer').forEach(function(f){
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
  document.title=(plain ? root.dataset.titlePlain : root.dataset.titleStar) || initialTitle
  if(mode==='frog') document.title+=' · 奶蛙版'
  picker.querySelectorAll('button').forEach(b=>b.setAttribute('aria-pressed', String(b.dataset.mode===mode)))
  current=mode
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
document.body.prepend(picker)
let current, transition, revision=0
const reduced=matchMedia('(prefers-reduced-motion: reduce)')
function readMode(){
  try{
    const saved=localStorage.getItem(key)
    if(Object.hasOwn(modes,saved)) return saved
  }catch{}
  return 'star'
}
function choose(mode,button){
  const id=++revision
  transition?.skipTransition()
  if(mode===current) return
  function update(){
    if(id!==revision) return
    // Keep the visible question anchored when a header or card changes height.
    const anchor=scrollY>100 && document.elementFromPoint(innerWidth/2,innerHeight/3)?.closest('.card,.xcard,.zone,.sheet,details')
    const top=anchor && anchor.getBoundingClientRect().top
    applyView(mode)
    if(anchor) scrollBy({top:anchor.getBoundingClientRect().top-top,behavior:'instant'})
    if(button) try{localStorage.setItem(key,mode)}catch{}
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
applyView(readMode())
addEventListener('storage',e=>{if(e.key===key) choose(readMode())})
addEventListener('pageshow',e=>{if(e.persisted) choose(readMode())})
})()
