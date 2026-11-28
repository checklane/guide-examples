const test = require('node:test');
const assert = require('node:assert/strict');
const path = require('node:path');

test('extname', () => assert.equal(path.extname('src/index.js'), '.js'));
