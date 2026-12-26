import assert from 'node:assert/strict';
import test from 'node:test';
import {
  BAGIAN,
  MENU_ATAS,
  bagianAktif,
  bagianDariHash,
  halamanDariHash,
  menuDariBagian,
} from '../src/lib/gulir.js';

const GARIS = 250;
const posisi = (...atas) => BAGIAN.map(({ id }, i) => ({ id, atas: atas[i] }));

test('di awal halaman yang aktif Beranda', () => {
  assert.equal(bagianAktif(posisi(64, 900, 1900, 2600, 3500), GARIS), 'beranda');
});

test('di tengah halaman yang aktif bagian yang melewati garis baca', () => {
  assert.equal(bagianAktif(posisi(-900, 240, 1200, 1900, 2800), GARIS), 'panduan');
  assert.equal(bagianAktif(posisi(-900, 251, 1200, 1900, 2800), GARIS), 'beranda');
});

test('saat Hasil terlihat, menu yang menyala Foto', () => {
  const aktif = bagianAktif(posisi(-3000, -2000, -700, 100, 1000), GARIS);
  assert.equal(aktif, 'hasil');
  assert.equal(menuDariBagian(aktif), 'foto');
});

test('di ujung bawah selalu Edukasi walau belum melewati garis', () => {
  const p = posisi(-3500, -2500, -1200, -500, 400);
  assert.equal(bagianAktif(p, GARIS), 'hasil');
  assert.equal(bagianAktif(p, GARIS, true), 'edukasi');
});

test('alamat lama tetap menuju bagiannya', () => {
  assert.equal(bagianDariHash(''), 'beranda');
  assert.equal(bagianDariHash('#/'), 'beranda');
  assert.equal(bagianDariHash('#/panduan'), 'panduan');
  assert.equal(bagianDariHash('#/scan'), 'foto');
  assert.equal(bagianDariHash('#/edukasi'), 'edukasi');
  assert.equal(bagianDariHash('#/ngawur'), null);
});

test('#/hasil tanpa hasil menuju Foto', () => {
  assert.equal(bagianDariHash('#/hasil'), 'foto');
  assert.equal(bagianDariHash('#/hasil', true), 'hasil');
});

test('setiap butir menu punya bagian dengan alamat yang sama', () => {
  for (const { id, rute } of MENU_ATAS) {
    assert.ok(BAGIAN.some((bagian) => bagian.id === id && bagian.rute === rute));
  }
});

test('halaman yang berdiri sendiri dikenali dari alamatnya', () => {
  const id = '10000000-0000-4000-8000-000000000001';
  assert.deepEqual(halamanDariHash('#/riwayat'), { nama: 'riwayat' });
  assert.deepEqual(halamanDariHash(`#/riwayat/${id}`), { nama: 'detail', id });
  assert.deepEqual(halamanDariHash('#/akun'), { nama: 'akun' });
  for (const lain of [
    '',
    '#/',
    '#/scan',
    '#/riwayat/bukan-id',
    '#/akun/x',
    `#/riwayat/${id}/x`,
  ]) {
    assert.equal(halamanDariHash(lain), null);
  }
});
