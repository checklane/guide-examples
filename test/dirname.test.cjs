const test = require('node:test');
const assert = require('node:assert/strict');
const path = require('node:path');

test('dirname', () => assert.equal(path.dirname('src/index.js'), 'src'));
