import * as THREE from 'three'
import './styles.css'
import { GannanCase } from './act4/game.js'
import { Questioning } from './act4/questioning.js'
import { hallLines, createHall } from './hall.js'
import { createDialogue } from './dialogue.js'
import { XuHouse } from './xu-house.js'
import { ChapterThree } from './chapter3/chapter.js'
import { ChapterOne } from './chapter1/chapter.js'
import {
  OPENING_BLACK_MS,
  OPENING_BOX_FADE_MS,
  OPENING_DIALOGUE_FADE_MS,
  OPENING_EXIT_FADE_MS,
  OPENING_LINE_FADE_MS,
  OPENING_LINE_FADE_OUT_MS,
  chapterTwoOpening,
  chapterTwoVillagerDialogue,
} from './chapter2-opening.js'

const STORAGE_KEY = 'vme50-threejs-settings'
// 当前完整流程只包含第二章：开始游戏后从第二章第一幕进入。
const GAME_START_ACT = 1

const DEFAULT_SETTINGS = {
  language: 'zh_CN',
  displayMode: 'windowed',
  resolution: '1600x900',
  master: 0.8,
  music: 0.7,
  effects: 0.75,
  mute: false,
}

const COPY = {
  zh_CN: {
    start: '开始游戏',
    continue: '继续游戏',
    returnToMenu: '返回主菜单',
    chapters: '章节',
    chapter1: '第一章',
    chapter2: '第二章',
    chapter3: '第三章',
    chapter4: '第四章',
    settings: '设置',
    exit: '退出',
    credits: '制作成员名单',
    settingsEyebrow: 'VME50 / 系统设置',
    settingsTitle: '游戏设置',
    language: '语言',
    english: 'English',
    simplifiedChinese: '简体中文',
    displayMode: '显示模式',
    windowed: '窗口',
    borderless: '无边框窗口',
    fullscreen: '全屏',
    resolution: '分辨率',
    masterVolume: '主音量',
    music: '音乐',
    effects: '音效',
    mute: '静音',
    settingsNote: '设置会保存在当前浏览器中。全屏模式和窗口尺寸由浏览器环境决定。',
    settingsShortcuts: 'Esc 返回主菜单\n方向键移动 · Enter 确认',
    controls: '操作说明',
    back: '返回',
    controlsEyebrow: 'VME50 / 操作说明',
    moveMenu: '移动菜单焦点',
    confirmMenu: '确认当前选项',
    closePanels: '关闭设置或说明',
    mouseMenu: '点击菜单选项',
    chaptersUnavailable: '章节内容尚未加入这个 Three.js 重制版。',
    startUnavailable: '新的旅程入口已保留，章节内容将在后续加入。',
    continueUnavailable: '当前没有可继续的浏览器存档。',
    exitBrowser: '浏览器不允许页面主动关闭窗口。',
    creditsToast: 'VME50 · Three.js 重制版',
    fullscreenUnavailable: '当前浏览器不允许进入全屏，请使用浏览器菜单。',
    fullscreenOn: '已切换到全屏模式。',
    fullscreenOff: '已切换到窗口模式。',
    act1Title: '第二章 · 第一幕',
    act1Next: '点击继续',
    act1Location: '赣南',
    hallLocation: '崇义县祠堂前',
    chapter2TestTitle: '第二章测试入口',
    chapter2TestAct1: '测试第一幕',
    chapter2TestAct2: '测试第二幕',
    chapter2TestAct3: '测试第三幕',
    chapter2TestAct4: '测试第四幕',
    chapter2TestAct5: '测试第五幕',
    chapter3TestTitle: '第三章测试入口',
    scene1: '场景一 · 来令',
    scene2: '场景二 · 张永来访',
    scene3: '场景三 · 郭璞再现',
    scene4: '场景四 · 退隐',
  },
  en: {
    start: 'Start Game',
    continue: 'Continue Game',
    returnToMenu: 'Return to Main Menu',
    chapters: 'Chapters',
    chapter1: 'Chapter 1',
    chapter2: 'Chapter 2',
    chapter3: 'Chapter 3',
    chapter4: 'Chapter 4',
    settings: 'Settings',
    exit: 'Exit',
    credits: 'Credits',
    settingsEyebrow: 'VME50 / SYSTEM SETTINGS',
    settingsTitle: 'Game Settings',
    language: 'Language',
    english: 'English',
    simplifiedChinese: '简体中文',
    displayMode: 'Display mode',
    windowed: 'Windowed',
    borderless: 'Borderless window',
    fullscreen: 'Fullscreen',
    resolution: 'Resolution',
    masterVolume: 'Master volume',
    music: 'Music',
    effects: 'Sound effects',
    mute: 'Mute all audio',
    settingsNote: 'Settings are stored in this browser. Fullscreen and window size depend on the browser environment.',
    settingsShortcuts: 'Esc returns to the main menu\nArrow keys move · Enter confirms',
    controls: 'Controls',
    back: 'Back',
    controlsEyebrow: 'VME50 / CONTROLS',
    moveMenu: 'Move the menu focus',
    confirmMenu: 'Confirm the current option',
    closePanels: 'Close settings or controls',
    mouseMenu: 'Click a menu option',
    chaptersUnavailable: 'Chapter content is not included in this Three.js remake yet.',
    startUnavailable: 'The new journey entry is ready. Chapter content will be added later.',
    continueUnavailable: 'There is no browser save to continue yet.',
    exitBrowser: 'Browsers do not allow a page to close its own window.',
    creditsToast: 'VME50 · Three.js remake',
    fullscreenUnavailable: 'This browser blocked fullscreen. Use the browser menu instead.',
    fullscreenOn: 'Fullscreen mode enabled.',
    fullscreenOff: 'Windowed mode enabled.',
    act1Title: 'Chapter 02 · Act 01',
    act1Next: 'Continue',
    act1Location: 'Gannan',
    hallLocation: 'Outside the Ancestral Hall, Chongyi County',
    chapter2TestTitle: 'Chapter 2 test entrances',
    chapter2TestAct1: 'Test Act 1',
    chapter2TestAct2: 'Test Act 2',
    chapter2TestAct3: 'Test Act 3',
    chapter2TestAct4: 'Test Act 4',
    chapter2TestAct5: 'Test Act 5',
    chapter3TestTitle: 'Chapter 3 test entrances',
    scene1: '01 · The Order',
    scene2: '02 · Zhang Yong’s Visit',
    scene3: '03 · Guo Pu Returns',
    scene4: '04 · Retreat',
  },
}

