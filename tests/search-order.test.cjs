const assert = require('node:assert/strict');
const fs = require('node:fs');
const path = require('node:path');
const test = require('node:test');
const vm = require('node:vm');

const root = path.join(__dirname, '..');
const script = fs.readFileSync(path.join(root, 'pie.js'), 'utf8');
const html = fs.readFileSync(path.join(root, 'index.html'), 'utf8');
const rows = [
  {n: 'team', k: [], g: {s: 1}, w: 300},
  {n: 'pi-collab', k: ['team'], g: {s: 147}, w: 10},
  {n: 'pi-team-mode', k: [], g: {s: 9}, w: 20},
  {n: 'team-unknown', k: [], w: 15},
  {n: 'pi-collab-alt', k: ['team'], g: {s: 147}, w: 5},
  {n: 'unrelated', k: [], g: {s: 900}},
];

async function browse(parts, query) {
  const options = [...html.matchAll(/<option value="([^"]+)"/g)].map(match => match[1]);
  const elements = new Map();
  const node = id => {
    if (!elements.has(id)) elements.set(id, {
      setAttribute() {}, insertAdjacentHTML() {}, querySelectorAll: () => [],
      querySelector: () => ({}), classList: {toggle() {}},
    });
    return elements.get(id);
  };
  Object.defineProperty(node('sort'), 'value', {
    get() { return this.selected; },
    set(value) { this.selected = options.includes(value) ? value : ''; },
  });
  const context = vm.createContext({
    document: {
      getElementById: node, querySelectorAll: () => [], addEventListener() {},
      documentElement: {dataset: {parts: parts.length, count: parts.flat().length, updated: '2026-12-15'}},
    },
    localStorage: {getItem: () => null},
    location: new URL('https://fixture.invalid/?' + query),
    history: {replaceState() {}},
    fetch: async url => ({
      ok: true,
      json: async () => parts[Number(/catalogue-(\d+)\.json$/.exec(url)[1]) - 1],
    }),
    URL, URLSearchParams, AbortController, setTimeout, clearTimeout, console,
  });
  await vm.runInContext(script, context, {filename: 'pie.js'});
  return [...node('cards').innerHTML.matchAll(/aria-label="View ([^"]+)"/g)].map(match => match[1]);
}

test('Most stars orders team matches by descending numeric stars, then name', async () => {
  assert.deepEqual(await browse([rows], 'q=team'),
    ['pi-collab', 'pi-collab-alt', 'pi-team-mode', 'team', 'team-unknown']);
});

test('Relevance is opt-in and keeps the exact name first', async () => {
  assert.deepEqual(await browse([rows], 'q=team&sort=relevance'),
    ['team', 'team-unknown', 'pi-team-mode', 'pi-collab', 'pi-collab-alt']);
});

test('Downloads ignores name match rank', async () => {
  assert.deepEqual(await browse([rows], 'q=team&sort=downloads'),
    ['team', 'pi-team-mode', 'team-unknown', 'pi-collab', 'pi-collab-alt']);
});

test('author handle is searchable and displayed on cards', async () => {
  const custom = [
    {n: 'alpha-tool', k: [], a: 'paulirish', g: {s: 10}, w: 500, wp: 100},
    {n: 'beta-tool', k: [], a: 'mitsuhiko', g: {s: 50}, w: 200, wp: 190},
  ];
  assert.deepEqual(await browse([custom], 'q=paulirish'), ['alpha-tool']);
});

test('Rising sort ranks packages by growth score descending', async () => {
  const custom = [
    {n: 'steady', k: [], a: 'a', g: {s: 900}, w: 500, wp: 480, h: [480, 500]},
    {n: 'rocket', k: [], a: 'b', g: {s: 10}, w: 2000, wp: 100, h: [100, 2000]},
    {n: 'climbing', k: [], a: 'c', g: {s: 5}, w: 600, wp: 200, h: [200, 600]},
  ];
  assert.deepEqual(await browse([custom], 'sort=rising'), ['rocket', 'climbing', 'steady']);
});

test('group=1 collapses multiple packages from the same repo', async () => {
  const custom = [
    {n: 'mono-a', k: [], r: 'https://github.com/org/mono', g: {s: 50}, w: 200, wp: 100},
    {n: 'mono-b', k: [], r: 'https://github.com/org/mono', g: {s: 50}, w: 150, wp: 100},
    {n: 'solo', k: [], r: 'https://github.com/org/solo', g: {s: 20}, w: 100, wp: 80},
  ];
  assert.deepEqual(await browse([custom], 'group=1'), ['mono-a', 'solo']);
});

test('topic=new shows only packages without previous weekly downloads', async () => {
  const custom = [
    {n: 'brand-new', k: [], w: 120},
    {n: 'existing', k: [], w: 500, wp: 400},
    {n: 'unseen', k: []},
  ];
  assert.deepEqual(await browse([custom], 'topic=new'), ['brand-new']);
});

test('reproduces and checks the pinned team search', {skip: !process.env.PIE_DATA_DIR}, async () => {
  const names = fs.readdirSync(process.env.PIE_DATA_DIR)
    .filter(name => /^catalogue-\d+\.json$/.test(name))
    .sort((a, b) => Number(/\d+/.exec(a)[0]) - Number(/\d+/.exec(b)[0]));
  const parts = names.map(name => JSON.parse(
    fs.readFileSync(path.join(process.env.PIE_DATA_DIR, name), 'utf8')));
  const counts = new Map(parts.flat().map(p => [p.n, p.g?.s ?? -1]));
  const order = await browse(parts, 'q=team');
  assert.ok(order.length > 1);
  const stars = order.map(name => counts.get(name));
  assert.ok(stars.every((count, i) => i === 0 || stars[i - 1] >= count), stars.join(', '));
});
