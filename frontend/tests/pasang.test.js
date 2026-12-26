import test from 'node:test';
import assert from 'node:assert/strict';
import { adalahIos, sudahTerpasang } from '../src/lib/pasang.js';

test('mengenali iPhone', () => {
  assert.equal(
    adalahIos({
      userAgent:
        'Mozilla/5.0 (iPhone; CPU iPhone OS 17_0 like Mac OS X) AppleWebKit/605.1.15',
      platform: 'iPhone',
      maxTouchPoints: 5,
    }),
    true,
  );
});

test('mengenali iPad', () => {
  assert.equal(
    adalahIos({
      userAgent:
        'Mozilla/5.0 (iPad; CPU OS 16_0 like Mac OS X) AppleWebKit/605.1.15',
      platform: 'iPad',
      maxTouchPoints: 5,
    }),
    true,
  );
});

test('mengenali iPadOS yang mengaku MacIntel', () => {
  assert.equal(
    adalahIos({
      userAgent:
        'Mozilla/5.0 (Macintosh; Intel Mac OS X 10_15_7) AppleWebKit/605.1.15',
      platform: 'MacIntel',
      maxTouchPoints: 5,
    }),
    true,
  );
});

test('tidak menganggap Android sebagai iOS', () => {
  assert.equal(
    adalahIos({
      userAgent:
        'Mozilla/5.0 (Linux; Android 14; Pixel 8) AppleWebKit/537.36 Chrome/120.0.0.0',
      platform: 'Linux armv8l',
      maxTouchPoints: 5,
    }),
    false,
  );
});

test('tidak menganggap laptop sebagai iOS', () => {
  assert.equal(
    adalahIos({
      userAgent:
        'Mozilla/5.0 (Windows NT 10.0; Win64; x64) AppleWebKit/537.36 Chrome/120.0.0.0',
      platform: 'Win32',
      maxTouchPoints: 0,
    }),
    false,
  );
  assert.equal(
    adalahIos({
      userAgent:
        'Mozilla/5.0 (Macintosh; Intel Mac OS X 10_15_7) AppleWebKit/605.1.15',
      platform: 'MacIntel',
      maxTouchPoints: 0,
    }),
    false,
  );
});

test('mengenali aplikasi yang sudah terpasang lewat display-mode standalone', () => {
  assert.equal(
    sudahTerpasang({
      navigator: {},
      matchMedia: (kueri) => ({ matches: kueri === '(display-mode: standalone)' }),
    }),
    true,
  );
});

test('mengenali aplikasi yang sudah terpasang lewat navigator.standalone', () => {
  assert.equal(
    sudahTerpasang({
      navigator: { standalone: true },
      matchMedia: () => ({ matches: false }),
    }),
    true,
  );
});

test('mengenali aplikasi yang belum terpasang', () => {
  assert.equal(
    sudahTerpasang({
      navigator: { standalone: false },
      matchMedia: () => ({ matches: false }),
    }),
    false,
  );
});
