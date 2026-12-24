import assert from 'node:assert/strict';
import { calculateResult } from './scoring.js';

const empty = calculateResult([]);
assert.equal(empty.total, 0);
assert.equal(empty.dominant, 'visual');

const allVisual = calculateResult(Array(8).fill('visual'));
assert.equal(allVisual.dominant, 'visual');
assert.equal(allVisual.percentages.visual, 100);
assert.equal(allVisual.scores.visual, 8);

// Seri 3-3-2, jawaban soal ke-8 adalah salah satu kandidat seri -> menang
const tieLastWins = calculateResult([
  'visual', 'visual', 'visual',
  'auditori', 'auditori', 'kinestetik',
  'kinestetik', 'auditori',
]);
assert.deepEqual(tieLastWins.scores, { visual: 3, auditori: 3, kinestetik: 2 });
assert.equal(tieLastWins.dominant, 'auditori');

// Seri 3-3-2, jawaban soal ke-8 bukan kandidat seri -> prioritas V > A > K
const tiePriority = calculateResult([
  'auditori', 'auditori', 'auditori',
  'visual', 'visual', 'visual',
  'kinestetik', 'kinestetik',
]);
assert.equal(tiePriority.dominant, 'visual');

const split = calculateResult([
  'visual', 'visual', 'visual', 'visual', 'visual',
  'auditori', 'auditori',
  'kinestetik',
]);
assert.equal(split.dominant, 'visual');
assert.deepEqual(split.percentages, { visual: 63, auditori: 25, kinestetik: 12 });
assert.equal(Object.values(split.percentages).reduce((a, b) => a + b, 0), 100);

console.log('scoring self-check: OK');
