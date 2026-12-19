import { clampX, REACH, SPEED } from '../house-motion.js'
import { evidence, lines } from './story.js'

export const testimony = { 1: ['T11', 'T13'], 2: ['T21', 'T22', 'T24'] }
// 临时配对。换证词或证物只改此表。
export const pairs = { 1: ['T13', 'A'], 2: ['T24', 'B'] }
export const positions = { A: 880, B: 1080, C: 156, D: 462, E: 1290, F: 704 }
export const ids = Object.keys(evidence)
export const checkpoints = {
  village: '村口', hall: '祠堂', board: '十家牌', search: '搜证',
  first: '第一轮', second: '第二轮', deed: '卖田契', hand: '虎口',
  register: '名册', letter: '邱五手书', confession: '堂上自白', file: '卷宗',
}
const prompts = { deed: 'C', register: 'D', letter: 'F' }
const cues = {
  T11: '辩解', T13: '辩解', A02: '辩解', A04: '支吾', T21: '收住笑意',
  T22: '迟疑', T24: '回避', B02: '目光躲开', F12: '平静',
}
const numbered = (prefix, from, to) => Array.from({length: to - from + 1},
  (_, i) => prefix + String(from + i).padStart(2, '0'))

export function nearest(x, found) {
  let best = null
  let distance = Infinity
  for (const id of ids) {
    const gap = Math.abs(x - positions[id])
    if (!found.has(id) && gap <= REACH && gap < distance) {
      best = id
      distance = gap
    }
  }
  return best
}

export const saveKey = 'vme50.chapter2.gannan-case.v1'
export function isValidSave(s) {
  if (typeof s?.point !== 'string' || s.version !== 1 || s.contentId !== 'gannan-case' || !Object.hasOwn(checkpoints, s.point)
      || !Number.isFinite(s.x) || clampX(s.x) !== s.x || ![-1,1].includes(s.facing)
      || !Array.isArray(s.found) || new Set(s.found).size !== s.found.length
      || !s.found.every(id => ids.includes(id))) return false
  if (s.point === 'search') return s.found.length < ids.length
  return s.found.length === (['village','hall','board'].includes(s.point) ? 0 : ids.length)
}

// 只读案桌是覆盖层，不改变原句、情绪和已显示字数。正常存档只记稳定入口。
export class CaseFlow {
  constructor(intro, save = () => {}) {
    this.save = save
    const cut = intro.findIndex(line => line.speaker !== '旁白')
    const opening = intro.map((_, i) => 'P' + (i + 1))
    this.script = { ...lines, ...Object.fromEntries(opening.map((id, i) => [id, intro[i]])) }
    this.groups = {
      village: opening.slice(0, cut), hall: opening.slice(cut),
      first: ['Q10', 'T11', 'T13'], second: ['T21', 'Q21', 'T22', 'Q23', 'T24'],
      failed1: ['W1'], failed2: ['W2'], success1: numbered('A',1,4), success2: ['B01','B02'],
      deedTalk: numbered('C',1,9), court: numbered('C',10,12),
      letterTalk: numbered('F',1,8), confession: numbered('F',9,25),
    }
  }

  start(point, saved) {
    this.found = new Set(saved?.found ?? (['village','hall','board','search'].includes(point) ? [] : ids))
    this.x = saved?.x ?? 240
    this.facing = saved?.facing ?? 1
    this.emotion = '垂手站立'
    this.index = 0
    this.round = 0
    this.enter(point)
  }

  snapshot() {
    return { version: 1, contentId: 'gannan-case', point: this.point, found: [...this.found],
      round: this.round, line: this.lineId, x: this.x, facing: this.facing }
  }

  enter(phase) {
    this.phase = phase
    this.index = 0
    this.mode = null
    this.selected = null
    this.elapsed = 0
    this.expanded = false
    if (phase === 'first' || phase === 'second') {
      this.round = phase === 'first' ? 1 : 2
      this.choice = 0
    }
    if (phase === 'success2') this.round = 0
    this.beginLine()
    if (Object.hasOwn(checkpoints, phase)) {
      this.point = phase
      this.save(this.snapshot())
    }
  }

