import { createDialogue } from '../dialogue.js'
import { pages } from './story.js'
import { decisions } from './decisions.js'
import { paint, sceneArt } from './stage.js'
import { portraitFor, prologuePortraits } from './prologue-portraits.js'
import './chapter.css'

export class ChapterOne {
  constructor(root, actions) {
    this.root = root
    this.actions = actions
    this.stage = root.querySelector('.c1-stage')
    this.host = root.querySelector('.c1-dialogue')
    this.dialogue = createDialogue(this.host, () => this.step(1))
    this.host.querySelector('.vn-box').insertAdjacentHTML('beforebegin', prologuePortraits())
    this.panel = root.querySelector('.c1-decision')
    this.options = root.querySelector('.c1-options')
    this.feedback = root.querySelector('.c1-feedback')
    this.options.onclick = event => {
      const option = event.target.closest('button')
      if (option) this.choose(Number(option.dataset.option))
    }
  }

  open(scene, stage) {
    this.index = pages.findIndex(page => page.scene === scene && (!stage || page.stage === stage))
    this.root.hidden = false
    this.render()
  }

  close() {
    this.root.hidden = true
    this.stage.replaceChildren()
    delete this.stage.dataset.stage
  }

  onKey(event) {
    if (event.altKey || event.ctrlKey || event.metaKey) return
    if (event.key === 'Escape') return this.actions.exit()
    if (!this.panel.hidden) {
      if (!event.repeat && ['1', '2', '3'].includes(event.key)) this.choose(Number(event.key) - 1)
      if (event.repeat && event.key === 'Enter') event.preventDefault()
      return
    }
    if (event.target.closest('header') && ['Enter', ' '].includes(event.key)) return
    if (!['Enter', ' ', 'ArrowRight', 'ArrowLeft'].includes(event.key)) return
    event.preventDefault()
    if (!event.repeat) this.step(event.key === 'ArrowLeft' ? -1 : 1)
  }

  step(direction) {
    if (this.root.hidden || !this.panel.hidden || this.host.hidden) return
    let next = this.index + direction
    // 回看对白时略过已作答的军令；正向推进时仍需玩家下令。
    if (direction < 0) while (pages[next]?.decision) next--
    if (next < 0) return
    this.actions.click()
    if (next === pages.length) return this.actions.next()
    this.index = next
    this.render()
  }

  choose(index) {
    const decision = decisions[pages[this.index].decision]
    if (!decision || this.panel.hidden) return
    const [, reason] = decision.options[index]
    if (reason) {
      this.actions.click()
      this.options.children[index].disabled = true
      this.feedback.textContent = reason
      this.options.querySelector('button:enabled').focus()
      return
    }
    this.panel.hidden = true
    this.host.hidden = false
    this.step(1)
  }

  ask(decision) {
    this.panel.querySelector('h3').textContent = decision.title
    this.panel.querySelector('#c1-question').textContent = decision.question
    this.feedback.textContent = ''
    this.panel.querySelector('.c1-evidence').replaceChildren(...(decision.evidence ?? []).map(line => {
      const note = document.createElement('p')
      note.textContent = line.location + ' · ' + line.speaker + '：「' + line.text + '」'
      return note
    }))
    this.options.replaceChildren(...decision.options.map(([text], i) => {
      const button = document.createElement('button')
      button.dataset.option = i
      button.textContent = (i + 1) + '　' + text
      return button
    }))
    this.options.firstElementChild.focus({ preventScroll: true })
    this.panel.scrollTop = 0
  }

  render() {
    const line = pages[this.index]
    this.root.querySelector('small').textContent = line.scene ? '第一章  /  郭景纯案' : '正德十五年  /  八月二十八日夜'
    this.root.querySelector('h2').textContent = line.title
    const previousStage = this.stage.dataset.stage
    const entering = previousStage !== line.stage
    if (entering) {
      this.stage.dataset.stage = line.stage
      // 相邻镜头共用同一张图时，不重复播放淡入。
      if (!sceneArt[line.stage] || sceneArt[line.stage] !== sceneArt[previousStage]) {
        this.stage.innerHTML = paint(line.stage)
      }
    }
    for (const actor of this.stage.querySelectorAll('[data-role]')) {
      actor.classList.toggle('speaking', actor.dataset.role === line.speaker)
    }
    this.panel.hidden = !line.decision
    this.host.hidden = !!line.decision
    if (line.decision) return this.ask(decisions[line.decision])
    this.dialogue.render({
      speaker: line.speaker,
      text: line.text,
      scene: line.location,
      opening: line.opening,
      narrator: line.speaker === '旁白',
      portrait: portraitFor(line),
      hint: '点击继续',
    })
    // 三道军令结束后，等战况闪回播完再开始郭璞的对白。
    if (entering && line.stage === 'victory' && pages[this.index - 1]?.stage !== 'victory') {
      const captive = this.stage.querySelector('.c1-captive')
      const [reveal] = captive.getAnimations()
      if (reveal) {
        this.host.hidden = true
        const resume = () => {
          if (!this.stage.contains(captive)) return
          this.host.hidden = false
          this.dialogue.focus()
        }
        reveal.finished.then(resume, resume)
        return
      }
    }
    this.dialogue.focus()
  }
}
