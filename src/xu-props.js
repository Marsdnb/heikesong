// hit 是 1672 × 941 房间原图坐标；crop 是两张 1536 × 1024 透明图集中的取景框。
export const props = {
  board: { hit: [39, 555, 196, 210], crop: [88, 76, 368, 412], name: ['木箱', 'Chest'] },
  stool: { hit: [254, 660, 113, 113], crop: [1116, 151, 299, 318], name: ['木凳', 'Stool'] },
  table: { hit: [362, 590, 250, 185], crop: [530, 137, 452, 349], name: ['木桌', 'Table'] },
  rice: { hit: [492, 554, 80, 51], crop: [590, 660, 304, 202], name: ['饭碗', 'Rice bowl'] },
  bench: { hit: [614, 661, 98, 111], crop: [124, 602, 288, 320], name: ['木凳', 'Stool'] },
  wood: { hit: [1232, 519, 342, 154], crop: [969, 609, 558, 294], name: ['柴堆', 'Firewood'] },
  knife: { hit: [1177, 488, 132, 185], crop: [614, 514, 322, 466], evidence: true, name: ['旧砍刀', 'Old cleaver'] },
  mat: { hit: [860, 673, 567, 91], crop: [520, 194, 494, 136], evidence: true, name: ['草席', 'Straw mat'] },
  bowl: { hit: [1443, 676, 131, 73], crop: [74, 150, 354, 210], evidence: true, name: ['药碗', 'Medicine bowl'] },
  deed: { crop: [1120, 71, 329, 339], evidence: true, name: ['卖田契', 'Land deed'] },
  register: { crop: [103, 535, 317, 439], evidence: true, name: ['旧赈抚名册·残页', 'Relief register'] },
  letter: { crop: [1160, 628, 220, 271], evidence: true, name: ['邱老五的手书', 'Qiu Wu’s letter'] },
}

export function propArt(id) {
  const { crop: [x, y, w, h], evidence } = props[id]
  const sheet = evidence ? 'xu-evidence' : 'xu-furniture'
  // 内层按单件边界裁切，防止宽屏留白处露出图集里的相邻物件。
  return `<svg viewBox="0 0 ${w} ${h}" aria-hidden="true">
    <svg width="${w}" height="${h}" overflow="hidden">
      <image href="/art/chapter2/${sheet}.png" x="-${x}" y="-${y}" width="1536" height="1024"/>
    </svg>
  </svg>`
}
