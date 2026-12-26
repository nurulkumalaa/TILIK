// Data jurnal yang tidak dipakai menyusun kalibrasi, dipakai untuk mengujinya.
import assert from 'node:assert/strict';
import { readFileSync } from 'node:fs';
import test from 'node:test';
import { bacaZona } from '../src/lib/warna.js';

const baca = (alamat) => readFileSync(new URL(alamat, import.meta.url), 'utf8');
const { zona } = JSON.parse(baca('../src/data/kalibrasi.json'));

/** Lab (D65) ke RGB 0-255, dipotong ke warna yang bisa ditampilkan kamera. */
function labKeRgb([L, a, b]) {
  const y = (L + 16) / 116;
  const balik = (t) => (t ** 3 > 216 / 24389 ? t ** 3 : (116 * t - 16) / (24389 / 27));
  const X = balik(y + a / 500) * 0.95047;
  const Y = balik(y);
  const Z = balik(y - b / 200) * 1.08883;
  return [
    3.2404542 * X - 1.5371385 * Y - 0.4985314 * Z,
    -0.969266 * X + 1.8760108 * Y + 0.041556 * Z,
    0.0556434 * X - 0.2040259 * Y + 1.0572252 * Z,
  ].map((nilai) => {
    const aman = Math.min(1, Math.max(0, nilai));
    const gamma = aman <= 0.0031308 ? 12.92 * aman : 1.055 * aman ** (1 / 2.4) - 0.055;
    return Math.round(gamma * 255);
  });
}

const boraks = (lab) => bacaZona(labKeRgb(lab), zona.boraks).kategori;

test('semua kadar di Tabel III Wulandari (2022, hal. 816) terbaca sesuai batasnya', () => {
  const baris = baca('../../data/boraks-wulandari-2022.csv').trim().split(/\r?\n/).slice(1);
  assert.equal(baris.length, 20);
  for (const teks of baris) {
    const [kadar, L, , a, , b] = teks.split(',').map(Number);
    let harapan = 'terindikasi';
    if (kadar <= 100) harapan = 'tidakTerindikasi';
    else if (kadar <= 300) harapan = 'meragukan';
    assert.equal(boraks([L, a, b]), harapan, `${kadar} ppm`);
  }
});

test('asam borat tidak terlewat walau bercampur bahan lain (Tabel II, hal. 815)', () => {
  const campuran = {
    timbal: [86.1, 25.38, 19.66],
    seng: [88.61, 17.43, 19.31],
    besi: [88.47, 18.1, 16.96],
    magnesium: [88.65, 25.03, 15.97],
    garam: [87.4, 28.51, 18.06],
    msg: [89.31, 23.1, 22.51],
    benzoat: [89.5, 22.33, 21.72],
    formalin: [86.93, 21.96, 23.21],
    nitrit: [88.36, 21.12, 22.77],
  };
  for (const [bahan, lab] of Object.entries(campuran)) {
    assert.ok(['terindikasi', 'meragukan'].includes(boraks(lab)), bahan);
  }
});

test('bahan lain tanpa asam borat tidak pernah terindikasi (Tabel I, hal. 814)', () => {
  const bahanLain = {
    timbal: [97.3, -16.44, 40.16],
    seng: [97.54, -17.09, 37.01],
    besi: [92.44, -17.71, 32.62],
    magnesium: [99.98, -31.97, 40.56],
    garam: [99.23, -43.3, 44.44],
    msg: [99.99, -54.43, 48.76],
    benzoat: [99.98, -29.77, 40.52],
    formalin: [99.79, -26.5, 40.77],
    nitrit: [95.78, -6.24, 21],
  };
  for (const [bahan, lab] of Object.entries(bahanLain)) {
    assert.ok(['tidakTerindikasi', 'tidakDikenali'].includes(boraks(lab)), bahan);
  }
});

test('ikan tanpa formalin tidak pernah terindikasi (Assaat dkk. 2026, Tabel 2, hal. 227)', () => {
  const bacaan = [
    [255, 185, 227], [255, 214, 240], [255, 212, 237], [255, 215, 243], [255, 212, 237],
    [255, 175, 240], [255, 157, 211], [255, 172, 212], [255, 174, 216], [217, 162, 176],
    [195, 163, 165], [227, 172, 183], [251, 207, 220], [247, 208, 215], [221, 182, 182],
    [200, 161, 156], [226, 179, 178], [254, 194, 206], [251, 191, 191], [232, 194, 198],
    [255, 225, 254], [238, 201, 222], [247, 207, 219], [229, 190, 206], [186, 162, 161],
    [235, 189, 212], [225, 186, 188], [220, 193, 197], [206, 184, 188], [222, 210, 215],
  ];
  for (const rgb of bacaan) {
    assert.notEqual(bacaZona(rgb, zona.formalin).kategori, 'terindikasi', rgb.join());
  }
});