const ACT1_NARRATION_LINES = [
  {
    zh_CN: { speaker: '旁白', text: '远处传来热闹的锣鼓声。' },
    en: { speaker: 'Narrator', text: 'Lively gongs and drums echo from far away.' },
  },
  {
    zh_CN: { speaker: '旁白', text: '公堂两侧惨白的灯笼逐渐变成喜庆的红灯笼。' },
    en: { speaker: 'Narrator', text: 'The pale lanterns on either side of the court slowly turn festive red.' },
  },
  {
    zh_CN: { speaker: '旁白', text: '石砖地面变成乡村道路，公堂立柱变成村口牌坊。' },
    en: { speaker: 'Narrator', text: 'The stone floor becomes a country road, and the court pillars become a village gate.' },
  },
  {
    zh_CN: { speaker: '旁白', text: '明镜高悬的牌匾缓缓落下。' },
    en: { speaker: 'Narrator', text: 'The plaque reading “Bright Mirror Above” slowly descends.' },
  },
  {
    zh_CN: { speaker: '旁白', text: '阳光明媚，稻田金黄，百姓夹道欢迎。' },
    en: { speaker: 'Narrator', text: 'The sun shines brightly. Golden rice fields stretch out as the people line the road to welcome him.' },
  },
  {
    zh_CN: { speaker: '百姓', text: '恭迎王大人！' },
    en: { speaker: 'Villagers', text: 'Welcome, Magistrate Wang!' },
  },
  {
    zh_CN: { speaker: '旁白', text: '王阳明转过身，郭璞已经消失。只有一句话仍然回荡在耳边：' },
    en: { speaker: 'Narrator', text: 'Wang Yangming turns around. Guo Pu has vanished. Only one sentence still echoes in his ears:' },
  },
  {
    zh_CN: { speaker: '郭璞', text: '先生，断别人的案子容易。' },
    en: { speaker: 'Guo Pu', text: 'Master, judging another person’s case is easy.' },
  },
  {
    zh_CN: { speaker: '郭璞', text: '可敢再断一断自己的？' },
    en: { speaker: 'Guo Pu', text: 'But do you dare judge your own?' },
  },
]

const ACT1_LINES = [...chapterTwoVillagerDialogue, ...ACT1_NARRATION_LINES]

const clamp = (value, min, max) => Math.min(max, Math.max(min, value))

function loadSettings() {
  try {
    const saved = JSON.parse(localStorage.getItem(STORAGE_KEY) ?? '{}')
    return {
      ...DEFAULT_SETTINGS,
      ...saved,
      language: saved.language === 'en' ? 'en' : 'zh_CN',
      displayMode: ['windowed', 'borderless', 'fullscreen'].includes(saved.displayMode) ? saved.displayMode : DEFAULT_SETTINGS.displayMode,
      resolution: ['1280x720', '1600x900', '1920x1080'].includes(saved.resolution) ? saved.resolution : DEFAULT_SETTINGS.resolution,
      master: clamp(Number(saved.master ?? DEFAULT_SETTINGS.master), 0, 1),
      music: clamp(Number(saved.music ?? DEFAULT_SETTINGS.music), 0, 1),
      effects: clamp(Number(saved.effects ?? DEFAULT_SETTINGS.effects), 0, 1),
      mute: Boolean(saved.mute ?? DEFAULT_SETTINGS.mute),
    }
  } catch {
    return { ...DEFAULT_SETTINGS }
  }
}

function saveSettings(settings) {
  try { localStorage.setItem(STORAGE_KEY, JSON.stringify(settings)) } catch { /* 关闭存储时保留本次设置 */ }
}

