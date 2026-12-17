// main.mjs: remove duplicate CSV data rows, keeping the first occurrence.
import { readdirSync, readFileSync, writeFileSync } from 'node:fs';

for (const name of readdirSync('/input')) {
  if (!name.endsWith('.in')) continue;
  const lines = readFileSync(`/input/${name}`, 'utf8').split('\n');
  if (lines[lines.length - 1] === '') lines.pop();
  const header = lines[0];
  const seen = new Set();
  const out = [];
  for (let i = 1; i < lines.length; i++) {
    if (!seen.has(lines[i])) {
      seen.add(lines[i]);
      out.push(lines[i]);
    }
  }
  const body = lines.length ? [header, ...out].join('\n') + '\n' : '';
  writeFileSync(`/output/${name.slice(0, -3)}.out`, body);
}
