import { story } from '../xu-story.js'
import { createDialogue } from '../dialogue.js'
import { evidence } from './story.js'
import './questioning.css'

const exhibits = ['A', 'B', 'C', 'D', 'F']
const enItems = {
  A: ['Medicine bowl', 'The salve is still wet. Blood clings to the rim.'],
  B: ['Straw mat', 'Dried blood stains the underside of the flattened mat. Drag marks cross the floor.'],
  C: ['Land deed', 'Xu’s father signed away three mu of land. A note in Xu’s own hand appears on the back.'],
  D: ['Relief register', 'A note beside the name Xu Xiao’an records an old injury to the left hand.'],
  F: ['Letter', 'The letter addresses Xiao’an and asks for shelter in the storeroom. It is signed Qiu Wu.'],
}

export class Questioning {
  constructor(root, exit) {
    this.root = root
    this.exit = exit
    this.title = root.querySelector('h2')
    this.back = root.querySelector('.p4-back')
    this.desk = root.querySelector('.p4-desk')
    this.inspect = root.querySelector('.p4-inspect')
    this.dialogueHost = root.querySelector('.p4-dialogue')
    this.dialogue = createDialogue(this.dialogueHost, () => this.advance())
    this.detail = root.querySelector('.p4-detail')
    this.items = exhibits.map((id, index) => {
      const item = document.createElement('button')
      item.type = 'button'
      item.dataset.id = id
      item.onclick = () => this.view(index)
      root.querySelector('.p4-items').append(item)
      return item
    })
    this.back.onclick = () => this.goBack()
    this.desk.onclick = event => {
      if (this.selected === null && !event.target.closest('.p4-items button')) this.view(0)
    }
    root.querySelector('.p4-court').onclick = () => this.advance()
  }

  open(language) {
    this.copy = story[language]
    this.en = language === 'en'
    this.index = 0
    this.root.querySelector('.p4-wang').textContent = this.copy.wang
    this.root.querySelector('.p4-xu').textContent = this.copy.xu
    this.inspect.textContent = this.en ? 'Inspect evidence' : '查看证物'
    this.items.forEach((button, i) => {
      button.textContent = button.title = this.item(i)[0]
    })
    this.root.hidden = false
    this.view(null)
  }

  close() {
    this.root.hidden = true
  }

  item(index) {
    const id = exhibits[index]
    return this.en ? enItems[id] : [evidence[id].name, evidence[id].parts[0]]
  }

  view(selected) {
    this.selected = selected
    const inspecting = selected !== null
    this.root.classList.toggle('p4-inspecting', inspecting)
    this.dialogueHost.hidden = this.inspect.hidden = inspecting
    this.detail.hidden = !inspecting
    this.items.forEach((button, i) => button.setAttribute('aria-pressed', String(i === selected)))
    if (inspecting) {
      this.title.textContent = this.en ? '02  /  Evidence' : '场景二 · 证物案桌'
      this.back.textContent = this.en ? 'Back to questioning' : '返回质询'
      const [name, text] = this.item(selected)
      this.detail.querySelector('strong').textContent = name
      this.detail.querySelector('p').textContent = text
      this.items[selected].focus({ preventScroll: true })
      return
    }
    this.title.textContent = this.en ? '01  /  Questioning' : '场景一 · 堂上质询'
    this.back.textContent = this.en ? 'Menu' : '返回主菜单'
    this.dialogue.render({
      scene: this.en ? 'County Yamen' : '县衙',
      speaker: this.index ? this.copy.xu : this.copy.wang,
      text: this.copy.firstLines[this.index],
      hint: this.index ? this.inspect.textContent : this.copy.next,
    })
    this.dialogue.focus()
  }

  advance() {
    if (this.index === 1) return this.view(0)
    this.index = 1
    this.view(null)
  }

  goBack() {
    if (this.selected === null) this.exit()
    else this.view(null)
  }

  onKey(event) {
    if (event.altKey || event.ctrlKey || event.metaKey) return
    if (event.key === 'Escape') {
      event.preventDefault()
      if (!event.repeat) this.goBack()
      return
    }
    if (!['ArrowLeft', 'ArrowRight'].includes(event.key)) return
    event.preventDefault()
    const delta = event.key === 'ArrowLeft' ? -1 : 1
    if (this.selected !== null) {
      this.view((this.selected + delta + exhibits.length) % exhibits.length)
    } else if (delta > 0) {
      this.advance()
    } else {
      this.index = 0
      this.view(null)
    }
  }
}