class ThreeBackdrop {
  constructor(canvas) {
    this.canvas = canvas
    this.clock = new THREE.Clock()
    this.pointer = new THREE.Vector2()
    this.targetPointer = new THREE.Vector2()
    this.scene = new THREE.Scene()
    this.camera = new THREE.PerspectiveCamera(42, 1, 0.1, 100)
    this.camera.position.set(0, 0.35, 8.2)
    this.camera.lookAt(0, 0.15, 0)
    this.renderer = new THREE.WebGLRenderer({ canvas, alpha: true, antialias: true })
    this.renderer.setClearColor(0x262e09, 1)
    this.renderer.outputColorSpace = THREE.SRGBColorSpace
    this.renderer.setPixelRatio(Math.min(window.devicePixelRatio, 1.8))

    this.root = new THREE.Group()
    this.scene.add(this.root)
    this.createLightFields()
    this.createPaperPlanes()
    this.createDust()
    this.createInkLines()

    this.resize()
    window.addEventListener('resize', () => this.resize())
    window.addEventListener('pointermove', (event) => {
      this.targetPointer.x = (event.clientX / window.innerWidth) * 2 - 1
      this.targetPointer.y = -((event.clientY / window.innerHeight) * 2 - 1)
    })
    this.render()
  }

  createLightFields() {
    const softGlow = new THREE.Mesh(
      new THREE.CircleGeometry(3.7, 64),
      new THREE.MeshBasicMaterial({ color: 0xe9b869, transparent: true, opacity: 0.04, depthWrite: false })
    )
    softGlow.position.set(-1.5, 0.25, -1.5)
    this.root.add(softGlow)

    const greenGlow = new THREE.Mesh(
      new THREE.CircleGeometry(4.8, 64),
      new THREE.MeshBasicMaterial({ color: 0x7c8c45, transparent: true, opacity: 0.07, depthWrite: false })
    )
    greenGlow.position.set(3.5, -2.1, -2.2)
    this.root.add(greenGlow)
  }

  createPaperPlanes() {
    this.paperPlanes = []
    const colors = [0xeee9b1, 0xe9b869, 0xb4c18e, 0xf0d8a5]
    for (let index = 0; index < 14; index += 1) {
      const width = 0.35 + Math.random() * 1.35
      const height = 0.1 + Math.random() * 0.38
      const geometry = new THREE.PlaneGeometry(width, height)
      const material = new THREE.MeshBasicMaterial({
        color: colors[index % colors.length],
        transparent: true,
        opacity: 0.035 + Math.random() * 0.08,
        side: THREE.DoubleSide,
        depthWrite: false,
      })
      const plane = new THREE.Mesh(geometry, material)
      plane.position.set((Math.random() - 0.5) * 11, (Math.random() - 0.5) * 6, -0.8 - Math.random() * 3)
      plane.rotation.set(Math.random() * 0.3, Math.random() * 0.8, Math.random() * Math.PI)
      plane.userData = { baseX: plane.position.x, baseY: plane.position.y, speed: 0.08 + Math.random() * 0.2, phase: Math.random() * Math.PI * 2 }
      this.root.add(plane)
      this.paperPlanes.push(plane)
    }
  }

  createDust() {
    const count = 520
    const positions = new Float32Array(count * 3)
    const sizes = new Float32Array(count)
    for (let index = 0; index < count; index += 1) {
      positions[index * 3] = (Math.random() - 0.5) * 14
      positions[index * 3 + 1] = (Math.random() - 0.5) * 8
      positions[index * 3 + 2] = -0.5 - Math.random() * 5
      sizes[index] = 0.015 + Math.random() * 0.04
    }
    const geometry = new THREE.BufferGeometry()
    geometry.setAttribute('position', new THREE.BufferAttribute(positions, 3))
    geometry.setAttribute('size', new THREE.BufferAttribute(sizes, 1))
    const material = new THREE.PointsMaterial({
      color: 0xe9b869,
      size: 0.035,
      transparent: true,
      opacity: 0.35,
      sizeAttenuation: true,
      depthWrite: false,
    })
    this.dust = new THREE.Points(geometry, material)
    this.root.add(this.dust)
  }

  createInkLines() {
    const lineGroup = new THREE.Group()
    const material = new THREE.LineBasicMaterial({ color: 0xe9b869, transparent: true, opacity: 0.14 })
    const points = [
      new THREE.Vector3(-7, -1.9, -1.8),
      new THREE.Vector3(-2.4, -0.5, -1.8),
      new THREE.Vector3(0.8, -1.15, -1.8),
      new THREE.Vector3(5.7, -0.25, -1.8),
      new THREE.Vector3(7.2, 1.7, -1.8),
    ]
    lineGroup.add(new THREE.Line(new THREE.BufferGeometry().setFromPoints(points), material))
    lineGroup.rotation.z = -0.03
    this.root.add(lineGroup)
    this.lineGroup = lineGroup
  }

  resize() {
    const width = window.innerWidth
    const height = window.innerHeight
    this.camera.aspect = width / height
    this.camera.updateProjectionMatrix()
    this.renderer.setSize(width, height, false)
  }

