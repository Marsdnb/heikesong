import { pages } from './story.js'

// 直接从场景三测试时也能查阅前两场的原话。
const testimony = (stage, speaker, phrase) =>
  pages.find(p => p.stage === stage && p.speaker === speaker && p.text.includes(phrase))

export const decisions = {
  verdict: {
    title: '郭景纯案 · 落判',
    question: '据三份证词，哪一项可作判词？',
    evidence: [
      testimony('trial', '郭璞', '三次向王敦求情'),
      testimony('camp', '郭璞', '执意起兵'),
      testimony('defense', '王导', '三次劝阻'),
    ],
    options: [
      ['郭璞参与问卜，应以助乱论罪', '问卜时，郭璞是在支持起兵，还是在劝阻？'],
      ['郭璞直言劝阻，无罪；王导同谋之说证据不足'],
      ['郭璞无罪；王导事后受益，必为同谋', '受益发生在事后，哪份证词能证明他事前参与谋划？'],
    ],
  },
  muster: {
    title: '平叛军令 · 一 / 三',
    question: '宁王已经起兵，眼下兵力分散，先下哪道军令？',
    options: [
      ['调兵 · 传令各地，集结援军'],
      ['截断水路 · 立即出兵封锁湖口', '兵力尚未集结，难以守住水路。'],
      ['坚守 · 闭城等待朝廷援军', '枯等援兵，宁王便有时间扩张。'],
    ],
  },
  feint: {
    title: '平叛军令 · 二 / 三',
    question: '援军正在路上，如何让宁王暂缓进军？',
    options: [
      ['迎战 · 以少量先头部队正面决战', '援军未至，正面决战只会暴露兵力。'],
      ['撤兵 · 让出南昌周边要道', '放弃要道，会使敌军推进更快。'],
      ['设疑 · 散布援军已至的消息'],
    ],
  },
  river: {
    title: '平叛军令 · 三 / 三',
    question: '敌军转向鄱阳湖，如何阻止其乘船脱身？',
    options: [
      ['守城 · 将军队全部撤入南昌', '守住城门，仍然拦不住湖上的船。'],
      ['截断水路 · 封锁湖口，合围敌船'],
      ['追击 · 只沿岸派出骑兵', '骑兵难以阻断水路。'],
    ],
  },
}
