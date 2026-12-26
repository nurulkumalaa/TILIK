import test from 'node:test';
import assert from 'node:assert/strict';
import {
  NAMA_KOTAK,
  batasiKotak,
  hitungPotonganKamera,
  posisiAwalKotak,
  titikPetak,
} from '../src/lib/gambar.js';

function dekat(nilai, harapan, pesan = '') {
  assert.ok(
    Math.abs(nilai - harapan) < 1e-6,
    `${pesan} dapat ${nilai}, seharusnya ${harapan}`,
  );
}

function periksaKotak(hasil, harapan) {
  for (const nama of NAMA_KOTAK) {
    dekat(hasil.kotak[nama].x, harapan[nama].x, `${nama}.x`);
    dekat(hasil.kotak[nama].y, harapan[nama].y, `${nama}.y`);
  }
}

test('posisi awal kotak di foto 1200 x 900', () => {
  const hasil = posisiAwalKotak(1200, 900);
  dekat(hasil.strip.kiri, 72, 'strip.kiri');
  dekat(hasil.strip.atas, 261.428571429, 'strip.atas');
  dekat(hasil.strip.lebar, 1056, 'strip.lebar');
  dekat(hasil.strip.tinggi, 377.142857143, 'strip.tinggi');
  dekat(hasil.sisiKotak, 105.6, 'sisiKotak');
  periksaKotak(hasil, {
    boraks: { x: 325.44, y: 450 },
    formalin: { x: 874.56, y: 450 },
  });
});

test('posisi awal kotak di foto tegak 900 x 1200', () => {
  const hasil = posisiAwalKotak(900, 1200);
  dekat(hasil.strip.kiri, 54, 'strip.kiri');
  dekat(hasil.strip.atas, 458.571428571, 'strip.atas');
  dekat(hasil.strip.lebar, 792, 'strip.lebar');
  dekat(hasil.strip.tinggi, 282.857142857, 'strip.tinggi');
  dekat(hasil.sisiKotak, 79.2, 'sisiKotak');
  periksaKotak(hasil, {
    boraks: { x: 244.08, y: 600 },
    formalin: { x: 655.92, y: 600 },
  });
});

test('posisi awal kotak di foto 16:9', () => {
  const hasil = posisiAwalKotak(1600, 900);
  dekat(hasil.strip.kiri, 96, 'strip.kiri');
  dekat(hasil.strip.atas, 198.571428571, 'strip.atas');
  dekat(hasil.strip.lebar, 1408, 'strip.lebar');
  dekat(hasil.strip.tinggi, 502.857142857, 'strip.tinggi');
  dekat(hasil.sisiKotak, 140.8, 'sisiKotak');
  periksaKotak(hasil, {
    boraks: { x: 433.92, y: 450 },
    formalin: { x: 1166.08, y: 450 },
  });
});

test('kotak tidak keluar dari foto pada berbagai ukuran', () => {
  const ukuran = [
    [1200, 900],
    [900, 1200],
    [1600, 900],
    [360, 640],
    [3000, 1000],
    [1000, 3000],
  ];

  for (const [lebar, tinggi] of ukuran) {
    const { kotak, sisiKotak } = posisiAwalKotak(lebar, tinggi);
    const setengah = sisiKotak / 2;
    for (const nama of NAMA_KOTAK) {
      const { x, y } = kotak[nama];
      const label = `${nama} di ${lebar}x${tinggi}`;
      assert.ok(x >= setengah && x <= lebar - setengah, `${label} sumbu x`);
      assert.ok(y >= setengah && y <= tinggi - setengah, `${label} sumbu y`);
    }
  }
});

test('potongan 3:2 di tengah video 1920 x 1080', () => {
  const hasil = hitungPotonganKamera(1920, 1080);
  dekat(hasil.kiri, 150, 'kiri');
  dekat(hasil.atas, 0, 'atas');
  dekat(hasil.lebar, 1620, 'lebar');
  dekat(hasil.tinggi, 1080, 'tinggi');
});

test('potongan 3:2 di tengah video 1080 x 1920', () => {
  const hasil = hitungPotonganKamera(1080, 1920);
  dekat(hasil.kiri, 0, 'kiri');
  dekat(hasil.atas, 600, 'atas');
  dekat(hasil.lebar, 1080, 'lebar');
  dekat(hasil.tinggi, 720, 'tinggi');
});

test('potongan 3:2 di tengah video 640 x 480', () => {
  const hasil = hitungPotonganKamera(640, 480);
  dekat(hasil.kiri, 0, 'kiri');
  dekat(hasil.atas, 80 / 3, 'atas');
  dekat(hasil.lebar, 640, 'lebar');
  dekat(hasil.tinggi, 1280 / 3, 'tinggi');
});

test('batasiKotak menjaga kotak tetap di dalam foto', () => {
  const sisiKotak = 100;
  const diKiriAtas = batasiKotak({ x: -50, y: -20 }, sisiKotak, 1200, 900);
  dekat(diKiriAtas.x, 50, 'x kiri');
  dekat(diKiriAtas.y, 50, 'y atas');

  const diKananBawah = batasiKotak({ x: 5000, y: 4000 }, sisiKotak, 1200, 900);
  dekat(diKananBawah.x, 1150, 'x kanan');
  dekat(diKananBawah.y, 850, 'y bawah');

  const diTengah = batasiKotak({ x: 300, y: 400 }, sisiKotak, 1200, 900);
  dekat(diTengah.x, 300);
  dekat(diTengah.y, 400);
});

test('petak pencari kertas putih berjajar dari zona Boraks ke zona Formalin', () => {
  const titik = titikPetak({ boraks: { x: 100, y: 200 }, formalin: { x: 400, y: 260 } });
  assert.deepEqual(titik[0], { x: 100, y: 200 });
  assert.deepEqual(titik.at(-1), { x: 400, y: 260 });
  dekat(titik[(titik.length - 1) / 2].x, 250);
  dekat(titik[(titik.length - 1) / 2].y, 230);
});
