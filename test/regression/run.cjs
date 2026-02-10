const assert = require('node:assert/strict');
const { readFileSync, readdirSync } = require('node:fs');
const path = require('node:path');
const { test } = require('node:test');
const loadTypeScript = require('./load-typescript.cjs');
const api = loadTypeScript(path.resolve(__dirname, '../../next-app/lib/birthday-utils.ts'), path.resolve(__dirname, '../../next-app'));
const directory = path.join(__dirname, 'cases');
const seen = new Set();
const files = readdirSync(directory).filter((f) => f.endsWith('.jsonl')).sort();
assert.ok(files.length, 'No regression fixtures found');
for (const file of files) {
  const lines = readFileSync(path.join(directory, file), 'utf8').trim().split('\n');
  for (const line of lines) {
    const c = JSON.parse(line);
    assert.ok(typeof c.name === 'string' && c.name.length > 0);
    assert.ok(!seen.has(c.name), `Duplicate case: ${c.name}`);
    seen.add(c.name);
    test(c.name, () => {
      const before = structuredClone(c);
      const now = new Date(c.now);
    if (c.kind === 'today') assert.equal(api.isBirthdayToday(c.person, now), c.expected);
    else if (c.kind === 'next') assert.equal(api.nextBirthdayMoment(c.person, now), c.expected);
    else if (c.kind === 'age') assert.equal(api.currentAge(c.person, now), c.expected);
    else if (c.kind === 'countdown') assert.deepEqual(api.countdownParts(c.target, now), c.expected);
    else assert.fail(`Unknown case kind: ${c.kind}`);
      assert.deepEqual(c, before, 'The production function mutated its input');
    });
  }
}
