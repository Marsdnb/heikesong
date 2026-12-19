import { mountActors } from './actors.js'
import { createDialogue } from './dialogue.js'
import { xuPortrait } from './xu-portrait.js'
import { story } from './xu-story.js'
import { props, propArt } from './xu-props.js'
import { WIDTH, HEIGHT, clampX, REACH, SPEED } from './house-motion.js'
import './xu-house.css'

const moves = { KeyA: -1, KeyD: 1 }

export class XuHouse {
  constructor(root, sound, exit, nextAct) {
    this.root = root
    this.sound = sound
    this.exit = exit
    this.nextAct = nextAct
    this.stage = root.querySelector('.xu-stage')
    this.world = root.querySelector('.xu-world')
    this.player = root.querySelector('.xu-player')
    this.inspect = root.querySelector('.xu-inspect')
    this.enlarged = this.inspect.querySelector('.xu-enlarged')
    this.papers = this.inspect.querySelector('.xu-papers')
    this.dismiss = this.inspect.querySelector('.xu-dismiss')
    for (const [id, prop] of Object.entries(props)) {
      const button = document.createElement('button')
      button.type = 'button'
      if (prop.hit) {
        const [x, y, w, h] = prop.hit
        button.className = 'xu-object'
        button.dataset.object = id
        Object.assign(button.style, {
          left: x / 1672 * 100 + '%', top: y / 941 * 100 + '%',
          width: w / 1672 * 100 + '%', height: h / 941 * 100 + '%',
        })
        this.world.append(button)
      } else {
        button.dataset.paper = id
        button.innerHTML = propArt(id)
        this.papers.append(button)
      }
    }
    this.objects = [...this.world.querySelectorAll('[data-object]')]
    this.dialogueHost = root.querySelector('.xu-dialogue')
    this.memory = root.querySelector('.xu-memory')
    this.dialogue = createDialogue(this.dialogueHost, () => this.advance())
    this.dialogueHost.querySelector('.vn-box').insertAdjacentHTML('beforebegin', xuPortrait('house'))
    mountActors(root)
    this.keys = new Set()

    this.inspect.onclick = event => {
      const paper = event.target.closest('[data-paper]')
      if (!paper) return this.advance()
      this.sound()
      this.preview(paper.dataset.paper, paper)
    }
    this.stage.onclick = event => {
      const object = event.target.closest('[data-object]')
      if (object) this.interact(object)
    }
    window.addEventListener('keyup', event => this.keys.delete(event.code))
    window.addEventListener('blur', () => this.stop())
    new ResizeObserver(() => {
      if (!root.hidden) this.resize()
    }).observe(this.stage)
  }

  open(language) {
    this.copy = story[language]
    this.en = language === 'en'
    this.phase = 'register'
    this.found = new Set()
    this.root.setAttribute('aria-label', this.copy.home)
    this.x = 240
    this.player.classList.remove('left')
    this.root.hidden = false
    this.dismiss.textContent = this.en ? 'Click to close' : '点击收起'
    for (const button of this.papers.children) {
      button.title = this.label(button.dataset.paper)
      button.setAttribute('aria-label', button.title)
    }
    this.resize()
    this.explore()
  }

  openMemory(language) {
    this.open(language)
    this.beginMemory()
  }

  close() {
    this.stop()
    this.root.hidden = true
    this.inspect.hidden = this.dialogueHost.hidden = true
    this.memory.hidden = true
  }

  resize() {
    const { clientWidth: w, clientHeight: h } = this.stage
    this.scale = Math.min(h / HEIGHT, Math.max(w / WIDTH, Math.min(0.92, w / 505)))
    this.position()
  }

  position() {
    const width = this.stage.clientWidth
    const overflow = WIDTH * this.scale - width
    const offset = overflow < 0 ? -overflow / 2 : Math.min(0, Math.max(-overflow, width / 2 - this.x * this.scale))
    this.world.style.transform = `translateX(${offset}px) scale(${this.scale})`
    this.player.style.left = this.x + 'px'
    this.near = null
    let distance = Infinity
    for (const object of this.objects) {
      if (object.disabled) continue
      const gap = Math.abs(this.center(object) - this.x)
      if (gap > REACH && gap > object.offsetWidth / 2) continue
      const score = gap - (object.classList.contains('lead') ? REACH : 0)
      if (score < distance) {
        this.near = object
        distance = score
      }
    }
    for (const object of this.objects) object.classList.toggle('near', object === this.near && !this.busy)
  }

  center(object) {
    return object.offsetLeft + object.offsetWidth / 2
  }

  startMoving() {
    if (this.frame) return
    let previous = performance.now()
    const step = now => {
      this.frame = 0
      const stride = SPEED * Math.max(0, Math.min((now - previous) / 1000, 0.08))
      previous = now
      if (!this.keys.size) return this.stop()
      const direction = Number(this.keys.has('KeyD')) - Number(this.keys.has('KeyA'))
      const next = clampX(this.x + direction * stride)
      this.player.classList.toggle('walking', next !== this.x)
      if (next !== this.x) {
        this.x = next
        this.player.classList.toggle('left', direction < 0)
        this.position()
      }
      this.frame = requestAnimationFrame(step)
    }
    this.frame = requestAnimationFrame(step)
  }

  stop() {
    cancelAnimationFrame(this.frame)
    this.frame = 0
    this.keys.clear()
    this.player.classList.remove('walking')
  }

