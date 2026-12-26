import { deflateSync } from 'node:zlib';
import { mkdirSync, readFileSync, writeFileSync } from 'node:fs';
import path from 'node:path';
import { fileURLToPath } from 'node:url';
import { POSISI_KOTAK } from '../src/config.js';

const KALIBRASI = JSON.parse(
  readFileSync(new URL('../src/data/kalibrasi.json', import.meta.url), 'utf8'),
);

export const UKURAN_FOTO = { lebar: 1200, tinggi: 900 };

const LEBAR_KARTU = Math.round(UKURAN_FOTO.lebar * 0.88);
const TINGGI_KARTU = Math.round((LEBAR_KARTU * 2) / 3);
const KIRI_KARTU = Math.round((UKURAN_FOTO.lebar - LEBAR_KARTU) / 2);
const ATAS_KARTU = Math.round((UKURAN_FOTO.tinggi - TINGGI_KARTU) / 2);
const SISI_KOTAK = (26 / 150) * LEBAR_KARTU;
const BIBIT_BINTIK = 0x9e3779b9;
const BATAS_BINTIK = 3;

export const DAFTAR_FOTO = [
  {
    nama: 'kadar-0.png',
    kadarBoraks: 0,
    kadarFormalin: 0,
    pengali: [1, 1, 1],
  },
  {
    nama: 'boraks-1000-lampu-kuning.png',
    kadarBoraks: 1000,
    kadarFormalin: 0,
    pengali: [0.85, 0.6, 0.3],
  },
  {
    nama: 'foto-gelap.png',
    kadarBoraks: 0,
    kadarFormalin: 0,
    pengali: [0.1, 0.1, 0.1],
  },
];

function keLinear(nilai) {
  const x = Math.min(255, Math.max(0, nilai)) / 255;
  return x <= 0.04045 ? x / 12.92 : ((x + 0.055) / 1.055) ** 2.4;
}

function keSrgb(linear) {
  const x = Math.min(1, Math.max(0, linear));
  const nilai = x <= 0.0031308 ? x * 12.92 : 1.055 * x ** (1 / 2.4) - 0.055;
  return Math.round(nilai * 255);
}

function buatDeretAcak(bibit) {
  let nilai = bibit >>> 0;
  return () => {
    nilai = (Math.imul(nilai, 1664525) + 1013904223) >>> 0;
    return nilai;
  };
}

function rgbDariTitik(titik, kadar, namaZona) {
  const data = titik.find((t) => t.kadar === kadar);
  if (!data) throw new Error(`Kadar ${kadar} tidak ada di kalibrasi ${namaZona}.`);
  return data.rgb;
}

export function koordinatTengahKotak() {
  const hasil = {};
  for (const [nama, posisi] of Object.entries(POSISI_KOTAK)) {
    hasil[nama] = {
      x: Math.round(KIRI_KARTU + posisi.x * LEBAR_KARTU),
      y: Math.round(ATAS_KARTU + posisi.y * TINGGI_KARTU),
    };
  }
  return hasil;
}

/**
 * Membuat piksel RGB satu foto contoh tanpa menulis file.
 * @param {{ kadarBoraks: number, kadarFormalin: number, pengali: number[] }} opsi
 * @returns {{ lebar: number, tinggi: number, piksel: Uint8Array }}
 */
