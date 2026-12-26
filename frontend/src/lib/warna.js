/**
 * @typedef {[number, number, number]} RGB
 * @typedef {{ putih: RGB[], abu: RGB[], boraks: RGB[], formalin: RGB[] }} KotakPiksel
 */

const TARGET_PUTIH = 245;
const PUTIH_MIN = 110;
const PUTIH_SILAU = 253;
const RASIO_WARNA_MIN = 0.2;
const ABU_L_MIN = 38;
const ABU_L_MAKS = 70;
const ABU_KROMA_MAKS = 12;
const SIMPANGAN_MAKS = 20;
const TOLERANSI_MERAH_MUDA = 5;
const MAGENTA_MIN = 10;

const EPSILON_LAB = 216 / 24389;
const KAPPA_LAB = 24389 / 27;
const PUTIH_D65 = [0.95047, 1, 1.08883];
const MATRIKS_RGB_KE_XYZ = [
  [0.4124564, 0.3575761, 0.1804375],
  [0.2126729, 0.7151522, 0.072175],
  [0.0193339, 0.119192, 0.9503041],
];

export const SEBAB_FOTO = {
  GELAP: 'gelap',
  SILAU: 'silau',
  LAMPU_BERWARNA: 'lampuBerwarna',
  ABU_TIDAK_SESUAI: 'abuTidakSesuai',
  TIDAK_RATA: 'tidakRata',
};

function keLinear(nilai) {
  const x = Math.min(255, Math.max(0, nilai)) / 255;
  return x <= 0.04045 ? x / 12.92 : ((x + 0.055) / 1.055) ** 2.4;
}

function keSrgb(linear) {
  const x = Math.min(1, Math.max(0, linear));
  const nilai = x <= 0.0031308 ? x * 12.92 : 1.055 * x ** (1 / 2.4) - 0.055;
  return nilai * 255;
}

function nilaiMedian(daftar) {
  const urut = [...daftar].sort((a, b) => a - b);
  const tengah = Math.floor(urut.length / 2);
  if (urut.length % 2 === 1) return urut[tengah];
  return Math.round((urut[tengah - 1] + urut[tengah]) / 2);
}

function angkaSah(nilai) {
  return typeof nilai === 'number' && Number.isFinite(nilai);
}

/**
 * Median tiap kanal RGB dari piksel di dalam satu kotak.
 * @param {RGB[]} piksel
 * @returns {RGB}
 */
export function warnaMedian(piksel) {
  if (!piksel?.length) throw new Error('Kotak tidak berisi piksel.');
  for (const warna of piksel) {
    for (const kanal of [0, 1, 2]) {
      const nilai = warna?.[kanal];
      if (!angkaSah(nilai) || nilai < 0 || nilai > 255) {
        throw new Error('Nilai RGB piksel harus angka 0-255.');
      }
    }
  }
  return [0, 1, 2].map((kanal) => nilaiMedian(piksel.map((p) => p[kanal])));
}

/**
 * Mengubah sRGB ke CIELAB dengan acuan D65.
 * @param {RGB} rgb
 * @returns {[number, number, number]} [L*, a*, b*]
 */
export function rgbKeLab(rgb) {
  const [r, g, b] = rgb.map(keLinear);
  const xyz = MATRIKS_RGB_KE_XYZ.map((baris) => baris[0] * r + baris[1] * g + baris[2] * b);
  const [fx, fy, fz] = xyz.map((nilai, i) => {
    const t = nilai / PUTIH_D65[i];
    return t > EPSILON_LAB ? Math.cbrt(t) : (KAPPA_LAB * t + 16) / 116;
  });
  return [116 * fy - 16, 500 * (fx - fy), 200 * (fy - fz)];
}

/**
 * Menetralkan warna zona memakai kotak Putih sebagai acuan cahaya.
 * @param {RGB} rgb
 * @param {RGB} putih
 * @returns {RGB}
 */
export function koreksiCahaya(rgb, putih) {
  const target = keLinear(TARGET_PUTIH);
  return rgb.map((kanal, i) =>
    Math.round(keSrgb(keLinear(kanal) * (target / keLinear(putih[i])))),
  );
}

/**
 * Nilai magenta dipakai untuk interpolasi skor zona Formalin.
 * @param {RGB} rgb
 * @returns {number}
 */
