#!/usr/bin/env node
/**
 * Compares every locale's message keys with English.
 *   - Reports keys missing per locale (they currently fall back to English at runtime).
 *   - Reports keys that exist in a locale but not in English (likely typos).
 *   - Checks that ICU placeholders like {name} match English.
 * `--strict` exits with code 1 on any missing key: use it in CI once translation (M6) is done.
 */
import { readFileSync, readdirSync } from 'node:fs';
import path from 'node:path';
import { fileURLToPath } from 'node:url';

const dir = path.resolve(path.dirname(fileURLToPath(import.meta.url)), '../messages');
const strict = process.argv.includes('--strict');

const flatten = (obj, prefix = '') =>
  Object.entries(obj).flatMap(([k, v]) =>
    v && typeof v === 'object' ? flatten(v, `${prefix}${k}.`) : [[`${prefix}${k}`, String(v)]],
  );
const vars = (s) => [...s.matchAll(/\{(\w+)/g)].map((m) => m[1]).sort().join(',');

const en = new Map(flatten(JSON.parse(readFileSync(path.join(dir, 'en.json'), 'utf8'))));
let problems = 0;

for (const file of readdirSync(dir).filter((f) => f.endsWith('.json') && f !== 'en.json')) {
  const locale = file.replace('.json', '');
  const own = new Map(flatten(JSON.parse(readFileSync(path.join(dir, file), 'utf8'))));
  const missing = [...en.keys()].filter((k) => !own.has(k));
  const extra = [...own.keys()].filter((k) => !en.has(k));
  const badVars = [...own.entries()].filter(([k, v]) => en.has(k) && vars(en.get(k)) !== vars(v)).map(([k]) => k);
  const pct = Math.round(((en.size - missing.length) / en.size) * 100);
  console.log(`${locale}: ${pct}% translated (${en.size - missing.length}/${en.size})`);
  if (extra.length) console.log(`  unknown keys: ${extra.join(', ')}`);
  if (badVars.length) console.log(`  placeholder mismatch: ${badVars.join(', ')}`);
  problems += extra.length + badVars.length + (strict ? missing.length : 0);
}

if (problems) {
  console.error(`\n${problems} problem(s) found.`);
  process.exit(1);
}
