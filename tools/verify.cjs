// Run with node tools/verify.cjs. Uses only Node and the site's vendored KaTeX.
const assert=require('node:assert/strict')
const fs=require('node:fs')
const path=require('node:path')
const vm=require('node:vm')
const {execFileSync}=require('node:child_process')
const katex=require('../katex/katex.min.js')
const examples=require('../sprint.js')
process.chdir(path.resolve(__dirname,'..'))
execFileSync(process.execPath,['tools/build-bank.cjs','--check'],{stdio:'inherit'})
const scope={window:{}}
vm.runInNewContext(fs.readFileSync('bank.js','utf8'),scope)
const {bank}=scope.window.studyIndex
const docs=new Map()
for(const name of fs.readdirSync('.').filter(f=>f.endsWith('.html'))){
 const html=fs.readFileSync(name,'utf8')
 const ids=new Set()
 for(const [,id] of html.matchAll(/\sid="([\w.-]+)"/g)){
  // The paper has separate inert templates. Only one question is mounted.
  if(name!=='final-2026.html')assert(!ids.has(id),name+' duplicate id '+id)
  ids.add(id)
 }
 docs.set(name,{html,ids})
}
function checkLink(from,url){
 if(/^(?:https?:|data:|mailto:|\/\/)/.test(url))return
 const [target,fragment]=url.split('#')
 const name=decodeURIComponent(target.split('?')[0])||from
 assert(fs.existsSync(name),from+' missing '+url)
 if(!fragment||fragment==='top')return
 if(/^quiz-\d+$/.test(fragment)||/^exam-\d+$/.test(fragment)){
  assert(bank.some(q=>q.file===name&&q.anchor===fragment),url)
 }else if(fragment!=='quiz')assert(docs.get(name)?.ids.has(fragment),from+' missing '+url)
}
for(const [name,{html}] of docs){
 assert(html.includes('companion.js')&&html.includes('presence.js'),name)
 for(const [,url] of html.matchAll(/(?:href|src)="([^"]*)"/g))checkLink(name,url)
}
for(const q of bank)checkLink('index.html',q.file+'#'+q.anchor)
assert.equal(new Set(bank.map(q=>q.file+'#'+q.anchor)).size,bank.length)
assert.equal(examples.length,10)
let count=0
for(const a of [10,12,14,16,18,20])for(const b of [2,4,5,6,8]){
 const ipeak=(2*a/Math.PI)*Math.PI/(2*a)
 const expected=[
  (ipeak/Math.sqrt(2))**2*b,1/(.1/a+1/b),(-b/10)*(a/2),
  -b/(a*1000*1e-7)/1000,1/(2*Math.PI*a*1000*b*1e-9)/1000,
  -50/(1+b/a),-.002/(1/(1000*a)+1/(1000*b)),a-(-b),
  b*(a/(a-2)-1),100*(1-(b-1)/a)
 ]
 examples.forEach((fn,i)=>{
  const [title,stem,unit,ans,formula,why,ref]=fn(a,b)
  assert(title&&stem&&unit&&why)
  assert(Math.abs(expected[i]-ans)<1e-9,title+' '+a+' '+b)
  katex.renderToString(formula,{throwOnError:true})
  checkLink('sprint.html',ref)
  count++
 })
}
console.log(docs.size+' pages, local links and '+count+' sprint variants verified.')

require('./verify-courses.cjs')
