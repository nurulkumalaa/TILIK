import { BATAS_UKURAN_FOTO_BYTE, POSISI_KOTAK, RASIO_STRIP } from '../config.js';

export const SISI_MAKS_FOTO = 1600;
export const NAMA_KOTAK = ['boraks', 'formalin'];

const RASIO_FOTO_KAMERA = 1.5;
const PORSI_STRIP = 0.88;
const PORSI_SISI_KOTAK = 0.1;
const JUMLAH_PETAK = 31;
const PORSI_SISI_PETAK = 0.4;
const JENIS_FOTO = new Set(['image/jpeg', 'image/jpg', 'image/png']);
const EKSTENSI_FOTO = /\.(jpe?g|png)$/i;

export const PESAN_FOTO = {
  JENIS: 'Foto tidak bisa dibuka. Pakai foto JPG atau PNG.',
  UKURAN: `Foto terlalu besar. Batasnya ${Math.round(BATAS_UKURAN_FOTO_BYTE / (1024 * 1024))} MB.`,
  RUSAK: 'Foto tidak bisa dibuka. Pakai foto JPG atau PNG.',
};

/**
 * Perkiraan letak strip di tengah foto beserta ukuran sisi kotak.
 * @param {number} lebarFoto
 * @param {number} tinggiFoto
 */
export function hitungGeometri(lebarFoto, tinggiFoto) {
  const lebarStrip = Math.min(PORSI_STRIP * lebarFoto, PORSI_STRIP * tinggiFoto * RASIO_STRIP);
  const tinggiStrip = lebarStrip / RASIO_STRIP;
  const kiri = (lebarFoto - lebarStrip) / 2;
  const atas = (tinggiFoto - tinggiStrip) / 2;
  return {
    kiri,
    atas,
    lebarStrip,
    tinggiStrip,
    sisiKotak: lebarStrip * PORSI_SISI_KOTAK,
  };
}

/**
 * Titik tengah tiap kotak pada posisi awal, dalam piksel foto.
 * @param {number} lebarFoto
 * @param {number} tinggiFoto
 */
export function posisiAwalKotak(lebarFoto, tinggiFoto) {
  const geometri = hitungGeometri(lebarFoto, tinggiFoto);
  const kotak = {};
  for (const nama of NAMA_KOTAK) {
    const titik = POSISI_KOTAK[nama];
    kotak[nama] = {
      x: geometri.kiri + titik.x * geometri.lebarStrip,
      y: geometri.atas + titik.y * geometri.tinggiStrip,
    };
  }
  return {
    strip: {
      kiri: geometri.kiri,
      atas: geometri.atas,
      lebar: geometri.lebarStrip,
      tinggi: geometri.tinggiStrip,
    },
    sisiKotak: geometri.sisiKotak,
    kotak,
  };
}

function jepit(nilai, setengah, batas) {
  if (setengah * 2 >= batas) return batas / 2;
  return Math.min(batas - setengah, Math.max(setengah, nilai));
}

/**
 * Menjaga titik tengah kotak tetap di dalam foto, termasuk seluruh sisi kotak.
 * @param {{x: number, y: number}} titik
 * @param {number} sisiKotak
 * @param {number} lebarFoto
 * @param {number} tinggiFoto
 */
export function batasiKotak(titik, sisiKotak, lebarFoto, tinggiFoto) {
  const setengah = sisiKotak / 2;
  return {
    x: jepit(titik.x, setengah, lebarFoto),
    y: jepit(titik.y, setengah, tinggiFoto),
  };
}

/**
 * @param {File} file
 * @returns {{sah: boolean, sebab: string|null, pesan: string}}
 */
export function periksaFileFoto(file) {
  if (!file) return { sah: false, sebab: 'jenis', pesan: PESAN_FOTO.JENIS };
  const jenis = (file.type || '').toLowerCase();
  const nama = file.name || '';
  const tanpaJenis = !jenis || jenis === 'application/octet-stream';
  const sahJenis = JENIS_FOTO.has(jenis) || (tanpaJenis && EKSTENSI_FOTO.test(nama));
  if (!sahJenis) return { sah: false, sebab: 'jenis', pesan: PESAN_FOTO.JENIS };
  if (file.size > BATAS_UKURAN_FOTO_BYTE) {
    return { sah: false, sebab: 'ukuran', pesan: PESAN_FOTO.UKURAN };
  }
  return { sah: true, sebab: null, pesan: '' };
}

/**
 * Ukuran kanvas setelah sisi terpanjang dibatasi 1600 px.
 * @param {number} lebar
 * @param {number} tinggi
 */
export function ukuranKanvas(lebar, tinggi) {
  const skala = Math.min(1, SISI_MAKS_FOTO / Math.max(lebar, tinggi));
  return {
    lebar: Math.max(1, Math.round(lebar * skala)),
    tinggi: Math.max(1, Math.round(tinggi * skala)),
  };
}

/**
 * Potongan 3:2 terbesar di tengah bingkai video.
 * @param {number} lebar
 * @param {number} tinggi
 */
export function hitungPotonganKamera(lebar, tinggi) {
  if (lebar / tinggi > RASIO_FOTO_KAMERA) {
    const lebarPotongan = tinggi * RASIO_FOTO_KAMERA;
    return {
      kiri: (lebar - lebarPotongan) / 2,
      atas: 0,
      lebar: lebarPotongan,
      tinggi,
    };
  }
  const tinggiPotongan = lebar / RASIO_FOTO_KAMERA;
  return {
    kiri: 0,
    atas: (tinggi - tinggiPotongan) / 2,
    lebar,
    tinggi: tinggiPotongan,
  };
}

