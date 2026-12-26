import { buang } from './antrean.js';
import { ambilSupabase } from './supabase.js';

export class GalatAkun extends Error {}

function lempar(error, pesan) {
  throw new GalatAkun(pesan, { cause: error });
}

/**
 * Memantau akun yang masuk. Dipanggil sekali saat aplikasi dibuka.
 * @param {(akun: {id: string, email: string}|null) => void} saatBerubah
 * @returns {Promise<() => void>} fungsi untuk berhenti memantau
 */
export async function pantauAkun(saatBerubah) {
  const supabase = await ambilSupabase();
  const { data } = supabase.auth.onAuthStateChange((_peristiwa, sesi) => {
    const pengguna = sesi?.user;
    saatBerubah(pengguna ? { id: pengguna.id, email: pengguna.email ?? '' } : null);
  });
  return () => data.subscription.unsubscribe();
}

/** Membuka halaman masuk Google. Browser meninggalkan aplikasi bila berhasil. */
export async function masukGoogle() {
  const supabase = await ambilSupabase();
  const { error } = await supabase.auth.signInWithOAuth({
    provider: 'google',
    options: {
      redirectTo: `${window.location.origin}/`,
      queryParams: { prompt: 'select_account' },
    },
  });
  if (error) lempar(error, 'Belum bisa membuka Google. Coba lagi.');
}

export async function keluar(akunId) {
  const supabase = await ambilSupabase();
  const { error } = await supabase.auth.signOut({ scope: 'local' });
  if (error) lempar(error, 'Belum bisa keluar. Periksa internet, lalu coba lagi.');
  buang(({ pemilik }) => pemilik === akunId);
}

export async function ambilNamaTampilan(akunId) {
  const supabase = await ambilSupabase();
  const { data, error } = await supabase
    .from('profil')
    .select('nama_tampilan')
    .eq('id', akunId)
    .maybeSingle();
  if (error) lempar(error, 'Nama tidak bisa dimuat. Periksa internet, lalu coba lagi.');
  return data?.nama_tampilan ?? '';
}

export async function simpanNamaTampilan(akunId, nama) {
  const supabase = await ambilSupabase();
  const { error } = await supabase
    .from('profil')
    .update({ nama_tampilan: nama || null })
    .eq('id', akunId);
  if (error) lempar(error, 'Nama belum tersimpan. Periksa internet, lalu coba lagi.');
}

/** Menghapus akun dan semua riwayatnya di server, lalu membersihkan HP ini. */
export async function hapusAkun(akunId) {
  const supabase = await ambilSupabase();
  const { error } = await supabase.rpc('hapus_akun_saya');
  if (error) lempar(error, 'Akun belum terhapus. Periksa internet, lalu coba lagi.');
  buang(({ pemilik }) => pemilik === akunId);
  await supabase.auth.signOut({ scope: 'local' });
}
