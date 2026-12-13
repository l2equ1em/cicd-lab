const test = require('node:test');
const assert = require('node:assert');
const { findClashes } = require('../src/findClashes');

const session = (id, start, end, room = '301', day = 'Mon') => ({ id, room, day, start, end });

test('no sessions -> empty list', () => {
  assert.deepStrictEqual(findClashes([]), []);
});

test('two overlapping sessions in the same room -> exactly one pair', () => {
  const a = session('A', 540, 600);
  const b = session('B', 570, 630);
  assert.strictEqual(findClashes([a, b]).length, 1);
});

test('back-to-back sessions (09:00-10:00 and 10:00-11:00) -> no pair', () => {
  const a = session('A', 540, 600);
  const b = session('B', 600, 660);
  assert.deepStrictEqual(findClashes([a, b]), []);
});

test('each clashing pair appears only once (A-B, not also B-A)', () => {
  const a = session('A', 540, 600);
  const b = session('B', 570, 630);
  const pairs = findClashes([a, b]);
  assert.strictEqual(pairs.length, 1);
  assert.strictEqual(pairs[0][0], a);
  assert.strictEqual(pairs[0][1], b);
});
