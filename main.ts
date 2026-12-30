import { writeFileSync, readFileSync, readdirSync } from 'node:fs';
const D = '/input';
for (const name of readdirSync(D)) {
  const p = D + '/' + name;
  writeFileSync('/output/' + name.replace('.in', '.out'), readFileSync(p, 'utf8').replace(/([^\n])([^\n])/gu, '$2$1'));
}
