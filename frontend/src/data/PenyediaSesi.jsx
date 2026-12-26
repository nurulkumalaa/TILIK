import { useCallback, useEffect, useMemo, useRef, useState } from 'react';
import { KonteksSesi } from './KonteksSesi.js';
import { kirimAntrean } from './hasil.js';
import { pantauAkun } from './sesi.js';
import { AKUN_TERSEDIA } from './supabase.js';

export default function PenyediaSesi({ children }) {
  const [akun, setAkun] = useState(null);
  const [siap, setSiap] = useState(!AKUN_TERSEDIA);
  const [pesan, setPesan] = useState(null);
  const [perubahan, setPerubahan] = useState(0);
  const pengirimanRef = useRef(null);
  const akunId = akun?.id;

  useEffect(() => {
    if (!AKUN_TERSEDIA) return undefined;
    let batal = false;
    let berhenti = () => {};
    pantauAkun((akunBaru) => {
      if (batal) return;
      setAkun((lama) => (lama?.id === akunBaru?.id ? lama : akunBaru));
      setSiap(true);
    })
      .then((fungsi) => {
        if (batal) fungsi();
        else berhenti = fungsi;
      })
      .catch(() => {
        if (!batal) setSiap(true);
      });
    return () => {
      batal = true;
      berhenti();
    };
  }, []);

  // Pengiriman tidak boleh tumpang tindih, supaya pesan yang tampil tidak ganda.
  const kirim = useCallback(async () => {
    if (!akunId) return null;
    pengirimanRef.current ??= kirimAntrean(akunId).finally(() => {
      pengirimanRef.current = null;
    });
    const laporan = await pengirimanRef.current;
    if (laporan.terkirim.length) setPerubahan((nilai) => nilai + 1);
    return laporan;
  }, [akunId]);

  useEffect(() => {
    if (!akunId) return undefined;
    async function kirimYangTertahan() {
      try {
        const laporan = await kirim();
        const terakhir = laporan?.terkirim.at(-1);
        if (terakhir) {
          setPesan({ jenis: 'berhasil', isi: `Hasil ${terakhir.makanan} tersimpan.` });
        } else if (laporan?.pesan) setPesan({ jenis: 'error', isi: laporan.pesan });
      } catch {
        // Tidak ada internet. Dicoba lagi saat tersambung.
      }
    }
    kirimYangTertahan();
    window.addEventListener('online', kirimYangTertahan);
    return () => window.removeEventListener('online', kirimYangTertahan);
  }, [akunId, kirim]);

  const nilai = useMemo(
    () => ({
      tersedia: AKUN_TERSEDIA,
      keadaan: siap ? (akun ? 'masuk' : 'keluar') : 'memuat',
      akun,
      pesan,
      setPesan,
      perubahan,
      kirim,
    }),
    [akun, siap, pesan, perubahan, kirim],
  );

  return <KonteksSesi value={nilai}>{children}</KonteksSesi>;
}
