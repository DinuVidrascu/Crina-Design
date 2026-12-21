// Splits photos into rows of equal height without cropping or reordering them.
// ratios: width / height of each photo. targets: the wanted total ratio of each
// row, used in turn; a smaller total makes a taller row, so photos look bigger.
const MAX_PER_ROW = 4;

export const packRows = (ratios, targets) => {
  const memo = new Map();

  // Best way to lay out the photos from `start` on, in row number `row`
  const best = (start, row) => {
    if (start === ratios.length) return { cost: 0, rows: [] };
    const turn = row % targets.length;
    const key = `${start}:${turn}`;
    if (memo.has(key)) return memo.get(key);

    let result = { cost: Infinity, rows: [] };
    let total = 0;
    for (let end = start + 1; end <= Math.min(start + MAX_PER_ROW, ratios.length); end += 1) {
      total += ratios[end - 1];
      const rest = best(end, turn + 1);
      const cost = Math.log(total / targets[turn]) ** 2 + rest.cost;
      if (cost < result.cost) {
        const indexes = Array.from({ length: end - start }, (_, i) => start + i);
        result = { cost, rows: [indexes, ...rest.rows] };
      }
    }
    memo.set(key, result);
    return result;
  };

  return best(0, 0).rows;
};
