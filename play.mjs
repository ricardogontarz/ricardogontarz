// Turns open "add 42" issues into numbers on the tree, then redraws tree.svg and the README.
// Usage: node play.mjs issues.json   (writes replies.json for the workflow to post)
import { readFileSync, writeFileSync } from 'node:fs'
import { grow, beforeTurn, list, height } from './tree.mjs'

export const FULL = 19 // the most numbers that always fit in five levels
const REPO = 'https://github.com/ricardogontarz/ricardogontarz'
const SEED = [10, 20, 30, 50, 40, 60, 70]

// Issue titles come from strangers, so only a plain whole number from 1 to 99 gets through
export const parse = title => { const m = /^\s*add\s+([1-9]\d?)\s*$/i.exec(String(title)); return m ? Number(m[1]) : null }

export const add = (state, value) => {
  if (state.values.includes(value)) return { state, reply: `${value} is already on the tree. Pick another number.` }
  const fresh = state.values.length >= FULL
  const values = fresh ? [value] : [...state.values, value], turned = didTurn(values)
  return {
    state: { values, trees: state.trees + (fresh ? 1 : 0), added: state.added + 1 },
    reply: (fresh ? `The last tree was full, so ${value} starts tree number ${state.trees + 1}.`
      : `${value} is on the tree. ${turned ? 'It got too heavy on one side, so it turned to balance itself.' : 'It was already balanced, so nothing had to move.'}`)
      + ' Thanks for playing! See it at https://github.com/ricardogontarz (the picture can take a few minutes to refresh).',
  }
}
const levels = root => list(root).map(n => n.level).join()
export const didTurn = values => levels(beforeTurn(values)) !== levels(grow(values))

export const draw = ({ values, trees }) => {
  const root = grow(values), now = list(root), old = list(beforeTurn(values)), last = values.at(-1), turned = didTurn(values)
  const W = 860, H = 118 + height(beforeTurn(values)) * 66, x = i => 40 + (i + .5) * (W - 80) / now.length, y = level => 118 + level * 66, at = Object.fromEntries(now.map((n, i) => [n.value, i]))
  const edges = (nodes, cls) => `<g class="${cls}">` + nodes.filter(n => n.parent !== null).map(n => { const p = nodes[at[n.parent]]; return `<path d="M${x(at[p.value]).toFixed(1)} ${y(p.level)}L${x(at[n.value]).toFixed(1)} ${y(n.level)}"/>` }).join('') + '</g>'
  const css = now.map((n, i) => { const d = y(old[i].level) - y(n.level); return d ? `.m${i}{--from:${d}px}` : '' }).join('')
  const steps = height(root), note = `${last} was the last one in. ${turned ? 'Too heavy on one side, so the tree turned.' : 'Nothing had to move.'}`
  return `<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 ${W} ${H}" role="img" aria-label="A balanced search tree with ${now.length} numbers on ${steps} levels. ${note}">
<style>
text{font-family:ui-monospace,SFMono-Regular,Menlo,Consolas,monospace}
path{stroke:#8a5a3a;stroke-width:5;stroke-linecap:round;fill:none}
.n circle{fill:#3f8a4e;stroke:#6cb36a;stroke-width:2}.n text{fill:#fff;font-weight:700;font-size:16px;text-anchor:middle}
.last circle{fill:#d9420b;stroke:#ffc93d}.pop{animation:pop .5s .3s cubic-bezier(.3,1.5,.5,1) both;transform-box:fill-box;transform-origin:center}
.old{opacity:0;animation:out .3s 2s both}.new{animation:in .5s 2.8s both}.n{animation:move .9s 2s cubic-bezier(.4,0,.2,1) both}
@keyframes pop{from{transform:scale(0)}}@keyframes out{from{opacity:1}to{opacity:0}}@keyframes in{from{opacity:0}}@keyframes move{from{transform:translateY(var(--from,0px))}}
${css}
@media(prefers-reduced-motion:reduce){*{animation:none!important}}
</style>
<rect width="${W}" height="${H}" rx="14" fill="#14202b"/>
<text x="28" y="40" fill="#fff" font-size="18" font-weight="700">tree #${trees}</text>
<text x="28" y="66" fill="#9fb0bd" font-size="15">${now.length} ${now.length === 1 ? 'number' : 'numbers'}. Any of them is found in ${steps} ${steps === 1 ? 'step' : 'steps'} or fewer.</text>
${turned ? edges(old, 'old') + edges(now, 'new') : edges(now, '')}
${now.map((n, i) => `<g transform="translate(${x(i).toFixed(1)} ${y(n.level)})"><g class="n m${i}${n.value === last ? ' last' : ''}"><g${n.value === last ? ' class="pop"' : ''}><circle r="19"/><text y="6">${n.value}</text></g></g></g>`).join('\n')}
<text x="28" y="${H - 18}" fill="#ffc93d" font-size="15">${note}</text>
</svg>
`
}

const link = v => `${REPO}/issues/new?title=add+${v}&body=${encodeURIComponent('Just press Create. The tree updates in about a minute. You can change the number in the title to any from 1 to 99.')}`
export const board = state => {
  const free = Array.from({ length: 99 }, (_, i) => i + 1).filter(v => !state.values.includes(v))
  // Eight numbers spread across what is left, different after every move
  const size = free.length / 8, picks = Array.from({ length: 8 }, (_, i) => free[Math.floor(i * size + (state.added * 5 + i * 3) % Math.floor(size))])
  return `<img src="tree.svg?v=${state.added}" width="100%" alt="The balanced tree right now, holding ${[...state.values].sort((a, b) => a - b).join(', ')}">

**Add a number:** ${picks.map(v => `[\`${v}\`](${link(v)})`).join(' ')}

<sub>${state.added} ${state.added === 1 ? 'number' : 'numbers'} added so far. A tree is full at ${FULL}, then a new one is planted.</sub>`
}
export const render = state => {
  const readme = readFileSync('README.md', 'utf8'), [head, rest] = readme.split('<!-- tree -->'), tail = rest.split('<!-- /tree -->')[1]
  writeFileSync('tree.svg', draw(state)); writeFileSync('README.md', `${head}<!-- tree -->\n${board(state)}\n<!-- /tree -->${tail}`)
}

if (process.argv[1]?.endsWith('play.mjs')) {
  let state; try { state = JSON.parse(readFileSync('tree.json', 'utf8')) } catch (e) { if (e.code !== 'ENOENT') throw e; state = { values: SEED, trees: 1, added: 0 } }
  const replies = []
  for (const { number, title } of process.argv[2] ? JSON.parse(readFileSync(process.argv[2], 'utf8')).sort((a, b) => a.number - b.number) : []) {
    const value = parse(title); if (value === null) continue
    const move = add(state, value); state = move.state; replies.push({ number, reply: move.reply })
  }
  writeFileSync('tree.json', JSON.stringify(state) + '\n'); render(state)
  writeFileSync('replies.json', JSON.stringify(replies)); console.log(`${replies.length} moves`)
}