  render() {
    requestAnimationFrame(() => this.render())
    if (this.caseFrame) return this.caseFrame(performance.now())
    const elapsed = this.clock.getElapsedTime()
    this.pointer.lerp(this.targetPointer, 0.035)
    this.root.rotation.y = this.pointer.x * 0.035
    this.root.rotation.x = this.pointer.y * 0.018
    this.dust.rotation.y = elapsed * 0.008
    this.dust.rotation.x = Math.sin(elapsed * 0.11) * 0.015
    this.lineGroup.position.y = Math.sin(elapsed * 0.22) * 0.05
    this.paperPlanes.forEach((plane) => {
      const { baseX, baseY, speed, phase } = plane.userData
      plane.position.x = baseX + Math.sin(elapsed * speed + phase) * 0.22
      plane.position.y = baseY + Math.cos(elapsed * speed * 0.8 + phase) * 0.15
      plane.rotation.z += 0.00035 * speed * 10
    })
    this.renderer.render(this.scene, this.camera)
  }
}

class Vme50Menu {
  constructor() {
    this.settings = loadSettings()
    this.currentView = 'title'
    this.chaptersOpen = false
    this.lineIndex = 0
    this.toastTimer = null
    this.openingRun = 0
    this.openingActive = false
    this.openingReady = false
    this.openingIndex = 0
    this.openingAnimations = []
    this.openingPanel = null
    this.openingLines = []
    this.openingHint = null
    this.openingMotion = milliseconds => milliseconds
    this.villagerDialogueRun = 0
    this.villagerDialogueFading = false
    this.villagerDialogueAnimations = []
    this.villagerDialogueLastIndex = chapterTwoVillagerDialogue.length - 1
    this.audio = new Audio('/audio/ui_click.wav')
    this.audio.preload = 'auto'
    this.world = new ThreeBackdrop(document.querySelector('#scene-canvas'))
    this.cacheElements()
    this.bindEvents()
    this.refreshLanguage()
    this.refreshSettingsForm()
    this.applyDisplayMode(false)
  }

  cacheElements() {
    this.app = document.querySelector('#app')
    this.uiLayer = this.app.querySelector('.ui-layer')
    this.gameSettings = this.app.querySelector('#game-settings')
    this.pauseMenu = this.app.querySelector('#pause-menu')
    this.titleScreen = document.querySelector('#title-screen')
    this.act4Prototype = new Questioning(document.querySelector('#act4-prototype'), () => this.showTitle())
    this.settingsScreen = document.querySelector('#settings-screen')
    this.openingOverlay = document.querySelector('#act1-opening')
    this.openingCopy = document.querySelector('#act1-opening-copy')
    this.narrativeActs = [ACT1_LINES, hallLines].map((lines, i) => {
      const screen = document.querySelector(`#chapter2-act${i + 1}`)
      const dialogue = createDialogue(screen.querySelector(`#act${i + 1}-dialogue`), () => this.advanceLine())
      return { screen, dialogue, lines }
    })
    createHall(this.narrativeActs[1].screen)
    this.chapterOne = new ChapterOne(document.querySelector('#chapter1'), {
      click: () => this.playClick(),
      exit: () => this.showTitle(),
      // 暂时断开第一章到第二章的衔接；独立入口仍可用于测试第一章。
      next: () => this.showTitle(),
    })
    this.chapterThree = new ChapterThree(document.querySelector('#chapter3'), {
      click: () => this.playClick(),
      exit: () => this.showTitle(),
    })
    this.house = new XuHouse(document.querySelector('#xu-house'), () => this.playClick(), () => this.handleAction('act1-menu'), () => this.showAct(4, 'board'))
    this.gannan = new GannanCase(document.querySelector('#chapter2-act4'), {
      intro: [...ACT1_NARRATION_LINES, ...hallLines].map(line => line.zh_CN),
      exit: () => this.showTitle(),
      fifth: () => this.showAct(5),
    })
    this.chapterList = document.querySelector('#chapter-list')
    this.chaptersButton = document.querySelector('[data-action="chapters"]')
    this.controlsModal = document.querySelector('#controls-modal')
    this.toast = document.querySelector('#toast')
    this.languageSelect = document.querySelector('#language-select')
    this.displayModeSelect = document.querySelector('#display-mode-select')
    this.resolutionSelect = document.querySelector('#resolution-select')
    this.muteToggle = document.querySelector('#mute-toggle')
    this.rangeInputs = {
      master: document.querySelector('#master-range'),
      music: document.querySelector('#music-range'),
      effects: document.querySelector('#effects-range'),
    }
    this.rangeOutputs = {
      master: document.querySelector('#master-output'),
      music: document.querySelector('#music-output'),
      effects: document.querySelector('#effects-output'),
    }
  }

