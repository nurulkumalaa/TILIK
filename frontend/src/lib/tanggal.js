const BAHASA = 'id-ID';
const SEHARI_MS = 24 * 60 * 60 * 1000;

function awalHari(tanggal) {
  return new Date(tanggal.getFullYear(), tanggal.getMonth(), tanggal.getDate());
}

/**
 * "Hari ini", "Kemarin", atau "24 Desember 2026".
 * @param {string} waktu ISO 8601
 * @param {Date} [sekarang]
 */
export function namaHari(waktu, sekarang = new Date()) {
  const tanggal = new Date(waktu);
  const selisih = Math.round((awalHari(sekarang) - awalHari(tanggal)) / SEHARI_MS);
  if (selisih === 0) return 'Hari ini';
  if (selisih === 1) return 'Kemarin';
  return tanggalLengkap(waktu);
}

/** @param {string} waktu ISO 8601 */
export function tanggalLengkap(waktu) {
  return new Date(waktu).toLocaleDateString(BAHASA, {
    day: 'numeric',
    month: 'long',
    year: 'numeric',
  });
}

/** Jam seperti 14.20. @param {string} waktu ISO 8601 */
export function jam(waktu) {
  return new Date(waktu).toLocaleTimeString(BAHASA, {
    hour: '2-digit',
    minute: '2-digit',
  });
}

/**
 * Mengelompokkan daftar yang sudah urut terbaru dulu menurut harinya.
 * @template {{diujiPada: string}} T
 * @param {T[]} daftar
 * @param {Date} [sekarang]
 * @returns {{hari: string, isi: T[]}[]}
 */
export function kelompokkanPerHari(daftar, sekarang = new Date()) {
  const kelompok = [];
  for (const butir of daftar) {
    const hari = namaHari(butir.diujiPada, sekarang);
    const terakhir = kelompok.at(-1);
    if (terakhir?.hari === hari) terakhir.isi.push(butir);
    else kelompok.push({ hari, isi: [butir] });
  }
  return kelompok;
}