  beginLine() {
    this.chars = 0
    if (this.line?.speaker === '许成安')
      this.emotion = cues[this.lineId] ?? this.line.cue ?? this.emotion
  }

  get lineId() {
    return this.phase === 'review' ? testimony[this.round][this.choice] : this.groups[this.phase]?.[this.index]
  }
  get line() { return this.script[this.lineId] }
  get complete() { return !this.line || this.chars >= this.line.text.length }
  get canDesk() { return !this.mode && ['review','court','confession'].includes(this.phase) }
  get canSubmit() { return this.phase === 'review' && this.mode === 'submit' && !!this.selected }
  get focus() {
    if (this.mode) return null
    if (this.lineId === 'B01') return 'B'
    return prompts[this.phase] ?? ({ deedTalk:'C', registerZoom:'D', letterTalk:'F', pause:'F' })[this.phase]
  }
  get view() {
    if (this.mode || this.focus) return 'desk'
    if (['village','hall','board','search','hand','file'].includes(this.phase)) return this.phase
    return 'court'
  }
  get near() { return this.phase === 'search' && !this.selected ? nearest(this.x, this.found) : null }
  get label() { return '许成安　证词 ' + (this.choice + 1) + ' / ' + testimony[this.round].length }

  move(direction, dt) {
    if (!direction || this.phase !== 'search' || this.selected) return
    this.facing = direction
    this.x = clampX(this.x + direction * SPEED * Math.min(dt, .08))
  }

  tick(seconds) {
    if (this.mode || this.selected) return
    if (this.phase === 'pause' || this.phase === 'registerZoom') {
      this.elapsed += seconds
      if (this.phase === 'pause' && this.elapsed >= 1) this.enter('confession')
    } else if (this.line && !this.complete) {
      this.chars = Math.min(this.line.text.length, this.chars + seconds * 30)
    }
  }

  act(action, id) {
    if (this.selected) {
      if (action === 'submit' && this.canSubmit) {
        const [sentence, item] = pairs[this.round]
        const ok = this.lineId === sentence && this.selected === item
        this.enter((ok ? 'success' : 'failed') + this.round)
      } else if (action === 'back') {
        if (this.phase === 'search') {
          this.found.add(this.selected)
          this.selected = null
          if (this.found.size === ids.length) this.enter('first')
          else this.save(this.snapshot())
        } else this.selected = null
      }
      return
    }
    if (this.mode) {
      if (action === 'pick' && ids.includes(id)) this.selected = id
      if (action === 'back') this.mode = null
      return
    }
    if (action === 'inspect' && id && id === this.near) this.selected = id
    if (action === 'desk' && this.canDesk) this.mode = this.phase === 'review' ? 'submit' : 'read'
    if (action === 'pick' && id && id === prompts[this.phase]) {
      this.enter({ C:'deedTalk', D:'registerZoom', F:'letterTalk' }[id])
    }
    if (this.phase === 'file') {
      if (action === 'open') this.expanded = true
      if (action === 'back') this.expanded = false
    }
    if (this.phase === 'review' && ['left','right'].includes(action)) {
      const n = testimony[this.round].length
      this.choice = (this.choice + n + (action === 'left' ? -1 : 1)) % n
      this.beginLine()
      this.chars = this.line.text.length
    }
    if (action !== 'next' || this.phase === 'review') return
    if (!this.complete) {
      this.chars = this.line.text.length
      return
    }
    if (this.line && this.index + 1 < this.groups[this.phase].length) {
      this.index++
      return this.beginLine()
    }
    if (this.phase === 'registerZoom' && this.elapsed < 1.15) return
    const next = {
      village:'hall', hall:'board', board:'search', first:'review', second:'review',
      failed1:'review', failed2:'review', success1:'second', success2:'deed',
      deedTalk:'court', court:'hand', hand:'register', registerZoom:'letter',
      letterTalk:'pause', confession:'file',
    }[this.phase]
    if (next) {
      const retry = this.phase.startsWith('failed')
      this.enter(next)
      if (next === 'review') this.chars = this.line.text.length
      if (retry) this.mode = 'submit'
    }
  }
}