  bindEvents() {
    // 鼠标打开菜单时保留原来的对白或证物焦点，关闭对话框时由浏览器恢复。
    this.gameSettings.addEventListener('mousedown', event => event.preventDefault())
    this.pauseMenu.addEventListener('cancel', event => {
      event.preventDefault()
      this.handleAction('resume-game')
    })
    document.querySelectorAll('[data-action]').forEach((element) => {
      element.addEventListener('click', () => this.handleAction(element.dataset.action, element))
    })
    this.openingOverlay.addEventListener('click', () => this.advanceChapterTwoOpening())
    this.languageSelect.addEventListener('change', () => {
      this.settings.language = this.languageSelect.value
      saveSettings(this.settings)
      this.refreshLanguage()
      this.playClick()
    })
    this.displayModeSelect.addEventListener('change', () => {
      this.settings.displayMode = this.displayModeSelect.value
      saveSettings(this.settings)
      this.applyDisplayMode(true)
      this.playClick()
    })
    this.resolutionSelect.addEventListener('change', () => {
      this.settings.resolution = this.resolutionSelect.value
      saveSettings(this.settings)
      this.app.dataset.resolution = this.settings.resolution
      this.showToast(this.settings.resolution.replace('x', ' × '))
      this.playClick()
    })
    Object.entries(this.rangeInputs).forEach(([key, input]) => {
      input.addEventListener('input', () => {
        this.settings[key] = Number(input.value)
        this.updateRangeOutput(key)
        saveSettings(this.settings)
        this.updateAudioVolume()
      })
      input.addEventListener('change', () => this.playClick())
    })
    this.muteToggle.addEventListener('change', () => {
      this.settings.mute = this.muteToggle.checked
      saveSettings(this.settings)
      this.updateAudioVolume()
      if (!this.settings.mute) this.playClick()
    })
    document.addEventListener('keydown', (event) => {
      if (this.pauseMenu.open) return
      if (event.target === this.gameSettings && ['Enter', ' '].includes(event.key)) return
      if (this.currentView === 'act4-prototype') return this.act4Prototype.onKey(event)
      if (this.currentView === 'chapter1') return this.chapterOne.onKey(event)
      if (this.currentView === 'chapter3') return this.chapterThree.onKey(event)
      if (this.currentView === 'gannan') return this.gannan.onKey(event)
      if (this.currentView === 'house') {
        this.house.onKey(event)
        return
      }
      if (this.currentView === 'narrative') {
        if (event.repeat) return
        if (event.key === 'Escape') {
          event.preventDefault()
          this.showTitle()
          this.setChapters(true)
          return
        }
        if (['Enter', ' ', 'ArrowRight'].includes(event.key)) {
          event.preventDefault()
          this.advanceLine()
          return
        }
        if (event.key === 'ArrowLeft') {
          event.preventDefault()
          this.advanceLine(-1)
          return
        }
      }
      if (event.key === 'Escape') {
        if (!this.controlsModal.hidden) {
          this.closeControls()
        } else if (this.currentView === 'settings') {
          this.showTitle()
        } else if (this.chaptersOpen) {
          this.setChapters(false)
        }
      }
    })
    document.addEventListener('fullscreenchange', () => {
      if (document.fullscreenElement && this.settings.displayMode !== 'fullscreen') {
        this.settings.displayMode = 'fullscreen'
        this.refreshSettingsForm()
      }
    })
  }

  handleAction(action, element) {
    this.playClick()
    if (action === 'pause-game') return this.pauseGame()
    if (action === 'resume-game') return this.resumeGame()
    if (action === 'chapters') {
      this.setChapters(!this.chaptersOpen)
      return
    }
    if (action === 'settings') {
      this.showSettings()
      return
    }
    if (action === 'back') {
      this.showTitle()
      return
    }
    if (action === 'controls') {
      this.openControls()
      return
    }
    if (action === 'close-controls') {
      this.closeControls()
      return
    }
    if (action === 'act1-menu') {
      this.showTitle()
      this.setChapters(true)
      document.querySelector('[data-chapter="2"]')?.focus()
      return
    }
    if (action === 'credits') {
      this.showToast(this.copy().creditsToast)
      return
    }
    if (action === 'start') {
      this.showAct(GAME_START_ACT)
      return
    }
    if (action === 'chapter1' || (action === 'chapter' && element.dataset.chapter === '1')) {
      this.titleScreen.hidden = true
      this.currentView = 'chapter1'
      const scene = action === 'chapter' ? 1 : Number(element.dataset.scene ?? 0)
      this.chapterOne.open(scene, element.dataset.stage)
      return
    }
    if (action === 'chapter3' || (action === 'chapter' && element.dataset.chapter === '3')) {
      this.titleScreen.hidden = true
      this.currentView = 'chapter3'
      this.chapterThree.open(Number(element.dataset.scene ?? 1), this.settings, this.copy())
      return
    }
    if (action === 'chapter') {
      if (element.dataset.chapter === '2') {
        this.showAct(1)
        return
      }
      this.showToast(`${this.copy().chaptersUnavailable} · ${element.dataset.chapter}`)
      return
    }
    if (/^test-act[1-3]$/.test(action)) {
      this.showAct(Number(action.at(-1)))
      return
    }
    if (action === 'test-act4') {
      this.titleScreen.hidden = true
      this.currentView = 'act4-prototype'
      this.act4Prototype.open(this.settings.language)
      return
    }
    if (action === 'test-act5') {
      this.showAct(5)
      return
    }
    if (action === 'continue') {
      this.showAct(4, 'continue')
      return
    }
    if (action === 'exit') {
      this.tryExit()
    }
  }

  copy() {
    return COPY[this.settings.language]
  }

