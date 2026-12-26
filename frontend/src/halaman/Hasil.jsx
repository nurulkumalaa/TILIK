import BlokHasil from '../komponen/BlokHasil.jsx';
import Lipatan from '../komponen/Lipatan.jsx';
import Pesan from '../komponen/Pesan.jsx';
import kalibrasi from '../data/kalibrasi.json';

const PEMBUKA_BELUM_VALIDASI = 'Belum divalidasi.';
const PESAN_BELUM_VALIDASI =
  'Acuan warnanya masih dari jurnal, bukan dari strip TILIK. Jangan pakai hasil ini untuk menilai makanan.';

function teksRgb(rgb) {
  return rgb ? `RGB ${rgb.join(', ')}` : 'tidak tersedia';
}

function warnaLatar(rgb) {
  return rgb ? `rgb(${rgb[0]}, ${rgb[1]}, ${rgb[2]})` : 'var(--putih)';
}

function ContohWarna({ rgb }) {
  return (
    <span
      className="detail-tim__contoh"
      style={{ backgroundColor: warnaLatar(rgb) }}
      aria-hidden="true"
    />
  );
}

function DetailZona({ nama, kunci, zona }) {
  const sumber = kalibrasi.zona[kunci]?.sumber;
  return (
    <div className="detail-tim__zona">
      <h3>{nama}</h3>
      <ul className="detail-tim__daftar">
        <li>
          <ContohWarna rgb={zona.rgbAsli} />
          <span>Sebelum koreksi cahaya: {teksRgb(zona.rgbAsli)}</span>
        </li>
        <li>
          <ContohWarna rgb={zona.rgb} />
          <span>Sesudah koreksi cahaya: {teksRgb(zona.rgb)}</span>
        </li>
        <li>Skor: {zona.skor}</li>
        <li>Jarak: {zona.jarak == null ? 'tidak dihitung' : zona.jarak}</li>
      </ul>
      {sumber && <p className="detail-tim__sumber">Sumber jurnal: {sumber}</p>}
    </div>
  );
}

export default function Hasil({ hasil }) {
  const adaHasil = Boolean(hasil?.zona);

  return (
    <main className="halaman hasil">
      <h1 tabIndex={-1}>Hasil skrining</h1>
      {adaHasil ? (
        <>
          {!kalibrasi.tervalidasi && (
            <Pesan jenis="peringatan">
              <strong>{PEMBUKA_BELUM_VALIDASI}</strong> {PESAN_BELUM_VALIDASI}
            </Pesan>
          )}
          <BlokHasil
            nama="Boraks"
            kategori={hasil.zona.boraks.kategori}
            skor={hasil.zona.boraks.skor}
            titik={kalibrasi.zona.boraks.titik}
          />
          <BlokHasil
            nama="Formalin"
            kategori={hasil.zona.formalin.kategori}
            skor={hasil.zona.formalin.skor}
            titik={kalibrasi.zona.formalin.titik}
          />
          <a className="tombol tombol--kedua tombol--penuh" href="#/scan">
            Uji lagi
          </a>
          <Lipatan judul="Detail untuk tim">
            <p>Angka ini untuk tim peneliti, bukan kadar bahan di makanan.</p>
            <p>Versi kalibrasi: {kalibrasi.versi}</p>
            <DetailZona
              nama="Boraks"
              kunci="boraks"
              zona={hasil.zona.boraks}
            />
            <DetailZona
              nama="Formalin"
              kunci="formalin"
              zona={hasil.zona.formalin}
            />
            <div className="detail-tim__zona">
              <h3>Kotak acuan</h3>
              <ul className="detail-tim__daftar">
                <li>
                  <ContohWarna rgb={hasil.warna?.putih} />
                  <span>Putih: {teksRgb(hasil.warna?.putih)}</span>
                </li>
                <li>
                  <ContohWarna rgb={hasil.warna?.abu} />
                  <span>Abu: {teksRgb(hasil.warna?.abu)}</span>
                </li>
              </ul>
            </div>
          </Lipatan>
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
