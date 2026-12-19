import elderPortrait from './hall.svg?raw'
import './hall.css'

const speakers = { 旁白: 'Narrator', 王阳明: 'Wang Yangming', 乡老: 'Village Elder' }
function line(speaker, text, english) {
  return { zh_CN: { speaker, text }, en: { speaker: speakers[speaker], text: english } }
}

export const hallLines = [
  line('旁白', '远处山林传来隐约的锣声。村民们聚集在祠堂前，一块新制的木牌放在桌上。', 'A faint gong sounds in the distant woods. Villagers gather outside the ancestral hall. A new wooden plaque rests on a table.'),
  line('旁白', '王阳明站在众人面前，身旁是一名负责造册的书吏。', 'Wang Yangming stands before them. At his side is the clerk in charge of the register.'),
  line('王阳明', '诸位父老，南赣盗贼横行，官府征调兵马，往往未至贼巢，盗众早已逃散。', 'Elders, bandits plague southern Jiangxi. Often they flee before our troops reach their hideouts.'),
  line('王阳明', '此非兵不足，实因耳目众多，行迹尽为所知。', 'We have troops enough. Their many spies report our every move.'),
  line('王阳明', '如今官府颁行十家牌法，十户为一甲，各户登名造册，逐日轮牌，互相察访。', 'Under the new law, ten households form a unit. All must register, pass the plaque daily and watch over one another.'),
  line('王阳明', '此举虽烦，所求不过剪除盗贼，安养小民。', 'I know this is a burden. All we seek is to end banditry and let you live in peace.'),
  line('旁白', '一名老者上前。', 'An elder steps forward.'),
  line('乡老', '大人，乡里人家世代相识，本就彼此照看。如今又要将姓名、籍贯、家中几口人悉数写下，倘若有一人不曾报明，岂不是十家都要受罪？', 'Your Honor, our families have known each other for generations. We already look after one another. We must list names, origins and household sizes. If one person goes unreported, will all ten families suffer?'),
  line('王阳明', '吾亦岂忍以狡诈待尔良民？只是贼匪往来，多有藏身于百姓家中者。若不设防，良善之人亦难得安生。便欲防奸革弊，以保安尔良善，则又不得不然。', 'How could I bear to treat honest folk with deceit? Bandits often hide in people’s homes. Without safeguards, even honest folk cannot live in peace. To prevent wrongdoing and keep you safe, I must take these measures.'),
  line('乡老', '那若真有做过错事的人，如今已经归家，不再为盗，也要记在牌上么？', 'And if a man has done wrong but come home and given up banditry, must that go on the plaque too?'),
  line('王阳明', '过去的恶行，不可成为一世之名。若肯改过，自可重新做人。', 'A past wrong must not mark a person for life. Those willing to change can begin anew.'),
  line('旁白', '按照王阳明《十家牌法告谕各府父老子弟》及《申谕十家牌法》规定：各家门前设置小牌，登记人口、籍贯、身份、职业、技能、寄居人员等；十户编为一组，另设共用的十家牌；十家轮流收掌，每日酉时持牌逐户查验；', 'In his two proclamations on the Ten-Household Plaque Law, Wang Yangming required a plaque at each door listing residents, origins, status, trades, skills and lodgers. Each group of ten households took turns keeping a shared plaque and carrying it door to door at dusk.'),
  line('旁白', '逐一核对某户是否有人外出、是否有陌生人寄宿，以及人员去向；如果发现可疑情况，需要向官府报告；隐匿不报而事发，十家承担共同责任。', 'The holder checked who was away, where they had gone and whether strangers were staying overnight. Anything suspicious had to be reported to the authorities. If concealment came to light, all ten households shared responsibility.'),
]

export function createHall(screen) {
  screen.querySelector('.vn-box').insertAdjacentHTML('beforebegin', elderPortrait)
}
