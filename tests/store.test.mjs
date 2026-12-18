// App Store field limits for store/*.md. Run: npm test
import { test } from 'node:test';
import assert from 'node:assert/strict';
import { readFileSync } from 'node:fs';

const read = (f) => readFileSync(new URL(`../store/${f}`, import.meta.url), 'utf8');
const listing = read('listing.md');
const block = (name) => listing.match(new RegExp('```' + name + '\\n([\\s\\S]*?)\\n```'))[1];

test('listing fields fit the App Store limits', () => {
  for (const [name, max] of [['name', 30], ['subtitle', 30], ['keywords', 100], ['promo', 170], ['description', 4000], ['whatsnew', 4000]]) {
    const n = [...block(name)].length;
    assert.ok(n > 0 && n <= max, `${name}: ${n}/${max}`);
  }
});

test('keywords do not repeat words of the name or subtitle', () => {
  const taken = new Set(`${block('name')} ${block('subtitle')}`.toLowerCase().match(/\p{L}+/gu));
  for (const word of block('keywords').split(/[ ,]+/)) assert.ok(!taken.has(word), word);
});

test('in-app purchase names and descriptions fit', () => {
  const rows = read('iap.md').split('\n').filter((l) => /^\| `/.test(l)).map((l) => l.split('|').map((c) => c.trim()));
  assert.equal(rows.length, 4);
  for (const [, id, , , name, description] of rows) {
    assert.ok(name.length <= 30, `${id} name ${name.length}`);
    assert.ok(description.length <= 45, `${id} description ${description.length}`);
  }
});
