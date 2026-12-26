import assert from 'node:assert/strict';
import test from 'node:test';
import { EDUKASI } from '../src/data/edukasi.js';

test('setiap edukasi punya tanya, jawab, dan sumber', () => {
  assert.equal(EDUKASI.length, 5);
  for (const butir of EDUKASI) {
    for (const bagian of ['tanya', 'jawab', 'sumber']) {
      assert.equal(typeof butir[bagian], 'string', `${bagian} harus teks`);
      assert.ok(butir[bagian].trim().length > 0, `${bagian} tidak boleh kosong`);
    }
    assert.equal(typeof butir.terbuka, 'boolean');
  }
});

test('tidak ada kata aman di edukasi', () => {
  for (const butir of EDUKASI) {
    for (const teks of [butir.tanya, butir.jawab, butir.sumber]) {
      assert.doesNotMatch(teks, /aman/i);
    }
  }
});
