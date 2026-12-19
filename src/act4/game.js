import { WIDTH, SPEED } from '../house-motion.js'
import { CaseFlow, isValidSave, saveKey, checkpoints } from './flow.js'
import { scene, portrait, detail, debuggerPanel } from './views.js'
import './game.css'

const debugEnabled = import.meta.env.DEV || new URLSearchParams(location.search).get('debug') === '1'
const arrows = { KeyA:-1, KeyD:1, ArrowLeft:-1, ArrowRight:1 }
const fade = 150

export class GannanCase {
  constructor(root, routes) {
    this.root = root
    this.routes = routes
    this.keys = new Set()
    this.resize = () => {
      const k = Math.min(root.clientWidth / 1920, root.clientHeight / 1080)
      this.stage.style.transform = `translate(-50%, -50%) scale(${k})`
    }
  }

  open(entry) {
    if (!document.fullscreenElement) document.documentElement.requestFullscreen?.().catch(() => {})
    this.root.hidden = false
    this.root.innerHTML = `<div class="case-stage">
      <div class="scene"></div>
      <div class="vn-dialogue" hidden><div class="vn-box">
        <div class="vn-nameplate"><strong></strong></div><p class="vn-text"></p>
      </div><span class="vn-hint"></span></div>
      <div class="portraits"></div><div class="modal"></div><div class="debug"></div>
      <div class="notice" hidden></div></div>`
    this.stage = this.root.firstElementChild
    for (const key of ['scene','portraits','modal','debug','notice']) this[key] = this.stage.querySelector('.'+key)
    this.dialogue = this.stage.querySelector('.vn-dialogue')
    this.text = this.stage.querySelector('.vn-text')
    this.resize()
    this.root.focus({preventScroll:true})
    this.events = new AbortController()
    const options = {signal:this.events.signal}
    window.addEventListener('resize', this.resize, options)
    document.addEventListener('fullscreenchange', this.resize, options)
    window.addEventListener('keyup', e => this.keys.delete(e.code), options)
    window.addEventListener('blur', () => this.keys.clear(), options)
    this.stage.addEventListener('click', e => this.click(e), options)
    this.guard = null
    this.panel = false
    this.lock = 0
    this.last = performance.now()
    this.testing = false
    this.scroll = 0
    this.face = ''
    this.storageError = false
    this.flow = new CaseFlow(this.routes.intro, snapshot => {
      try { localStorage.setItem(saveKey, JSON.stringify(snapshot)) }
      catch {
        if (!this.storageError) this.message('浏览器存储不可用，本次进度仅在游戏中保留。')
        this.storageError = true
      }
    })
    let saved
    if (entry === 'continue' || entry === 'resume') {
      try {
        const value = localStorage.getItem(saveKey)
        if (value) {
          saved = JSON.parse(value)
          if (!isValidSave(saved)) throw Error('存档格式不匹配')
        } else if (entry === 'continue') this.message('暂无第四幕存档，已从村口开始。')
      } catch {
        saved = undefined
        this.message('无法读取第四幕进度，已从村口开始。')
      }
    }
    this.flow.start(saved?.point ?? (entry === 'board' ? 'board' : 'village'), saved)
    this.render()
  }

  close() {
    this.events?.abort()
    this.keys.clear()
    this.root.hidden = true
    this.root.replaceChildren()
    this.official = this.flow = null
  }

  message(text) {
    this.notice.textContent = text
    this.notice.hidden = false
    this.noticeUntil = performance.now() + 2600
  }

  togglePanel() {
    this.panel = !this.panel
    this.keys.clear()
    this.debug.innerHTML = this.panel ? debuggerPanel(this.flow,this.testing) : ''
    for (const el of [this.scene,this.modal]) el.inert = this.panel || (el === this.scene && !!this.flow.selected)
    this.last = performance.now()
  }

  jump(action) {
    this.togglePanel()
    if (action === 'close') return
    if (action === 'fifth') return this.routes.fifth()
    if (action === 'normal') {
      if (!this.testing) return
      this.flow = this.official
      this.scroll = this.officialScroll
      this.testing = false
    } else {
      const point = { reset:'village', all:'first', retry:this.flow.round === 1 ? 'first' : 'second' }[action] ?? action
      if (!Object.hasOwn(checkpoints, point)) return
      if (!this.testing) {
        this.official = this.flow
        this.officialScroll = this.stage.querySelector('.document .scroll')?.scrollTop ?? this.scroll
      }
      this.testing = true
      this.flow = new CaseFlow(this.routes.intro)
      this.flow.start(point)
      this.scroll = 0
    }
    this.lock = 0
    for (const a of this.scene.getAnimations()) a.cancel()
    this.portraits.replaceChildren()
    this.face = ''
    this.render()
  }

  onKey(e) {
    if (e.code === 'F8' && debugEnabled) {
      e.preventDefault()
      if (!e.repeat) this.togglePanel()
      return
    }
    if (e.key === 'Escape') {
      e.preventDefault()
      if (!e.repeat) this.panel ? this.togglePanel() : this.routes.exit()
      return
    }
    const s = this.flow
    if (this.panel || this.lock || s.selected || s.mode) return
    if (s.phase === 'search' && (arrows[e.code] || e.code === 'KeyE')) {
      e.preventDefault()
      if (e.repeat) return
      if (e.code === 'KeyE') {
        if (s.near) this.dispatch('inspect', s.near)
      } else {
        this.keys.add(e.code)
        if (this.keys.size === 1) s.move(arrows[e.code], 8 / SPEED)
        this.updateRoom()
      }
    } else if (s.phase === 'review' && ['ArrowLeft','ArrowRight'].includes(e.code)) {
      e.preventDefault()
      if (!e.repeat) this.dispatch(e.code === 'ArrowLeft' ? 'left' : 'right')
    }
  }

