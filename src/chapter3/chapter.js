import { createDialogue } from '../dialogue.js'
import { scenes } from './story.js'
import { paint } from './stage.js'
import { createBell } from './sound.js'
import './chapter.css'

export class ChapterThree {
  constructor(root, actions) {
    this.root = root
    this.actions = actions
    this.art = root.querySelector('.c3-art')
    this.heading = root.querySelector('h2')
    this.kicker = root.querySelector('small')
    this.dialogueHost = root.querySelector('.c3-dialogue')
    this.dialogue = createDialogue(this.dialogueHost, () => this.step(1))
    this.dialogueHost.querySelector('.vn-box').insertAdjacentHTML('beforebegin',
      '<img class="vn-bust vn-bust--zhang" src="/art/chapter3/zhang-yong.png" alt="">')
  }

  open(number, settings, copy) {
    this.language = settings.language
    this.copy = copy
    this.scene = number - 1
    this.index = 0
    this.root.hidden = false
    this.sound = createBell(settings)
    this.render()
    this.dialogue.focus()
  }

  close() {
    this.root.hidden = true
    delete this.root.dataset.shot
    this.dialogueHost.hidden = false
    this.sound?.close()
    this.sound = null
  }

  onKey(event) {
    if (event.repeat || event.altKey || event.ctrlKey || event.metaKey) return
    if (event.key === 'Escape') return this.actions.exit()
    if (!['Enter', ' ', 'ArrowRight', 'ArrowLeft'].includes(event.key)) return
    if (event.target.closest('.c3-header') && ['Enter', ' '].includes(event.key)) return
    event.preventDefault()
    this.step(event.key === 'ArrowLeft' ? -1 : 1)
  }

  step(direction) {
    if (this.dialogueHost.hidden) return
    this.actions.click()
    const next = this.index + direction
    if (next >= scenes[this.scene].lines.length) {
      if (this.scene === scenes.length - 1) return this.actions.exit()
      this.scene++
      this.index = 0
    } else if (next < 0) {
      if (!this.scene) return
      this.scene--
      this.index = scenes[this.scene].lines.length - 1
    } else {
      this.index = next
    }
    this.render()
  }

  render() {
    const { art, location, lines } = scenes[this.scene]
    const line = lines[this.index]
    const rain = art === 'order' && line.cue !== 'downpour' ? .5
      : art === 'retreat' || (art === 'lake' && this.index > 0) ? 0 : 1
    if (line.cue === 'bell') this.sound?.bell()

    if (this.root.dataset.shot !== art) {
      this.root.dataset.shot = art
      this.art.innerHTML = paint(art)
      if (this.index === 0 && art === 'lake') this.startWalk()
    }
    this.root.dataset.speaker = line.role
    this.root.dataset.scene = art
    this.root.classList.toggle('is-quiet', rain === 0)
    this.root.classList.toggle('is-rippling', art === 'lake' && this.index > 0 && line.cue !== 'bell')
    const reached = cue => lines.slice(0, this.index + 1).some(item => item.cue === cue)
    const delivered = art === 'order' && reached('deliver')
    this.root.classList.toggle('has-guest', art === 'visit' || (delivered && !reached('depart')))
    this.root.classList.toggle('has-aide', delivered)
    this.root.classList.toggle('is-seated', art === 'visit' && this.index >= 4)
    this.root.classList.toggle('has-report', art === 'order' ? delivered && !reached('put-down') : art === 'visit' && this.index >= 4 && this.index < 22)
    this.root.classList.toggle('is-pouring', rain === 1)
    this.kicker.textContent = this.copy.chapter3 + '  /  ' + (this.scene + 1).toString().padStart(2, '0')
    this.heading.textContent = this.copy['scene' + (this.scene + 1)].split(' · ')[1]
    this.dialogue.render({
      ...line[this.language],
      narrator: line.role === 'narrator',
      portrait: line.role === 'zhang' ? 'zhang' : undefined,
      opening: this.index === 0,
      scene: location[this.language],
      hint: this.copy.act1Next,
    })
  }

  startWalk() {
    const walker = this.art.querySelector('.c3-crossing')
    walker.classList.add('walking')
    const [walk] = walker.getAnimations()
    if (!walk) {
      walker.classList.remove('walking')
      return // 系统开启减少动态效果时直接显示对白。
    }
    this.dialogueHost.hidden = true
    const showDialogue = () => {
      if (this.root.hidden || !this.art.contains(walker)) return
      walker.classList.remove('walking')
      this.dialogueHost.hidden = false
      this.dialogue.focus()
    }
    walk.finished.then(showDialogue, showDialogue)
  }
}
