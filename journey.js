(() => {
  const stops=[["departure","启程","https://media.wallpaperengine.space/posters/v1/astral-express-honkai-star-rail.webp"],["herta","空间站「黑塔」","https://cdn.mos.cms.futurecdn.net/jZ9Ew6U9npun5g2aR4TZzZ.jpg"],["belobog","雅利洛-VI","https://pic.kts.g.mi.com/39aebb153a93f8f49cf571bbf61246ea7079236217477807957.png"],["luofu","仙舟「罗浮」","https://act-upload.hoyoverse.com/event-ugc-hoyowiki/2025/03/27/445751243/2f96550388e4305cb8da45fc3167afdc_2816454684996313174.png"],["sanctum","仙舟「罗浮」","https://upload-static.hoyoverse.com/hoyolab-wiki/2023/08/29/327648380/01ccb17cfb2ed6a7ce1046156576db57_880023014048972718.png"],["okhema","翁法罗斯","https://img1.gamersky.com/image2025/01/20250123_msl_535_5/14.jpg"],["amphoreus","翁法罗斯","https://static.beebom.com/wp-content/uploads/2024/12/Amphoreus-Honkai-Star-Rail-City.jpg?quality=75&strip=all"],["planarcadia","二相乐园","https://static.icy-veins.com/images/honkai-star-rail/general/planarcadia-hub/planarcadia.webp"],["penacony","匹诺康尼","https://news.yxrb.net/uploadfile/2024/0207/76cee3d0c6b59.png"],["snow","雅利洛-VI","https://s.yimg.com/ny/api/res/1.2/YC8fiD6PqpNgV.5R9wsA5Q--/YXBwaWQ9aGlnaGxhbmRlcjtoPTY2Ng--/https%3A/s.yimg.com/os/creatr-uploaded-images/2022-06/a0141630-ed6a-11ec-beb7-ba336c1d8cba"],["express","星穹列车","https://blog.playstation.com/tachyon/2024/11/83a7e07f66e3e5193b64f6c55f83a35d8f3a9e6b-scaled.jpeg"]]
  const topics=['首页','半导体器件与二极管','基本放大电路','场效应管','差分放大与电流源','频率响应','功率放大电路','反馈放大电路','运放应用与运算电路','信号处理与产生电路','直流稳压电源']
  const at=+document.documentElement.dataset.stop
  const body=document.body
  const shell=document.querySelector('body > main, body > .wrap')
  if(!shell||!stops[at])return
  function el(tag,name,html){
    const b=document.createElement(tag)
    b.className=name;b.innerHTML=html
    return b
  }
  const no=k=>String(k).padStart(2,'0')
  const view=el('button','atlas-button','<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.6" aria-hidden="true"><rect x="3" y="5" width="18" height="14" rx="2"/><circle cx="16" cy="9" r="1.5"/><path d="m3 17 6-6 5 5 3-3 4 4"/></svg>沿途风景')
  view.type='button';view.setAttribute('aria-haspopup','dialog')
  const hero=shell.querySelector('.hero,.mhead')
  if(hero){
    hero.append(view)
    if(at)hero.querySelector('h1').before(el('div','map-label',stops[at][1]))
  }else{
    const bar=el('div','map-mast','<span class="map-label">'+stops[at][1]+'</span>')
    bar.append(view)
    shell.classList.add('map-shell')
    const nav=shell.querySelector('.topbar,nav')
    if(nav)nav.after(bar)
    else shell.prepend(bar)
  }
  const credits=el('div','rail-credits','《崩坏：星穹铁道》非官方学习站　<button type="button">场景来源与版权</button>')
  shell.append(credits)
  const d=el('dialog','rail-gallery',
    '<img alt=""><div class="rail-tools"><span></span><button type="button" aria-label="关闭风景">×</button></div>'+
    '<div class="rail-info"><div aria-live="polite"><small></small><h2></h2><a></a></div><div class="arrows"><button aria-label="上一景">←</button><button aria-label="下一景">→</button></div></div>'+
    '<div class="rail-legal" hidden><h2>沿途风景</h2><p>本站为非商业学习项目，与游戏官方无关联。游戏场景及角色素材来自《崩坏：星穹铁道》。下列链接指向各背景的图片来源。</p><div class="sources"></div>'+
    '<p>© All rights reserved by miHoYo. Other properties and any right, title, and interest thereof and therein (intellectual property rights included) not derived from Honkai: Star Rail belong to their respective owners.</p></div>')
  body.append(d)
  d.setAttribute('aria-label','沿途风景与场景来源')
  const q=s=>d.querySelector(s)
  const legal=q('.rail-legal'), img=q('img')
  stops.forEach(([,name,url],k)=>{
    const a=el('a','',no(k)+'　'+(k?name+' · '+topics[k]:'登录画面 · 星穹列车')+' ↗')
    a.href=url;a.rel='noreferrer';a.target='_blank'
    q('.sources').append(a)
  })
  let current=at
  function show(k){
    current=(k+stops.length)%stops.length
    const [slug,name]=stops[current]
    img.src='scenery/'+slug+'.svg'
    img.alt=current?name:'星穹列车'
    q('.rail-tools span').textContent='沿途风景　/　'+no(current+1)+' · '+stops.length
    q('small').textContent=current?'站点 '+no(current):'启程'
    q('.rail-info h2').textContent=img.alt
    const a=q('.rail-info a')
    a.href=current?'module-M'+current+'.html':'index.html'
    a.textContent=topics[current]+' →'
  }
  function open(copyright){
    legal.hidden=!copyright
    d.classList.toggle('legal-open',copyright)
    if(!copyright)show(at)
    else q('.rail-tools span').textContent='场景来源与版权'
    d.showModal()
    legal.scrollTop=0
  }
  view.onclick=()=>open(false)
  credits.querySelector('button').onclick=()=>open(true)
  q('.rail-tools button').onclick=()=>d.close()
  q('.arrows button').onclick=()=>show(current-1)
  q('.arrows button:last-child').onclick=()=>show(current+1)
  d.addEventListener('keydown',e=>{
    if(!legal.hidden)return
    if(e.key==='ArrowLeft'||e.key==='ArrowRight'){
      e.preventDefault();show(current+(e.key==='ArrowLeft'?-1:1))
    }
  })
  let x,y
  d.addEventListener('touchstart',e=>{x=e.touches[0].clientX;y=e.touches[0].clientY},{passive:true})
  d.addEventListener('touchend',e=>{
    const dx=e.changedTouches[0].clientX-x
    if(legal.hidden&&Math.abs(dx)>55&&Math.abs(dx)>Math.abs(e.changedTouches[0].clientY-y))show(current+(dx<0?1:-1))
  },{passive:true})
  d.addEventListener('click',e=>{if(e.target===d)d.close()})
  new MutationObserver(()=>{if(d.open&&body.classList.contains('plain'))d.close()}).observe(body,{attributeFilter:['class']})
})()