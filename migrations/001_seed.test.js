const assert = require('assert');
const seed = require('./001_seed');

test('seed value check', (t) => {
  const result = seed();
  assert.strictEqual(result, 120);
});
