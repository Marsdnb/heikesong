import test from 'node:test'
import assert from 'node:assert/strict'
import {
  OPENING_BLACK_MS,
  OPENING_BOX_FADE_MS,
  OPENING_DIALOGUE_FADE_MS,
  OPENING_EXIT_FADE_MS,
  OPENING_LINE_FADE_MS,
  OPENING_LINE_FADE_OUT_MS,
  chapterTwoOpening,
  chapterTwoVillagerDialogue,
} from '../src/chapter2-opening.js'

test('第二章黑屏序幕将旁白作为说话人并保留五句正文', () => {
  assert.deepEqual(chapterTwoOpening.zh_CN, [
    { speaker: '旁白', text: '正德十二年，春，赣南崇义县。' },
    { speaker: '旁白', text: '群山深处，盗寇未靖，乡民夜闭门户，不敢远行。' },
    { speaker: '旁白', text: '近来更有怪事频发：每至夜半，山间便传来阵阵人声，村中偶见陌生人影，鸡犬不惊，天明即无踪迹。' },
    { speaker: '旁白', text: '乡人疑有山鬼作祟，夜设香案，焚符招魂。' },
    { speaker: '旁白', text: '巡抚王阳明闻讯，亲赴崇义，推行十家牌法，逐户查验。' },
  ])
  assert.ok(chapterTwoOpening.zh_CN.every(line => line.speaker === '旁白' && !line.text.startsWith('旁白：')))
  assert.ok(chapterTwoOpening.en.every(line => line.speaker === 'Narrator' && !line.text.startsWith('Narrator:')))
})

test('第二章序幕保留一点五秒黑幕和首尾渐显渐隐所需时长', () => {
  assert.equal(OPENING_BLACK_MS, 1500)
  assert.ok(OPENING_BOX_FADE_MS > 0)
  assert.ok(OPENING_LINE_FADE_MS > 0)
  assert.ok(OPENING_LINE_FADE_OUT_MS > 0)
  assert.ok(OPENING_EXIT_FADE_MS > 0)
  assert.equal(OPENING_DIALOGUE_FADE_MS, 1000)
  for (const language of ['zh_CN', 'en']) {
    assert.equal(chapterTwoOpening[language].length, 5)
    assert.equal(new Set(chapterTwoOpening[language].map(line => line.speaker)).size, 1)
  }
})

test('第二章百姓对话保留原文、说话人与先后顺序', () => {
  assert.deepEqual(chapterTwoVillagerDialogue.map(line => line.zh_CN), [
    { speaker: '百姓A', text: '唉……世风日下，山匪横行，生灵涂炭。虽说王大人剿匪有功，总算还了乡里几分安宁，可这祠堂里的名字，却再也等不回他们归乡了。' },
    { speaker: '百姓B', text: '嘘……话可不能说得这般笃定。你仔细瞧瞧，这碑上所刻之人，未必个个都已入土。' },
    { speaker: '百姓A', text: '此话怎讲？' },
    { speaker: '百姓B', text: '乱世之中，有人死于刀兵，有人流落他乡，也有人一夜之间便没了踪影。生不见人，死不见尸，家里人无处寻去，只得在这祠堂里留个名讳，权当有个归处。' },
    { speaker: '百姓A', text: '唉，若真是如此，倒还盼着他们尚在人世，改名换姓，寻得一处安身之所……' },
    { speaker: '百姓B', text: '谁说不是呢？只是这名字刻上了碑，便不知还有没有再回来的一日。' },
  ])
  assert.ok(chapterTwoVillagerDialogue.every(line => line.en.speaker.startsWith('Villager ') && line.en.text.length > 0))
})