export function hitungMagenta(rgb) {
  const [r, g, b] = rgb;
  const maks = Math.max(r, g, b);
  if (maks === 0) return 0;
  return ((maks - g) / maks) * 100;
}

/**
 * @param {number} skor
 * @param {{bawah: number, atas: number}} batas
 * @returns {'tidakTerindikasi'|'meragukan'|'terindikasi'|'tidakDikenali'}
 */
export function kategoriDariSkor(skor, batas) {
  if (!angkaSah(skor) || !angkaSah(batas?.bawah) || !angkaSah(batas?.atas)) {
    return 'tidakDikenali';
  }
  if (skor < batas.bawah) return 'tidakTerindikasi';
  if (skor < batas.atas) return 'meragukan';
  return 'terindikasi';
}

function jarakKeSegmen(titik, awal, akhir) {
  const vektor = [akhir[0] - awal[0], akhir[1] - awal[1], akhir[2] - awal[2]];
  const selisih = [titik[0] - awal[0], titik[1] - awal[1], titik[2] - awal[2]];
  const panjangKuadrat = vektor.reduce((jumlah, v) => jumlah + v * v, 0);
  const posisiMentah = panjangKuadrat === 0
    ? 0
    : (selisih[0] * vektor[0] + selisih[1] * vektor[1] + selisih[2] * vektor[2]) / panjangKuadrat;
  const posisi = Math.min(1, Math.max(0, posisiMentah));
  const terdekat = awal.map((nilai, i) => nilai + posisi * vektor[i]);
  const jarak = Math.hypot(
    titik[0] - terdekat[0],
    titik[1] - terdekat[1],
    titik[2] - terdekat[2],
  );
  return { jarak, posisi };
}

/**
 * Membaca zona Boraks dari garis CIELAB titik kalibrasi.
 * @param {RGB} rgb warna zona setelah koreksi cahaya
 * @param {object} aturan zona boraks dari kalibrasi
 * @returns {{kategori: string, skor: number, jarak: number|null}}
 */
export function bacaZonaLab(rgb, aturan) {
  const lab = rgbKeLab(rgb);
  let terdekat = null;
  for (let i = 0; i < aturan.titik.length - 1; i += 1) {
    const awal = aturan.titik[i];
    const akhir = aturan.titik[i + 1];
    const { jarak, posisi } = jarakKeSegmen(lab, awal.lab, akhir.lab);
    if (!terdekat || jarak < terdekat.jarak) {
      terdekat = { jarak, skor: awal.skor + posisi * (akhir.skor - awal.skor) };
    }
  }
  if (!terdekat) return { kategori: 'tidakDikenali', skor: 0, jarak: null };
  const kategori = terdekat.jarak > aturan.jarakMaks
    ? 'tidakDikenali'
    : kategoriDariSkor(terdekat.skor, aturan.batas);
  return {
    kategori,
    skor: Math.round(terdekat.skor),
    jarak: Math.round(terdekat.jarak),
  };
}

function bernuansaMerahMuda(rgb) {
  const [r, g, b] = rgb;
  return r >= b - TOLERANSI_MERAH_MUDA && b >= g - TOLERANSI_MERAH_MUDA;
}

function interpolasiMagenta(magenta, titik) {
  const urut = [...titik].sort((a, b) => a.magenta - b.magenta);
  if (magenta <= urut[0].magenta) return urut[0].skor;
  if (magenta >= urut[urut.length - 1].magenta) return urut[urut.length - 1].skor;
  for (let i = 0; i < urut.length - 1; i += 1) {
    const awal = urut[i];
    const akhir = urut[i + 1];
    if (magenta <= akhir.magenta) {
      const selisih = akhir.magenta - awal.magenta;
      const posisi = selisih === 0 ? 0 : (magenta - awal.magenta) / selisih;
      return awal.skor + posisi * (akhir.skor - awal.skor);
    }
  }
  return urut[urut.length - 1].skor;
}

/**
 * Membaca zona Formalin dari nilai magenta. Jaraknya selalu null karena tidak ada jarak ke garis.
 * @param {RGB} rgb warna zona setelah koreksi cahaya
 * @param {object} aturan zona formalin dari kalibrasi
 * @returns {{kategori: string, skor: number, jarak: null}}
 */
