// main.mjs: drop exact duplicate CSV rows, keeping the first of each in order.
import { readdirSync, readFileSync, writeFileSync } from 'node:fs';

for (const name of readdirSync('/input')) {
  if (!name.endsWith('.in')) continue;
  // latin1 maps byte to char both ways, so every byte round-trips unchanged.
  const lines = readFileSync(`/input/${name}`, 'latin1').split('\n');
  if (lines.at(-1) === '') lines.pop(); // ignore the one trailing empty line
  // A Set keeps insertion order, so building it is the whole dedupe: one pass,
  // one lookup a row, header first and unchanged, any later repeat of it gone.
  const rows = [...new Set(lines)];
  const out = rows.length ? rows.join('\n') + '\n' : '';
  writeFileSync(`/output/${name.slice(0, -3)}.out`, out, 'latin1');
}
