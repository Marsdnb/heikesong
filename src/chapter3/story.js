const roles = {
  narrator: ['旁白', 'Narrator'],
  messenger: ['传令官', 'Messenger'],
  attendant: ['随从', 'Attendant'],
  wang: ['王阳明', 'Wang Yangming'],
  zhang: ['张永', 'Zhang Yong'],
  guo: ['郭璞', 'Guo Pu'],
}

function line(role, text, english, cue) {
  return { role, cue, zh_CN: { speaker: roles[role][0], text }, en: { speaker: roles[role][1], text: english } }
}
const narrate = (...args) => line('narrator', ...args)
const wang = (...args) => line('wang', ...args)
const zhang = (...args) => line('zhang', ...args)
const guo = (...args) => line('guo', ...args)

export const scenes = [
  {
    art: 'order',
    location: { zh_CN: '杭州驿馆', en: 'Hangzhou Post Station' },
    lines: [
      narrate('夜雨渐起。驿馆内，王阳明独坐桌前，桌上摆放着江西各地的战报、奏疏与押俘名册。一名传令官匆匆入内，递上一份命令。', 'Rain begins to fall in the night. Inside the post station, Wang Yangming sits alone at a desk covered with battle reports from across Jiangxi, memorials to the throne and lists of prisoners. A messenger hurries in and presents an order.', 'deliver'),
      line('messenger', '奉大将军令，朱宸濠一案，尚候圣裁。今命将其暂送鄱阳湖一带，俟圣驾亲临，再行擒获献捷。', 'By order of the Grand General: Zhu Chenhao awaits imperial judgment. Send him back to Lake Poyang, to be captured anew when His Majesty arrives in person.'),
      line('attendant', '大人，这……', 'My lord, this…'),
      wang('逆濠已经就擒，何来再擒之说？', 'The rebel is already in chains. How can we capture him again?'),
      line('messenger', '圣驾亲征，乃国家大事。如今逆贼已平，若不能亲自擒获，恐有损圣上威名。', 'An imperial campaign is a great affair of state. With the rebellion over, His Majesty’s prestige may suffer if he cannot take the rebel himself.'),
      wang('贼已缚而复纵，岂不置此前死伤将士于何地？', 'Release a rebel we have already bound? What of the men who were wounded or killed taking him?'),
      line('messenger', '此乃朝中诸公的意思，小人只是奉命传话。', 'Such is the wish of the lords at court. I merely carry their message.'),
      narrate('王阳明将文书放在案上。', 'Wang lays the order on the desk.', 'put-down'),
      wang('回去告诉诸公，朱宸濠既已伏法，断无再纵之理。江西新经大乱，百姓困顿，实禁不起再兴兵戈。', 'Tell them Zhu Chenhao has been brought to justice. I will not release him. The people of Jiangxi have barely survived this upheaval. They cannot bear another war.'),
      narrate('传令官退下。', 'The messenger withdraws.', 'depart'),
      line('attendant', '大人，逆濠之乱既平，此时正当论功行赏。若执意不从，恐怕不仅无赏，反而招来猜忌。', 'My lord, now is the time to reward those who quelled the rebellion. Refuse, and instead of a reward you may draw suspicion.'),
      wang('你以为我不知？', 'Do you think I do not know that?'),
      line('attendant', '既知如此，为何不暂且顺从？', 'Then why not yield for now?'),
      wang('只因他人的一时之名，便要再令江西百姓受兵戈之苦。倘若如此，这一场仗，究竟是平了乱，还是又生了一乱？', 'Make the people suffer another war for someone else’s fleeting glory? Would we have put down a rebellion, or started another?'),
      narrate('随从不再说话。窗外雨声渐密。', 'The attendant falls silent. Outside, the rain grows heavier.', 'downpour'),
    ],
  },
  {
    art: 'visit',
    location: { zh_CN: '杭州驿馆', en: 'Hangzhou Post Station' },
    lines: [
      narrate('张永深夜入内，王阳明屏退左右。', 'Zhang Yong arrives late at night. Wang dismisses his attendants.'),
      zhang('先生，如今江西大定，逆濠就擒，天下都知道这是先生的功劳。可我看先生似乎并不欢喜。', 'Sir, Jiangxi is at peace and the rebel is in custody. All the world knows whom to thank. Yet you hardly seem pleased.'),
      wang('张公公此来，想必不是为了向我道喜。', 'I doubt you came here to congratulate me, Lord Zhang.'),
      zhang('先生倒是快人快语。', 'You waste no words.'),
      narrate('张永坐下，拿起桌上的军报。', 'Zhang takes a seat and picks up a dispatch.'),
      zhang('先生可知，朝中如今如何议论你？', 'Do you know what they say of you at court?'),
      wang('无非是功高震主，拥兵自重。', 'That my victories eclipse the throne, and I keep an army to further my own ends.'),
      zhang('既然知道，为何还要处处违逆他们？', 'Knowing that, why defy them at every turn?'),
      wang('我奉命平叛，不是奉命邀功。逆贼已擒，兵事已定，便当还百姓以安宁。若为成全一场亲征之名，重新纵贼，岂不荒唐？', 'My orders were to put down a revolt, not to seek glory. The rebel is caught. Let the people have peace. To free him for the sake of an imperial campaign would be absurd.'),
      zhang('天下之事，并非事事都能以是非论之。皇上南巡，诸公随驾，各有各的盘算。', 'Right and wrong alone cannot settle every affair. Each lord travelling south with the Emperor has his own designs.'),
      zhang('先生今日平了宁王，明日便可能有人说你与宁王暗通款曲；今日交出兵权，明日又可能有人说你拥兵自重。', 'Defeat the Prince of Ning today, and tomorrow they may accuse you of conspiring with him. Give up your command, and they may say you hoard troops.'),
      wang('既然进退皆有罪名，我又当如何？', 'If I am guilty whichever way I turn, what would you have me do?'),
      zhang('先生是聪明人，应当知道，有些功劳不是拿来争的。', 'You are a wise man. You know some victories are better left unclaimed.'),
      narrate('王阳明望向窗外，沉默片刻。', 'Wang looks out the window. For a moment he says nothing.'),
      wang('我亦是凡人，岂会不愿建功立业？多年读书，奔走仕途，谁不盼有一日所学能够施于世间？', 'I am only human. Why would I not want to achieve something? After years of study and service, who would not hope to put his learning to use?'),
      wang('只是如今这功劳已经立下，若还要为了它再起兵戈，再令百姓流离，我宁可不取。', 'But the work is done. If claiming it means more war and more families driven from their homes, I would rather go without.'),
      zhang('先生当真不在意身后之名？', 'Do you truly care nothing for how you will be remembered?'),
      wang('身后之名，岂是今日求得来的？今日若以百姓之苦换一时之功，纵然史书写得再好，又有何益？', 'Can I secure my legacy today? If the people must suffer for a moment of glory, what good will the finest account in the histories do?'),
      narrate('张永看着王阳明，良久不语。', 'Zhang studies Wang in silence for a long time.'),
      zhang('先生想得倒远。', 'You look far ahead, sir.'),
      wang('我只是见过江西的百姓。城郭破败，田地荒芜，家家有丧。山中盗贼虽平，可留下的疮痍，未必一朝便能平复。', 'I have simply seen the people of Jiangxi. Ruined towns, abandoned fields, every family in mourning. The mountain bandits are gone, but the wounds will not heal overnight.'),
      wang('如今诸公争的，是谁能擒得逆濠；百姓盼的，不过是今年能够安安稳稳收一季粮。', 'The lords quarrel over who gets to capture the rebel. All the people want is to bring in one harvest in peace this year.'),
      narrate('张永放下军报。', 'Zhang sets down the report.'),
      zhang('既然先生不愿争功，那便将逆濠交由我处置。至于朝中是非，我自会周旋。', 'If you do not wish to claim the victory, entrust the rebel to me. I will deal with the court.'),
      wang('逆濠交于公，是为使其伏法；至于守仁自身，便不再过问朝中功过。', 'I entrust him to you so that justice may be done. As for myself, I leave the court to apportion praise and blame.'),
      zhang('先生当真要退？', 'Do you really mean to withdraw?'),
      wang('兵事既了，我本该归还印信，解甲而去。只是世事未必容我如此。', 'With the fighting over, I ought to return my seal and lay down my arms. Whether the world will let me is another matter.'),
    ],
  },
  {
    art: 'lake',
    location: { zh_CN: '杭州驿馆', en: 'Hangzhou Post Station' },
    lines: [
      narrate('张永离开。王阳明独自站在窗前，远处的西湖被夜雨笼罩。', 'Zhang leaves. Wang stands alone at the window. Night rain veils West Lake.'),
      narrate('恍然间，雨声渐渐消失，水面泛起异样的波纹。郭璞的声音从远处传来。', 'As if in a dream, the sound of rain fades. Strange ripples spread across the water. Guo Pu’s voice carries from afar.', 'ripples'),
      guo('先生曾为我辨明千年之冤，如今自身亦处于功过难明之境。你可曾想过，后世又将如何论你？', 'You cleared my name after a thousand years. Now your own merits and faults are hard to untangle. Have you wondered how posterity will judge you?'),
      wang('身后毁誉，非我今日所能定。', 'How they praise or condemn me after death is not mine to decide today.'),
      guo('你平定逆乱，救江西于水火，此为功。你拒绝圣命，拂逆权臣，此为过。若后世只书其一，你又当如何？', 'You saved Jiangxi by quelling the revolt. That is to your credit. You defied the throne and its ministers. That is your fault. What if history records only one?'),
      wang('若为后世之名而行事，今日之事便已不纯。', 'If I acted for the sake of my future name, my motives today would already be impure.'),
      guo('你不求名？', 'You never sought fame?'),
      narrate('王阳明沉默片刻。', 'Wang is silent for a moment.'),
      wang('求过。', 'I did.'),
      wang('只是今日方知，名可为人所夺，功可为人所饰。若为此而反复其道，便是自己欺心了。', 'Only now do I see that others can steal a name or embellish a deed. To change my course for that would be to deceive my own heart.'),
      guo('那么，你所求何物？', 'Then what do you seek?'),
      wang('所行之事，无愧于心。', 'To act with a clear conscience.'),
      narrate('郭璞没有回答。远处传来寺院钟声。王阳明回身，桌上的印信与奏疏在灯下显得格外沉重。', 'Guo Pu gives no answer. A temple bell sounds in the distance. Wang turns. In the lamplight, his seal and memorials seem heavier than ever.', 'bell'),
    ],
  },
  {
    art: 'retreat',
    location: { zh_CN: '杭州', en: 'Hangzhou' },
    lines: [
      narrate('翌日，王阳明将朱宸濠等俘虏交付张永，随后以病为由，暂居西湖净慈寺。', 'The next day Wang hands Zhu Chenhao and the other prisoners over to Zhang Yong. Pleading illness, he takes up temporary residence at Jingci Temple by West Lake.'),
      wang('（内心）我本以为，平定一乱，便可还百姓以安宁。', '(Inwardly) I once thought that putting down a rebellion would bring the people peace.'),
      wang('如今看来，兵戈可以止于疆场，是非却未必止于朝堂。', 'Now I see that arms may fall silent on the battlefield, yet disputes at court may never end.'),
    ],
  },
]