function dekodeLewatImg(file) {
  return new Promise((resolve, reject) => {
    const url = URL.createObjectURL(file);
    const gambar = new Image();
    gambar.onload = () => {
      URL.revokeObjectURL(url);
      resolve(gambar);
    };
    gambar.onerror = () => {
      URL.revokeObjectURL(url);
      reject(new Error(PESAN_FOTO.RUSAK));
    };
    gambar.src = url;
  });
}

async function dekodeFoto(file) {
  if (typeof createImageBitmap === 'function') {
    try {
      return await createImageBitmap(file, { imageOrientation: 'from-image' });
    } catch {
      // Browser lama mungkin belum mengenal opsi orientasi; <img> tetap mengikuti EXIF.
    }
  }
  return dekodeLewatImg(file);
}

function kanvasKeBlob(kanvas) {
  return new Promise((resolve, reject) => {
    kanvas.toBlob((blob) => {
      if (blob) resolve(blob);
      else reject(new Error(PESAN_FOTO.RUSAK));
    }, 'image/jpeg', 0.9);
  });
}

async function sumberKeFoto(sumber, potongan) {
  const ukuran = ukuranKanvas(potongan.lebar, potongan.tinggi);
  const kanvas = document.createElement('canvas');
  kanvas.width = ukuran.lebar;
  kanvas.height = ukuran.tinggi;
  const konteks = kanvas.getContext('2d');
  if (!konteks) throw new Error(PESAN_FOTO.RUSAK);
  konteks.drawImage(
    sumber,
    potongan.kiri,
    potongan.atas,
    potongan.lebar,
    potongan.tinggi,
    0,
    0,
    ukuran.lebar,
    ukuran.tinggi,
  );
  const blob = await kanvasKeBlob(kanvas);
  return {
    url: URL.createObjectURL(blob),
    lebar: ukuran.lebar,
    tinggi: ukuran.tinggi,
    kanvas,
  };
}

/**
 * Memeriksa file, membaca foto sesuai arah EXIF, lalu menggambarnya ke kanvas
 * dengan sisi terpanjang maksimal 1600 px. Foto hanya hidup di memori.
 * @param {File} file
 * @returns {Promise<{url: string, lebar: number, tinggi: number, kanvas: HTMLCanvasElement}>}
 */
export async function bacaFoto(file) {
  const pemeriksaan = periksaFileFoto(file);
  if (!pemeriksaan.sah) throw new Error(pemeriksaan.pesan);

  let sumber;
  try {
    sumber = await dekodeFoto(file);
  } catch {
    throw new Error(PESAN_FOTO.RUSAK);
  }

  try {
    return await sumberKeFoto(sumber, {
      kiri: 0,
      atas: 0,
      lebar: sumber.width,
      tinggi: sumber.height,
    });
  } finally {
    if (typeof sumber.close === 'function') sumber.close();
  }
}

/**
 * Mengambil potongan 3:2 di tengah gambar video sebagai foto di memori.
 * @param {HTMLVideoElement} video
 * @returns {Promise<{url: string, lebar: number, tinggi: number, kanvas: HTMLCanvasElement}>}
 */
export async function fotoDariVideo(video) {
  if (!video || !video.videoWidth || !video.videoHeight) {
    throw new Error(PESAN_FOTO.RUSAK);
  }
  return sumberKeFoto(
    video,
    hitungPotonganKamera(video.videoWidth, video.videoHeight),
  );
}

/**
 * Titik tengah petak-petak kecil di garis lurus antara kedua zona. Di sinilah
 * kertas putih strip dicari.
 * @param {Record<string, {x: number, y: number}>} kotak
 * @returns {{x: number, y: number}[]}
 */
export function titikPetak({ boraks, formalin }) {
  return Array.from({ length: JUMLAH_PETAK }, (_, i) => {
    const t = i / (JUMLAH_PETAK - 1);
    return {
      x: boraks.x + (formalin.x - boraks.x) * t,
      y: boraks.y + (formalin.y - boraks.y) * t,
    };
  });
}

function ambilPiksel(kanvas, titik, ukuran) {
  const sisi = Math.max(1, Math.round(ukuran));
  const kiri = Math.max(0, Math.min(kanvas.width - 1, Math.round(titik.x - sisi / 2)));
  const atas = Math.max(0, Math.min(kanvas.height - 1, Math.round(titik.y - sisi / 2)));
  const lebar = Math.max(1, Math.min(sisi, kanvas.width - kiri));
  const tinggi = Math.max(1, Math.min(sisi, kanvas.height - atas));
  const { data } = kanvas.getContext('2d').getImageData(kiri, atas, lebar, tinggi);
  const piksel = [];
  for (let i = 0; i < data.length; i += 4) {
    piksel.push([data[i], data[i + 1], data[i + 2]]);
  }
  return piksel;
}

/**
 * Mengambil semua piksel [R, G, B] yang dibutuhkan analisisWarna.
 * @param {HTMLCanvasElement} kanvas
 * @param {Record<string, {x: number, y: number}>} kotak
 * @param {number} sisiKotak
 */
export function ambilPikselKotak(kanvas, kotak, sisiKotak) {
  return {
    boraks: ambilPiksel(kanvas, kotak.boraks, sisiKotak),
    formalin: ambilPiksel(kanvas, kotak.formalin, sisiKotak),
    petak: titikPetak(kotak).map((titik) =>
      ambilPiksel(kanvas, titik, sisiKotak * PORSI_SISI_PETAK),
    ),
  };
}
