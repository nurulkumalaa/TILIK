import test from 'node:test';
import assert from 'node:assert/strict';
import { readFileSync } from 'node:fs';
import { fileURLToPath } from 'node:url';
import path from 'node:path';
import {
  analisisWarna,
  bacaZona,
  hitungMagenta,
  kategoriDariSkor,
  koreksiCahaya,
  SEBAB_FOTO,
  warnaMedian,
} from '../src/lib/warna.js';

const folder = path.dirname(fileURLToPath(import.meta.url));
const kalibrasi = JSON.parse(
  readFileSync(path.join(folder, '../src/data/kalibrasi.json'), 'utf8'),
);
const barisJurnal = readFileSync(
  path.join(folder, '../../data/boraks-wulandari-2022.csv'),
  'utf8',
).trim().split(/\r?\n/);

function keLinear(nilai) {
  const x = Math.max(0, Math.min(255, nilai)) / 255;
  return x <= 0.04045 ? x / 12.92 : ((x + 0.055) / 1.055) ** 2.4;
}

function keSrgb(linear) {
  const x = Math.max(0, Math.min(1, linear));
  return (x <= 0.0031308 ? x * 12.92 : 1.055 * x ** (1 / 2.4) - 0.055) * 255;
}

function terangi(rgb, pengali) {
  return rgb.map((kanal, i) => Math.round(keSrgb(keLinear(kanal) * pengali[i])));
}

function titikBoraks(kadar) {
  const titik = kalibrasi.zona.boraks.titik.find((item) => item.kadar === kadar);
  assert.ok(titik, `titik boraks ${kadar} ppm tidak ditemukan`);
  return titik;
}

function titikFormalin(kadar) {
  const titik = kalibrasi.zona.formalin.titik.find((item) => item.kadar === kadar);
  assert.ok(titik, `titik formalin ${kadar}% tidak ditemukan`);
  return titik;
}

function buatKotak({
  pengali = [1, 1, 1],
  boraks = titikBoraks(0).rgb,
  formalin = titikFormalin(0).rgb,
  kertas = [245, 245, 245],
} = {}) {
  const isi = (rgb) => {
    const warna = terangi(rgb, pengali);
    return Array.from({ length: 9 }, () => [...warna]);
  };
  return {
    boraks: isi(boraks),
    formalin: isi(formalin),
    petak: [boraks, boraks, kertas, kertas, kertas, formalin, formalin].map(isi),
  };
}

test('regresi kolom a jurnal boraks 200-700 ppm', () => {
  const data = barisJurnal.slice(1)
    .map((baris) => baris.split(',').map(Number))
    .filter((kolom) => kolom[0] >= 200 && kolom[0] <= 700)
    .map((kolom) => ({ kadar: kolom[0], a: kolom[3] }));
  const jumlah = data.length;
  const jumlahX = data.reduce((total, baris) => total + baris.kadar, 0);
  const jumlahY = data.reduce((total, baris) => total + baris.a, 0);
  const jumlahXY = data.reduce((total, baris) => total + baris.kadar * baris.a, 0);
  const jumlahXX = data.reduce((total, baris) => total + baris.kadar ** 2, 0);
  const kemiringan = (jumlah * jumlahXY - jumlahX * jumlahY)
    / (jumlah * jumlahXX - jumlahX ** 2);
  const intersep = (jumlahY - kemiringan * jumlahX) / jumlah;

  assert.ok(Math.abs(kemiringan - 0.0186) <= 0.05, `kemiringan ${kemiringan}`);
  assert.ok(Math.abs(intersep - 13.5) <= 0.05, `intersep ${intersep}`);
});

test('warna median memilih nilai tengah tiap kanal', () => {
  const piksel = [
    [250, 0, 10],
    [10, 200, 30],
    [20, 100, 20],
    [255, 255, 255],
    [200, 150, 50],
  ];
  assert.deepEqual(warnaMedian(piksel), [200, 150, 30]);
});

test('piksel NaN dan undefined di tiap kotak melempar Error', () => {
  for (const nama of ['boraks', 'formalin', 'petak']) {
    for (const rusak of [NaN, undefined]) {
      for (const kanal of [0, 1, 2]) {
        const kotak = buatKotak();
        const piksel = [100, 100, 100];
        piksel[kanal] = rusak;
        const isi = Array.from({ length: 9 }, () => [...piksel]);
        kotak[nama] = nama === 'petak' ? [isi] : isi;
        assert.throws(
          () => analisisWarna(kotak, kalibrasi),
          Error,
          `${nama} kanal ${kanal} bernilai ${rusak}`,
        );
      }
    }
  }
});

