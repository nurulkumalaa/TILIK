import test from 'node:test';
import assert from 'node:assert/strict';
import {
  NAMA_KOTAK,
  batasiKotak,
  hitungPotonganKamera,
  posisiAwalKotak,
} from '../src/lib/gambar.js';

function dekat(nilai, harapan, pesan = '') {
  assert.ok(
    Math.abs(nilai - harapan) < 1e-9,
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
  dekat(hasil.kartu.kiri, 72, 'kartu.kiri');
  dekat(hasil.kartu.atas, 98, 'kartu.atas');
  dekat(hasil.kartu.lebar, 1056, 'kartu.lebar');
  dekat(hasil.kartu.tinggi, 704, 'kartu.tinggi');
  dekat(hasil.sisiKotak, 105.6, 'sisiKotak');
  periksaKotak(hasil, {
    putih: { x: 283.2, y: 274 },
    abu: { x: 916.8, y: 274 },
    boraks: { x: 367.68, y: 590.8 },
    formalin: { x: 832.32, y: 590.8 },
  });
});

test('posisi awal kotak di foto tegak 900 x 1200', () => {
  const hasil = posisiAwalKotak(900, 1200);
  dekat(hasil.kartu.kiri, 54, 'kartu.kiri');
  dekat(hasil.kartu.atas, 336, 'kartu.atas');
  dekat(hasil.kartu.lebar, 792, 'kartu.lebar');
  dekat(hasil.kartu.tinggi, 528, 'kartu.tinggi');
  dekat(hasil.sisiKotak, 79.2, 'sisiKotak');
  periksaKotak(hasil, {
    putih: { x: 212.4, y: 468 },
    abu: { x: 687.6, y: 468 },
    boraks: { x: 275.76, y: 705.6 },
    formalin: { x: 624.24, y: 705.6 },
  });
});

test('posisi awal kotak di foto 16:9', () => {
  const hasil = posisiAwalKotak(1600, 900);
  dekat(hasil.kartu.kiri, 206, 'kartu.kiri');
  dekat(hasil.kartu.atas, 54, 'kartu.atas');
  dekat(hasil.kartu.lebar, 1188, 'kartu.lebar');
  dekat(hasil.kartu.tinggi, 792, 'kartu.tinggi');
  dekat(hasil.sisiKotak, 118.8, 'sisiKotak');
  periksaKotak(hasil, {
    putih: { x: 443.6, y: 252 },
    abu: { x: 1156.4, y: 252 },
    boraks: { x: 538.64, y: 608.4 },
    formalin: { x: 1061.36, y: 608.4 },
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
