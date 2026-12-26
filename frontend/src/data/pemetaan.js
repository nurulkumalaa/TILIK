// Satu-satunya tempat yang tahu nama kolom database.
import { hasilSah } from '../lib/validasi.js';

const KATEGORI = {
  tidakTerindikasi: 'TIDAK_TERINDIKASI',
  meragukan: 'MERAGUKAN',
  terindikasi: 'TERINDIKASI',
  tidakDikenali: 'TIDAK_DIKENALI',
};
const KATEGORI_APLIKASI = Object.fromEntries(
  Object.entries(KATEGORI).map(([aplikasi, database]) => [database, aplikasi]),
);
const ZONA = { boraks: 'BORAKS', formalin: 'FORMALIN' };

export const KOLOM_HASIL =
  'id, makanan, diuji_pada, versi_kalibrasi(kode), pembacaan_zona(zona, kategori, skor, jarak, rgb_asli, rgb)';

const PESAN_GALAT = {
  RIWAYAT_PENUH: 'Riwayat penuh. Hapus beberapa hasil lama untuk menyimpan yang baru.',
  VERSI_TIDAK_DIKENAL: 'Aplikasi perlu diperbarui. Muat ulang halaman, lalu coba lagi.',
};

/** Isi panggilan simpan_hasil untuk satu hasil. */
export function keDatabase({ id, makanan, diujiPada, versi, zona }) {
  return {
    p_id: id,
    p_makanan: makanan,
    p_diuji_pada: diujiPada,
    p_versi: versi,
    p_pembacaan: Object.entries(ZONA).map(([nama, namaDatabase]) => ({
      zona: namaDatabase,
      kategori: KATEGORI[zona[nama].kategori],
      skor: Math.round(zona[nama].skor),
      jarak: zona[nama].jarak === null ? null : Math.round(zona[nama].jarak),
      rgb_asli: zona[nama].rgbAsli,
      rgb: zona[nama].rgb,
    })),
  };
}

/**
 * Mengubah satu baris database menjadi hasil. Baris yang rusak menjadi null.
 * @param {object} baris
 */
export function dariDatabase(baris) {
  const zona = {};
  for (const [nama, namaDatabase] of Object.entries(ZONA)) {
    const bacaan = baris?.pembacaan_zona?.find((butir) => butir.zona === namaDatabase);
    if (!bacaan) return null;
    zona[nama] = {
      kategori: KATEGORI_APLIKASI[bacaan.kategori],
      skor: bacaan.skor,
      jarak: bacaan.jarak,
      rgbAsli: bacaan.rgb_asli,
      rgb: bacaan.rgb,
    };
  }
  const hasil = {
    id: baris.id,
    makanan: baris.makanan,
    diujiPada: baris.diuji_pada,
    versi: baris.versi_kalibrasi?.kode ?? '',
    zona,
  };
  return hasilSah(hasil) ? hasil : null;
}

/** Kalimat untuk pengguna, tanpa rincian teknis. */
export function pesanGalat(galat, cadangan = 'Hasil belum tersimpan. Coba lagi.') {
  return PESAN_GALAT[galat?.message] ?? cadangan;
}
