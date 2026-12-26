import assert from 'node:assert/strict';
import test from 'node:test';
import { dariDatabase, keDatabase, pesanGalat } from '../src/data/pemetaan.js';

const hasil = {
  id: '10000000-0000-4000-8000-000000000001',
  makanan: 'Tahu putih',
  versi: 'literatur-1',
  diujiPada: '2026-12-26T07:20:00.000Z',
  zona: {
    boraks: {
      kategori: 'terindikasi',
      skor: 65,
      jarak: 2,
      rgbAsli: [237, 140, 93],
      rgb: [255, 177, 163],
    },
    formalin: {
      kategori: 'tidakDikenali',
      skor: 0,
      jarak: null,
      rgbAsli: [1, 2, 3],
      rgb: [1, 2, 3],
    },
  },
};
const baris = () => {
  const kirim = keDatabase(hasil);
  return {
    id: kirim.p_id,
    makanan: kirim.p_makanan,
    diuji_pada: kirim.p_diuji_pada,
    versi_kalibrasi: { kode: kirim.p_versi },
    pembacaan_zona: kirim.p_pembacaan,
  };
};

test('hasil tidak berubah setelah bolak-balik ke database', () => {
  assert.deepEqual(dariDatabase(baris()), hasil);
});

test('urutan zona dari database tidak berpengaruh', () => {
  const terbalik = baris();
  terbalik.pembacaan_zona.reverse();
  assert.deepEqual(dariDatabase(terbalik), hasil);
});

test('baris rusak dari server dilewati', () => {
  assert.equal(dariDatabase(null), null);
  assert.equal(dariDatabase({ ...baris(), pembacaan_zona: [] }), null);
  const asing = baris();
  asing.pembacaan_zona[0].kategori = 'BARU';
  assert.equal(dariDatabase(asing), null);
});

test('pesan galat tidak membocorkan rincian teknis', () => {
  assert.match(pesanGalat({ message: 'RIWAYAT_PENUH' }), /Riwayat penuh/);
  assert.equal(
    pesanGalat({ message: 'duplicate key value' }),
    'Hasil belum tersimpan. Coba lagi.',
  );
});
