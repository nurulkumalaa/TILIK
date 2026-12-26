import assert from 'node:assert/strict';
import test from 'node:test';
import { jam, kelompokkanPerHari, namaHari } from '../src/lib/tanggal.js';
import { rapikanNama } from '../src/lib/validasi.js';

const sekarang = new Date(2026, 11, 26, 0, 30);
const waktu = (...bagian) => new Date(...bagian).toISOString();

test('nama hari mengikuti tanggal setempat, bukan selisih 24 jam', () => {
  assert.equal(namaHari(waktu(2026, 11, 26, 0, 5), sekarang), 'Hari ini');
  assert.equal(namaHari(waktu(2026, 11, 25, 23, 55), sekarang), 'Kemarin');
  assert.equal(namaHari(waktu(2026, 11, 24, 9), sekarang), '24 Desember 2026');
  assert.equal(jam(waktu(2026, 11, 24, 9, 5)), '09.05');
});

test('hasil dikelompokkan per hari tanpa mengubah urutan', () => {
  const daftar = [
    { diujiPada: waktu(2026, 11, 26, 0, 20) },
    { diujiPada: waktu(2026, 11, 26, 0, 10) },
    { diujiPada: waktu(2026, 11, 24, 9) },
  ];
  assert.deepEqual(
    kelompokkanPerHari(daftar, sekarang).map(({ hari, isi }) => [hari, isi.length]),
    [
      ['Hari ini', 2],
      ['24 Desember 2026', 1],
    ],
  );
});

test('nama dirapikan dan dibatasi 60 huruf', () => {
  assert.equal(rapikanNama('  tahu \n putih '), 'tahu putih');
  assert.equal(rapikanNama('   '), '');
  assert.equal(rapikanNama(undefined), '');
  assert.equal(rapikanNama('a'.repeat(80)).length, 60);
});
