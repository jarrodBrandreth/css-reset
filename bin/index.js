#!/usr/bin/env node

import { fileURLToPath } from 'node:url';
import { dirname, join, resolve } from 'node:path';
import { existsSync, readFileSync, writeFileSync } from 'node:fs';
import { argv, cwd, exit } from 'node:process';
import { assetsDir, encoding, styleSheetName } from '../constants.js';

const fileName = fileURLToPath(import.meta.url);
const directoryName = dirname(fileName);

const cssPath = join(directoryName, '..', assetsDir, styleSheetName);

const args = argv.slice(2);
const outPutPath = resolve(cwd(), styleSheetName);
const exists = existsSync(outPutPath);
let force = false;

// check for --force flag
for (const arg of args) {
  if (arg === '--force') {
    force = true;
  }
}

// exit if file already exists and --force flag is not passed
if (exists && !force) {
  console.error(`CSS file already exists at: ${outPutPath}`);
  console.error(
    `Use "--force" to overwrite existing CSS file at: ${outPutPath}`,
  );
  exit(1);
}

// generate CSS file
try {
  console.log(`generating CSS reset file as ${styleSheetName}`);

  const content = readFileSync(cssPath, encoding);
  writeFileSync(outPutPath, content);

  console.log(`Successfully generated CSS reset file at: ${outPutPath}`);
} catch (error) {
  console.error('Failed to generate CSS reset file', error.message);
}