  onKey(event) {
    if (event.key === 'Escape') {
      event.preventDefault()
      if (!event.repeat) {
        if (!this.inspect.hidden) this.advance()
        else this.exit()
      }
      return
    }
    if (moves[event.code] && !this.busy) {
      event.preventDefault()
      if (event.repeat) return
      this.keys.add(event.code)
      this.root.focus({ preventScroll: true })
      if (this.keys.size === 1) {
        this.x = clampX(this.x + moves[event.code] * 8)
        this.player.classList.toggle('left', moves[event.code] < 0)
        this.position()
      }
      this.startMoving()
      return
    }
    if (!['KeyE', 'Enter', 'Space'].includes(event.code) && !(this.busy && event.code === 'ArrowRight')) return
    if (['Enter', 'Space'].includes(event.code) && event.target.matches('button') && !event.repeat) return
    event.preventDefault()
    if (event.repeat) return
    if (this.busy) this.advance()
    else this.interact(this.near)
  }

  get investigating() {
    return this.phase === 'search' || this.phase === 'confront'
  }

  label(id) {
    if (id === 'xu') return this.copy.xu
    const name = props[id].name[Number(this.en)]
    if (id !== 'board') return name
    return name + ' · ' + (this.investigating ? this.copy.scratch : this.copy.board)
  }

  explore() {
    this.busy = false
    this.inspect.hidden = this.dialogueHost.hidden = true
    this.stage.inert = false
    this.root.focus({ preventScroll: true })
    for (const object of this.objects) {
      const id = object.dataset.object
      object.setAttribute('aria-label', this.label(id))
      const lead = this.phase === 'register' ? id === 'board'
        : this.phase === 'visit' ? id === 'bowl' || id === 'mat'
        : this.phase === 'search' ? !!this.copy.clues[id] && !this.found.has(id)
        : id === 'xu'
      object.classList.toggle('lead', lead)
      object.classList.toggle('found', this.found.has(id))
      object.disabled = id === 'xu' && !lead
    }
    this.position()
  }

  interact(object) {
    if (!object || this.busy) return
    this.stop()
    const id = object.dataset.object
    if (object.disabled) return
    this.sound()
    this.busy = true
    this.player.classList.toggle('left', this.x > this.center(object))
    this.position()
    this.stage.inert = true
    const c = this.copy
    if (id !== 'xu') {
      this.inspected = id
      return this.preview(id, object)
    }
    if (id === 'xu') {
      const first = this.phase === 'question'
      const lines = first ? c.firstLines : c.secondLines
      const pages = lines.map((text, i) => ({
        speaker: i % 2 ? c.xu : c.wang,
        portrait: i % 2 ? 'xu' : 'older',
        text, scene: first ? c.first : c.second,
      }))
      if (!first) pages.push({ speaker: c.narrator, text: c.ending, scene: c.end })
      this.show(pages, () => {
        if (!first) return this.nextAct()
        this.phase = 'search'
        this.explore()
      })
    }
  }

  preview(id, source) {
    const start = source.getBoundingClientRect()
    this.enlarged.innerHTML = propArt(id)
    this.papers.hidden = id !== 'board'
    this.inspect.querySelector('h3').textContent = this.label(id)
    const info = this.inspect.querySelector('p')
    info.hidden = id !== 'board'
    if (id === 'board') {
      const c = this.copy
      const rows = c.rows.map(([key, value]) => key + (this.en ? ': ' : '：') + value)
      info.textContent = rows.join('　') + '\n' + (this.investigating ? c.clues.board.slice(1).join(' ') : c.note)
    }
    this.inspect.hidden = false
    this.dismiss.focus({ preventScroll: true })
    if (window.matchMedia('(prefers-reduced-motion: reduce)').matches) return
    const focus = this.enlarged.parentElement
    const end = focus.getBoundingClientRect()
    const dx = start.x + start.width / 2 - end.x - end.width / 2
    const dy = start.y + start.height / 2 - end.y - end.height / 2
    const scale = Math.min(.8, start.width / end.width, start.height / end.height)
    focus.animate([
      { transform: `translate(${dx}px, ${dy}px) scale(${scale})`, opacity: .5 },
      { transform: 'none', opacity: 1 },
    ], { duration: 260, easing: 'cubic-bezier(.2,.75,.25,1)' })
  }

  finishPreview() {
    const id = this.inspected
    this.inspect.hidden = true
    const c = this.copy
    if (id === 'board') {
      if (this.investigating) return this.collect(id)
      if (this.phase === 'register') this.phase = 'visit'
      return this.explore()
    }
    if ((id !== 'mat' && id !== 'bowl') || this.found.has(id)) return this.explore()
    if (this.investigating) {
      const [scene, observation, inference] = c.clues[id]
      this.show([
        { scene, speaker: c.narrator, text: observation },
        { scene, speaker: c.wang, text: inference },
      ], () => this.collect(id))
    } else if (this.phase === 'visit') {
      this.show([{ scene: c.rear, speaker: c.narrator, text: c.firstLook }], () => {
        this.phase = 'question'
        this.explore()
      })
    } else this.explore()
  }

  collect(id) {
    this.found.add(id)
    if (this.found.size === 3) this.phase = 'confront'
    this.explore()
  }

  beginMemory() {
    this.memory.hidden = false
    this.memory.setAttribute('aria-hidden', 'false')
    this.stage.inert = true
    this.busy = true
    this.show(this.copy.memoryLines.map(line => ({
      ...line,
      scene: this.copy.memoryTitle,
    })), () => this.exit())
  }

  show(pages, done) {
    this.pages = pages
    this.done = done
    this.dialogueHost.hidden = false
    this.dialogue.focus()
    this.renderPage()
  }

  renderPage() {
    const page = this.pages[0]
    this.dialogue.render({
      hint: this.copy.next,
      opening: false,
      narrator: page.speaker === this.copy.narrator,
      ...page,
    })
  }

  advance() {
    this.sound()
    if (!this.inspect.hidden) return this.finishPreview()
    this.pages.shift()
    if (this.pages.length) this.renderPage()
    else this.done()
  }
}
