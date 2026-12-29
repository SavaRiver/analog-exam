// Keep GitHub Pages' cached HTML and dependent scripts consistent after each release.
// Run "node tools/version-assets.cjs" after JS, CSS or course home changes.
const fs=require('node:fs'),path=require('node:path'),crypto=require('node:crypto')
process.chdir(path.join(__dirname,'..'))
const digest=s=>crypto.createHash('sha256').update(s).digest('hex').slice(0,10)
const html=fs.readdirSync('.').filter(f=>f.endsWith('.html'))
const read=name=>fs.readFileSync(name,'utf8').replace(/\r\n/g,'\n')
const homes=['index.html','probability.html','mayuan.html']
const unversion=s=>s.replace(/href="(index|mayuan|probability)\.html(?:\?v=[\w.-]+)?(?=[#"])/g,'href="$1.html')
const versioned=new Map(html.map(name=>[name,unversion(read(name)).replace(/(src|href)="([\w.-]+\.(?:css|js))(?:\?v=[\w.-]+)?"/g,(match,attr,file)=>attr+'="'+file+'?v='+digest(read(file))+'"')]))
const index=versioned.get('index.html')
versioned.set('index.html',index.replace(/href="(module-M\d+\.html)(?:\?v=[\w.-]+)?(?=[#"])/g,
 (_,file)=>'href="'+file+'?v='+digest(versioned.get(file))))
const release=digest(homes.map(name=>versioned.get(name)).join('\n'))
for(const [name,body] of versioned){
 const next=body.replace(/href="(index|mayuan|probability)\.html(?=[#"])/g,'href="$1.html?v='+release)
 if(next!==read(name)){
  if(process.argv.includes('--check'))throw Error('Run node tools/version-assets.cjs for '+name)
  // Several original wave sheets have a mixture of CRLF and LF lines.
  const old=fs.readFileSync(name,'utf8').split('\n')
  fs.writeFileSync(name,next.split('\n').map((line,i)=>line+(old[i]?.endsWith('\r')?'\r':'')).join('\n'))
 }
}
console.log('Release '+release+' · '+html.length+' pages')
