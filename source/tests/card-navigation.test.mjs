import test from 'node:test';
import assert from 'node:assert/strict';
import { readFileSync } from 'node:fs';
import vm from 'node:vm';

const source = readFileSync(new URL('../app/app.js', import.meta.url), 'utf8');
test('remote navigation scrolls once per new recommendation row and skips same-row scroll', () => {
  const window = { scrollY: 0, scrollTo(x, y) { this.scrollY = y; calls.push(y); } };
  const calls = [], document = {}, recommendGrid = { children: [], addEventListener(_, fn) { this.key = fn; }, closest: () => ({ hidden: false }) };
  for (let i = 0; i < 12; i++) recommendGrid.children.push({
    parentElement: recommendGrid, classList: { contains: () => true },
    focus() { document.activeElement = this; },
    getBoundingClientRect: () => ({ top: 200 + Math.floor(i / 4) * 300 - window.scrollY })
  });
  const historyRow = { children: [], addEventListener() {} };
  vm.runInNewContext(source.slice(source.indexOf('const shelfRows ='), source.indexOf("document.querySelector('.hero-actions').addEventListener('keydown'")), {
    historyRow, recommendGrid, document, window, innerHeight: 1000, grid: {}, heroPlay: {}, recommendRetry: { hidden: true },
    getComputedStyle: () => ({ gridTemplateColumns: '1fr 1fr 1fr 1fr' })
  });
  recommendGrid.children[0].focus();
  for (const key of ['ArrowRight','ArrowDown','ArrowRight','ArrowUp']) recommendGrid.key({ key, preventDefault() {} });
  assert.equal(document.activeElement, recommendGrid.children[2]);
  assert.deepEqual(calls, [300, 0]);
});
