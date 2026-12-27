(() => {
 const cast=[
 ['帕姆','车厢里就你一位乘客？那列车长陪你坐到下一站，帕！','还有 # 位乘客在和你一起奋战。车票收好，发车啦，帕！','检票时间到！单位、正负号，还有最后一小问，都带齐了帕？','别在车厢里跑呀，题目又不会跳车，帕！'],
 ['黑塔','只有你？正好。把这道题讲给我听，看看能不能让我感兴趣。','还有 # 人和你一起奋战。答案可以一样，理由呢？','先假设二极管截止，再算两端电位。连假设都懒得验？','人偶可不会替你考试。去，把分段波形画完。'],
 ['三月七','就咱俩啦！等你算对这道题，咱拍张照留个纪念！','还有 # 人跟你一起奋战！来，镜头看这里，比个耶！','咔嚓！定格静态工作点。接下来，该画交流通路啦！','等一下！题里还给了信号源内阻，咱是不是漏算分压了？'],
 ['景元','四下清静，正好与你手谈一局。先落子在静态工作点，如何？','还有 # 人与你一同奋战。棋局各有快慢，不必抢先。','先辨沟道，再看偏置。胜负往往在落子之前便有了分晓。','将军也有打盹的时候。歇一歇，再看源极电阻可曾旁路。'],
 ['丹恒','这里很安静。我整理智库，你慢慢算。','还有 # 人与你一同奋战。记录留给我，你专心推导。','左减右是差模，两者的平均是共模。别漏掉后一项。','先确认输出端。左集电极和右集电极，差模增益符号相反。'],
 ['白厄','只剩我们了。那就从这一步开始，把火种传下去吧。','还有 # 位同行者与你并肩奋战。下一段路，一起走。','先找到中频增益，再向两端寻找下降 3 dB 的位置。','走过的路不会白费。上一题的错因，正是下一题的线索。'],
 ['遐蝶','周围好安静呀。你慢慢写，我和小伊都会陪着你。','还有 # 人和你一起奋战。你看，连蝶群都循着光来了。','让小伊陪你检查一次吧。两边的电源，都算进去了么？','“此时”和“最大”只有几个字的距离，别让它们悄悄飞走了。'],
 ['银狼','单排？行，我陪你打。先把这一关的机制摸清。','还有 # 人和你一起奋战。匹配成功，准备开一局？','发现一个常见 Bug。AF 是环路增益，A 下标 f 才是闭环增益。','输出看取样，输入看混合。两个判定都过了，才算通关。'],
 ['流萤','现在只有我们呀。那就慢慢来，等写完这题，一起去吃橡木蛋糕卷吧。','还有 # 人在和你一起奋战。能和大家一起度过这样的时间，真好。','先看看运放有没有在线性区工作。虚短也有它的使用条件呀。','我会在这里等你。再仔细看一眼，积分式前面是不是少了个负号？'],
 ['星','单人开拓也能开宝箱。这道题的步骤分，我全都要。','还有 # 名开拓者与你一起奋战。现在是组队时间。','方波为正，接地的反相积分器往下走。别问，问就是我画反过。','已获得任务物品「上下门限」。隐藏任务，求回差。'],
 ['姬子','就我们两个人，正好。咖啡还热着，慢慢来。','还有 # 人和你一起奋战。看来今晚得多煮几杯咖啡了。','沿电流走一圈吧。桥式整流的两个半周，经过负载的方向应当一致。','抵达终点前，不妨回头看看。有没有哪一道题，还差最后一句话？']
 ]
 const faces=['','9e211c2739835762','99c8f51b15b592ed','22ba5197f7fefcb1','84eb014af5896e8c','86f01a05f873cbb4','e1db9f59fd5e2a35','52952855e5ceec57','ad21d576c06f24ca','cdd8e7d6606c9318','2a339b3b523e8a97']
 const frog=['奶蛙','池塘里就咱俩。呱把草稿纸摊好了，陪你再算一题！','还有 # 人和你一起奋战！呱，池塘里热闹起来啦！','呱把肚子都笑圆了，你可别把负号也笑丢了。','呱！写完拍一拍口袋，单位、回差、占空比都带上了吗？']
 const plain=['自习室','现在只有你在线。专心做好手头这一题，就有收获。','此刻还有 # 人与你一起奋战。','做完一题，回看题干，把每个要求逐项勾完。','用单位和数量级检查答案，再开始下一题。']
 const file=location.pathname.split('/').pop()
 const id=Number(file.match(/module-M(\d+)/)?.[1]||({'amplifiers.html':2,'topology.html':4,'oscillators.html':9,'oscillation.html':9,'triangle-wave.html':9,'square-wave.html':9,'mock.html':10,'final-2026.html':10,'sprint.html':7}[file]||0))
 const room=document.createElement('div')
 room.className='room'
 room.innerHTML='<button class="buddy" aria-label="换一句台词" title="点我换一句"><img alt=""><svg viewBox="0 0 48 48" aria-hidden="true"><path fill="#f3c17a" d="M10 22Q1 16 7 2Q18 6 20 19M38 22Q47 16 41 2Q30 6 28 19"/><ellipse cx="24" cy="30" rx="18" ry="15" fill="#705047"/><ellipse cx="24" cy="33" rx="15" ry="11" fill="#fff4db"/><path fill="#db6144" d="M8 22 6 15Q22 7 42 15L39 23Z"/><path fill="#362643" d="M7 21H40Q24 30 7 21"/><circle cx="24" cy="17" r="3" fill="#ffda78"/><path d="M17 31v2m14-2v2m-10 3q3 4 6 0" stroke="#463343" stroke-width="2.6" stroke-linecap="round" fill="none"/></svg></button><div class="room-talk"><b></b><span class="room-line"></span></div><details><summary title="在线统计设置"></summary><div class="room-help"><label><input type="checkbox" checked> 参与在线统计</label><p>按最近约 45 秒的活跃浏览器估算，不含自己。同一浏览器多页合并。离开或断网后数字可能稍有延迟。</p><p>通过 EMQX 公共频道发送临时随机编号和在线信号。频道公开，服务商可见连接 IP。不发送答案、笔记或题号。关闭后仅显示学习提示。</p></div></details>'
 const anchor=document.querySelector('.hero,.mhead,.topbar,nav')
 const hero=document.querySelector('.hero')
 ;(hero||document.querySelector('.mhead')||anchor).after(room)
 // Original study prompts. The opening and company lines use the live room state.
 const reminders=[
  '前方到站「交卷」！请检查随身物品，特别是散落在草稿纸上的答案，帕！',
  '实验记录里只写了“导通”？阳极和阴极各是多少伏，我要看证据。',
  '等等，别翻页！咱发现了一个小细节，题目要的是电源那一端的增益吗？',
  '漏极接哪一路，源极又接哪一路？看清棋盘，便知道这一着该往哪里走。',
  '恒流源固定的是总电流。两支路如何分配，取决于差模输入。',
  '把两端的截止频率标在同一条轴上吧。从下限到上限，就是这一程的带宽。',
  '一对功率管就像两只蝴蝶呢。你算的是其中一只的损耗，还是两只一起的？',
  '遇到浮地负载就开双坐标。输出等于上端减下端，别让默认接地这个 Bug 过关。',
  '如果是恒定输入，我们可以先算斜率。这样画到下一次翻转，心里就有底了。',
  '调查结果：这个电容没有瞬移的能力。翻转前后，电容电压连续。',
  '咖啡滤纸得滤掉细渣。换成电源滤波，你想留下的是哪一部分呢？'
 ]
 for(const [i,role] of cast.entries())role.push(reminders[i])
 frog.push('先别呱唧呱唧地翻页。用爪爪数一数，题目问了几件事？')
 plain.push('把每个待求量圈起来，核对题号、单位和正负号。')
 let state='waiting',count=0,index=0
 const speaker=id
 const qs=s=>room.querySelector(s)
 function render(){
   const isFrog=document.body.classList.contains('frog'),isPlain=document.body.classList.contains('plain')&&!isFrog
   const role=isFrog?frog:isPlain?plain:cast[speaker]
   room.dataset.state=state
   qs('b').textContent=role[0]
   const line=index||(state==='live'?(count?2:1):3)
   qs('.room-line').textContent=role[line].replace('#',String(count))
   qs('summary').textContent=state==='live'?(count?'同伴 '+count:'独自自习'):state==='off'?'已关闭':state==='offline'?'人数暂不可用':'连接中'
   const img=qs('img'),src=isFrog?'milk/00.webp':!isPlain&&speaker?'figures/'+faces[speaker]+'.png':''
   img.hidden=!src
   qs('svg').style.display=src?'none':'block'
   if(src&&img.getAttribute('src')!==src)img.src=src
 }
 function next(){
   index=index===0?(state==='live'?3:4):index===5?0:index+1
   render()
 }
 qs('.buddy').onclick=next
 room.addEventListener('room-state',e=>{state=e.detail.status;count=e.detail.count;index=0;render()})
 new MutationObserver(render).observe(document.body,{attributeFilter:['class']})
 document.addEventListener('pointerdown',e=>{if(!room.contains(e.target))qs('details').open=false})
 room.onkeydown=e=>{if(e.key==='Escape')qs('details').open=false}
 const chibi=document.getElementById('chibi')
 if(chibi){
  let tip=0,hide
  chibi.addEventListener('click',()=>{
    const n=Number(document.querySelector('.zone:hover')?.dataset.mid.slice(1)||chibi.dataset.speaker||id||10)
    const role=cast[n]
    const msg=document.getElementById('bubtxt')
    msg.textContent=role[3+tip++%3]
    document.getElementById('bubble').classList.add('show')
    clearTimeout(hide)
    hide=setTimeout(()=>document.getElementById('bubble').classList.remove('show'),4500)
  })
  document.querySelectorAll('.zone').forEach(z=>{
   function select(){
    chibi.dataset.speaker=z.dataset.mid.slice(1)
    chibi.querySelector('img').src=z.querySelector('.avatar img').src
    document.querySelector('#bubble .who').textContent=z.dataset.who
    document.getElementById('bubble').classList.remove('show')
   }
   z.addEventListener('mouseenter',select)
   z.addEventListener('focus',select)
  })
 }
 render()
})()
