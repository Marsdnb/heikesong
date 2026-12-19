import { test } from 'node:test'
import assert from 'node:assert/strict'
import { CaseFlow, ids, nearest, positions, isValidSave, checkpoints } from '../src/act4/flow.js'
import { lines, dossier } from '../src/act4/story.js'

function start(point, save) {
  const flow = new CaseFlow([{ speaker:'旁白',text:'一' }, { speaker:'百姓',text:'二' }], save)
  flow.start(point)
  return flow
}
function read(s, expected) {
  assert.equal(s.lineId, expected)
  s.tick(10)
  assert.equal(s.lineId, expected)
  assert.ok(s.complete)
  s.act('next')
}

test('村口旁白、祠堂、牌面、搜证，打字与推进分离', () => {
  const saves = []
  const s = start('village', v => saves.push(v.point))
  s.act('next')
  assert.equal(s.lineId,'P1')
  read(s,'P1')
  assert.equal(s.phase,'hall')
  read(s,'P2')
  s.act('next')
  assert.deepEqual(saves,['village','hall','board','search'])
  assert.equal(s.line, undefined)
})

test('重叠范围、同距、长按、停步、关闭计数与恢复', () => {
  assert.equal(nearest(792,new Set()),'A')
  assert.equal(nearest(792,new Set(['A'])),'F')
  assert.equal(nearest(309,new Set()),null)
  const saves = []
  const s = start('search', v => saves.push(v))
  for (const id of 'FADCBE') {
    s.x = positions[id]
    assert.equal(s.near,id)
    s.act('inspect',id)
    s.move(1,.1)
    s.act('inspect','B')
    assert.equal(s.x,positions[id])
    assert.equal(s.selected,id)
    assert.ok(!s.found.has(id))
    assert.equal(s.phase,'search')
    s.act('submit')
    s.act('back')
    s.act('back')
    s.act('inspect',id)
    assert.equal(s.selected,null)
    assert.notEqual(s.near,id)
  }
  assert.equal(s.lineId,'Q10')
  assert.deepEqual(saves.map(v=>v.found.length),[0,1,2,3,4,5,6])
  assert.equal(saves.at(-1).point,'first')
  assert.ok(saves.every(isValidSave))
  s.start('search',saves[3])
  assert.equal(s.found.size,3)
  assert.equal(s.x,positions.D)
})

for (const point of Object.keys(checkpoints)) {
  test('稳定存档 '+point,()=>{
    const s = start(point)
    const snapshot = s.snapshot()
    assert.ok(isValidSave(snapshot))
    assert.ok(!isValidSave({...snapshot, contentId:'memory-test'}))
    assert.ok(!isValidSave({...snapshot, found:['E','E']}))
    assert.ok(!isValidSave({...snapshot, point:4}))
    s.start(point,snapshot)
    assert.deepEqual(s.snapshot(),snapshot)
  })
}

const lists = [['T11','T13'],['T21','T22','T24']]
const openings = [['Q10','T11','T13'],['T21','Q21','T22','Q23','T24']]
for (const [i,list] of lists.entries()) {
  for (const [index,sentence] of list.entries()) {
    for (const id of ids) {
      test(sentence+' × '+id, () => {
        const s = start(i ? 'second':'first')
        for (const line of openings[i]) read(s,line)
        assert.equal(s.phase,'review')
        assert.equal(s.lineId,list[0])
        s.act('left')
        assert.equal(s.lineId,list.at(-1))
        s.act('right')
        for (let j=0;j<index;j++) s.act('right')
        s.act('next')
        assert.equal(s.lineId,sentence)
        const emotion = s.emotion
        s.act('desk')
        s.act('pick',id)
        s.act('back')
        assert.equal(s.mode,'submit')
        s.act('back')
        assert.equal(s.lineId,sentence)
        s.act('desk')
        s.act('pick',id)
        assert.ok(s.canSubmit)
        s.act('submit')
        s.act('submit')
        assert.ok(!s.canSubmit && !s.canDesk && !s.selected)
        if (sentence === 'T13' && id === 'A') {
          for (const line of ['A01','A02','A03','A04']) read(s,line)
          assert.equal(s.lineId,'T21')
        } else if (sentence === 'T24' && id === 'B') {
          assert.equal(s.focus,'B')
          read(s,'B01')
          assert.equal(s.view,'court')
          read(s,'B02')
          assert.equal(s.focus,'C')
        } else {
          read(s,i ? 'W2':'W1')
          assert.equal(s.mode,'submit')
          assert.equal(s.lineId,sentence)
          assert.equal(s.emotion,emotion)
          assert.equal(s.found.size,6)
          s.act('pick',id)
          assert.ok(s.canSubmit)
        }
      })
    }
  }
}

test('指定高亮、每句只读返回、沉默留白、无第三轮、停在卷宗',()=>{
  const s = start('deed')
  function focus(id) {
    for (const other of ids.filter(v=>v!==id)) s.act('pick',other)
    s.act('next')
    assert.equal(s.focus,id)
    s.act('pick',id)
    assert.ok(!s.selected)
  }
  function talk(id,readonly) {
    assert.equal(s.canDesk,readonly)
    assert.ok(!s.canSubmit)
    s.tick(.04)
    const before = [s.chars,s.emotion,s.lineId]
    s.act('desk')
    if (readonly) {
      assert.equal(s.mode,'read')
      for (const item of ids) {
        s.act('pick',item)
        s.act('submit')
        assert.equal(s.selected,item)
        assert.ok(!s.canSubmit)
        s.tick(9)
        s.act('back')
      }
      s.act('back')
    }
    assert.deepEqual([s.chars,s.emotion,s.lineId],before)
    read(s,id)
  }
  focus('C')
  for(let n=1;n<=12;n++){
    if(n<=9) assert.equal(s.focus,'C')
    talk('C'+String(n).padStart(2,'0'),n>=10)
  }
  assert.equal(s.view,'hand')
  s.act('next')
  focus('D')
  assert.equal(s.phase,'registerZoom')
  s.tick(1.2)
  s.act('next')
  focus('F')
  assert.equal(lines.F02.text,'')
  for(let n=1;n<=25;n++){
    if (n===9) {
      s.tick(.9)
      s.act('next')
      assert.equal(s.phase,'pause')
      s.tick(.11)
    }
    talk('F'+String(n).padStart(2,'0'),n>=9)
  }
  s.act('open')
  s.act('next')
  assert.ok(s.expanded)
  assert.equal(s.view,'file')
  assert.equal(dossier.at(-1),'许成安最终打开了后仓。')
})
