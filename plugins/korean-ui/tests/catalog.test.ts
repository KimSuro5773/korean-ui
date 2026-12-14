import { expect, test } from 'claude-code/testing'
import { translatedListText } from '../hooks/lib/catalog'
import { emptySeen, recordSeen } from '../hooks/lib/translation'

test('translatedListText는 저장한 번역이 없으면 빈 문자열을 돌려줍니다', () => {
  const seen = emptySeen()
  recordSeen(seen, 'commands', 'A', 'builtin', '/a', 'claude-code')
  expect(translatedListText(seen, { commands: {}, config: {} })).toBe('')
})

test('translatedListText는 제공자별로 묶고, claude-code를 먼저, 나머지를 이름순으로 둡니다', () => {
  const seen = emptySeen()
  recordSeen(seen, 'commands', 'A', 'others', '/a', 'zeta')
  recordSeen(seen, 'commands', 'B', 'builtin', '/b', 'claude-code')
  recordSeen(seen, 'commands', 'C', 'others', '/c', 'alpha')
  recordSeen(seen, 'config', 'S', 'builtin', 'sample', 'claude-code')
  expect(translatedListText(seen, { commands: { A: '가', B: '나', C: '다' }, config: { S: '설정' } })).toBe(
    '\n\nclaude-code\n- /b: 나\n- sample: 설정\n\nalpha\n- /c: 다\n\nzeta\n- /a: 가',
  )
})

test('translatedListText는 묶음 안에서 명령어 설명을 먼저, 설정 항목을 나중에 두고 각각 이름순으로 둡니다', () => {
  const seen = emptySeen()
  recordSeen(seen, 'config', 'Y', 'builtin', 'beta', 'claude-code')
  recordSeen(seen, 'config', 'X', 'builtin', 'alpha', 'claude-code')
  recordSeen(seen, 'commands', 'Z', 'builtin', '/z', 'claude-code')
  recordSeen(seen, 'commands', 'M', 'builtin', '/m', 'claude-code')
  expect(translatedListText(seen, { commands: { Z: '지', M: '미' }, config: { Y: '와이', X: '엑스' } })).toBe(
    '\n\nclaude-code\n- /m: 미\n- /z: 지\n- alpha: 엑스\n- beta: 와이',
  )
})

test('translatedListText는 같은 원문을 쓰는 이름을 이어 쓰고, 여러 제공자가 쓰면 각 묶음에 모두 넣습니다', () => {
  const seen = emptySeen()
  recordSeen(seen, 'commands', 'A', 'builtin', '/feedback', 'claude-code')
  recordSeen(seen, 'commands', 'A', 'builtin', '/bug', 'claude-code')
  recordSeen(seen, 'commands', 'A', 'others', '/report', 'other-plugin')
  expect(translatedListText(seen, { commands: { A: '가' }, config: {} })).toBe(
    '\n\nclaude-code\n- /bug, /feedback, /report: 가\n\nother-plugin\n- /bug, /feedback, /report: 가',
  )
})
