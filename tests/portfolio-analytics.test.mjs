import assert from 'node:assert/strict';
import test from 'node:test';
import { createVisit } from '../app/lib/portfolio-analytics.ts';
import { readChoice, saveChoice, onChoiceChange } from '../app/lib/analytics-choice.ts';

function fixture() {
  const events = [];
  let time = 0;
  const visit = createVisit('https://example.org', 'https://referrer.example',
    (name, fields) => events.push({ name, ...fields }), () => time);
  return { visit, events, advance: ms => { time += ms; } };
}

test('all eight case studies get their own view, including direct next-project navigation', () => {
  const { visit, events, advance } = fixture();
  visit.show(null, true);
  const ids = ['slshub', 'surfguard', 'memberjoin', 'hubx', 'courtcanva', 'surfcom', 'nootee', 'jrfood'];
  for (const id of ids) {
    visit.show({ id, name: id }, true);
    advance(2500);
    visit.show({ id, name: id }, true);
    advance(500);
  }
  visit.show(null, true);
  const views = events.filter(e => e.name === 'page_view');
  assert.deepEqual(views.map(e => new URL(e.page_location).pathname),
    ['/', ...ids.map(id => '/projects/' + id), '/']);
  assert.equal(views[0].page_referrer, 'https://referrer.example');
  views.slice(1).forEach((view, i) => assert.equal(view.page_referrer, views[i].page_location));
  const reads = events.filter(e => e.name === 'project_read');
  assert.deepEqual(reads.map(e => e.project_id), ids);
  assert.ok(reads.every(e => e.reading_seconds === 3));
});

test('hidden tabs, blur followed by pagehide and duplicate focus events never inflate time', () => {
  const { visit, advance, events } = fixture();
  visit.show({ id: 'hubx', name: 'HubX' }, false);
  advance(20000);
  visit.resume();
  advance(1500);
  visit.resume();
  advance(300);
  visit.pause();
  advance(9000);
  visit.pause();
  visit.resume();
  advance(2300);
  visit.show(null, true);
  visit.resume();
  advance(14000);
  visit.pause();
  assert.deepEqual(events.filter(e => e.name === 'project_read').map(e => e.reading_seconds), [1.8, 2.3]);
});

test('preview and download do not increase one another', () => {
  const { visit, events } = fixture();
  visit.show(null, true);
  visit.resumeClick(false, 'CV.pdf');
  visit.resumeClick(true, 'CV.pdf');
  assert.deepEqual(events.map(e => e.name), ['page_view', 'resume_view', 'resume_download']);
  assert.equal(events[2].file_name, 'CV.pdf');
});

test('exclusion survives reloads, syncs across tabs and fails closed without storage', t => {
  const storage = new Map();
  const location = { hostname: 'www.example.org' };
  globalThis.window = Object.assign(new EventTarget(), {
    location, localStorage: { getItem: key => storage.get(key), setItem: (key, value) => storage.set(key, value) },
  });
  globalThis.document = { cookie: '_ga=abc; _ga_ABC=def; other=1' };
  t.after(() => { delete globalThis.window; delete globalThis.document; });
  assert.equal(readChoice(), 'unset');
  assert.equal(saveChoice('allow'), 'allow');
  assert.equal(saveChoice('excluded'), 'excluded');
  assert.match(document.cookie, /^_ga_ABC=; Max-Age=0/);
  const updates = [];
  const unsubscribe = onChoiceChange(() => updates.push(readChoice()));
  window.dispatchEvent(new Event('pageshow'));
  window.dispatchEvent(Object.assign(new Event('storage'), { key: 'kh:analytics' }));
  unsubscribe();
  window.dispatchEvent(new Event('pageshow'));
  assert.deepEqual(updates, ['excluded', 'excluded']);
  delete window.localStorage;
  assert.equal(readChoice(), 'unavailable');
  assert.equal(saveChoice('allow'), 'unavailable');
});
