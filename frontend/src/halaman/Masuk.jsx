import { useEffect, useState } from 'react';
import HalamanSendiri from '../komponen/HalamanSendiri.jsx';
import Pesan from '../komponen/Pesan.jsx';
import Tombol from '../komponen/Tombol.jsx';
import TombolGoogle from '../komponen/TombolGoogle.jsx';
import { useSesi } from '../data/KonteksSesi.js';
import { buang, tanpaPemilik } from '../data/antrean.js';
import { BALASAN_MASUK, bersihkanAlamat } from '../data/balasanMasuk.js';
import { masukGoogle } from '../data/sesi.js';

const GALAT_MASUK = 'Belum berhasil masuk. Coba lagi.';
// Pesan gagal hanya untuk percobaan yang baru saja terjadi, bukan setiap halaman ini dibuka.
let balasanDibaca = false;

export default function Masuk() {
  const { keadaan } = useSesi();
  const [ditahan] = useState(() => tanpaPemilik().at(-1) ?? null);
  const [galat, setGalat] = useState('');
  const [sibuk, setSibuk] = useState(false);
  const [baruDicoba] = useState(() => Boolean(BALASAN_MASUK) && !balasanDibaca);

  useEffect(() => {
    if (keadaan === 'memuat') return;
    balasanDibaca = true;
    bersihkanAlamat();
    if (keadaan === 'masuk') window.location.replace('#/riwayat');
  }, [keadaan]);

  async function masuk() {
    if (!navigator.onLine) {
      setGalat('Butuh internet untuk masuk. Uji strip tetap bisa dilakukan.');
      return;
    }
    setSibuk(true);
    setGalat('');
    try {
      await masukGoogle();
    } catch {
      setGalat('Belum bisa membuka Google. Coba lagi.');
      setSibuk(false);
    }
  }

  function lanjutTanpaMasuk() {
    buang(({ pemilik }) => pemilik === null);
    window.location.hash = ditahan ? '#/hasil' : '#/';
  }

  if (keadaan !== 'keluar') {
    return (
      <HalamanSendiri judul="Masuk">
        <p role="status">Memeriksa akunmu</p>
      </HalamanSendiri>
    );
  }

  return (
    <HalamanSendiri judul="Masuk dulu, ya">
      <p>
        {ditahan ? (
          <>
            Hasil <strong className="font-bold">{ditahan.makanan}</strong> sudah ditahan
            di perangkat ini. Setelah masuk, hasilnya langsung tersimpan.
          </>
        ) : (
          'Riwayat disimpan di akunmu, jadi bisa dibuka lagi dari perangkat mana pun.'
        )}
      </p>
      <Pesan>{galat || (baruDicoba ? GALAT_MASUK : '')}</Pesan>
      <TombolGoogle onClick={masuk} disabled={sibuk}>
        {sibuk ? 'Membuka Google' : 'Masuk dengan Google'}
      </TombolGoogle>
      <Tombol jenis="polos" onClick={lanjutTanpaMasuk}>
        Lanjut tanpa masuk
      </Tombol>
      <section className="mt-1 rounded-panel bg-hijau-pucat p-5">
        <h2 className="mb-2 font-bold">Yang disimpan di akunmu</h2>
        <p>
          Nama dan email dari Google, nama makanan, waktu uji, serta hasil dan angka
          warnanya.
        </p>
        <p className="mt-2.5 font-bold">Foto tidak dikirim dan tidak disimpan.</p>
        <a
          href="#/privasi"
          className="mt-1 inline-flex min-h-11 items-center font-bold text-hijau-tua underline hover:text-tinta"
        >
          Baca kebijakan privasi
        </a>
      </section>
    </HalamanSendiri>
  );
}
