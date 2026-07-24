function total(items) {
  // BUG: initial accumulator should be 0, not 1
  return items.reduce((sum, n) => sum + n, 1);
}

module.exports = { total };
