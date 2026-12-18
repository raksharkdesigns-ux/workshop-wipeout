import { existsSync, readFileSync, readdirSync } from 'node:fs';
import { fileURLToPath } from 'node:url';
import { describe, expect, it } from 'vitest';
import { AVATAR_IDS } from '../src/avatar-ids.js';

const mainPath = fileURLToPath(new URL('../src/main.js', import.meta.url));
const avatarsPath = fileURLToPath(new URL('../public/avatars/', import.meta.url));
const main = readFileSync(mainPath, 'utf8');
const expectedAvatarIds = [1, 2, 3, 4, 5, 6, 7, 8, 9, 10, 12, 13, 14, 15, 16];

describe('individual PNG avatar lineup', () => {
  it('uses the fifteen unique avatar IDs for runtime portraits and picker options', () => {
    expect(AVATAR_IDS).toEqual(expectedAvatarIds);
    expect(main).toContain(".png`;");
    expect(main).toContain('AVATAR_IDS.map');
    expect(main).not.toContain('.webp');
    expect(existsSync(`${avatarsPath}11.png`)).toBe(false);
    expect(readdirSync(avatarsPath).filter((file) => file.endsWith('.png'))).toHaveLength(15);
    for (const avatar of AVATAR_IDS) {
      expect(existsSync(`${avatarsPath}${String(avatar).padStart(2, '0')}.png`)).toBe(true);
    }
  });

  it('uses the requested lineup instruction', () => {
    expect(main).toContain('Pick yourself from the lineup below.');
    expect(main).not.toContain('Your workshop look');
  });
});
