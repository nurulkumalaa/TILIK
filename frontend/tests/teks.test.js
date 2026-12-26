import assert from 'node:assert/strict';
import test from 'node:test';
import { PESAN_FOTO_DITOLAK, TEKS_KATEGORI } from '../src/lib/teks.js';
import { SEBAB_FOTO } from '../src/lib/warna.js';

const KATEGORI = ['tidakTerindikasi', 'meragukan', 'terindikasi', 'tidakDikenali'];

test('semua kategori punya nama, simbol, dan kalimat', () => {
  for (const kategori of KATEGORI) {
    const teks = TEKS_KATEGORI[kategori];
    assert.ok(teks, `kategori ${kategori} belum punya teks`);
    for (const bagian of ['nama', 'simbol', 'kalimat']) {
      assert.equal(typeof teks[bagian], 'string', `${kategori}.${bagian} harus teks`);
      assert.ok(teks[bagian].trim().length > 0, `${kategori}.${bagian} tidak boleh kosong`);
    }
  }
});

test('semua sebab foto ditolak punya pesan', () => {
  for (const sebab of Object.values(SEBAB_FOTO)) {
    const pesan = PESAN_FOTO_DITOLAK[sebab];
    assert.equal(typeof pesan, 'string', `pesan ${sebab} harus teks`);
    assert.ok(pesan.trim().length > 0, `pesan ${sebab} tidak boleh kosong`);
  }
});

test('tidak ada teks yang memakai kata aman', () => {
  const semuaTeks = [
    ...Object.values(TEKS_KATEGORI).flatMap((teks) => [
      teks.nama,
      teks.simbol,
      teks.kalimat,
    ]),
    ...Object.values(PESAN_FOTO_DITOLAK),
  ];
  for (const teks of semuaTeks) {
    assert.doesNotMatch(teks, /aman/i);
  }
});
