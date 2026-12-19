import { WIDTH } from '../house-motion.js'
import { evidence, dossier } from './story.js'
import { checkpoints, ids, positions } from './flow.js'
import elder from '../hall.svg?raw'
import { xuPortrait } from '../xu-portrait.js'

const box = (name, x, y, w, h, color) =>
  `<div class="block" style="left:${x}px;top:${y}px;width:${w}px;height:${h}px;background:${color}">${name}</div>`
const button = (action, text, cls = '') => `<button class="${cls}" data-do="${action}">${text}</button>`
const heading = name => `<div class="scene-name">${name}</div>`
const registerText = evidence.D.parts[2].split('\n')[1].split('　　')
const annotation = `<span>${registerText[0]}</span>　　<span class="note">${registerText[1]}</span>`

function opening(s) {
  if (s.phase === 'board') return `<div class="plaque">十家牌 · 第三户
    <strong>许成安</strong><span>三十五　　本保　　短工、佣耕</span>
    <span>户内人口　一丁　　　外来寄居　无</span>
    <strong>曾因岁歉流移，今归籍</strong></div><div class="bottom">点击继续</div>`
  if (s.phase === 'village') return heading('赣南 · 村口') +
    box('稻田',0,300,640,450,'#897640') + box('稻田',1280,300,640,450,'#897640') +
    box('村口牌坊',620,136,680,158,'#784a38') + box('乡村道路',640,300,640,510,'#947960') +
    box('百姓',405,430,210,270,'#415950') + box('百姓',1305,430,210,270,'#415950')
  return heading('崇义县祠堂前') + box('祠堂',65,155,580,194,'#713f35') +
    box('书吏',270,390,145,320,'#395055') + box('王阳明 →',460,315,200,395,'#913c2b') +
    box('木桌',745,590,340,120,'#714b36') + box('十家牌',795,490,240,100,'#9b7443') +
    box('乡老',1160,365,160,345,'#765136') + box('村民',1370,340,455,370,'#496155')
}

const roomLayout = {
  C:[415,240,124], D:[430,302,100], F:[310,218,122],
  A:[514,164,92], B:[742,315,80], E:[457,148,220],
}
export function room() {
  const blocks = ids.map(id => {
    const [y,w,h] = roomLayout[id]
    return `<div class="item" data-room="${id}" style="left:${positions[id]*1920/WIDTH}px;top:${y}px;width:${w}px;height:${h}px">
      ${evidence[id].name}<span class="prompt">[E] 查验 · ${evidence[id].name}</span></div>`
  }).join('')
  return heading('搜证　许成安家') + `<div class="counter"></div>` +
    box('正屋',42,145,760,156,'#504237') + box('后仓',1074,145,805,156,'#393c35') +
    box('门框',828,145,218,220,'#503b2e') + box('旧木箱',62,539,292,195,'#674530') +
    box('书案',430,530,375,179,'#684d3c') + box('小案',1060,606,227,126,'#6a4532') +
    box('柴堆',1580,677,298,131,'#523c30') + box('地面',0,922,1920,158,'#302922') +
    `<div class="walker"></div>${blocks}<div class="bottom">A / D　左右移动　　E　查验</div>`
}

function court(s) {
  const review = s.phase === 'review'
  return heading('县衙 · 堂上') + box('台阶',390,600,1140,100,'#555049') +
    box('许成安 · ' + s.emotion,735,157,450,443,'#6b4c39') +
    (s.canDesk ? button('desk','<span>查看证物</span>','corner') : box('案桌一角',1570,546,350,146,'#5e4232')) +
    (review ? button('left','←','prev') + button('right','→','next') : '')
}

function desk(s) {
  const review = s.mode === 'submit'
  const top = review ? `<div class="quote">${s.label}<br>${s.line.text}</div>` : ''
  const items = ['A','C','D','B','E','F'].map(id => {
    const focus = id === s.focus
    const active = s.mode || (focus && ['deed','register','letter'].includes(s.phase))
    const style = focus ? (active ? 'pulse' : 'lit') : ''
    return `<button data-id="${id}" data-do="pick" class="${style}" ${active ? '' : 'disabled'}>${evidence[id].name}</button>`
  }).join('')
  const zoom = s.phase === 'registerZoom' ? `<div class="zoom">流民赈抚名册·残页<div>${annotation}</div></div>` : ''
  return heading('县衙 · 证物案桌') + top + (s.mode ? button('back','返回堂上','return') : '') +
    `<div class="items">${items}</div>` + zoom
}

function file(s) {
  if (!s.expanded) return heading('案桌 · 卷宗') + button('open','许成安案 <small>展开卷宗</small>','cover')
  const body = dossier.map((p,i) => [0,2,4,6,8,10,14,16].includes(i) ?
    `<h3>${p}</h3>` : `<p>${p}</p>`).join('')
  return `<article class="document"><header>许成安案 ${button('back','收起')}</header>
    <div class="scroll" tabindex="0">${body}</div></article>`
}

export function scene(s) {
  switch (s.view) {
    case 'village': case 'hall': case 'board': return opening(s)
    case 'court': return court(s)
    case 'desk': return desk(s)
    case 'hand': return box('左手虎口 · 旧伤',400,240,1120,600,'#895e46')
    case 'search': return room()
    case 'file': return file(s)
  }
}

export function detail(s) {
  const item = evidence[s.selected]
  const parts = item.parts.map((p,i) => {
    if (s.selected === 'D' && i === 2) p = p.split('\n')[0] + '\n' + annotation
    return p.length <= 6 ? `<h3>${p}</h3>` : `<p>${p}</p>`
  }).join('')
  const submit = s.canSubmit ? `<footer><div>${s.label}<br>${s.line.text}</div>${button('submit','用此证物质询')}</footer>` : ''
  return `<div class="veil"><article class="detail" role="dialog" aria-modal="true" aria-label="${item.name}">
    <div class="enlarged">${item.name}</div>
    <section><header>${item.name}${button('back','×','dismiss')}</header>
    <div class="scroll" tabindex="0">${parts}</div></section>${submit}</article></div>`
}

export function portrait(s) {
  if (s.mode || !s.line?.text || s.line.speaker === '旁白') return ''
  const speaker = s.line.speaker
  if (speaker === '王阳明') return '<img src="/art/chapter2/wang-portrait.png" alt="王阳明">'
  if (speaker === '乡老') return elder
  if (speaker === '许成安') return s.view === 'court' ? '' : xuPortrait('case')
  const emotion = speaker === '郭璞' ? '平静' : '欢迎'
  return `<div class="standin">${speaker} · ${emotion}</div>`
}

export function debuggerPanel(s, testing) {
  const actions = Object.entries(checkpoints).map(([id,name]) => button(id,name)).join('')
  return `<div class="veil"><aside><header>第四幕 · 赣南旧案　${testing ? '调试进度' : '正式进度'}${button('close','关闭 F8')}</header>
  <p>阶段　${s.phase}　　视角　${s.view}　　行号　${s.lineId ?? '—'}　　证词 ID　${s.phase === 'review' ? s.lineId : '—'}</p>
  <p>已查　${[...s.found].join(' ') || '—'}　　焦点　${s.selected || s.focus || s.near || '—'}　　存档点　${checkpoints[s.point]}</p>
  <div>${actions}</div><div>${button('all','集齐六件进入第一轮')}
  ${s.round ? button('retry','重试本轮') : ''}${button('reset','重置测试状态')}
  ${button('normal','返回正式进度') + button('fifth','第五幕（测试）')}</div></aside></div>`
}
