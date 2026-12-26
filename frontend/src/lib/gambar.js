import { BATAS_UKURAN_FOTO_BYTE, POSISI_KOTAK } from '../config.js';

export const SISI_MAKS_FOTO = 1600;
export const NAMA_KOTAK = ['putih', 'abu', 'boraks', 'formalin'];

const RASIO_KARTU = 1.5;
const PORSI_KARTU = 0.88;
const PORSI_SISI_KOTAK = 0.1;
const JENIS_FOTO = new Set(['image/jpeg', 'image/jpg', 'image/png']);
const EKSTENSI_FOTO = /\.(jpe?g|png)$/i;

export const PESAN_FOTO = {
  JENIS: 'Foto tidak bisa dibuka. Pakai foto JPG atau PNG.',
  UKURAN: `Foto terlalu besar. Batasnya ${Math.round(BATAS_UKURAN_FOTO_BYTE / (1024 * 1024))} MB.`,
  RUSAK: 'Foto tidak bisa dibuka. Pakai foto JPG atau PNG.',
};

/**
 * Kartu acuan 3:2 di tengah foto beserta ukuran sisi kotak.
 * @param {number} lebarFoto
 * @param {number} tinggiFoto
 */
export function hitungGeometri(lebarFoto, tinggiFoto) {
  const lebarKartu = Math.min(PORSI_KARTU * lebarFoto, PORSI_KARTU * tinggiFoto * RASIO_KARTU);
  const tinggiKartu = lebarKartu / RASIO_KARTU;
  const kiri = (lebarFoto - lebarKartu) / 2;
  const atas = (tinggiFoto - tinggiKartu) / 2;
  return {
    kiri,
    atas,
    lebarKartu,
    tinggiKartu,
    sisiKotak: lebarKartu * PORSI_SISI_KOTAK,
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
      x: geometri.kiri + titik.x * geometri.lebarKartu,
      y: geometri.atas + titik.y * geometri.tinggiKartu,
    };
  }
  return {
    kartu: {
      kiri: geometri.kiri,
      atas: geometri.atas,
      lebar: geometri.lebarKartu,
      tinggi: geometri.tinggiKartu,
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
  if (lebar / tinggi > RASIO_KARTU) {
    const lebarPotongan = tinggi * RASIO_KARTU;
    return {
      kiri: (lebar - lebarPotongan) / 2,
      atas: 0,
      lebar: lebarPotongan,
      tinggi,
    };
  }
  const tinggiPotongan = lebar / RASIO_KARTU;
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
 * Mengambil semua piksel [R, G, B] di dalam tiap kotak untuk analisisWarna.
 * @param {HTMLCanvasElement} kanvas
 * @param {Record<string, {x: number, y: number}>} kotak
 * @param {number} sisiKotak
 * @returns {Record<string, Array<[number, number, number]>>}
 */
export function ambilPikselKotak(kanvas, kotak, sisiKotak) {
  const konteks = kanvas.getContext('2d');
  const hasil = {};
  const sisi = Math.max(1, Math.round(sisiKotak));

  for (const nama of NAMA_KOTAK) {
    const titik = kotak[nama];
    const kiri = Math.max(0, Math.min(kanvas.width - 1, Math.round(titik.x - sisi / 2)));
    const atas = Math.max(0, Math.min(kanvas.height - 1, Math.round(titik.y - sisi / 2)));
    const lebar = Math.max(1, Math.min(sisi, kanvas.width - kiri));
    const tinggi = Math.max(1, Math.min(sisi, kanvas.height - atas));
    const data = konteks.getImageData(kiri, atas, lebar, tinggi).data;
    const piksel = [];
    for (let i = 0; i < data.length; i += 4) {
      piksel.push([data[i], data[i + 1], data[i + 2]]);
    }
    hasil[nama] = piksel;
  }

  return hasil;
}
