const fs=require('node:fs'),path=require('node:path'),vm=require('node:vm')
const assert=require('node:assert/strict')
const katex=require('../katex/katex.min.js')
const {execFileSync}=require('node:child_process')
process.chdir(path.join(__dirname,'..'))
for(const check of ['build-map','version-assets']){
 execFileSync(process.execPath,['tools/'+check+'.cjs','--check'],{stdio:'inherit'})
}
const read=f=>fs.readFileSync(f,'utf8')
const scope={window:{dispatchEvent(){}},Event}
for(const f of fs.readdirSync('.').filter(f=>f.endsWith('.js')))new vm.Script(read(f),{filename:f})
for(const f of ['prob-bank.js','prob-cast.js','mayuan-bank.js'])vm.runInNewContext(read(f),scope)
const {p,m,c}=vm.runInNewContext('({p:probPapers,m:mayuanBank,c:probCast})',scope)
let formulas=0
function checkQuestion(q,isProb){
 assert(/^[a-z]\w*(?:-\d+)?$/.test(q.id),q.id)
 assert(Number.isInteger(q.pt)&&q.pt>=0&&Number.isInteger(q.unit)&&q.unit>=0&&q.unit<8,q.id)
 assert(q.body&&q.ans&&q.steps.length>0,q.id)
 if(q.options.length){
  assert.deepEqual([...q.ans],[...new Set(q.ans)].sort(),q.id)
  for(const ch of q.ans)assert(q.options['ABCDEFG'.indexOf(ch)],q.id+' invalid choice')
  if(q.type!=='多选')assert.equal(q.ans.length,1,q.id)
  if(q.altAns!==undefined)assert(q.options['ABCDEFG'.indexOf(q.altAns)],q.id+' invalid altAns')
 }
 if(isProb)for(const field of [q.body,q.title,q.ans,...q.steps,...q.options]){
  const pieces=field.split('$')
  assert.equal(pieces.length%2,1,q.id+' mismatched math')
  for(let i=1;i<pieces.length;i+=2){
   katex.renderToString(pieces[i],{throwOnError:true,strict:'ignore',trust:false})
   formulas++
  }
 }
}
for(const [items,n,isProb] of [[p,843,true],[m.papers,242,false]]){
 assert.equal(items.flatMap(p=>p.qs).length,n)
 for(const paper of items){
  assert.equal(paper.qs.reduce((a,q)=>a+q.pt,0),paper.max??100,paper.name)
  for(const q of paper.qs)checkQuestion(q,isProb)
 }
}
for(const q of m.cards)checkQuestion(q,false)
assert.equal(m.cards.length,15)
// Archive pages, including supplements, stay separate from the scored question bank.
const archive=read('paper-archive.js'),files=new Set(),ids=new Set()
let notes=0,mathCount=0
for(const [,json] of archive.matchAll(/^\s*(\{"id":.*\}),?\s*$/gm)){
 const {id,count,answers,key}=JSON.parse(json)
 assert(!ids.has(id)&&count>0&&answers>=0,id)
 ids.add(id)
 for(let i=1;i<=count+answers;i++){
  const name=id+'-'+i+'.webp'
  files.add(name)
  assert(fs.statSync('old-papers/'+name).size>1000,name)
 }
 if(id.startsWith('y')){
  assert(m.papers.some(p=>p.id===id),id)
  continue
 }
 files.add(id+'.json')
 const rows=JSON.parse(read('old-papers/'+id+'.json'))
 assert(rows.length>0,id)
 if(key)assert.equal(rows.filter(([s])=>s.startsWith('选择 ')).length,key.length,id)
 for(const [title,body] of rows){
  assert(title&&body&&!/\?\?|�|[\x00-\x09\x0b-\x1f]/.test(title+body),id+' '+title)
  const parts=body.split('$')
  assert.equal(parts.length%2,1,id+' '+title)
  for(let i=1;i<parts.length;i+=2){
   katex.renderToString(parts[i],{throwOnError:true,strict:'ignore',trust:false})
   mathCount++
  }
  notes++
 }
}
assert.deepEqual(new Set(fs.readdirSync('old-papers')),files)
console.log('Archive: '+ids.size+' sets, '+notes+' solution entries, '+mathCount+' math expressions')
assert.equal(c.length,41)
assert.equal(m.cast.length,41)
for(let i=0;i<c.length;i++){
 assert.equal(m.cast[i][0],c[i][0])
 assert(c[i].length===7&&m.cast[i].length===7)
 assert(fs.existsSync('study-stickers/'+(i+1)+'.svg'))
}
for(let i=0;i<17;i++)assert(fs.existsSync('milk/'+String(i).padStart(2,'0')+'.webp'))
for(const f of fs.readdirSync('.').filter(f=>f.endsWith('.html'))){
 const s=read(f)
 for(const dep of ['views.js','companion.js','warp.js'])assert(s.includes(dep+'?v='),f+' '+dep)
 for(const [,code] of s.matchAll(/<script>([\s\S]*?)<\/script>/g))new vm.Script(code,{filename:f})
}
console.log('Probability '+p.length+' papers / 843 qs · '+formulas+' KaTeX expressions · Mayuan 242 + 15 · 41 + 17 companions verified')
