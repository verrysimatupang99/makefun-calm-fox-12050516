import { mkdirSync, writeFileSync } from 'node:fs';
import { join } from 'node:path';
import { selectEntry } from './src/rubric.ts';
import { assertValidEntry } from './src/output-contract.ts';

const outputDir = process.env.MAKEFUN_OUTPUT_DIR ?? '/output';
const entry = selectEntry();

assertValidEntry(entry);
mkdirSync(outputDir, { recursive: true });
writeFileSync(join(outputDir, 'entry.txt'), entry, 'utf8');
