import { readFileSync, writeFileSync, existsSync, mkdirSync, readdirSync } from 'node:fs';
import { join, dirname, basename, resolve } from 'node:path';

const INPUT = process.env.INPUT_DIR ?? '/input';

for (const name of existsSync(INPUT) ? readdirSync(INPUT).sort() : []) {
  const path = resolve(join(INPUT, name));
  writeFileSync('/output/' + name.replace('.in', '.out'), readFileSync(path, 'utf8').replace(/([^\n])([^\n])/gu, '$2$1'));
}
