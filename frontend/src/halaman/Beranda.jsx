import Menu from '../komponen/Menu.jsx';
import StripBesar from '../komponen/StripBesar.jsx';
import { NAMA_PANJANG, NAMA_PRODUK } from '../config.js';

export default function Beranda() {
  return (
    <>
      <header className="kepala kepala--beranda">
        <div className="kepala__isi">
          <div className="merek">
            <div className="merek__nama">{NAMA_PRODUK}</div>
            <div className="merek__panjang">{NAMA_PANJANG}</div>
          </div>
          <Menu rute="/" />
        </div>
      </header>

      <main>
      <section className="beranda__pembuka" aria-labelledby="judul-beranda">
        <div className="beranda__teks">
          <h1 id="judul-beranda" className="beranda__judul" tabIndex={-1}>
            <span className="beranda__judul-baris">Cek dulu,</span>
            <span className="beranda__judul-baris"> baru santap</span>
          </h1>
          <p className="beranda__kalimat">
            Tempel strip ke makanan, lalu foto. TILIK membaca perubahan warnanya untuk
            skrining awal boraks dan formalin.
          </p>
          <div className="beranda__aksi">
            <a className="tombol tombol--utama" href="#/panduan">
              Mulai uji
            </a>
            <a className="tombol tombol--kedua beranda__tombol-kedua" href="#/scan">
              Strip sudah siap, langsung foto
            </a>
          </div>
        </div>
        <div className="beranda__gambar">
          <StripBesar />
        </div>
      </section>

      <section className="persiapan" aria-labelledby="judul-persiapan">
        <h2 id="judul-persiapan" className="persiapan__judul">
          Yang perlu disiapkan
        </h2>
        <ul className="persiapan__daftar">
          <li className="persiapan__item">
            <svg
              className="persiapan__ikon"
              aria-hidden="true"
              viewBox="0 0 64 48"
              width="64"
              height="48"
            >
              <g transform="rotate(-11 32 24)">
                <rect
                  x="3"
                  y="13"
                  width="58"
                  height="22"
                  fill="var(--putih)"
                  stroke="var(--tinta)"
                  strokeWidth="2"
                />
                <rect
                  x="17"
                  y="17"
                  width="14"
                  height="14"
                  fill="var(--strip-boraks)"
                  stroke="var(--tinta)"
                  strokeWidth="1.5"
                />
                <rect
                  x="38"
                  y="17"
                  width="14"
                  height="14"
                  fill="var(--strip-formalin)"
                  stroke="var(--tinta)"
                  strokeWidth="1.5"
                />
              </g>
            </svg>
            <span>Strip uji yang belum dipakai</span>
          </li>
          <li className="persiapan__item">
            <svg
              className="persiapan__ikon"
              aria-hidden="true"
              viewBox="0 0 64 48"
              width="64"
              height="48"
            >
              <rect
                x="2"
                y="4"
                width="60"
                height="40"
                fill="var(--putih)"
                stroke="var(--tinta)"
                strokeWidth="2"
              />
              <rect
                x="9"
                y="9"
                width="11"
                height="11"
                fill="var(--putih)"
                stroke="var(--tinta)"
                strokeWidth="1.5"
              />
              <rect
                x="44"
                y="9"
                width="11"
                height="11"
                fill="var(--strip-abu)"
                stroke="var(--tinta)"
                strokeWidth="1.5"
              />
              <rect
                x="14"
                y="27"
                width="11"
                height="11"
                fill="var(--putih)"
                stroke="var(--tinta)"
                strokeWidth="1.5"
              />
              <rect
                x="39"
                y="27"
                width="11"
                height="11"
                fill="var(--putih)"
                stroke="var(--tinta)"
                strokeWidth="1.5"
              />
            </svg>
            <span>
              Kartu acuan warna
              <br />
              <a
                className="persiapan__tautan"
                href="/kartu-acuan.svg"
                target="_blank"
                rel="noopener noreferrer"
              >
                Buka kartu untuk dicetak
              </a>
            </span>
          </li>
          <li className="persiapan__item">
            <svg
              className="persiapan__ikon"
              aria-hidden="true"
              viewBox="0 0 64 48"
              width="64"
              height="48"
            >
              <path
                d="M10 18 L30 8 L54 15 L34 26 Z"
                fill="var(--emas-pucat)"
                stroke="var(--tinta)"
                strokeWidth="2"
                strokeLinejoin="round"
              />
              <path
                d="M10 18 L34 26 V43 L10 34 Z"
                fill="var(--putih)"
                stroke="var(--tinta)"
                strokeWidth="2"
                strokeLinejoin="round"
              />
              <path
                d="M54 15 L34 26 V43 L54 31 Z"
                fill="var(--garis-pemisah)"
                stroke="var(--tinta)"
                strokeWidth="2"
                strokeLinejoin="round"
              />
            </svg>
            <span>Sepotong kecil makanan, terpisah dari yang akan dimakan</span>
          </li>
        </ul>
      </section>

      <p className="beranda__penutup">
        TILIK adalah alat skrining awal. Kepastian hanya dari uji laboratorium.
      </p>
      </main>
    </>
  );
}
