import { buang, milikAkun } from './antrean.js';
import { KOLOM_HASIL, dariDatabase, keDatabase, pesanGalat } from './pemetaan.js';
import { ambilSupabase } from './supabase.js';

export const BARIS_PER_HALAMAN = 20;

export class GalatRiwayat extends Error {}

function lempar(error, cadangan) {
  throw new GalatRiwayat(pesanGalat(error, cadangan), { cause: error });
}

/**
 * Mengirim semua hasil yang tertahan milik akun ini. Aman diulang, karena id
 * yang sama tidak akan tersimpan dua kali.
 * @param {string} akunId
 * @returns {Promise<{terkirim: object[], pesan: string, terputus: boolean}>}
 *   pesan terisi bila server menolak, terputus bila tidak ada internet
 */
export async function kirimAntrean(akunId) {
  const terkirim = [];
  let pesan = '';
  const supabase = await ambilSupabase();
  for (const butir of milikAkun(akunId)) {
    const { error, status } = await supabase.rpc('simpan_hasil', keDatabase(butir));
    if (error && status === 0) return { terkirim, pesan, terputus: true };
    if (error) {
      pesan = pesanGalat(error);
      continue;
    }
    buang(({ id }) => id === butir.id);
    terkirim.push(butir);
  }
  return { terkirim, pesan, terputus: false };
}

/**
 * Satu halaman riwayat, terbaru dulu.
 * @param {number} mulai urutan baris pertama
 */
export async function ambilRiwayat(mulai = 0) {
  const supabase = await ambilSupabase();
  const { data, count, error } = await supabase
    .from('hasil_uji')
    .select(KOLOM_HASIL, { count: 'exact' })
    .order('diuji_pada', { ascending: false })
    .order('id')
    .range(mulai, mulai + BARIS_PER_HALAMAN - 1);
  if (error)
    lempar(error, 'Riwayat tidak bisa dimuat. Periksa internet, lalu coba lagi.');
  return {
    daftar: data.map(dariDatabase).filter(Boolean),
    berikutnya: mulai + data.length,
    jumlah: count ?? data.length,
  };
}

/** @param {string} id @returns {Promise<object|null>} null bila tidak ada */
export async function ambilSatuHasil(id) {
  const supabase = await ambilSupabase();
  const { data, error } = await supabase
    .from('hasil_uji')
    .select(KOLOM_HASIL)
    .eq('id', id)
    .maybeSingle();
  if (error) lempar(error, 'Hasil tidak bisa dimuat. Periksa internet, lalu coba lagi.');
  return data ? dariDatabase(data) : null;
}

export async function ubahNamaMakanan(id, makanan) {
  const supabase = await ambilSupabase();
  const { error } = await supabase.from('hasil_uji').update({ makanan }).eq('id', id);
  if (error) lempar(error, 'Nama belum berubah. Periksa internet, lalu coba lagi.');
}

export async function hapusHasil(id) {
  const supabase = await ambilSupabase();
  const { error } = await supabase.from('hasil_uji').delete().eq('id', id);
  if (error) lempar(error, 'Hasil belum terhapus. Periksa internet, lalu coba lagi.');
}

export async function hapusSemuaHasil(akunId) {
  const supabase = await ambilSupabase();
  const { error } = await supabase.from('hasil_uji').delete().eq('profil_id', akunId);
  if (error) lempar(error, 'Riwayat belum terhapus. Periksa internet, lalu coba lagi.');
  buang(({ pemilik }) => pemilik === akunId);
}
