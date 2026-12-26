/**
 * Membaca apakah halaman ini dibuka oleh Google setelah proses masuk.
 * @param {string} alamat alamat lengkap halaman
 * @returns {'berhasil'|'gagal'|null}
 */
export function bacaBalasanMasuk(alamat) {
  const { searchParams, hash } = new URL(alamat);
  const isiHash = new URLSearchParams(hash.replace(/^#/, ''));
  if (searchParams.has('error') || isiHash.has('error')) return 'gagal';
  return searchParams.has('code') ? 'berhasil' : null;
}

// Dibaca sekali saat file dimuat, sebelum Supabase membersihkan alamatnya.
export const BALASAN_MASUK = bacaBalasanMasuk(window.location.href);

if (BALASAN_MASUK) {
  // Kode di "?code=" dibiarkan dulu, karena masih harus ditukar oleh Supabase.
  const { pathname, search } = window.location;
  const sisa = BALASAN_MASUK === 'berhasil' ? search : '';
  window.history.replaceState(null, '', `${pathname}${sisa}#/masuk`);
}

/** Membuang "?code=" yang tidak terpakai dari alamat. */
export function bersihkanAlamat() {
  if (!window.location.search) return;
  const { pathname, hash } = window.location;
  window.history.replaceState(window.history.state, '', `${pathname}${hash}`);
}
