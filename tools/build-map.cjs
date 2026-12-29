// Compact, question-only manifest for cross-course progress and typed backup merging.
const fs=require('node:fs'),vm=require('node:vm'),path=require('node:path'),assert=require('node:assert/strict')
process.chdir(path.join(__dirname,'..'))
const load=(name,expr)=>vm.runInNewContext(fs.readFileSync(name+'.js','utf8')+'\n'+expr,{window:{}})
const {bank}=load('bank','window.studyIndex')
const prob=load('prob-bank','probPapers')
const {papers,cards}=load('mayuan-bank','mayuanBank')
const questions=(q,route)=>[q.id,route,q.pt,q.options.length,q.type==='多选'?1:0]
const map={
 a:bank.map(q=>[q.id,q.m||q.file.slice(0,-5),q.i??q.anchor,q.check?.split('|').length||0]),
 p:prob.flatMap((p,i)=>p.qs.map(q=>questions(q,'paper'+i))),
 m:[...papers.flatMap(p=>p.qs.map(q=>questions(q,p.id))),...cards.map(q=>questions(q,'focus'))]
}
for(const rows of Object.values(map))assert.equal(new Set(rows.map(q=>q[0])).size,rows.length)
const source='// Generated with node tools/build-map.cjs\nwindow.studyMap='+JSON.stringify(map)+'\n'
if(process.argv.includes('--check'))assert(fs.readFileSync('study-map.js','utf8').replace(/\r/g,'')===source,'Regenerate study-map.js')
else fs.writeFileSync('study-map.js',source)
