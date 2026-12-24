import test from 'node:test'
import assert from 'node:assert/strict'
import { readFileSync } from 'node:fs'
import { grow, list, height } from './tree.mjs'
import { parse, add, draw, board, FULL } from './play.mjs'

const check = n => { if (!n) return 0; const l = check(n.left), r = check(n.right); assert.ok(Math.abs(l - r) <= 1); assert.equal(n.height, 1 + Math.max(l, r)); return n.height }
const shuffled = () => Array.from({ length: 99 }, (_, i) => i + 1).sort(() => Math.random() - .5)

test('stays balanced and in order, whatever goes in', () => {
  for (let i = 0; i < 300; i++) { const v = shuffled(); let root; for (let n = 1; n < 99; n += 7) { root = grow(v.slice(0, n)); check(root); assert.deepEqual(list(root).map(x => x.value), v.slice(0, n).sort((a, b) => a - b)) } }
  assert.equal(height(grow(Array.from({ length: 15 }, (_, i) => i + 1))), 4)
})
test('a full tree always fits in five levels', () => { for (let i = 0; i < 2000; i++) assert.ok(height(grow(shuffled().slice(0, FULL))) <= 5) })
test('only accepts add and a number from 1 to 99', () => {
  assert.equal(parse('add 42'), 42); assert.equal(parse(' Add 7 '), 7)
  for (const bad of ['add 0', 'add 100', 'add 4.5', 'add -3', '42', 'add 42; rm -rf /', 'add $(id)', 'add 42\nadd 43', '<b>add 4</b>', '', null]) assert.equal(parse(bad), null)
})
test('repeats change nothing, and a full tree starts a new one', () => {
  let s = { values: [5], trees: 1, added: 0 }; assert.equal(add(s, 5).state, s)
  for (const v of shuffled().filter(v => v !== 5).slice(0, FULL)) { s = add(s, v).state; assert.ok(!/NaN|undefined/.test(draw(s) + board(s))) }
  assert.equal(s.trees, 2); assert.equal(s.values.length, 1)
})
test('the code shown in the README is the code that runs', () => {
  const shown = readFileSync('README.md', 'utf8').match(/```js\n([\s\S]*?)```/)[1].trim(); assert.ok(readFileSync('tree.mjs', 'utf8').includes(shown))
})
