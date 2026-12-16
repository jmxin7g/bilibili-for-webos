import fs from 'node:fs';
import vm from 'node:vm';
import assert from 'node:assert/strict';
const src = fs.readFileSync(new URL('../app/app.js', import.meta.url), 'utf8');
const begin = src.indexOf("document.querySelector('.hero-actions').addEventListener('keydown', event => {");
const end = src.indexOf("\nloadMore.addEventListener", begin);
let listener;
let opened = false;
const card = { hidden: false, focus() {}, classList: { contains: () => false } };
const nav = { focus() { opened = true; }, classList: { contains: () => false } };
vm.runInNewContext(src.slice(begin, end), { document: { activeElement: card, querySelector: () => ({ addEventListener: (_, cb) => listener = cb }), querySelectorAll: () => [card] }, activeNav: () => nav, heroItems: [], visibleRows: () => [], recommendRetry: { hidden: true }, focusCard() {} });
listener({ key: 'ArrowUp', preventDefault() {} });
assert.equal(opened, true, 'Up on hero must reach top navigation');
console.log('PASS: hero Up reaches navigation');

// Exercise the production key handler without a running TV or network service.
const start = src.indexOf('  if (player.hidden && navItems.includes(document.activeElement))');
const stop = src.indexOf('// Preserve normal caret', start);
const handler = vm.runInNewContext('(function(event){' + src.slice(start, stop) + '})', {
  player: { hidden: true }, document: { get activeElement() { return selected; } },
  get navItems() { return tabs; }, get navProfile() { return profile; },
  activeNav: () => tabs[0], enterPage: () => entered = 'current'
});
let entered;
const profile = { focus() { selected = profile; } };
const tabs = ['browse', 'popular', 'search'].map(page => ({
  focus() { selected = this; }, click() { entered = page; }
}));
let selected = tabs[0];
const press = key => handler({ key, preventDefault() {} });
press('ArrowLeft');
assert.equal(selected, tabs[0]);
press('ArrowDown');
assert.equal(entered, 'current');
press('ArrowRight');
assert.equal(selected, tabs[1]);
assert.equal(entered, 'current');
press('ArrowDown');
assert.equal(entered, 'popular');
press('ArrowRight');
press('ArrowRight');
assert.equal(selected, profile);
