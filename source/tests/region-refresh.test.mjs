import test from 'node:test';
import assert from 'node:assert/strict';
import vm from 'node:vm';
import { readFileSync } from 'node:fs';
const source = readFileSync(new URL('../app/app.js', import.meta.url), 'utf8');
function harness() {
  const calls = [], pending = [];
  const tab = { dataset: { channel: 'c/game' }, setAttribute() {}, focus() {} };
  const grid = { children: ['old'], contains: () => false, querySelectorAll: () => [], setAttribute() {}, replaceChildren(...items) { this.children = items; } };
  const context = vm.createContext({
    regionState: { request: 0, cache: new Map([['c/game', ['cached']]]) },
    regionTabs: { children: [tab], querySelector: () => tab }, regionGrid: grid,
    regionStatus: {}, regionLoading: {}, regionRetry: {}, document: {}, activePage: 'regions',
    setTimeout: () => 1, clearTimeout() {}, clock: String, videoCard: item => item,
    serviceRequest: path => { calls.push(path); return new Promise(resolve => pending.push(resolve)); },
  });
  const start = source.indexOf('async function selectRegion(');
  vm.runInContext(source.slice(start, source.indexOf("regionRetry.addEventListener('click'", start)), context);
  return { context, calls, pending, grid };
}
test('confirm refresh bypasses cached region and replaces content', async () => {
  const h = harness(); const request = h.context.selectRegion('c/game', false, true);
  assert.deepEqual(h.calls, ['/region?channel=c%2Fgame']);
  h.pending[0]({ items: ['fresh'] }); await request;
  assert.deepEqual(h.grid.children, ['fresh']);
});
test('older region response cannot overwrite a newer refresh', async () => {
  const h = harness(); const old = h.context.selectRegion('c/game', false, true);
  const fresh = h.context.selectRegion('c/game', false, true);
  h.pending[1]({ items: ['new'] }); await fresh;
  h.pending[0]({ items: ['old'] }); await old;
  assert.deepEqual(h.grid.children, ['new']);
});
test('normal navigation may reuse cache; confirm and retry explicitly refresh', async () => {
  const h = harness(); await h.context.selectRegion('c/game', false);
  assert.equal(h.calls.length, 0);
  assert.match(source, /selectRegion\(channel, true, true\)/);
  assert.match(source, /selectRegion\(regionState\.channel, true, true\)/);
});
