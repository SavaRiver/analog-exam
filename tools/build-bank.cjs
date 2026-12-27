// Run node tools/build-bank.cjs after changing questions. Only public labels and study prompts go into the index.
const fs = require('node:fs')
const path = require('node:path')
const vm = require('node:vm')
process.chdir(path.resolve(__dirname, '..'))
const read = file => fs.readFileSync(file,'utf8')
const bank = []
const sections = []
const prompts = {
  1:'划分导通区间|标转折电压|输出波形',2:'导通条件|输出表达式|标幅值与转折点',3:'核对否定词|选项',
  4:'静态工作点|h 参数模型|电压增益|输入电阻|输出电阻|C₃ 开路影响',
  6:'直流通路|静态工作点|小信号模型|端口增益|源电压增益|输入电阻|输出电阻',
  7:'偏置电位|静态工作点|小信号模型|电压增益|输入电阻|输出电阻',
  9:'电源电压|静态工作点|偏置与集电极电阻|β|交流模型|输入电阻|输出电阻|端口增益|源电压增益',
  10:'判沟道与管型|控制量',11:'控制方式|绝缘栅分类',
  12:'各元件作用|静态电流|差模输入|共模输入|差模增益|输出电阻',
  13:'静态电流|差模增益|差模输入电阻|输出电阻|尾电阻要求',
  14:'集电极电阻|差模增益|输出大小与极性',15:'高频下降原因|下限频率|上限频率',
  16:'最大输出功率|电流校核|耐压校核|最大管耗校核|指定效率下的功率|交越失真调节',
  18:'电路名称|失真类型|输出峰值|负载功率|管耗口径|电源功率|效率',
  19:'有效值转峰值|输出功率|电源功率|管耗|最大输出功率|二极管与电位器作用',
  20:'输出峰值|输出功率|各支路电流|电源功率|效率|管耗|二极管作用',
  25:'输出取样|输入混合|完整组态',26:'输入电阻要求|带载要求|电压转电流组态',
  27:'第一级输出|第二级输出|总输出表达式',28:'两级关系|总输出符号',29:'两输入端电压|乘法器关系|输出表达式',
  30:'集电极电位|基极电位|发射极电位|电流放大系数',31:'输出关系|极性要求',32:'乘法器关系|两输入与输出关系',33:'级间耦合方式',
  34:'文氏桥接线|振荡频率|热敏电阻稳幅方向|逐图判相',
  35:'末级传输特性|上下门限|两段积分斜率|三路波形|幅值与翻转对齐',
  36:'图 a 相位|图 b 相位|振荡类型',37:'标正负端|振荡频率|输出',38:'图 a 相位|图 b 相位',
  39:'两级电路名称|上下门限|斜率正负|方波与三角波对齐|两路幅值',
  40:'左上极性链|右上同名端|下图三点式',41:'三级名称|各级工作区|第一级表达式|积分式与初值|滞回曲线与方向|1 s 后三个输出',
  42:'二极管波形|直流输出|滤波电容|故障判断',44:'桥式接线|二极管波形|直流输出|故障判断',
  45:'模块顺序|输出平均值|每管平均电流',46:'静态工作点|小信号模型|电压增益|输入电阻|输出电阻|临界饱和电阻',
  47:'输入幅值口径|输出功率|管耗|交越失真调节',48:'图 a 相位|图 b 相位',
  49:'三运放类型|传输特性与方向|两路幅值|翻转与时间轴|周期',50:'同相与反相端|核对负反馈|输出与输入关系',
  51:'桥式接线纠错|最高反向电压|稳压填空|两管通断',
  52:'反馈类型|端口增益|源电压增益',53:'偏置电路类型|差模增益|输入电阻|输出电阻',
  'exam-16':'VCEQ|IBQ|ICQ|交流模型|电压增益|输入电阻|输出电阻|旁路电容作用',
  'exam-17':'两只二极管作用|最大输出功率|最大管耗对应峰值|单管最大管耗',
  'exam-18':'IB1|IC1|VCE1|跨接负载双端输出|单端差模增益|单端共模增益|共模抑制比',
  'exam-19':'图 a 组态|图 a 输入、输出电阻变化|图 a 负载电压增益|图 b 组态|图 b 输入、输出电阻变化|图 b 闭环电压增益',
  'exam-20':'类型与输入端|高低电平|上、下门限|回差|传输曲线坐标与方向|初始状态|两周期波形对齐'
}
for(const n of [21,22,23,24]) prompts[n]='图 a 反馈极性与组态|图 a 闭环增益|图 b 反馈极性与组态|图 b 闭环增益'
const repeat = {5:4,8:7,17:16,43:42}
const aliases = {E07:'三极管电位与工作状态',E08:'由三个电极电位判断硅管状态',E13:'共射放大电路的频率响应',E28:'两级直接耦合差分放大电路',P04:'运放与 OCL 互补输出',P05:'偏置倍增与功放反馈电阻',P06:'运放与双电源 OCL 输出级',41:'三级运放、迟滞比较与阶跃积分',40:'RC、变压器、三点式判振'}
const tags={1:'PN 结 稳压管',2:'BJT 三极管',3:'MOS FET',4:'差模 共模',5:'频响',6:'功放 OCL',7:'负反馈',8:'运算放大器',9:'波形',10:'整流 滤波'}
function clean(s){
 return s.replace(/<[^>]*>/g,' ').replace(/&gt;/g,'>').replace(/&lt;/g,'<').replace(/&amp;/g,'&').replace(/\s+/g,' ').trim()
}
for(let m=1;m<=10;m++){
 const file='module-M'+m+'.html',src=read(file)
 sections.push(clean(src.match(/<h1>(.*?)<\/h1>/)[1]))
 for(const match of src.matchAll(/<article [^>]*id="([^"]+)"[^>]*>([\s\S]*?)<\/article>/g)){
  const [,anchor,c]=match, id=c.match(/<details[^>]*data-key="([^"]+)"/)[1]
  const source=clean(c.match(/class="vol">(.*?)<\/span>/)[1])
  const type=({B:'教材',E:'课件',P:'自测'})[id[0]]||'真题'
  let title=clean(c.match(/class="qtitle">(.*?)<\/h3>/)[1])
  if(repeat[id])title=bank.find(q=>q.id===String(repeat[id])).title
  if(type==='教材')title=source.split('·').pop().trim()+' · 习题 '+id.slice(1)
  const label=type==='真题'?source:type==='教材'?'教材习题':type==='课件'?'课件例题':'课后自测'
  bank.push({id,file,anchor,m,type,label,title:aliases[id]||title,tags:tags[m]+' '+source,check:prompts[repeat[id]||id]})
 }
}
const topics={
 topology:'共射电压增益与端口电阻|未旁路的发射极电阻|共集增益与输入电阻|共基放大电路|共源电路|共漏电路|共栅电路|三极管组态对比|差分对单入单出|差分对单入双出|双入差模与共模分解|恒流源尾与共模增益|源电压增益|共集输出电阻',
 oscillation:'三节 RC 高通与共射|三节 RC 高通与共集|两节 RC 高通与共射|三节 RC 低通判相|文氏桥反馈系数|文氏桥频率|文氏桥环路增益|文氏桥与反相放大器|电容三点式判相|电感三点式判相|电容三点式频率|电感三点式频率|变压器极性|起振与等幅条件',
 amplifiers:'三极管看图 ①|三极管看图 ②|三极管看图 ③|MOS 看图 ①|MOS 看图 ②|MOS 看图 ③|差分电路 ①|差分电路 ②|差分电路 ③|差分电路 ④|负载与增益|输出电阻|输入电阻|跟随器|差分跨接负载|差分共模输出|未旁路的源极电阻|差分端口电阻',
 oscillators:'RC 移相 ①|RC 移相 ②|RC 移相 ③|RC 移相 ④|LC 三点式 ①|LC 三点式 ②|LC 三点式 ③|LC 三点式 ④|变压器同名端 ①|变压器同名端 ②|相位与增益|起振条件|电容三点式频率|电感三点式频率|文氏桥增益|文氏桥频率|一阶高通相位|稳幅条件',
 'final-2026':'PN 结反向偏置|多数载流子|MOS 管符号|共射削波与失真|功率放大电路的导通角|反馈组态与输入输出电阻|深度负反馈|共模抑制比|双端输入、双端输出|有源滤波器|BJT 工作区与偏置|场效应管控制与工作区|自激振荡条件|电流源|振荡相位平衡|分压偏置共射放大电路|互补对称功率放大电路|恒流源差分放大电路|负反馈组态与闭环增益|反相滞回比较器'
}
for(const [name,str] of Object.entries(topics)){
 const file=name+'.html', src=read(file), titles=str.split('|')
 const paper=name==='final-2026',board=['topology','oscillation'].includes(name)
 const length=paper?src.match(/<template/g).length:board?src.match(/class="q" id="self-/g).length:vm.runInNewContext(read(name+'.js')+'\nquestions.length')
 if(length!==titles.length)throw Error('Check section '+name)
 titles.forEach((title,i)=>{
  const anchor=(paper?'exam-':board?'self-':'quiz-')+(i+1)
  const id=paper?anchor:name+'-'+(i+1)
  const area=['topology','amplifiers'].includes(name)?'组态':'振荡'
  const type=paper?'期末A卷':board?'专项自测':'互动'
  const label=paper?'2026–27 A 卷 · '+(i<10?'选择 '+(i+1):i<15?'填空 '+(i-9):'综合 '+(i-14)):area+(board?'自测 ':'互动 ')+(i+1)
  bank.push({id,file,anchor,type,label,title,i,check:prompts[id]})
 })
}
if(new Set(bank.map(q=>q.id)).size!==bank.length||bank.filter(q=>q.m).length!==142||bank.filter(q=>q.check).length!==58)throw Error('Check bank ids and checklists')
const output='// Generated by tools/build-bank.cjs\nwindow.studyIndex='+JSON.stringify({sections,bank})+'\n'
if(process.argv.includes('--check')){
 if(read('bank.js')!==output)throw Error('Regenerate bank.js')
}else fs.writeFileSync('bank.js',output)
console.log(bank.length+' questions, '+bank.filter(q=>q.check).length+' checklists')
