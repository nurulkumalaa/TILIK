import test from 'node:test';
import assert from 'node:assert/strict';
import { readFileSync } from 'node:fs';
import { analisisWarna, SEBAB_FOTO } from '../src/lib/warna.js';
import {
  DAFTAR_FOTO,
  buatPikselFoto,
  koordinatTengahKotak,
} from './buat-foto-contoh.js';

const KALIBRASI = JSON.parse(
  readFileSync(new URL('../src/data/kalibrasi.json', import.meta.url), 'utf8'),
);

function ambilKotak(namaFoto) {
  const foto = DAFTAR_FOTO.find((item) => item.nama === namaFoto);
  assert.ok(foto, `Foto contoh ${namaFoto} tidak ada.`);
  const { lebar, piksel } = buatPikselFoto(foto);
  const kotak = {};
  for (const [nama, titik] of Object.entries(koordinatTengahKotak())) {
    const i = (titik.y * lebar + titik.x) * 3;
    kotak[nama] = [[piksel[i], piksel[i + 1], piksel[i + 2]]];
  }
  return kotak;
}

test('foto kadar 0 lolos dan kedua zona tidak terindikasi', () => {
  const hasil = analisisWarna(ambilKotak('kadar-0.png'), KALIBRASI);
  assert.equal(hasil.lolos, true);
  assert.equal(hasil.sebab, null);
  assert.equal(hasil.zona.boraks.kategori, 'tidakTerindikasi');
  assert.equal(hasil.zona.formalin.kategori, 'tidakTerindikasi');
});

test('foto boraks 1000 dengan lampu kuning lolos dan hanya boraks terindikasi', () => {
  const hasil = analisisWarna(ambilKotak('boraks-1000-lampu-kuning.png'), KALIBRASI);
  assert.equal(hasil.lolos, true);
  assert.equal(hasil.sebab, null);
  assert.equal(hasil.zona.boraks.kategori, 'terindikasi');
  assert.equal(hasil.zona.formalin.kategori, 'tidakTerindikasi');
});

test('foto gelap ditolak dengan sebab gelap', () => {
  const hasil = analisisWarna(ambilKotak('foto-gelap.png'), KALIBRASI);
  assert.equal(hasil.lolos, false);
  assert.equal(hasil.sebab, SEBAB_FOTO.GELAP);
  assert.equal(hasil.zona, null);
});