test('koreksi cahaya memetakan kertas putih ke 245 dan menetralkan warna abu', () => {
  assert.deepEqual(koreksiCahaya([180, 195, 216], [180, 195, 216]), [245, 245, 245]);

  const pengali = [0.5, 0.6, 0.75];
  const putih = terangi([245, 245, 245], pengali);
  const abu = terangi([128, 128, 128], pengali);
  const hasil = koreksiCahaya(abu, putih);
  assert.ok(Math.max(...hasil) - Math.min(...hasil) <= 1, `Abu tidak netral: ${hasil}`);
});

test('kategori boraks 0 dan 1000 ppm sama di tiga pengali cahaya linear', () => {
  const daftarPengali = [
    [0.8, 0.8, 0.8],
    [0.85, 0.62, 0.36],
    [0.5, 0.6, 0.75],
  ];

  for (const kadar of [0, 1000]) {
    const kategori = daftarPengali.map((pengali) => {
      const kotak = buatKotak({ pengali, boraks: titikBoraks(kadar).rgb });
      const hasil = analisisWarna(kotak, kalibrasi);
      assert.equal(hasil.lolos, true, `foto ${kadar} ppm ditolak: ${hasil.sebab}`);
      return hasil.zona.boraks.kategori;
    });
    assert.equal(new Set(kategori).size, 1, `kategori ${kadar} ppm berubah: ${kategori}`);
    assert.equal(kategori[0], kadar === 0 ? 'tidakTerindikasi' : 'terindikasi');
  }
});

test('boraks 0 ppm di bawah lampu kuning: tanpa koreksi meragukan, dengan koreksi tidakTerindikasi', () => {
  const pengali = [0.85, 0.62, 0.36];
  const mentah = terangi(titikBoraks(0).rgb, pengali);
  const putih = terangi([245, 245, 245], pengali);
  const tanpaKoreksi = bacaZona(mentah, kalibrasi.zona.boraks);
  assert.equal(tanpaKoreksi.kategori, 'meragukan');

  const terkoreksi = koreksiCahaya(mentah, putih);
  const denganKoreksi = bacaZona(terkoreksi, kalibrasi.zona.boraks);
  assert.equal(denganKoreksi.kategori, 'tidakTerindikasi');

  const hasil = analisisWarna(
    buatKotak({ pengali, boraks: titikBoraks(0).rgb }),
    kalibrasi,
  );
  assert.equal(hasil.lolos, true);
  assert.equal(hasil.zona.boraks.kategori, 'tidakTerindikasi');
});

test('foto gelap ditolak', () => {
  const hasil = analisisWarna(buatKotak({ pengali: [0.1, 0.1, 0.1] }), kalibrasi);
  assert.equal(hasil.lolos, false);
  assert.equal(hasil.sebab, SEBAB_FOTO.GELAP);
  assert.equal(hasil.zona, null);
});

test('foto silau ditolak', () => {
  const hasil = analisisWarna(buatKotak({ kertas: [255, 255, 255] }), kalibrasi);
  assert.equal(hasil.lolos, false);
  assert.equal(hasil.sebab, SEBAB_FOTO.SILAU);
});

test('foto berlampu biru ditolak', () => {
  const hasil = analisisWarna(buatKotak({ pengali: [0.15, 0.3, 0.9] }), kalibrasi);
  assert.equal(hasil.lolos, false);
  assert.equal(hasil.sebab, SEBAB_FOTO.LAMPU_BERWARNA);
});

test('zona berwarna biru menjadi tidakDikenali', () => {
  const biru = [40, 80, 200];
  const hasil = analisisWarna(buatKotak({ boraks: biru, formalin: biru }), kalibrasi);
  assert.equal(hasil.lolos, true);
  assert.equal(hasil.zona.boraks.kategori, 'tidakDikenali');
  assert.equal(hasil.zona.formalin.kategori, 'tidakDikenali');
  assert.equal(hasil.zona.formalin.jarak, null);
});

test('kertas putih ditemukan di antara zona pada berbagai cahaya', () => {
  for (const pengali of [[1, 1, 1], [0.85, 0.6, 0.3], [0.5, 0.6, 0.75], [0.45, 0.45, 0.45]]) {
    const hasil = analisisWarna(buatKotak({ pengali }), kalibrasi);
    assert.equal(hasil.lolos, true, `${pengali} ditolak: ${hasil.sebab}`);
    assert.deepEqual(hasil.warna.putih, terangi([245, 245, 245], pengali));
  }
});

