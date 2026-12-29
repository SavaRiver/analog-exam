'use strict';
const $=x=>document.querySelector(x), root=$('#main'), key='sr_topic_'+topic+'_v1';
let state={},local=true;
try{state=JSON.parse(localStorage.getItem(key))||{}}catch{local=false}
const wrong=()=>questions.map((q,i)=>i).filter(i=>state[i]===false);
const todo=()=>questions.findIndex((q,i)=>state[i]===undefined);
let mode=location.hash==='#quiz'?'quiz':'learn',unit=0,n=Math.max(0,todo()),review=[],selected=-1;
const letters='ABCD';
function questionFromLink(){
 const i=Number(location.hash.match(/^#quiz-(\d+)$/)?.[1])-1;
 if(!(i>=0&&i<questions.length))return false;
 mode='quiz';n=i;selected=-1;back='';return true
}
function math(s){
 return s.replace(/@([^@]+)@/g,(_,f)=>{
  const code=f.replaceAll('~','\\')
  return window.katex?katex.renderToString(code,{throwOnError:false}):code.replaceAll('&','&amp;').replaceAll('<','&lt;')
 })
}
function fig(id,label){return `<figure><figcaption>${label}<span>点图放大</span></figcaption><button class="pic" data-img="${id}" aria-label="放大${label}"><img src="${drawings[id]}" alt="${label}"></button></figure>`}
function score(){
 let count=questions.filter((q,i)=>state[i]===true).length;
 $('#progress').innerHTML=`已答对 ${count} / ${questions.length}　待订正 ${wrong().length}<progress value="${count}" max="${questions.length}" aria-label="已答对"></progress>`
}
function nav(){
 let i=0;
 return '<aside>'+groups.map(([name,...items])=>`<div class="group"><small>${name}</small>${items.map(s=>`<button class="${unit===i?'active':''}" data-unit="${i++}">${s}</button>`).join('')}</div>`).join('')+'</aside>'
}
function quiz(){
 const ids=mode==='retry'?review:questions.map((q,i)=>i);
 if(!ids.length)return '<section><h2>当前没有错题</h2><p>答错的题会自动记在这里，重做答对后移出。</p><button class="go" data-mode="quiz">去逐题练习</button></section>';
 let [tag,title,id,opts,ans,why,ref]=questions[n],idx=ids.indexOf(n);
 let marked=selected>=0;
 const btn=(i)=>`<button class="${i===n?'current ':''}${state[i]===true?'right':state[i]===false?'wrong':''}" data-q="${i}" aria-label="第 ${i+1} 题${state[i]===true?' 已答对':state[i]===false?' 待订正':''}">${i+1}</button>`
 let s=`<aside><div class="row"><small>${mode==='quiz'?'全部练习':'本轮错题'} · ${idx+1} / ${ids.length}</small><span class="sub">${local?'绿色已答对，红色待订正 · 进度保存在本机':'浏览器未开启本地存储，本次进度仅在当前页有效'}</span></div><div class="numbers">${ids.map(btn).join('')}</div></aside>
 <section><div class="row"><small>第 ${n+1} 题　/　${tag}</small><button data-ref="${ref}">查看对应图解</button></div>
 <h3 style="margin-top:14px">${title}</h3>${id?'<div class="one">'+fig(id,'题图 '+(n+1))+'</div>':''}
 <div class="opts">${opts.map((o,i)=>`<button data-option="${i}" ${marked?'disabled':''} class="${marked&&i===ans?'yes':selected===i?'no':''}"><i>${letters[i]}</i><span>${o}</span></button>`).join('')}</div>
 <div aria-live="polite">${marked?`<div class="answer ${selected===ans?'':'miss'}"><b>${selected===ans?'答对了':'再看一步，正确答案是 '+letters[ans]}</b>${why.split('|').map(line=>'<p>'+line+'</p>').join('')}</div>`:''}</div>
 <div class="row"><button data-q="${ids[idx-1]}" ${idx===0?'disabled':''}>上一题</button>${marked?'<button data-q="'+n+'">再做一次</button>':''}
 ${idx+1<ids.length?`<button class="go" data-q="${ids[idx+1]}">${marked?'下一题':'先跳过'} →</button>`:`<button class="go" data-mode="${todo()>=0?'quiz':wrong().length?'retry':'learn'}">${todo()>=0?'继续未答题':wrong().length?'复习错题':'全部答对，回到图解 ✓'}</button>`}</div></section>`;
 return s
}
let back='';
function render(top=false){
 score();document.querySelectorAll('.modes button').forEach(b=>{b.classList.toggle('active',mode===b.dataset.mode);b.setAttribute('aria-pressed',mode===b.dataset.mode)});
 root.innerHTML=math(mode==='learn'?(back?'<p><button data-return>← 返回刚才的题目</button></p>':'')+nav()+lesson(unit)+`<div class="row"><button data-unit="${(unit+1)%groups.reduce((s,g)=>s+g.length-1,0)}">下一张图解 →</button><button data-mode="quiz" class="go">逐题练习 →</button></div>`:quiz());
 if(typeof updateLab==='function')updateLab();
 if(mode!=='learn'){
  history.replaceState(null,'','#quiz-'+(n+1));
  window.dispatchEvent(new CustomEvent('desk-question',{detail:'quiz-'+(n+1)}))
 }else if(location.hash.startsWith('#quiz'))history.replaceState(null,'',location.pathname+location.search);
 if(top&&$('.modes').getBoundingClientRect().top<0)$('.modes').scrollIntoView()
}
document.addEventListener('click',e=>{
 const btn=e.target.closest('button');if(!btn||!btn.closest('#main,.modes,#zoom'))return;let d=btn.dataset;
 if(d.img){$('#zoom img').src=drawings[d.img];$('#zoom img').alt=btn.getAttribute('aria-label');$('#zoom').showModal();return}
 if(btn.closest('dialog')){$('#zoom').close();return}
 if(d.mode){
  if(mode===d.mode&&btn.closest('.modes')&&mode!=='retry')return;mode=d.mode;back='';selected=-1;
  if(mode==='retry'){review=wrong();n=review[0]??0}
  if(mode==='quiz')n=todo()>=0?todo():0
 }else if(d.unit!==undefined){unit=+d.unit}
 else if(d.ref!==undefined){back=mode;unit=+d.ref;mode='learn'}
 else if(d.return!==undefined){mode=back;back=''}
 else if(d.q!==undefined){n=+d.q;selected=-1}
 else if(d.option!==undefined){
  selected=+d.option;state[n]=selected===questions[n][4];
  try{state={...JSON.parse(localStorage.getItem(key)||'{}'),[n]:state[n]};localStorage.setItem(key,JSON.stringify(state))}catch{local=false}
  render();let a=$('.answer');if(a.getBoundingClientRect().bottom>innerHeight)a.scrollIntoView({block:'center'});return
 }else return;
 render(true)
});
$('#zoom').onclick=e=>{if(e.target===$('#zoom'))$('#zoom').close()};
addEventListener('hashchange',()=>{if(questionFromLink())render(true)});
addEventListener('storage',e=>{
 if(e.key!==key)return
 try{state=JSON.parse(e.newValue||'{}');score()}catch{local=false}
})
render(questionFromLink());
