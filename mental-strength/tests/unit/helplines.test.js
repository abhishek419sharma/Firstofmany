import { test } from 'node:test';
import assert from 'node:assert/strict';
import {
  detectRegion,
  regionFromTimeZone,
  regionInfo,
  primaryLine,
  telHref,
  smsHref,
  isPhoneNumber,
  usableHelplines,
  FALLBACK_HELPLINES,
} from '../../src/core/helplines.js';
import { loadJson } from './helpers.js';

const helplines = await loadJson('helplines.json');

test('time zones identify supported countries', () => {
  assert.equal(regionFromTimeZone('Asia/Kolkata'), 'IN');
  assert.equal(regionFromTimeZone('Asia/Calcutta'), 'IN');
  assert.equal(regionFromTimeZone('America/Toronto'), 'CA');
  assert.equal(regionFromTimeZone('America/Indiana/Indianapolis'), 'US');
  assert.equal(regionFromTimeZone('Australia/Perth'), 'AU');
  assert.equal(regionFromTimeZone('Pacific/Auckland'), 'NZ');
  assert.equal(regionFromTimeZone('Europe/Dublin'), 'IE');
  assert.equal(regionFromTimeZone('Europe/Paris'), null);
});

test('country detection order', () => {
  const d = (o) => detectRegion({ helplines, ...o });
  assert.equal(d({ preferred: 'gb', timeZone: 'Asia/Kolkata' }), 'GB', 'host attribute wins');
  assert.equal(d({ preferred: 'UK' }), 'GB');
  assert.equal(d({ preferred: 'XX', timeZone: 'Asia/Kolkata' }), 'IN', 'unknown attribute is ignored');
  assert.equal(d({ timeZone: 'America/Chicago', languages: ['en-IN'] }), 'US', 'zone beats language');
  assert.equal(d({ timeZone: 'Europe/Berlin', languages: ['en-US'] }), 'OTHER', 'known zone without helplines');
  assert.equal(d({ timeZone: 'UTC', languages: ['en-GB'] }), 'GB', 'vague zone falls back to language');
  assert.equal(d({ timeZone: 'Etc/UTC', languages: ['de-DE'] }), 'IN', 'then the default country');
  assert.equal(d({}), 'IN');
});

test('region info falls back to "somewhere else"', () => {
  assert.equal(regionInfo(helplines, 'IN').emergency.dial, '112');
  assert.equal(regionInfo(helplines, 'ZZ').region, 'OTHER');
  assert.equal(primaryLine(regionInfo(helplines, 'GB')).name, 'Samaritans');
  assert.equal(primaryLine(regionInfo(helplines, 'OTHER')).name, 'Find A Helpline');
});

test('tel: and sms: links keep only dialable characters', () => {
  assert.equal(telHref('1-800-891-4416'), 'tel:18008914416');
  assert.equal(telHref('+91 98765 43210'), 'tel:+919876543210');
  assert.equal(smsHref('0477 13 11 14'), 'sms:0477131114');
});

test('trusted contact numbers need at least 3 digits', () => {
  assert.equal(isPhoneNumber('+91 98765 43210'), true);
  assert.equal(isPhoneNumber('(02) 9999-1234'), true);
  assert.equal(isPhoneNumber('12'), false);
  assert.equal(isPhoneNumber('call me'), false);
  assert.equal(isPhoneNumber(''), false);
});

test('broken helpline data falls back to the built-in copy', () => {
  assert.equal(usableHelplines(null), FALLBACK_HELPLINES);
  assert.equal(usableHelplines({ regions: [] }), FALLBACK_HELPLINES);
  assert.equal(usableHelplines(helplines), helplines);
});
