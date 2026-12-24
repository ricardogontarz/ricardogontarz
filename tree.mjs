// A search tree that keeps itself balanced (AVL), so any number is quick to find.
export const height = n => n ? n.height : 0
const lean = n => height(n.left) - height(n.right)
const measure = n => { n.height = 1 + Math.max(height(n.left), height(n.right)); return n }

const turnRight = n => { const top = n.left; n.left = top.right; top.right = measure(n); return measure(top) }
const turnLeft = n => { const top = n.right; n.right = top.left; top.left = measure(n); return measure(top) }

const balance = n => {
  measure(n)
  if (lean(n) > 1) {
    if (lean(n.left) < 0) n.left = turnLeft(n.left)
    return turnRight(n)
  }
  if (lean(n) < -1) {
    if (lean(n.right) > 0) n.right = turnRight(n.right)
    return turnLeft(n)
  }
  return n
}

export const insert = (n, value, fix = balance) => {
  if (!n) return { value, left: null, right: null, height: 1 }
  if (value === n.value) return n
  const side = value < n.value ? 'left' : 'right'
  n[side] = insert(n[side], value, fix)
  return fix(n)
}
export const grow = values => values.reduce((root, v) => insert(root, v), null)
// The same tree in the moment before it turns: the last number is in, but nothing has moved yet
export const beforeTurn = values => insert(grow(values.slice(0, -1)), values.at(-1), measure)
// Every number in order, with its level and its parent
export const list = (n, level = 0, parent = null) => n
  ? [...list(n.left, level + 1, n.value), { value: n.value, level, parent }, ...list(n.right, level + 1, n.value)] : []
