import BlokHasil from '../komponen/BlokHasil.jsx';
import Pesan from '../komponen/Pesan.jsx';
import kalibrasi from '../data/kalibrasi.json';

const PESAN_BELUM_VALIDASI =
  'Belum divalidasi. Acuan warnanya masih dari jurnal, bukan dari strip TILIK. Jangan pakai hasil ini untuk menilai makanan.';

export default function Hasil({ hasil }) {
  const adaHasil = Boolean(hasil?.zona);

  return (
    <main className="halaman hasil">
      <h1 tabIndex={-1}>Hasil skrining</h1>
      {adaHasil ? (
        <>
          {!kalibrasi.tervalidasi && (
            <Pesan jenis="peringatan">{PESAN_BELUM_VALIDASI}</Pesan>
          )}
          <BlokHasil nama="Boraks" kategori={hasil.zona.boraks.kategori} />
          <BlokHasil nama="Formalin" kategori={hasil.zona.formalin.kategori} />
          <a className="tombol tombol--kedua tombol--penuh" href="#/scan">
            Uji lagi
          </a>
        </>
      ) : (
        <>
          <p>Belum ada hasil</p>
          <a className="tombol tombol--utama tombol--penuh" href="#/scan">
            Foto strip
          </a>
        </>
      )}
    </main>
  );
}
