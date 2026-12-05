import { readFileSync, writeFileSync } from 'node:fs';
import { PNG } from 'pngjs';
import pixelmatch from 'pixelmatch';

const [actualPath, expectedPath, diffPath] = process.argv.slice(2);

if (!actualPath || !expectedPath) {
  console.error('Usage: node scripts/diff-frame.mjs <actual.png> <figma.png> [diff.png]');
  process.exit(1);
}

const actual = PNG.sync.read(readFileSync(actualPath));
const expected = PNG.sync.read(readFileSync(expectedPath));

if (actual.width !== expected.width || actual.height !== expected.height) {
  console.error(
    `Size mismatch: rendered ${actual.width}x${actual.height}, Figma ${expected.width}x${expected.height}`,
  );
  process.exit(2);
}

const diff = new PNG({ width: actual.width, height: actual.height });
const mismatched = pixelmatch(actual.data, expected.data, diff.data, actual.width, actual.height, {
  threshold: 0,
  includeAA: true,
});

if (diffPath) {
  writeFileSync(diffPath, PNG.sync.write(diff));
}

const total = actual.width * actual.height;
console.log(`${mismatched} / ${total} pixels differ (${((mismatched / total) * 100).toFixed(4)}%)`);
process.exit(mismatched === 0 ? 0 : 3);
