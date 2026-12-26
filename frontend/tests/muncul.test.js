import assert from 'node:assert/strict';
import test from 'node:test';
import { geserBercak } from '../src/lib/latar.js';
import { tentukanTampil } from '../src/lib/muncul.js';

const dasar = { masuk: false, atas: 0, tinggi: 100, lebar: 300, tinggiLayar: 800 };

test('elemen yang masuk layar tampil', () => {
  assert.equal(tentukanTampil({ ...dasar, masuk: true, atas: 750 }), true);
});

test('elemen yang sudah lewat ke atas tetap tampil', () => {
  assert.equal(tentukanTampil({ ...dasar, atas: -400 }), true);
});

test('elemen yang kembali ke bawah layar disembunyikan lagi', () => {
  assert.equal(tentukanTampil({ ...dasar, atas: 800 }), false);
  assert.equal(tentukanTampil({ ...dasar, atas: 1500 }), false);
});

test('halaman yang sedang disembunyikan tidak mengubah keadaan elemen', () => {
  assert.equal(tentukanTampil({ ...dasar, tinggi: 0, lebar: 0 }), null);
});

test('bercak latar mulai dari tempat asalnya dan tidak keluar batas ayun', () => {
  for (const indeks of [0, 1, 2]) {
    const awal = geserBercak(0, indeks, 1280);
    assert.equal(Math.abs(awal.x) + Math.abs(awal.y), 0);
    for (let gulir = 0; gulir < 6000; gulir += 50) {
      assert.ok(Math.abs(geserBercak(gulir, indeks, 360).x) <= 87);
    }
  }
});
