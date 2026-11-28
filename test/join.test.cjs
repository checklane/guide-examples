const test = require('node:test');
const assert = require('node:assert/strict');
const path = require('node:path');

test('join', () => assert.equal(path.join('src', 'index.js'), 'src/index.js'));