  refreshLanguage() {
    document.documentElement.lang = this.settings.language === 'zh_CN' ? 'zh-CN' : 'en'
    document.querySelectorAll('[data-i18n]').forEach((element) => {
      const key = element.dataset.i18n
      if (this.copy()[key]) element.textContent = this.copy()[key]
    })
    this.renderChapterTwoOpening()
    this.refreshSettingsForm()
    this.chaptersButton.setAttribute('aria-expanded', String(this.chaptersOpen))
  }

  renderChapterTwoOpening() {
    const entries = chapterTwoOpening[this.settings.language]
    const fragment = document.createDocumentFragment()
    const nameplate = document.createElement('div')
    nameplate.className = 'act1-opening__nameplate'
    const eyebrow = document.createElement('span')
    eyebrow.className = 'act1-opening__eyebrow'
    eyebrow.textContent = this.copy().act1Location
    const speaker = document.createElement('strong')
    speaker.className = 'act1-opening__speaker'
    speaker.textContent = entries[0].speaker
    nameplate.append(eyebrow, speaker)
    const lines = document.createElement('div')
    lines.className = 'act1-opening__lines'
    for (const { text } of entries) {
      const line = document.createElement('span')
      line.className = 'act1-opening__line'
      line.textContent = text
      lines.append(line)
    }
    fragment.append(nameplate, lines)
    const hint = document.createElement('span')
    hint.className = 'vn-hint act1-opening__hint'
    hint.textContent = this.copy().act1Next
    hint.setAttribute('aria-hidden', 'true')
    hint.hidden = true
    this.openingHint = hint
    fragment.append(hint)
    this.openingCopy.replaceChildren(fragment)
  }

  refreshSettingsForm() {
    this.languageSelect.value = this.settings.language
    this.displayModeSelect.value = this.settings.displayMode
    this.resolutionSelect.value = this.settings.resolution
    this.resolutionSelect.disabled = this.settings.displayMode === 'fullscreen'
    this.muteToggle.checked = this.settings.mute
    Object.entries(this.rangeInputs).forEach(([key, input]) => {
      input.value = String(this.settings[key])
      this.updateRangeOutput(key)
    })
  }

  updateRangeOutput(key) {
    this.rangeOutputs[key].textContent = `${Math.round(this.settings[key] * 100)}%`
  }

  updateAudioVolume() {
    this.audio.volume = clamp(this.settings.master * this.settings.effects, 0, 1)
  }

  playClick() {
    if (this.settings.mute || this.settings.master <= 0 || this.settings.effects <= 0) return
    this.updateAudioVolume()
    this.audio.currentTime = 0
    this.audio.play().catch(() => {})
  }

  setChapters(open) {
    this.chaptersOpen = open
    this.chapterList.classList.toggle('is-open', open)
    this.chaptersButton.setAttribute('aria-expanded', String(open))
    if (open) {
      this.chapterList.querySelector('button')?.focus()
    } else {
      this.chaptersButton.focus()
    }
  }

  pauseGame() {
    if (this.pauseMenu.open) return
    if (this.currentView === 'house') this.house.stop()
    if (this.currentView === 'gannan') this.gannan.pause()
    this.pausedAnimations = this.uiLayer.getAnimations({ subtree: true })
      .filter(animation => animation.playState === 'running')
    for (const animation of this.pausedAnimations) animation.pause()
    this.gameSettings.setAttribute('aria-expanded', 'true')
    this.pauseMenu.showModal()
  }

  resumeGame() {
    if (!this.pauseMenu.open) return
    this.pauseMenu.close()
    this.gameSettings.setAttribute('aria-expanded', 'false')
    for (const animation of this.pausedAnimations) {
      if (animation.playState === 'paused') animation.play()
    }
    this.pausedAnimations = []
    if (this.currentView === 'gannan') this.gannan.resume()
  }

  closeCase() {
    this.world.caseFrame = null
    this.gannan.close()
  }

  showTitle() {
    this.resumeGame()
    this.cancelChapterTwoOpening()
    if (this.currentView === 'chapter1') this.chapterOne.close()
    const fromPrototype = this.currentView === 'act4-prototype'
    if (fromPrototype) this.act4Prototype.close()
    if (this.currentView === 'chapter3') this.chapterThree.close()
    this.closeCase()
    this.house.close()
    this.currentView = 'title'
    delete this.app.dataset.contentId
    this.titleScreen.hidden = false
    this.settingsScreen.hidden = true
    for (const act of this.narrativeActs) act.screen.hidden = true
    this.closeControls()
    document.body.classList.remove('settings-active')
    document.body.classList.remove('act1-active')
    document.querySelector(fromPrototype ? '[data-action="test-act4"]' : '[data-action="start"]')?.focus()
  }

  showSettings() {
    this.cancelChapterTwoOpening()
    this.currentView = 'settings'
    this.titleScreen.hidden = true
    this.settingsScreen.hidden = false
    for (const act of this.narrativeActs) act.screen.hidden = true
    document.body.classList.add('settings-active')
    document.body.classList.remove('act1-active')
    this.refreshSettingsForm()
    this.languageSelect.focus()
  }

  openControls() {
    this.controlsModal.hidden = false
    this.controlsModal.querySelector('[data-action="close-controls"]')?.focus()
  }

  closeControls() {
    this.controlsModal.hidden = true
  }

