// main.mjs: drop exact duplicate CSV rows, keeping each first occurrence in order.
import { readdirSync, readFileSync, writeFileSync } from 'node:fs';

for (const name of readdirSync('/input')) {
  if (!name.endsWith('.in')) continue;
  // latin1 is one char per byte both ways: a plain copy with no UTF-8 checks,
  // and any bytes (UTF-8 included) come back out exactly as they went in.
  const lines = readFileSync(`/input/${name}`, 'latin1').split('\n');
  if (lines.at(-1) === '') lines.pop(); // ignore the single trailing empty line
  // A Set keeps insertion order, so building it is the whole dedupe: one pass.
  // The header is line 0: it stays first and unchanged, and a repeat of it
  // later (say, from concatenated exports) is dropped, so it prints once.
  const unique = [...new Set(lines)];
  const out = unique.length ? unique.join('\n') + '\n' : '';
  writeFileSync(`/output/${name.slice(0, -3)}.out`, out, 'latin1');
}
