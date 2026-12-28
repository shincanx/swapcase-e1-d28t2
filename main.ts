// A small program: read the input, solve the problem, print the answer.

import { readFileSync, writeFileSync, existsSync, mkdirSync, readdirSync } from 'node:fs';
import { join, dirname, basename, resolve } from 'node:path';
import process from 'node:process';

const INPUT = process.env.INPUT_DIR ?? '/input';
for (const name of existsSync(INPUT) ? readdirSync(INPUT).sort() : []) {
  const path = resolve(join(INPUT, name));
  writeFileSync('/output/' + name.slice(0, -2) + 'out', readFileSync(path).map((line) => line^32*((line|32)-97>>>0<26)));
}