  showAct(number, entry = 'resume') {
    this.cancelChapterTwoOpening()
    this.closeCase()
    this.app.dataset.contentId = ['village', 'hall', 'xu-house', 'gannan-case', 'memory-test'][number - 1]
    this.titleScreen.hidden = this.settingsScreen.hidden = true
    this.closeControls()
    this.actNumber = number
    this.lineIndex = 0
    this.house.close()
    const active = this.narrativeActs[number - 1]
    for (const act of this.narrativeActs) act.screen.hidden = act !== active
    document.body.classList.remove('settings-active')
    document.body.classList.toggle('act1-active', number === 1)
    if (active) {
      this.currentView = 'narrative'
      this.renderLine()
      if (number === 1) this.playChapterTwoOpening()
      active.dialogue.focus()
    } else if (number === 4) {
      this.currentView = 'gannan'
      this.gannan.open(entry)
      this.world.caseFrame = now => this.gannan.tick(now)
    } else {
      this.currentView = 'house'
      if (number === 3) this.house.open(this.settings.language)
      else if (number === 5) this.house.openMemory(this.settings.language)
    }
  }

  renderLine() {
    const { screen, dialogue, lines } = this.narrativeActs[this.actNumber - 1]
    const line = lines[this.lineIndex]
    const inHall = this.actNumber === 2
    const speaker = line.zh_CN.speaker
    dialogue.render({
      ...line[this.settings.language],
      narrator: speaker === '旁白',
      opening: this.lineIndex === 0 && this.actNumber !== 1,
      portrait: speaker === '王阳明' ? (inHall ? 'older' : 'young') : speaker === '乡老' ? 'elder' : undefined,
      scene: inHall ? this.copy().hallLocation : this.copy().act1Location,
      hint: this.copy().act1Next,
    })
  }

  advanceLine(direction = 1) {
    if (this.villagerDialogueFading) return
    if (this.openingActive) {
      if (direction > 0) this.advanceChapterTwoOpening()
      return
    }
    const { lines } = this.narrativeActs[this.actNumber - 1]
    this.playClick()
    if (direction > 0 && this.actNumber === 1 && this.lineIndex === this.villagerDialogueLastIndex) {
      this.fadeOutVillagerDialogue()
      return
    }
    if (this.lineIndex + direction >= lines.length) {
      this.showAct(this.actNumber + 1)
      return
    }
    this.lineIndex = Math.max(0, this.lineIndex + direction)
    this.renderLine()
  }

  playChapterTwoOpening() {
    const panel = this.narrativeActs[0].screen.querySelector('.vn-dialogue')
    const lines = [...this.openingCopy.querySelectorAll('.act1-opening__line')]
    const reduceMotion = window.matchMedia('(prefers-reduced-motion: reduce)').matches
    const run = this.openingRun

    this.openingActive = true
    this.openingReady = false
    this.openingIndex = 0
    this.openingPanel = panel
    this.openingLines = lines
    this.openingMotion = milliseconds => reduceMotion ? 0 : milliseconds
    if (this.openingHint) this.openingHint.hidden = true
    this.app.classList.add('chapter2-opening-active')
    this.openingOverlay.hidden = false
    for (const animation of panel.getAnimations()) animation.cancel()
    panel.style.opacity = '0'

    const boxFade = this.openingCopy.animate(
      [{ opacity: 0 }, { opacity: 1 }],
      {
        duration: this.openingMotion(OPENING_BOX_FADE_MS),
        delay: OPENING_BLACK_MS,
        easing: 'ease-out',
        fill: 'both',
      },
    )
    this.openingAnimations = [boxFade]
    this.revealChapterTwoOpeningLine(run, OPENING_BLACK_MS)
  }

  revealChapterTwoOpeningLine(run, delay = 0) {
    const index = this.openingIndex
    const line = this.openingLines[index]
    const fadeIn = line.animate([{ opacity: 0 }, { opacity: 1 }], {
      duration: this.openingMotion(OPENING_LINE_FADE_MS),
      delay,
      easing: 'ease-out',
      fill: 'both',
    })
    this.openingAnimations.push(fadeIn)
    fadeIn.finished.then(() => {
      if (run !== this.openingRun || index !== this.openingIndex) return
      this.openingReady = true
      if (this.openingHint) this.openingHint.hidden = false
    }, () => {})
  }

  advanceChapterTwoOpening() {
    if (!this.openingActive || !this.openingReady) return
    this.playClick()
    const run = this.openingRun
    if (this.openingIndex < this.openingLines.length - 1) {
      const current = this.openingLines[this.openingIndex]
      for (const animation of current.getAnimations()) animation.cancel()
      current.style.opacity = '0'
      this.openingIndex += 1
      this.openingLines[this.openingIndex].style.opacity = '1'
      return
    }
    this.openingReady = false
    if (this.openingHint) this.openingHint.hidden = true
    const current = this.openingLines[this.openingIndex]
    const fadeOutLine = current.animate([{ opacity: 1 }, { opacity: 0 }], {
      duration: this.openingMotion(OPENING_LINE_FADE_OUT_MS),
      easing: 'ease-in',
      fill: 'forwards',
    })
    this.openingAnimations.push(fadeOutLine)
    fadeOutLine.finished.then(() => {
      if (run !== this.openingRun) return
      this.finishChapterTwoOpening(run)
    }, () => {})
  }

