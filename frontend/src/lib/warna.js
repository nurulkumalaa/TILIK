/**
 * @typedef {[number, number, number]} RGB
 * @typedef {{ boraks: RGB[], formalin: RGB[], petak: RGB[][] }} KotakPiksel
 */

const TARGET_PUTIH = 245;
const PUTIH_MIN = 110;
const PUTIH_SILAU = 253;
const RASIO_WARNA_MIN = 0.2;
const KROMA_KERTAS_MAKS = 8;
const PORSI_TERANG_KERTAS = 0.85;
const SELISIH_L_BAYANGAN = 15;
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
  PUTIH_TIDAK_ADA: 'putihTidakAda',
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
 * Menetralkan warna zona memakai kertas putih strip sebagai patokan cahaya.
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

function terangLinear(rgb) {
  return rgb.reduce((jumlah, kanal) => jumlah + keLinear(kanal), 0);
}

function kroma(rgb) {
  const [, a, b] = rgbKeLab(rgb);
  return Math.hypot(a, b);
}

function warnaPetakRata(petak) {
  return petak
    .map((piksel) => ({ rgb: warnaMedian(piksel), simpangan: simpanganTerang(piksel) }))
    .filter(({ simpangan }) => simpangan <= SIMPANGAN_MAKS)
    .map(({ rgb }) => rgb);
}

/**
 * Mencari kertas putih strip. Pewarna selalu menyerap cahaya, jadi bagian
 * paling terang di antara kedua zona adalah kertas yang tidak diwarnai.
 * @param {RGB[]} daftarWarna warna tiap petak
 * @returns {RGB|null}
 */
export function cariKertasPutih(daftarWarna) {
  if (!daftarWarna.length) return null;
  const palingTerang = daftarWarna.reduce((a, b) =>
    terangLinear(b) > terangLinear(a) ? b : a,
  );
  // Digabung dengan petak lain yang seterang dan sewarna, supaya tidak
  // bergantung pada satu petak saja.
  return warnaMedian(
    daftarWarna.filter(
      (rgb) =>
        terangLinear(rgb) >= terangLinear(palingTerang) * PORSI_TERANG_KERTAS &&
        kroma(koreksiCahaya(rgb, palingTerang)) < KROMA_KERTAS_MAKS,
    ),
  );
}

// Kertas yang sama-sama putih tetapi jauh lebih gelap berarti kena bayangan.
function adaBayangan(daftarWarna, putih) {
  const batas = rgbKeLab(koreksiCahaya(putih, putih))[0] - SELISIH_L_BAYANGAN;
  return daftarWarna.some((rgb) => {
    const terkoreksi = koreksiCahaya(rgb, putih);
    return kroma(terkoreksi) < KROMA_KERTAS_MAKS && rgbKeLab(terkoreksi)[0] < batas;
  });
}

/**
 * Menolak foto yang gelap, silau, berlampu berwarna, tanpa kertas putih, atau tidak rata.
 * @param {KotakPiksel} kotak
 * @returns {{lolos: boolean, sebab: string|null, warna: Record<string, RGB>}}
 */
export function periksaKelayakanFoto(kotak) {
  const daftarPetak = warnaPetakRata(kotak.petak);
  const warna = {
    putih: cariKertasPutih(daftarPetak),
    boraks: warnaMedian(kotak.boraks),
    formalin: warnaMedian(kotak.formalin),
  };
  if (!warna.putih) return tolak(SEBAB_FOTO.PUTIH_TIDAK_ADA, warna);

  const putihMaks = Math.max(...warna.putih);
  if (putihMaks < PUTIH_MIN) return tolak(SEBAB_FOTO.GELAP, warna);

  for (const nama of ['boraks', 'formalin']) {
    if (simpanganTerang(kotak[nama]) > SIMPANGAN_MAKS) {
      return tolak(SEBAB_FOTO.TIDAK_RATA, warna);
    }
    // Zona yang terbaca seputih kertas berarti kotaknya meleset, atau yang
    // dikira kertas putih sebenarnya zona itu sendiri.
    if (kroma(koreksiCahaya(warna[nama], warna.putih)) < KROMA_KERTAS_MAKS) {
      return tolak(SEBAB_FOTO.PUTIH_TIDAK_ADA, warna);
    }
  }
  if (putihMaks >= PUTIH_SILAU) return tolak(SEBAB_FOTO.SILAU, warna);

  const linearPutih = warna.putih.map(keLinear);
  const rasio = Math.min(...linearPutih) / Math.max(...linearPutih);
  if (rasio < RASIO_WARNA_MIN) return tolak(SEBAB_FOTO.LAMPU_BERWARNA, warna);

  if (adaBayangan(daftarPetak, warna.putih)) return tolak(SEBAB_FOTO.TIDAK_RATA, warna);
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
