import test from 'node:test';
import assert from 'node:assert/strict';
import { readFileSync } from 'node:fs';
import { titikPetak } from '../src/lib/gambar.js';
import { analisisWarna, SEBAB_FOTO } from '../src/lib/warna.js';
import {
  DAFTAR_FOTO,
  buatPikselFoto,
  koordinatTengahZona,
} from './buat-foto-contoh.js';

const KALIBRASI = JSON.parse(
  readFileSync(new URL('../src/data/kalibrasi.json', import.meta.url), 'utf8'),
);

function ambilKotak(namaFoto) {
  const foto = DAFTAR_FOTO.find((item) => item.nama === namaFoto);
  assert.ok(foto, `Foto contoh ${namaFoto} tidak ada.`);
  const { lebar, piksel } = buatPikselFoto(foto);
  const piksel1 = ({ x, y }) => {
    const i = (Math.round(y) * lebar + Math.round(x)) * 3;
    return [[piksel[i], piksel[i + 1], piksel[i + 2]]];
  };
  const tengah = koordinatTengahZona();
  return {
    boraks: piksel1(tengah.boraks),
    formalin: piksel1(tengah.formalin),
    petak: titikPetak(tengah).map(piksel1),
  };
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
