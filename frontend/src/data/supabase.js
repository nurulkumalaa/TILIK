const ALAMAT = import.meta.env.VITE_SUPABASE_URL;
const KUNCI = import.meta.env.VITE_SUPABASE_PUBLISHABLE_KEY;

/** Tanpa dua nilai di frontend/.env, fitur akun disembunyikan dan uji strip tetap jalan. */
export const AKUN_TERSEDIA = Boolean(ALAMAT && KUNCI);

let klien = null;

/**
 * Satu klien untuk seluruh aplikasi. Dimuat terpisah supaya uji strip tidak
 * menunggu kode login.
 */
export function ambilSupabase() {
  if (!AKUN_TERSEDIA) return Promise.reject(new Error('Supabase belum diatur'));
  klien ??= import('@supabase/supabase-js')
    .then(({ createClient }) =>
      // PKCE wajib: alamat halaman memakai tanda #, dan cara lama menaruh token di sana.
      createClient(ALAMAT, KUNCI, { auth: { flowType: 'pkce' } }),
    )
    .catch((galat) => {
      klien = null;
      throw galat;
    });
  return klien;
}
