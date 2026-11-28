const test = require('node:test');
const assert = require('node:assert/strict');
const path = require('node:path');

test('basename', () => assert.equal(path.basename('src/index.js'), 'index.js'));