test('strip tanpa kertas putih di antara kedua zona ditolak', () => {
  const kotak = buatKotak();
  kotak.petak = kotak.petak.filter((_, i) => i < 2 || i > 4);
  const hasil = analisisWarna(kotak, kalibrasi);
  assert.equal(hasil.lolos, false);
  assert.equal(hasil.sebab, SEBAB_FOTO.PUTIH_TIDAK_ADA);
});

test('kotak zona yang meleset ke kertas putih ditolak', () => {
  for (const nama of ['boraks', 'formalin']) {
    const hasil = analisisWarna(buatKotak({ [nama]: [243, 243, 242] }), kalibrasi);
    assert.equal(hasil.lolos, false, nama);
    assert.equal(hasil.sebab, SEBAB_FOTO.PUTIH_TIDAK_ADA);
  }
});

test('bayangan yang memotong kertas putih ditolak', () => {
  const kotak = buatKotak();
  kotak.petak[4] = Array.from({ length: 9 }, () => [150, 150, 150]);
  const hasil = analisisWarna(kotak, kalibrasi);
  assert.equal(hasil.lolos, false);
  assert.equal(hasil.sebab, SEBAB_FOTO.TIDAK_RATA);
});

test('zona berbayang atau kotak tidak pas ditolak', () => {
  const kotak = buatKotak();
  kotak.boraks = [
    ...Array.from({ length: 4 }, () => [50, 50, 50]),
    ...Array.from({ length: 5 }, () => [220, 220, 220]),
  ];
  const hasil = analisisWarna(kotak, kalibrasi);
  assert.equal(hasil.lolos, false);
  assert.equal(hasil.sebab, SEBAB_FOTO.TIDAK_RATA);
});

test('formalin memakai magenta, nuansa merah muda, dan jarak selalu null', () => {
  const aturan = kalibrasi.zona.formalin;
  assert.equal(hitungMagenta([200, 100, 150]), 50);

  const nol = bacaZona(titikFormalin(0).rgb, aturan);
  assert.equal(nol.kategori, 'tidakTerindikasi');
  assert.equal(nol.jarak, null);

  const tengah = bacaZona(titikFormalin(7).rgb, aturan);
  assert.equal(tengah.kategori, 'meragukan');
  assert.equal(tengah.jarak, null);

  const atas = bacaZona(titikFormalin(17).rgb, aturan);
  assert.equal(atas.kategori, 'terindikasi');
  assert.equal(atas.jarak, null);

  const bukanMerahMuda = [
    [80, 120, 220],
    [100, 200, 100],
  ];
  for (const warna of bukanMerahMuda) {
    const hasil = bacaZona(warna, aturan);
    assert.equal(hasil.kategori, 'tidakDikenali');
    assert.equal(hasil.jarak, null);
  }
});

test('zona formalin netral putih, abu, dan hitam menjadi tidakDikenali', () => {
  const aturan = kalibrasi.zona.formalin;
  const daftarWarna = [
    [245, 245, 245],
    [60, 60, 60],
    [0, 0, 0],
  ];
  for (const warna of daftarWarna) {
    const hasil = bacaZona(warna, aturan);
    assert.equal(hasil.kategori, 'tidakDikenali', `Warna ${warna} lolos`);
    assert.equal(hasil.jarak, null);
  }
});

test('formalin kadar 0 dari kalibrasi.json tetap tidakTerindikasi', () => {
  const hasil = bacaZona(titikFormalin(0).rgb, kalibrasi.zona.formalin);
  assert.equal(hasil.kategori, 'tidakTerindikasi');
  assert.equal(hasil.jarak, null);
});

test('batas bawah dan atas skor menentukan kategori', () => {
  const batas = { bawah: 15, atas: 34 };
  assert.equal(kategoriDariSkor(14.99, batas), 'tidakTerindikasi');
  assert.equal(kategoriDariSkor(15, batas), 'meragukan');
  assert.equal(kategoriDariSkor(33.99, batas), 'meragukan');
  assert.equal(kategoriDariSkor(34, batas), 'terindikasi');
});

test('kategoriDariSkor mengembalikan tidakDikenali untuk angka tidak sah', () => {
  const batas = { bawah: 15, atas: 34 };
  assert.equal(kategoriDariSkor(NaN, batas), 'tidakDikenali');
  assert.equal(kategoriDariSkor(undefined, batas), 'tidakDikenali');
  assert.equal(kategoriDariSkor(10, { bawah: NaN, atas: 34 }), 'tidakDikenali');
  assert.equal(kategoriDariSkor(10, { bawah: 15, atas: undefined }), 'tidakDikenali');
  assert.equal(kategoriDariSkor(10, null), 'tidakDikenali');
});
