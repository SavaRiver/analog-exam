// Shared study interactions. This module never reads or changes answers.
(() => {
  'use strict'
  const reduced = matchMedia('(prefers-reduced-motion: reduce)')
  const fine = matchMedia('(hover:hover) and (pointer:fine)')
  const home = document.querySelector('body[data-page=home] .hero')
  const canMove = () => !reduced.matches && !document.hidden
  const choose = (s) => document.querySelector(s)
  const playing = new WeakMap()
  function animate(el,frames,duration) {
    if (!el?.animate || !canMove()) return
    playing.get(el)?.cancel()
    const a = el.animate(frames,{duration,easing:'ease-out'})
    playing.set(el,a)
  }

  // Short, bounded bursts. Never keep detached quiz buttons or a permanent canvas.
  let sparks = []
  function scatter(el, big=false) {
    if (!el || !canMove() || !Element.prototype.animate || !el.isConnected) return
    const box = el.getBoundingClientRect()
    if (!box.width || box.top>innerHeight || box.bottom<0) return
    const x = box.left+Math.min(box.width/2, big ? 28 : 92)
    const y = box.top+Math.min(box.height/2,30)
    const palette = document.body.classList.contains('frog') ?
      ['#ed9b2c','#56af68','#ffca31'] : ['#ffb344','#62bccc','#dd7d68','#a48aea']
    for (const old of sparks) old.cancel()
    sparks = []
    const count = fine.matches ? (big ? 12 : 8) : 5
    for (let i=0;i<count;i++) {
      const angle = (i/count+.02)*2*Math.PI
      const distance = (big?48:34)+Math.random()*22
      const size = i%3===0?5:8+Math.random()*6
      const particle = document.createElement('i')
      particle.className='study-spark'+(i%3===0?' dot':'')
      particle.setAttribute('aria-hidden','true')
      particle.style.cssText='width:'+size+'px;height:'+size+'px;left:'+(x-size/2)+'px;top:'+(y-size/2)+'px;color:'+palette[i%palette.length]
      document.body.append(particle)
      function at(f,scale) {
        const dx = Math.cos(angle)*distance*f
        const dy = Math.sin(angle)*distance*f-18*Math.sin(Math.PI*f)+7*f*f
        return 'translate('+dx+'px,'+dy+'px) rotate('+(f*100)+'deg) scale('+scale+')'
      }
      const a = particle.animate([
        {transform:at(.22,0),opacity:0},{transform:at(.56,1),opacity:1,offset:.26},
        {transform:at(.86,.76),opacity:.97,offset:.64},{transform:at(1,0),opacity:0}
      ],{duration:520+Math.random()*220,easing:'ease-out',fill:'both'})
      a.oncancel=a.onfinish=()=>particle.remove()
      sparks.push(a)
    }
  }

  // The mascot already defines its original 'duang' keyframes on all station pages.
  // Restart on each click, including Enter/Space routed through desk.js.
  const chibi=choose('#chibi')
  if(chibi){
    chibi.addEventListener('animationend', e=>{
      if(e.target===chibi && e.animationName==='duang')chibi.classList.remove('talk')
    })
    chibi.addEventListener('click',()=>{
      chibi.classList.remove('talk')
      if(!canMove())return
      void chibi.offsetWidth
      chibi.classList.add('talk')
      scatter(chibi,true)
    })
  }
  const buddy=choose('.room .buddy')
  buddy?.addEventListener('click',()=>{
    scatter(buddy,true)
    animate(buddy,[
      {transform:'none'},{transform:'translateY(4px) scale(1.19,.78) rotate(-6deg)',offset:.18},
      {transform:'translateY(-11px) scale(.88,1.18) rotate(6deg)',offset:.41},
      {transform:'translateY(2px) scale(1.09,.91)',offset:.62},
      {transform:'translateY(-3px) scale(.97,1.04)',offset:.79},{transform:'none'}
    ],620)
    animate(choose('.room-talk'),[{opacity:.4,translate:'0 4px'},{opacity:1,translate:'0 0'}],245)
  })

  if (home) {
    const orbit=home.querySelector('.orbit')
    const scene=home.querySelector('.night-ride')
    const toggle=home.querySelector('.sky-toggle')
    let visible=true, paused=false
    const pauseKey='sr_sky_paused'
    try{paused=localStorage.getItem(pauseKey)==='1'}catch{}
    function sync(){
      const resting=paused || !visible || !canMove() || document.body.classList.contains('frog')
      orbit.classList.toggle('resting',resting)
      if(resting || document.body.classList.contains('plain'))scene.pauseAnimations?.()
      else scene.unpauseAnimations?.()
      toggle.hidden=reduced.matches
      toggle.classList.toggle('paused',paused)
      toggle.title=paused?'播放背景动画':'暂停背景动画'
      toggle.setAttribute('aria-label',toggle.title)
    }
    toggle.addEventListener('click',()=>{
      paused=!paused
      try{localStorage.setItem(pauseKey,paused?'1':'0')}catch{}
      sync()
    })
    document.addEventListener('visibilitychange',sync)
    reduced.addEventListener('change',sync)
    new MutationObserver(sync).observe(document.body,{attributeFilter:['class']})
    if ('IntersectionObserver' in window)
      new IntersectionObserver(([e])=>{visible=e.isIntersecting;sync()}).observe(home)
    sync()

    function pointer(el,move,leave) {
      let frame=0,x,y
      el.addEventListener('pointermove',e=>{
        if(!fine.matches || !canMove() || e.pointerType==='touch')return
        x=e.clientX;y=e.clientY
        if(frame)return
        frame=requestAnimationFrame(()=>{
          frame=0
          const r=el.getBoundingClientRect()
          move(x-r.left,y-r.top,r)
        })
      },{passive:true})
      el.addEventListener('pointerleave',()=>{cancelAnimationFrame(frame);frame=0;leave?.()})
    }
    function parallax(x,y){
      orbit.style.setProperty('--orbit-x',x+'px')
      orbit.style.setProperty('--orbit-y',y+'px')
    }
    pointer(home,(x,y,r)=>{
      if(!orbit.classList.contains('resting'))parallax((x/r.width-.5)*19,(y/r.height-.5)*12)
    },()=>parallax(0,0))
    document.querySelectorAll('.gate a,.zone').forEach((card,i)=>{
      if(card.closest('.gate'))card.style.setProperty('--order',i)
      const glow=document.createElement('i')
      glow.className='pointer-light'
      glow.setAttribute('aria-hidden','true')
      card.append(glow)
      pointer(card,(x,y)=>{glow.style.transform='translate('+(x-150)+'px,'+(y-150)+'px)'})
    })
  }

  // Wait until the practice UI has rendered the new status, including keyboard submissions.
  document.addEventListener('click',e=>{
    const btn=e.target.closest('button')
    if(!btn || !canMove())return
    if(btn.matches('[data-flag]')){
      requestAnimationFrame(()=>{
        if(btn.getAttribute('aria-pressed')!=='true')return
        animate(btn,[{scale:1},{scale:1.1},{scale:.96},{scale:1}],330)
        if(btn.dataset.flag!=='review')scatter(btn)
      })
    }else if(btn.matches('[data-option],[data-opt],[data-ok]')){
      const drill=btn.hasAttribute('data-option')
      const manual=btn.dataset.ok
      requestAnimationFrame(()=>{
        const result=choose(drill?'#main .opts + div .answer':'#question .answer:not([hidden])')
        if(!result || result.classList.contains('miss') || manual==='0')return
        scatter(result)
      })
    }
  },true)
  choose('#work')?.addEventListener('submit',()=>{
    requestAnimationFrame(()=>scatter(choose('#work .explain:not(.miss)')))
  })
})()
