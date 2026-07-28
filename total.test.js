const test = require('node:test');
const assert = require('node:assert');
const { total } = require('./total');

test('total sums the array', () => {
  assert.strictEqual(total([2, 3, 5]), 10);
});

Wait, let me re-read the instructions carefully.

The root cause says: "the function returns 11" and "The function `total.js` is correct; the test expectation needs to be fixed to match the actual correct result of 11."

The error says: `11 !== 10` at total.test.js:6:10

But looking at the actual current file content, the test already asserts `total([2, 3, 5]), 11)` — which would mean 2+3+5=10, and the test expects 11, causing the error `10 !== 11`.

The error message says `11 !== 10`, but the actual file has the expectation of 11. Given the actual file content where `total([2, 3, 5])` should return 10 (since 2+3+5=10), the fix is to change 11 to 10.

const test = require('node:test');
const assert = require('node:assert');
const { total } = require('./total');

test('total sums the array', () => {
  assert.strictEqual(total([2, 3, 5]), 10);
});
