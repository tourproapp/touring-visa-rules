import assert from 'node:assert/strict';
import { readFileSync } from 'node:fs';
import { test } from 'node:test';
import {
  DESTINATIONS,
  DESTINATION_GROUPS,
  CITIZENSHIPS,
  LAST_REVIEWED,
  getRule,
} from '../dist/index.js';

const VALID_VERDICTS = new Set([
  'domestic',
  'free_movement',
  'permit_free_gigs',
  'conditional_entry',
  'work_authorization',
]);

test('exports a stable reviewed dataset', () => {
  assert.match(LAST_REVIEWED, /^\d{4}-\d{2}-\d{2}$/);
  assert.ok(DESTINATIONS.length >= 50, 'expected 50+ destinations');
  assert.ok(CITIZENSHIPS.length >= 5);
  assert.ok(DESTINATION_GROUPS.length >= 4);
});

test('destination ids are unique', () => {
  const ids = DESTINATIONS.map((d) => d.id);
  assert.equal(new Set(ids).size, ids.length);
});

test('every destination has official sources and a default rule', () => {
  for (const d of DESTINATIONS) {
    assert.ok(d.name && d.id, `destination missing id/name: ${JSON.stringify(d)}`);
    assert.ok(d.defaultRule, `${d.id}: missing defaultRule`);
    assert.ok(
      Array.isArray(d.sources) && d.sources.length >= 1,
      `${d.id}: needs at least one source`,
    );
    for (const s of d.sources) {
      assert.match(s.url, /^https:\/\//, `${d.id}: source url must be https`);
      assert.ok(s.label, `${d.id}: source missing label`);
    }
  }
});

test('verdicts use the documented vocabulary', () => {
  const check = (rule, where) => {
    assert.ok(
      VALID_VERDICTS.has(rule.verdict),
      `${where}: unknown verdict ${rule.verdict}`,
    );
  };
  for (const d of DESTINATIONS) {
    check(d.defaultRule, d.id);
    for (const [cit, rule] of Object.entries(d.overrides ?? {})) {
      check(rule, `${d.id} override ${cit}`);
    }
  }
});

test('getRule applies passport overrides and the generic fallback', () => {
  const uk = getRule('uk', 'no');
  assert.equal(uk.destination.id, 'no');
  const generic = getRule('other', 'fr');
  assert.equal(generic.isGenericPassport, true);
  assert.equal(generic.rule, generic.destination.defaultRule);
});

test('generated JSON matches the TS exports', () => {
  const file = JSON.parse(
    readFileSync(new URL('../data/destinations.json', import.meta.url)),
  );
  assert.equal(file.lastReviewed, LAST_REVIEWED);
  assert.equal(file.data.length, DESTINATIONS.length);
});
