// 1440 × 810 横版灰盒：人物脚底为锚点，留出下方的公共字幕区。
const box = (x, y, w, h, fill, edge = 'none') =>
  `<rect x="${x}" y="${y}" width="${w}" height="${h}" fill="${fill}" stroke="${edge}" stroke-width="3"/>`
const label = (x, y, text, size = 22, ink = '#f4ddac') =>
  `<text x="${x}" y="${y}" font-size="${size}" text-anchor="middle" fill="${ink}">${text}</text>`
const row = (n, draw) => Array.from({ length: n }, (_, i) => draw(i)).join('')
const group = (x,y,body,klass = '') => `<g transform="translate(${x} ${y})"><g class="${klass}">${body}</g></g>`
const roles = {
  王阳明: '#a43d2e', 郭璞: '#b8c3b5',
  王敦: '#773032', 王导: '#546d72', 谢志珊: '#865037', 朱宸濠: '#8e2c2a',
  张忠: '#455967', 许泰: '#605375', 兵: '#364545',
}

function person(name, x, y, { left, seated, bound, motion } = {}) {
  const feet = seated ? 56 : 99
  const h = feet + 157
  const robe = roles[name]
  const cap = 24
  const coat = box(-44,-feet-97,88,101,robe,'#211e20') +
    box(-45,-feet-30,90,10,'#31252a') + box(-40,-feet-28,80,4,'#cb9c5e') +
    box(-23,-h+9,51,52,'#d2a476','#271f20') + box(25,-h+28,10,13,'#d2a476') +
    box(12,-h+22,11,4,'#352526') + box(-29,-h-cap+14,58,cap,'#232126') +
    box(-35,-h+10,70,6,'#bd985f') + box(-52,-feet-85,27,68,robe,'#322526') +
    box(34,-feet-74,28,56,robe,'#322526') + box(40,-feet-19,18,16,'#d4a976')
  const legs = seated ? box(-49,-feet,115,28,robe) + box(41,-feet,26,feet,'#2b2425')
    : box(-39,-feet,78,feet-17,robe) + box(-38,-17,35,17,'#1f2022') + box(14,-17,36,17,'#1f2022')
  return group(x,y,`<g data-role="${name}">
    ${box(-62,-3,124,9,'#18151566')}
    <g transform="scale(${left ? -1 : 1} 1)">${legs}
      ${coat}
      ${bound ? group(0,-feet-100,box(-74,-8,148,23,'#6c4734','#cf995b')+box(-12,-11,24,29,'#2b292a'),bound === 'drop' ? 'c1-drop' : '') : ''}
    </g>
    <g class="c1-tag">${box(-59,-h-cap-41,118,36,'#161b1ded','#847055')}${label(0,-h-cap-15,name)}</g>
  </g>`,motion)
}

function desk(x,y,document = '案卷') {
  return group(x,y,box(-134,-93,22,93,'#412b24')+box(111,-93,22,93,'#412b24')+
    box(-161,-110,322,27,'#67402c','#c59660')+box(-126,-83,252,40,'#4d3028')+
    (document ? box(-64,-144,128,32,'#ddc090')+label(0,-121,document,20,'#351e1c') : ''))
}

function room(wall, floor) {
  return box(0,0,1440,810,wall)+box(0,527,1440,283,floor)+
    row(5,i=>box(0,528+i*56,1440,3,'#201b1e77'))+
    row(4,i=>box([34,400,995,1368][i],62,42,470,'#55332e','#281f23'))+
    box(0,0,1440,79,'#1b2023')+box(0,79,1440,25,'#52372f','#bb925a')+
    box(0,501,1440,24,'#251e20')
}

export const sceneArt = {
  guards: '/art/prologue/guards.png',
  mist: '/art/prologue/guo.png',
  arrival: '/art/prologue/court.png',
  trial: '/art/prologue/court.png',
  hearing: '/art/chapter1/hearing.png',
  faces: '/art/chapter1/dialogue.png',
  memory: '/art/chapter1/dialogue.png',
  scroll: '/art/chapter1/scroll.png',
  ending: '/art/chapter1/scroll.png',
}

