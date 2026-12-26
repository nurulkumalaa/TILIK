import test from 'node:test';
import assert from 'node:assert/strict';
import { readFileSync } from 'node:fs';
import { fileURLToPath } from 'node:url';
import path from 'node:path';
import { letakPenanda, susunDaftarWarna } from '../src/lib/skala.js';

const folder = path.dirname(fileURLToPath(import.meta.url));
const kalibrasi = JSON.parse(
  readFileSync(path.join(folder, '../src/data/kalibrasi.json'), 'utf8'),
);

test('daftar warna memakai rgb titik dan letak sesuai skor', () => {
  const titik = kalibrasi.zona.boraks.titik;
  const daftar = susunDaftarWarna(titik);

  assert.equal(daftar.length, titik.length);
  assert.deepEqual(daftar.map((item) => item.letak), titik.map((item) => item.skor));
  assert.deepEqual(daftar[0].rgb, titik[0].rgb);
  assert.deepEqual(daftar[daftar.length - 1].rgb, titik[titik.length - 1].rgb);
});

test('daftar warna mengurutkan letak dari kecil ke besar', () => {
  const daftar = susunDaftarWarna([
    { skor: 80, rgb: [218, 81, 145] },
    { skor: 0, rgb: [235, 185, 208] },
    { skor: 30, rgb: [230, 144, 188] },
  ]);

  assert.deepEqual(daftar.map((item) => item.letak), [0, 30, 80]);
});

test('letak penanda dibatasi 0 sampai 100', () => {
  assert.equal(letakPenanda(41, 'terindikasi'), 41);
  assert.equal(letakPenanda(-12, 'tidakTerindikasi'), 0);
  assert.equal(letakPenanda(140, 'terindikasi'), 100);
});

test('letak penanda null untuk tidakDikenali atau skor bukan angka', () => {
  assert.equal(letakPenanda(50, 'tidakDikenali'), null);
  assert.equal(letakPenanda(null, 'terindikasi'), null);
  assert.equal(letakPenanda(undefined, 'terindikasi'), null);
  assert.equal(letakPenanda('50', 'terindikasi'), null);
  assert.equal(letakPenanda(Number.NaN, 'meragukan'), null);
});
