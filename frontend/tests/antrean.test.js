import assert from 'node:assert/strict';
import test, { beforeEach } from 'node:test';
import {
  KUNCI_ANTREAN,
  UMUR_TANPA_PEMILIK_MS,
  bacaAntrean,
  buang,
  milikAkun,
  tahan,
  tanpaPemilik,
} from '../src/data/antrean.js';

const isi = new Map();
globalThis.localStorage = {
  getItem: (kunci) => isi.get(kunci) ?? null,
  setItem: (kunci, nilai) => isi.set(kunci, String(nilai)),
  removeItem: (kunci) => isi.delete(kunci),
};

const zona = {
  kategori: 'meragukan',
  skor: 20,
  jarak: null,
  rgbAsli: [1, 2, 3],
  rgb: [4, 5, 6],
};
const buat = (akhiran, lain = {}) => ({
  id: `10000000-0000-4000-8000-00000000000${akhiran}`,
  makanan: 'Tahu',
  versi: 'literatur-1',
  diujiPada: '2026-12-26T07:20:00.000Z',
  zona: { boraks: zona, formalin: zona },
  ...lain,
});

beforeEach(() => isi.clear());

test('data rusak tidak mematikan aplikasi', () => {
  for (const rusak of ['{}', '[null]', 'bukan json', '[{"id":1}]', 'null']) {
    isi.set(KUNCI_ANTREAN, rusak);
    assert.deepEqual(bacaAntrean(), []);
  }
  tahan(buat(1), 'akun-a');
  const asing = JSON.parse(isi.get(KUNCI_ANTREAN));
  asing[0].zona.boraks.kategori = 'aneh';
  isi.set(KUNCI_ANTREAN, JSON.stringify(asing));
  assert.deepEqual(bacaAntrean(), []);
});

test('hasil akun A tidak ikut terkirim ke akun B', () => {
  tahan(buat(1), 'akun-a');
  tahan(buat(2), 'akun-b');
  assert.deepEqual(
    milikAkun('akun-b').map(({ id }) => id),
    [buat(2).id],
  );
});

test('hasil yang ditahan sebelum masuk ikut ke akun yang masuk, tapi hanya sebentar', () => {
  tahan(buat(1), null, 0);
  assert.equal(milikAkun('akun-a', UMUR_TANPA_PEMILIK_MS - 1).length, 1);
  assert.equal(milikAkun('akun-a', UMUR_TANPA_PEMILIK_MS).length, 0);
  assert.equal(tanpaPemilik(UMUR_TANPA_PEMILIK_MS).length, 0);
});

test('menahan id yang sama mengganti, bukan menggandakan', () => {
  tahan(buat(1), null);
  tahan(buat(1, { makanan: 'Bakso' }), 'akun-a');
  assert.equal(bacaAntrean().length, 1);
  assert.equal(bacaAntrean()[0].makanan, 'Bakso');
  buang(({ id }) => id === buat(1).id);
  assert.equal(isi.has(KUNCI_ANTREAN), false);
});

test('foto tidak pernah ikut tersimpan', () => {
  tahan({ ...buat(1), foto: 'data:image/png', warna: { putih: [1, 1, 1] } }, null);
  assert.doesNotMatch(isi.get(KUNCI_ANTREAN), /image|putih/);
});
