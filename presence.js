// One anonymous, short-lived browser id. Each visible tab has its own connection.
// No question URL, account information or study state is sent to the public broker.
(() => {
  'use strict'
  const channel = 'sr/analog-room/7b0ee68a2/v1/' + location.host.replace(/[^a-zA-Z0-9.-]/g, '_')
  const endpoint = 'wss://broker.emqx.io:8084/mqtt'
  const pauseKey = 'sr_room_off_v1', idKey = 'sr_room_id_v1'
  const interval = 15000, ttl = 45000
  const random = () => Array.from(crypto.getRandomValues(new Uint8Array(9)), x => x.toString(16).padStart(2, '0')).join('')
  let ephemeral = '', off = false, stopped = false
  try { off = localStorage.getItem(pauseKey) === '1' } catch {}
  function browserId(){
    try {
      const old = JSON.parse(localStorage.getItem(idKey) || '{}')
      if (/^[a-f0-9]{18}$/.test(old?.id) && Math.abs(Date.now()-old.at)<120000) ephemeral=old.id
      else ephemeral=random()
      localStorage.setItem(idKey, JSON.stringify({id:ephemeral,at:Date.now()}))
    } catch { ephemeral ||= random() }
    return ephemeral
  }

  const root=document.querySelector('.room')
  if(!root)return
  let generation=0, client=null, beats, retry, timeout, settle, response, tries=0
  const peers=new Map()
  let visibleState='', visibleCount=-1
  function paint(status,count=0){
    if(visibleState===status&&visibleCount===count)return
    visibleState=status;visibleCount=count
    root.dispatchEvent(new CustomEvent('room-state',{detail:{status,count}}))
  }
  function cleanup(){
    generation++
    clearInterval(beats);clearTimeout(retry);clearTimeout(timeout);clearTimeout(settle)
    clearTimeout(response);response=null
    peers.clear()
    if(client){
      const old=client
      client=null
      // Closing the transport without MQTT DISCONNECT delivers our transient last will.
      old.end(true)
    }
  }
  function canConnect(){
    return !off&&!document.hidden&&!stopped&&navigator.onLine&&/^https?:$/.test(location.protocol)
  }
  function failed(){
    cleanup()
    paint('offline')
    if(canConnect()){
      const delay=Math.min(120000,6000*2**Math.min(tries++,5))
      retry=setTimeout(start,delay+Math.random()*1000)
    }
  }
  async function start(){
    cleanup()
    if(off){paint('off');return}
    if(!canConnect()){paint('offline');return}
    if(!tries)paint('waiting')
    const token=generation
    timeout=setTimeout(failed,13000)
    try {
      const {connect}=await import('./vendor/mqtt-5.18.1/dist/mqtt.esm.js')
      if(token!==generation||!canConnect())return
      const id=navigator.locks?await navigator.locks.request('sr-room',browserId):browserId()
      if(token!==generation||!canConnect())return
      const tab=random()
      const encode=kind=>kind+':'+id+':'+tab
      const c=client=connect(endpoint,{
        clientId:'sra'+tab,clean:true,keepalive:25,connectTimeout:9500,reconnectPeriod:0,
        will:{topic:channel,payload:encode('x'),qos:0,retain:false}
      })
      let established=false, echo=0, replied=0
      const active=()=>token===generation&&client===c
      function update(){
        const now=Date.now()
        const ids=new Set()
        for(const [key,peer] of peers){
          if(now-peer.at>ttl)peers.delete(key)
          else ids.add(peer.id)
        }
        if(established&&active())paint('live',ids.size)
      }
      function send(kind){
        if(!active()||!c.connected)return
        c.publish(channel,encode(kind),{qos:0,retain:false})
      }
      c.on('error',()=>{if(active())failed()})
      c.on('close',()=>{if(active())failed()})
      c.on('message',(topic,buf,packet)=>{
        if(!active()||topic!==channel||packet.retain||buf.length!==39)return
        const m=/^([jhx]):([0-9a-f]{18}):([0-9a-f]{18})$/.exec(buf.toString())
        if(!m)return
        const [,kind,who,session]=m, now=Date.now()
        if(who===id){
          // Only an echoed packet from this connection proves the subscription works.
          if(session===tab&&kind!=='x'){
            if(!echo){
              clearTimeout(timeout);tries=0
              settle=setTimeout(()=>{if(active()){established=true;update()}},2300)
            }
            echo=now
          }
          return
        }
        if(kind==='x')peers.delete(session)
        else if(peers.size<2000||peers.has(session))peers.set(session,{id:who,at:now})
        if(kind==='j'&&!response){
          // Coalesce bursts without missing a new visitor just after the last response.
          response=setTimeout(()=>{
            response=null;replied=Date.now();send('h')
          },Math.max(150+Math.random()*350,850-(now-replied)))
        }
        update()
      })
      c.once('connect',()=>{
        if(!active())return
        c.subscribe(channel,{qos:0},(err,granted)=>{
          if(!active())return
          if(err||granted?.[0]?.qos!==0){failed();return}
          send('j')
          beats=setInterval(()=>{
            if(!active())return
            if(Date.now()-echo>ttl){failed();return}
            try { localStorage.setItem(idKey,JSON.stringify({id,at:Date.now()})) } catch {}
            send('h');update()
          },interval)
        })
      })
    } catch {if(token===generation)failed()}
  }
  const checkbox=root.querySelector('input')
  function change(enabled){
    off=!enabled
    checkbox.checked=enabled
    tries=0;start()
  }
  checkbox.onchange=()=>{
    try{localStorage.setItem(pauseKey,checkbox.checked?'0':'1')}catch{}
    change(checkbox.checked)
  }
  addEventListener('storage',e=>{if(e.key===pauseKey)change(e.newValue!=='1')})
  document.addEventListener('visibilitychange',()=>{
    if(document.hidden)cleanup()
    else{
      try{off=localStorage.getItem(pauseKey)==='1';checkbox.checked=!off}catch{}
      start()
    }
  })
  addEventListener('pagehide',()=>{stopped=true;cleanup()})
  addEventListener('pageshow',e=>{if(e.persisted){stopped=false;start()}})
  addEventListener('offline',start)
  addEventListener('online',start)
  checkbox.checked=!off
  start()
})()
