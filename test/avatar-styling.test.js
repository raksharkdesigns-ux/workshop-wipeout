import { readFileSync } from 'node:fs';
import { fileURLToPath } from 'node:url';
import { describe, expect, it } from 'vitest';

const stylePath = fileURLToPath(new URL('../src/style.css', import.meta.url));
const css = readFileSync(stylePath, 'utf8');

describe('individual avatar portrait styling', () => {
  it('contains each supplied portrait instead of cropping it to fill the circle', () => {
    expect(css).toMatch(/\.portrait img\{[^}]*object-fit:contain/);
  });
});