export function bacaZonaMagenta(rgb, aturan) {
  const magenta = hitungMagenta(rgb);
  const skor = interpolasiMagenta(magenta, aturan.titik);
  // Kontrol di jurnal 21,4%. Di bawah 10% berarti kertas polos atau kotak meleset.
  // TODO: ganti ambang ini dengan data lab.
  const dikenal = magenta >= MAGENTA_MIN && bernuansaMerahMuda(rgb);
  const kategori = dikenal ? kategoriDariSkor(skor, aturan.batas) : 'tidakDikenali';
  return { kategori, skor: Math.round(skor), jarak: null };
}

/**
 * Memilih pembacaan zona sesuai metode kalibrasi.
 * @param {RGB} rgb
 * @param {object} aturan
 * @returns {{kategori: string, skor: number, jarak: number|null}}
 */
export function bacaZona(rgb, aturan) {
  if (aturan.metode === 'lab') return bacaZonaLab(rgb, aturan);
  if (aturan.metode === 'magenta') return bacaZonaMagenta(rgb, aturan);
  return { kategori: 'tidakDikenali', skor: 0, jarak: null };
}

function terangPiksel(rgb) {
  return 0.299 * rgb[0] + 0.587 * rgb[1] + 0.114 * rgb[2];
}

function simpanganTerang(piksel) {
  const rerata = piksel.reduce((jumlah, p) => jumlah + terangPiksel(p), 0) / piksel.length;
  const varians = piksel.reduce((jumlah, p) => jumlah + (terangPiksel(p) - rerata) ** 2, 0)
    / piksel.length;
  return Math.sqrt(varians);
}

function tolak(sebab, warna) {
  return { lolos: false, sebab, warna };
}

/**
 * Menolak foto yang gelap, silau, berlampu berwarna, kotak Abu tidak netral, atau tidak rata.
 * @param {KotakPiksel} kotak
 * @returns {{lolos: boolean, sebab: string|null, warna: Record<string, RGB>}}
 */
export function periksaKelayakanFoto(kotak) {
  const warna = {
    putih: warnaMedian(kotak.putih),
    abu: warnaMedian(kotak.abu),
    boraks: warnaMedian(kotak.boraks),
    formalin: warnaMedian(kotak.formalin),
  };

  const putihMaks = Math.max(...warna.putih);
  if (putihMaks >= PUTIH_SILAU) return tolak(SEBAB_FOTO.SILAU, warna);
  if (putihMaks < PUTIH_MIN) return tolak(SEBAB_FOTO.GELAP, warna);

  const linearPutih = warna.putih.map(keLinear);
  const rasio = Math.min(...linearPutih) / Math.max(...linearPutih);
  if (rasio < RASIO_WARNA_MIN) return tolak(SEBAB_FOTO.LAMPU_BERWARNA, warna);

  const [L, a, b] = rgbKeLab(koreksiCahaya(warna.abu, warna.putih));
  if (L < ABU_L_MIN || L > ABU_L_MAKS || Math.hypot(a, b) > ABU_KROMA_MAKS) {
    return tolak(SEBAB_FOTO.ABU_TIDAK_SESUAI, warna);
  }

  for (const nama of ['putih', 'abu', 'boraks', 'formalin']) {
    if (simpanganTerang(kotak[nama]) > SIMPANGAN_MAKS) {
      return tolak(SEBAB_FOTO.TIDAK_RATA, warna);
    }
  }
  return { lolos: true, sebab: null, warna };
}

/**
 * Memeriksa foto lalu membaca kedua zona warna.
 * @param {KotakPiksel} kotak
 * @param {object} kalibrasi isi kalibrasi.json atau versi terbaru
 * @returns {{lolos: boolean, sebab: string|null, warna: Record<string, RGB>, zona: object|null}}
 */
export function analisisWarna(kotak, kalibrasi) {
  const pemeriksaan = periksaKelayakanFoto(kotak);
  if (!pemeriksaan.lolos) return { ...pemeriksaan, zona: null };

  const { putih, boraks, formalin } = pemeriksaan.warna;
  const rgbBoraks = koreksiCahaya(boraks, putih);
  const rgbFormalin = koreksiCahaya(formalin, putih);
  return {
    ...pemeriksaan,
    zona: {
      boraks: {
        ...bacaZona(rgbBoraks, kalibrasi.zona.boraks),
        rgbAsli: boraks,
        rgb: rgbBoraks,
      },
      formalin: {
        ...bacaZona(rgbFormalin, kalibrasi.zona.formalin),
        rgbAsli: formalin,
        rgb: rgbFormalin,
      },
    },
  };
}
