import { STYLE_ORDER } from '../data/results.js';

export function calculateResult(answers) {
  const scores = Object.fromEntries(STYLE_ORDER.map((style) => [style, 0]));
  for (const style of answers) {
    if (style in scores) scores[style] += 1;
  }

  const total = answers.filter((style) => style in scores).length;
  const max = Math.max(...STYLE_ORDER.map((style) => scores[style]));
  const tied = STYLE_ORDER.filter((style) => scores[style] === max);
  const last = answers[answers.length - 1];
  const dominant = tied.includes(last) ? last : tied[0];

  const percentages = { visual: 0, auditori: 0, kinestetik: 0 };
  if (total > 0) {
    const exact = STYLE_ORDER.map((style) => ({
      style,
      value: (scores[style] * 100) / total,
    }));
    for (const { style, value } of exact) percentages[style] = Math.floor(value);

    let remaining = 100 - Object.values(percentages).reduce((sum, n) => sum + n, 0);
    const byRemainder = [...exact].sort((a, b) => (b.value % 1) - (a.value % 1));
    for (const { style } of byRemainder) {
      if (remaining === 0) break;
      percentages[style] += 1;
      remaining -= 1;
    }
  }

  return { dominant, scores, percentages, total };
}