function hall(stage) {
  const collapse = stage==='collapse'
  const showDao = ['defense','freed','collapse'].includes(stage)
  const release = stage==='freed'
  const atCourt = room('#2a3b40','#473932')+
    box(568,93,304,87,'#161e23','#bd9456')+label(720,154,'是   非',46)+
    row(4,i=>box(471+i*125,212,119,247,'#182b30','#463630'))+
    (stage==='trial'?group(0,0,row(9,i=>box(475+i*54,385-i%4*28,49,70+i%4*28,'#526664')),'c1-appear'):'')+
    row(3,i=>box(0,447+i*39,478+52*i,41,'#635249','#ae8d65'))
  const officials = row(5,i=>box(60+i*275,315,47,49,'#191e22')+box(39+i*275,366,90,100,'#171e21'))
  return group(0,0,atCourt+`<g opacity=".48">${officials}</g>`,collapse?'c1-collapse':'')+
    person('王阳明',283,447,{seated:true})+desk(306,460)+
    person('郭璞',822,571,{left:true,bound:release?'drop':!collapse})+
    (showDao?person('王导',1160,565,{left:true,motion:collapse?'c1-leave':stage==='defense'?'c1-appear':''}):'')
}

function flag(x,y,name) {
  return group(x,y,box(0,-240,9,240,'#483324')+box(9,-232,82,115,'#812e22','#caa76b')+label(48,-163,name,32))
}
function camp(stage) {
  const palace = stage==='palace'
  return room(palace?'#774138':'#63574a','#4b3730')+
    row(6,i=>box(120+i*220,113,120,380,'#211e223d'))+
    flag(85,424,palace?'宁':'敦')+flag(1250,424,palace?'宁':'敦')+
    person(palace?'朱宸濠':'王敦',338,514,{seated:true})+desk(389,527,palace?'起兵檄文':'卦象')+
    person(palace?'王阳明':'郭璞',924,561,{left:true,bound:stage==='arrest'})+
    (stage==='arrest'?group(0,0,person('兵',737,562)+person('兵',1117,562,{left:true}),'c1-enter'):'')
}
function hills() {
  return box(0,0,1440,810,'#cdbb95')+box(975,132,92,92,'#b45838')+
    row(18,i=>box(80*i,182+(i*61)%174,81,380,'#839087'))+
    row(13,i=>box(112*i,253+(i*77)%160,114,330,'#435e56'))+
    box(0,473,1440,337,'#9b885f')+box(0,518,1440,88,'#d1b584')
}
function ridge() {
  return hills()+flag(1220,446,'匪')+flag(122,433,'官')+
    person('王阳明',394,567)+person('郭璞',669,562)+person('谢志珊',1044,564,{left:true})+
    box(440,418,86,38,'#dec89e')+label(483,445,'军令',22,'#472a24')
}
function victory() {
  const caption = title => box(545,99,350,72,'#222a2b','#ba935d')+label(720,149,title,40)
  const boat = (x,y,title) => group(x,y,box(-113,-27,226,27,'#4c332b')+
    box(-50,-138,98,110,'#d1bc91')+label(0,-69,title,25,'#3b241d'))
  return hills()+box(0,391,1440,419,'#466970')+row(15,i=>box(i*113%1360,406+i*24,78,3,'#a6bbad'))+
    group(0,0,box(0,256,1440,190,'#765d48')+row(18,i=>box(80*i,224,56,42,'#765d48'))+
      box(620,300,200,146,'#392c24')+flag(397,313,'明')+caption('南昌收复'),'c1-city')+
    group(0,0,boat(474,462,'明')+boat(973,456,'宁')+caption('鄱阳湖交战'),'c1-battle')+
    group(0,0,boat(191,471,'明')+boat(1211,467,'明')+box(269,528,889,101,'#533b2c')+
      person('王阳明',421,538)+person('朱宸濠',725,535,{bound:true,left:true})+person('郭璞',1013,538,{left:true})+
      caption('朱宸濠被擒'),'c1-captive')
}
export function paint(stage) {
  if (sceneArt[stage]) return `<img src="${sceneArt[stage]}" alt="">`
  let art
  switch (stage) {
    case 'camp': case 'arrest': case 'palace': art = camp(stage); break
    case 'ridge': art = ridge(); break
    case 'victory': art = victory(); break
    default: art = hall(stage)
  }
  return `<svg viewBox="0 0 1440 810" xmlns="http://www.w3.org/2000/svg">${art}</svg>`
}
