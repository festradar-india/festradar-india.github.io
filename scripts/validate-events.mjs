// Checks data/events.json so a typo never breaks the live site.
// Run locally with: node scripts/validate-events.mjs
import { readFileSync } from 'node:fs';

const CATS = ['cultural', 'tech', 'hackathon', 'conference', 'music', 'arts', 'culture', 'sports'];
const ENTRY = ['free', 'free-reg', 'paid', 'varies'];
const MODE = ['offline', 'online', 'hybrid'];
const RECURS = ['yearly', 'fixed'];
const DATE = /^\d{4}-\d{2}-\d{2}$/;

const json = JSON.parse(readFileSync(new URL('../data/events.json', import.meta.url), 'utf8'));
const errors = [];
const ids = new Set();

if (!DATE.test(json.updated || '')) errors.push('"updated" must be a YYYY-MM-DD date');
if (!Array.isArray(json.events)) errors.push('"events" must be an array');

for (const [i, e] of (json.events || []).entries()) {
  const where = `events[${i}] (${e.id || 'no id'})`;
  for (const k of ['id', 'title', 'org', 'category', 'city', 'state', 'start', 'end', 'mode', 'entry', 'about', 'source']) {
    if (e[k] === undefined || e[k] === '') errors.push(`${where}: missing "${k}"`);
  }
  if (ids.has(e.id)) errors.push(`${where}: duplicate id`);
  ids.add(e.id);
  if (e.id && !/^[a-z0-9-]+$/.test(e.id)) errors.push(`${where}: id must be lowercase letters, numbers and dashes`);
  if (!CATS.includes(e.category)) errors.push(`${where}: category must be one of ${CATS.join(', ')}`);
  if (!ENTRY.includes(e.entry)) errors.push(`${where}: entry must be one of ${ENTRY.join(', ')}`);
  if (!MODE.includes(e.mode)) errors.push(`${where}: mode must be one of ${MODE.join(', ')}`);
  for (const k of ['start', 'end', 'deadline']) if (e[k] && !DATE.test(e[k])) errors.push(`${where}: ${k} must be YYYY-MM-DD`);
  if (e.start && e.end && e.end < e.start) errors.push(`${where}: end is before start`);
  if (typeof e.confirmed !== 'boolean') errors.push(`${where}: "confirmed" must be true or false`);
  if (e.confirmed === false && !e.dateLabel) errors.push(`${where}: tentative events need a "dateLabel"`);
  if ((e.lat == null) !== (e.lng == null)) errors.push(`${where}: give both lat and lng, or neither`);
  for (const k of ['website', 'source']) if (e[k] && !/^https:\/\//.test(e[k])) errors.push(`${where}: ${k} must start with https://`);
  if (e.recurs !== undefined && !RECURS.includes(e.recurs)) errors.push(`${where}: recurs must be one of ${RECURS.join(', ')} (or left out)`);
  if (e.series !== undefined && !/^[a-z0-9-]+$/.test(e.series)) errors.push(`${where}: series must be lowercase letters, numbers and dashes`);
  if (e.recurs && !e.series) errors.push(`${where}: recurring events need a "series" (the id without the year), shared by every edition`);
}

if (errors.length) {
  console.error(`✗ ${errors.length} problem(s) in data/events.json:\n  - ` + errors.join('\n  - '));
  process.exit(1);
}
console.log(`✓ data/events.json looks good: ${json.events.length} events, updated ${json.updated}`);