export function buatPikselFoto({ kadarBoraks, kadarFormalin, pengali }) {
  const { lebar, tinggi } = UKURAN_FOTO;
  const dasar = new Uint8Array(lebar * tinggi * 3);

  for (let i = 0; i < dasar.length; i += 3) {
    dasar[i] = 48;
    dasar[i + 1] = 48;
    dasar[i + 2] = 48;
  }

  function isiKotak(xAwal, yAwal, lebarKotak, tinggiKotak, rgb) {
    const xAkhir = Math.min(lebar, Math.round(xAwal + lebarKotak));
    const yAkhir = Math.min(tinggi, Math.round(yAwal + tinggiKotak));
    for (let y = Math.max(0, Math.round(yAwal)); y < yAkhir; y += 1) {
      for (let x = Math.max(0, Math.round(xAwal)); x < xAkhir; x += 1) {
        const i = (y * lebar + x) * 3;
        dasar[i] = rgb[0];
        dasar[i + 1] = rgb[1];
        dasar[i + 2] = rgb[2];
      }
    }
  }

  isiKotak(KIRI_KARTU, ATAS_KARTU, LEBAR_KARTU, TINGGI_KARTU, [245, 245, 245]);

  const tengah = koordinatTengahKotak();
  const rgbBoraks = rgbDariTitik(KALIBRASI.zona.boraks.titik, kadarBoraks, 'boraks');
  const rgbFormalin = rgbDariTitik(KALIBRASI.zona.formalin.titik, kadarFormalin, 'formalin');
  const isi = {
    putih: [245, 245, 245],
    abu: [128, 128, 128],
    boraks: rgbBoraks,
    formalin: rgbFormalin,
  };

  for (const [nama, titik] of Object.entries(tengah)) {
    isiKotak(
      titik.x - SISI_KOTAK / 2,
      titik.y - SISI_KOTAK / 2,
      SISI_KOTAK,
      SISI_KOTAK,
      isi[nama],
    );
  }

  const acak = buatDeretAcak(BIBIT_BINTIK);
  const piksel = new Uint8Array(dasar.length);
  for (let i = 0; i < dasar.length; i += 3) {
    for (let kanal = 0; kanal < 3; kanal += 1) {
      const linear = keLinear(dasar[i + kanal]) * pengali[kanal];
      const dasarSrgb = keSrgb(linear);
      const bintik = (acak() % (BATAS_BINTIK * 2 + 1)) - BATAS_BINTIK;
      piksel[i + kanal] = Math.min(255, Math.max(0, dasarSrgb + bintik));
    }
  }

  return { lebar, tinggi, piksel };
}

const TABEL_CRC = (() => {
  const tabel = new Uint32Array(256);
  for (let n = 0; n < 256; n += 1) {
    let c = n;
    for (let k = 0; k < 8; k += 1) {
      c = c & 1 ? 0xedb88320 ^ (c >>> 1) : c >>> 1;
    }
    tabel[n] = c >>> 0;
  }
  return tabel;
})();

function crc32(buffer) {
  let c = 0xffffffff;
  for (let i = 0; i < buffer.length; i += 1) {
    c = TABEL_CRC[(c ^ buffer[i]) & 0xff] ^ (c >>> 8);
  }
  return (c ^ 0xffffffff) >>> 0;
}

function potonganPng(tipe, data) {
  const tipeBuffer = Buffer.from(tipe, 'ascii');
  const isi = Buffer.concat([tipeBuffer, data]);
  const panjang = Buffer.alloc(4);
  panjang.writeUInt32BE(data.length, 0);
  const crc = Buffer.alloc(4);
  crc.writeUInt32BE(crc32(isi), 0);
  return Buffer.concat([panjang, isi, crc]);
}

function encodePng({ lebar, tinggi, piksel }) {
  const ihdr = Buffer.alloc(13);
  ihdr.writeUInt32BE(lebar, 0);
  ihdr.writeUInt32BE(tinggi, 4);
  ihdr[8] = 8;
  ihdr[9] = 2;
  ihdr[10] = 0;
  ihdr[11] = 0;
  ihdr[12] = 0;

  const baris = lebar * 3;
  const mentah = Buffer.alloc((baris + 1) * tinggi);
  for (let y = 0; y < tinggi; y += 1) {
    const posisi = y * (baris + 1);
    mentah[posisi] = 0;
    Buffer.from(piksel.buffer, piksel.byteOffset + y * baris, baris).copy(mentah, posisi + 1);
  }

  const tanda = Buffer.from([137, 80, 78, 71, 13, 10, 26, 10]);
  return Buffer.concat([
    tanda,
    potonganPng('IHDR', ihdr),
    potonganPng('IDAT', deflateSync(mentah, { level: 9 })),
    potonganPng('IEND', Buffer.alloc(0)),
  ]);
}

function jalankan() {
  const folder = fileURLToPath(new URL('./contoh/', import.meta.url));
  mkdirSync(folder, { recursive: true });
  for (const foto of DAFTAR_FOTO) {
    const gambar = buatPikselFoto(foto);
    writeFileSync(path.join(folder, foto.nama), encodePng(gambar));
  }
  console.log(`Membuat ${DAFTAR_FOTO.length} foto contoh di ${folder}`);
}

const fileSkrip = fileURLToPath(import.meta.url);
const dijalankanLangsung = Boolean(process.argv[1])
  && path.resolve(process.argv[1]).toLowerCase() === path.resolve(fileSkrip).toLowerCase();

if (dijalankanLangsung) jalankan();
