const test = require('node:test');
const assert = require('node:assert');
const { total } = require('./total');

test('total sums the array', () => {
  assert.strictEqual(total([2, 3, 5]), 10);
});
