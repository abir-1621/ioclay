#!/usr/bin/env node
/** Check the production HTML without needing a running server or sending mail. */
import assert from 'node:assert/strict';
import { existsSync, readFileSync, readdirSync } from 'node:fs';

const files = readdirSync('messages').filter((f) => f.endsWith('.json'));
const languages = new Set(files.map((f) => f.slice(0, -5)));
const labels = JSON.parse(readFileSync('messages/en.json', 'utf8')).landing;
function checkLabels(english, translated, path) {
  for (const [key, value] of Object.entries(english)) {
    const name = path + '.' + key;
    if (typeof value === 'string')
      assert.ok(typeof translated?.[key] === 'string' && translated[key].trim(), name);
    else checkLabels(value, translated?.[key], name);
  }
}
for (const locale of languages) {
  const translated = JSON.parse(readFileSync('messages/' + locale + '.json', 'utf8'));
  checkLabels(labels, translated.landing, locale + '.landing');
  const html = readFileSync('.next/server/app/' + locale + '.html', 'utf8');
  const body = html.replace(/<script\b[^>]*>[\s\S]*?<\/script>/gi, '');
  const ids = [...body.matchAll(/\sid="([^"]+)"/g)].map((m) => m[1]);
  assert.equal(new Set(ids).size, ids.length, locale + ' duplicate IDs');
  assert.equal(body.match(/<h1\b/g)?.length, 1, locale + ' heading');
  assert.equal(body.match(/<details\b/g)?.length, 4, locale + ' steps');
  assert.equal(body.match(/<article\b/g)?.length, 3, locale + ' services');
  assert.ok(body.includes(locale === 'ar' ? 'dir="rtl"' : 'dir="ltr"'), locale + ' direction');
  assert.ok(body.includes('data-theme="light"'), locale + ' theme');
  assert.doesNotMatch(html, /\[PLACEHOLDER|MISSING_MESSAGE|\/work\/|\/startups\b|\/insights\b/i);
  if (locale === 'en')
    assert.doesNotMatch(html, /\b(projects?|portfolio|case studies|testimonials?|invoice)\b/i);
  for (const id of ['top', 'services', 'contact', 'about', 'approach'])
    assert.ok(ids.includes(id), locale + ' ' + id);
  for (const [, id] of body.matchAll(/aria-(?:labelledby|controls)="([^"]+)"/g))
    assert.ok(ids.includes(id), locale + ' ' + id);
  const emails = [];
  for (const [, href] of body.matchAll(/<a\s[^>]*?href="([^"]+)"/g)) {
    if (href.startsWith('mailto:')) {
      const url = new URL(href);
      assert.equal(url.pathname, 'contact.ioclay@gmail.com');
      emails.push(url.searchParams.get('subject'));
    } else {
      const [page, fragment] = href.split('#');
      assert.ok(!page || languages.has(page.slice(1)), locale + ' invalid destination ' + href);
      if (fragment) assert.ok(ids.includes(fragment), locale + ' missing anchor ' + href);
    }
  }
  assert.equal(emails.length, 4, locale + ' email links');
  assert.equal(new Set(emails).size, 4, locale + ' distinct email topics');
  for (const [, file] of body.matchAll(/<img\s[^>]*?src="([^"]+)"/g)) {
    assert.ok(existsSync('public' + file), file);
  }
  console.log(locale + ' passed');
}
assert.ok(existsSync('public/brand/binary-clay-small.webp'));
console.log('Verified ' + languages.size + ' localized homepages.');
