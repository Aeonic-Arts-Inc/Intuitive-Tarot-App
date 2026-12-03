// The Table layout (2026-11-29), previewed at table.html: one screen, a card panel that behaves as a dialog,
// and no draft Waite quotes on screen. Behaviour was also checked in a simulated
// browser (see the pull request); these checks keep the wiring from slipping.
'use strict';
const test = require('node:test');
const assert = require('node:assert/strict');
const fs = require('fs');
const path = require('path');

const html = fs.readFileSync(path.join(__dirname, '..', 'table.html'), 'utf8');

test('the spread sits above the deck, and the after-deal row has Written reading, New reading and More', () => {
  assert.ok(html.indexOf('id="spread"') < html.indexOf('id="table"'), 'spread above the deck');
  for (const id of ['readBtn', 'again', 'moreBtn', 'settingsBtn', 'askBtn', 'listBtn']) assert.match(html, new RegExp(`id="${id}"`));
  assert.match(html, /aria-label="More: receipt and copy"/);
});

test('every panel is a labelled dialog with a Close control', () => {
  for (const id of ['cardSheet', 'settingsSheet', 'questionSheet', 'moreSheet', 'readingView']) {
    const tag = html.match(new RegExp(`<section[^>]*id="${id}"[^>]*>`));
    assert.ok(tag, id);
    assert.match(tag[0], /role="dialog"/);
    assert.match(tag[0], /aria-modal="true"/);
    assert.match(tag[0], /aria-labelledby="/);
    const body = html.slice(tag.index, html.indexOf('</section>', tag.index));
    assert.match(body, /data-close/, `${id} has a Close control`);
  }
});

test('Escape and the Back gesture close a panel, and focus goes back to what opened it', () => {
  assert.match(html, /e\.key === 'Escape' && openSheet/);
  assert.match(html, /addEventListener\('popstate'/);
  assert.match(html, /history\.pushState\(/);
  assert.match(html, /returnTo\.focus\(\)/);
});

test('the card panel shows the position and the name only, never draft quotes', () => {
  assert.ok(!/knowledge\//.test(html), 'the page does not load the quote library');
  assert.match(html, /Waite's words for each card will show here once Dolores approves them\./);
});

test('face-down cards are announced with their position name', () => {
  assert.match(html, /`Face-down card, \$\{where\}\. Double-tap to turn it over\.`/);
});

test('touch targets are at least 44px and small text is at least 12px', () => {
  assert.match(html, /--tap: 44px;/);
  const sizes = [...html.matchAll(/font-size:\s*([\d.]+)rem/g)].map((m) => Number(m[1]));
  assert.ok(sizes.length > 0);
  assert.ok(sizes.every((r) => r >= 0.75), `smallest is ${Math.min(...sizes)}rem`);
});

test('edges and light-theme colours use the contrast fixes', () => {
  assert.match(html, /--line: #5a868c;/);
  assert.match(html, /--line: #8f7d60;/);
  assert.match(html, /--gold: #86441c;/);
  assert.match(html, /--muted: #4c5753;/);
});

test('Space holds the deck and arrow keys move between cards', () => {
  assert.match(html, /spaceHeld = true; start\(\);/);
  assert.match(html, /\{ ArrowRight: 1, ArrowDown: 1, ArrowLeft: -1, ArrowUp: -1 \}/);
});

test('light setting lays the spread on one deep teal reading cloth, not a frame per card', () => {
  assert.match(html, /--mat: #173a3e;/);
  assert.match(html, /background: var\(--mat\); padding: var\(--mat-space\);/);
  assert.match(html, /--mat-space: 0px;/);
  assert.match(html, /--mat-label: #e9dcc3;/);
  assert.doesNotMatch(html, /holder::before|deck::before|cp-card::before|stack::before/);
});

test('light setting gives cards and the cloth square corners; dark keeps rounded', () => {
  const light = html.slice(html.indexOf(':root[data-theme="light"]'));
  assert.match(html, /--card-radius: var\(--radius\);/);
  assert.match(light.slice(0, light.indexOf('}')), /--card-radius: 0;/);
  assert.match(html, /\.card \.front, \.card \.back \{[^}]*border-radius: var\(--card-radius\);/);
  assert.match(html, /\.back \{\s*border-radius: var\(--card-radius\);/);
});

test('light setting hides the dashed spot outline once a card lies on the cloth', () => {
  const light = html.slice(html.indexOf(':root[data-theme="light"]'));
  assert.match(light.slice(0, light.indexOf('}')), /--mat-line-filled: transparent;/);
  assert.match(html, /\.slot \.holder:has\(\.card\) \{ border-color: var\(--mat-line-filled, var\(--mat-line\)\); \}/);
});
