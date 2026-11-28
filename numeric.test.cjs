const test = require('node:test');
const assert = require('node:assert/strict');
const isNumber = require('is-number');

test('accepts a numeric string and rejects a word', () => {
  assert.equal(isNumber('42'), true);
  assert.equal(isNumber('forty-two'), false);
});