  click(e) {
    e.stopPropagation()
    const button = e.target.closest('button[data-do]')
    if (button && !button.disabled) {
      this.guard = { x:e.clientX, y:e.clientY, until:performance.now()+360 }
    }
    if (this.panel) {
      if (button && this.debug.contains(button)) this.jump(button.dataset.do)
      return
    }
    if (this.lock) return
    if (button) {
      if (!button.disabled) this.dispatch(button.dataset.do, button.dataset.id)
      return
    }
    const s = this.flow
    if (s.selected || s.mode || s.expanded || s.phase === 'review' || s.phase === 'pause') return
    if (!s.line && !['board','hand','registerZoom'].includes(s.phase)) return
    // 双击关闭或提交后，第二次落在新画面上的点击也不推进剧情。
    if (this.guard && performance.now() < this.guard.until &&
      Math.hypot(e.clientX-this.guard.x,e.clientY-this.guard.y) < 10) return
    this.dispatch('next')
  }

  dispatch(action,id) {
    const s = this.flow
    if (action === 'next' && !s.complete) {
      s.act(action)
      this.updateText()
      return
    }
    if (action === 'back' && s.expanded) this.scroll = this.scene.querySelector('.scroll').scrollTop
    this.last = performance.now()
    const previous = s.phase
    const before = s.view
    const priorFace = s.lineId
    s.act(action,id)
    this.keys.clear()
    if (action === 'next' && priorFace === s.lineId && previous === s.phase) return
    const transition = (previous === 'search' && s.phase === 'first') || (previous === 'deedTalk' && s.phase === 'court')
    if (transition) {
      this.lock = performance.now() + 180
      this.scene.animate([{opacity:1},{opacity:0}],{duration:180,fill:'forwards'})
      this.modal.replaceChildren()
      this.dialogue.hidden = true
      this.setFace('')
      return
    }
    if (before === 'desk' && s.view === 'court' && this.face.includes('许成安')) {
      this.portraits.replaceChildren()
      this.face = ''
    }
    this.render()
  }

  pause() {
    this.keys.clear()
    this.pausedAt = performance.now()
  }

  resume() {
    this.last = performance.now()
    const elapsed = this.last - this.pausedAt
    if (this.lock) this.lock += elapsed
    if (!this.notice.hidden) this.noticeUntil += elapsed
    this.pausedAt = null
  }

  tick(now) {
    if (this.pausedAt != null) return
    const dt = Math.max(0,(now-this.last)/1000)
    this.last = now
    if (now >= this.noticeUntil) this.notice.hidden = true
    if (this.panel) return
    if (this.lock) {
      if (now < this.lock) return
      this.lock = 0
      for (const a of this.scene.getAnimations()) a.cancel()
      this.render()
      return
    }
    const s = this.flow
    if (s.phase === 'search' && !s.selected) {
      const held = code => this.keys.has(code)
      const dir = Number(held('KeyD') || held('ArrowRight')) - Number(held('KeyA') || held('ArrowLeft'))
      if (dir) {
        s.move(dir,dt)
        this.updateRoom()
      }
      return
    }
    const phase = s.phase
    const chars = Math.floor(s.chars)
    s.tick(dt)
    if (s.phase !== phase) this.render()
    else if (chars !== Math.floor(s.chars)) this.updateText()
  }

  updateRoom() {
    const s = this.flow
    const walker = this.scene.querySelector('.walker')
    walker.style.left = s.x*1920/WIDTH + 'px'
    const name = s.facing === 1 ? '王阳明 →' : '← 王阳明'
    if (walker.textContent !== name) walker.textContent = name
    const near = s.near
    for (const item of this.scene.querySelectorAll('[data-room]')) {
      item.classList.toggle('near', item.dataset.room === near)
      item.classList.toggle('found', s.found.has(item.dataset.room))
    }
    this.scene.querySelector('.counter').textContent = '已查验　' + s.found.size + ' / 6'
  }

  updateText() {
    const s = this.flow
    this.text.textContent = s.line.text.slice(0, Math.floor(s.chars))
    this.dialogue.querySelector('.vn-hint').textContent = s.phase === 'review'
      ? '左右切换证词，点击桌角查看证物' : s.complete ? '点击继续' : ''
  }

  setFace(html) {
    if (html === this.face) return
    this.face = html
    const outgoing = this.portraits.lastElementChild
    this.portraits.replaceChildren()
    if (outgoing && !outgoing.inert) {
      outgoing.inert = true
      this.portraits.append(outgoing)
      outgoing.animate([{opacity:1},{opacity:0}],{duration:fade,fill:'forwards'}).onfinish = () => outgoing.remove()
    }
    if (html) {
      this.portraits.insertAdjacentHTML('beforeend',html)
      this.portraits.lastElementChild.animate([{opacity:0},{opacity:1}],fade)
    }
  }

  render() {
    const s = this.flow
    Object.assign(this.stage.dataset,{phase:s.phase, view:s.view, line:s.lineId ?? '', mode:s.mode ?? '', focus:s.focus ?? ''})
    this.scene.innerHTML = scene(s)
    this.scene.inert = !!s.selected
    if (s.phase === 'search') this.updateRoom()
    if (s.expanded) this.scene.querySelector('.scroll').scrollTop = this.scroll
    this.modal.innerHTML = s.selected ? detail(s) : ''
    this.dialogue.hidden = !s.line?.text || !!s.mode
    this.setFace(portrait(s))
    if (!this.dialogue.hidden) {
      this.dialogue.querySelector('strong').textContent = s.phase === 'review' ? s.label : s.line.speaker
      this.dialogue.classList.toggle('with-portrait', !!this.face)
      this.updateText()
    }
  }
}