  finishChapterTwoOpening(run) {
    const fadeOut = this.openingOverlay.animate(
      [{ opacity: 1 }, { opacity: 0 }],
      {
        duration: this.openingMotion(OPENING_EXIT_FADE_MS),
        easing: 'ease-in-out',
        fill: 'forwards',
      },
    )
    this.openingAnimations.push(fadeOut)
    fadeOut.finished.then(() => {
      if (run !== this.openingRun) return
      this.openingOverlay.hidden = true
      const dialogueFade = this.openingPanel.animate(
        [{ opacity: 0 }, { opacity: 1 }],
        {
          duration: this.openingMotion(OPENING_DIALOGUE_FADE_MS),
          easing: 'ease-out',
          fill: 'forwards',
        },
      )
      this.openingAnimations.push(dialogueFade)
      dialogueFade.finished.then(() => {
        if (run !== this.openingRun) return
        this.openingActive = false
        this.openingIndex = 0
        for (const animation of this.openingAnimations) animation.cancel()
        this.openingAnimations = []
        this.openingPanel.style.opacity = ''
        this.openingPanel = null
        for (const line of this.openingLines) line.style.opacity = ''
        this.openingLines = []
        this.app.classList.remove('chapter2-opening-active')
      }, () => {})
    }, () => {})
  }

  cancelChapterTwoOpening() {
    this.openingRun += 1
    this.openingActive = false
    this.openingReady = false
    this.openingIndex = 0
    for (const animation of this.openingAnimations) animation.cancel()
    this.openingAnimations = []
    if (this.openingPanel) this.openingPanel.style.opacity = ''
    this.openingPanel = null
    for (const line of this.openingLines) line.style.opacity = ''
    this.openingLines = []
    if (this.openingHint) this.openingHint.hidden = true
    this.app.classList.remove('chapter2-opening-active')
    if (this.openingOverlay) this.openingOverlay.hidden = true
    this.cancelVillagerDialogueFade()
  }

  fadeOutVillagerDialogue() {
    const panel = this.narrativeActs[0].screen.querySelector('.vn-dialogue')
    const reduceMotion = window.matchMedia('(prefers-reduced-motion: reduce)').matches
    const motion = milliseconds => reduceMotion ? 0 : milliseconds
    const run = ++this.villagerDialogueRun
    this.villagerDialogueFading = true
    const fadeOut = panel.animate([{ opacity: 1 }, { opacity: 0 }], {
      duration: motion(OPENING_LINE_FADE_OUT_MS),
      easing: 'ease-in',
      fill: 'forwards',
    })
    this.villagerDialogueAnimations = [fadeOut]
    fadeOut.finished.then(() => {
      if (run !== this.villagerDialogueRun) return
      this.lineIndex += 1
      this.renderLine()
      const fadeIn = panel.animate([{ opacity: 0 }, { opacity: 1 }], {
        duration: motion(OPENING_LINE_FADE_MS),
        easing: 'ease-out',
        fill: 'forwards',
      })
      this.villagerDialogueAnimations.push(fadeIn)
      fadeIn.finished.then(() => {
        if (run !== this.villagerDialogueRun) return
        this.villagerDialogueFading = false
        for (const animation of this.villagerDialogueAnimations) animation.cancel()
        this.villagerDialogueAnimations = []
        panel.style.opacity = ''
      }, () => {})
    }, () => {})
  }

  cancelVillagerDialogueFade() {
    this.villagerDialogueRun += 1
    this.villagerDialogueFading = false
    for (const animation of this.villagerDialogueAnimations) animation.cancel()
    this.villagerDialogueAnimations = []
    const panel = this.narrativeActs?.[0]?.screen.querySelector('.vn-dialogue')
    if (panel) panel.style.opacity = ''
  }

  async applyDisplayMode(showMessage) {
    document.body.dataset.displayMode = this.settings.displayMode
    this.resolutionSelect.disabled = this.settings.displayMode === 'fullscreen'
    if (this.settings.displayMode === 'fullscreen') {
      try {
        if (!document.fullscreenElement) await document.documentElement.requestFullscreen()
        if (showMessage) this.showToast(this.copy().fullscreenOn)
      } catch {
        this.settings.displayMode = 'windowed'
        saveSettings(this.settings)
        this.refreshSettingsForm()
        if (showMessage) this.showToast(this.copy().fullscreenUnavailable)
      }
      return
    }
    if (document.fullscreenElement) {
      try {
        await document.exitFullscreen()
      } catch {
        // The browser may keep fullscreen state until the user exits it.
      }
    }
    if (showMessage) this.showToast(this.copy().fullscreenOff)
  }

  tryExit() {
    this.showToast(this.copy().exitBrowser)
    window.close()
  }

  showToast(message) {
    clearTimeout(this.toastTimer)
    this.toast.textContent = message
    this.toast.classList.add('is-visible')
    this.toastTimer = window.setTimeout(() => this.toast.classList.remove('is-visible'), 2600)
  }
}

new Vme50Menu()
