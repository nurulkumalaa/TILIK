import { useEffect, useRef, useState } from 'react';
import Muncul from './Muncul.jsx';

const LANGKAH = [
  {
    judul: 'Tempel strip',
    isi: 'Kedua zona harus menyentuh makanan yang basah.',
    gambar: 'Strip kertas ditempel di atas sepotong tahu di piring.',
    lamaMs: 3200,
  },
  {
    judul: 'Tunggu',
    isi: 'Warna zona bisa berubah saat bertemu boraks atau formalin.',
    gambar: 'Zona boraks di strip berubah dari kuning menjadi merah muda.',
    lamaMs: 3800,
  },
  {
    judul: 'Foto di kartu acuan',
    isi: 'Kotak putih dan abu di kartu dipakai untuk mengoreksi cahaya.',
    gambar: 'HP memotret strip yang diletakkan di kartu acuan.',
    lamaMs: 4200,
  },
  {
    judul: 'Baca hasilnya',
    isi: 'Setiap bahan punya hasil sendiri. Ini skrining awal, bukan uji laboratorium.',
    gambar: 'Contoh hasil di layar HP: boraks terindikasi, formalin tidak terindikasi.',
    lamaMs: 5200,
  },
];

function gerakanDikurangi() {
  return window.matchMedia('(prefers-reduced-motion: reduce)').matches;
}

export default function CaraKerja() {
  const [langkah, setLangkah] = useState(0);
  const [berjalan, setBerjalan] = useState(() => !gerakanDikurangi());
  const [terlihat, setTerlihat] = useState(false);
  const panggungRef = useRef(null);

  useEffect(() => {
    const pengamat = new IntersectionObserver(
      ([catatan]) => setTerlihat(catatan.isIntersecting),
      { threshold: 0.35 },
    );
    pengamat.observe(panggungRef.current);
    return () => pengamat.disconnect();
  }, []);

  useEffect(() => {
    if (!berjalan || !terlihat) return undefined;
    const jeda = window.setTimeout(
      () => setLangkah((nilai) => (nilai + 1) % LANGKAH.length),
      LANGKAH[langkah].lamaMs,
    );
    return () => window.clearTimeout(jeda);
  }, [berjalan, terlihat, langkah]);

  function pilihLangkah(indeks) {
    setBerjalan(false);
    setLangkah(indeks);
  }

  return (
    <section aria-labelledby="judul-cara-kerja" className="bagian pt-10 lg:pt-16">
      <Muncul
        sebagai="h2"
        id="judul-cara-kerja"
        className="mb-4 text-subjudul lg:mb-6 lg:text-[32px] lg:leading-[38px]"
      >
        Cara kerja TILIK
      </Muncul>
      <div className="grid gap-5 lg:grid-cols-[440px_minmax(0,1fr)] lg:items-center lg:gap-[72px]">
        <Muncul dari="kiri">
          <div
            ref={panggungRef}
            className="relative overflow-hidden rounded-panel bg-emas-pucat"
          >
            <svg
              className="cara-kerja mx-auto block h-auto w-full max-w-[440px]"
              data-langkah={langkah}
              data-diam={terlihat ? undefined : ''}
              role="img"
              aria-label={LANGKAH[langkah].gambar}
              viewBox="0 0 360 440"
            >
              <g className="ck-piring">
                <circle
                  r="132"
                  fill="var(--putih)"
                  stroke="var(--garis-pemisah)"
                  strokeWidth="2"
                />
                <circle
                  r="104"
                  fill="none"
                  stroke="var(--garis-pemisah)"
                  strokeWidth="2"
                />
                <g fill="var(--ck-tahu)" stroke="var(--ck-tahu-tepi)" strokeWidth="2">
                  <rect
                    x="-62"
                    y="-92"
                    width="62"
                    height="54"
                    rx="8"
                    transform="rotate(-14 -31 -65)"
                  />
                  <rect
                    x="16"
                    y="44"
                    width="60"
                    height="50"
                    rx="8"
                    transform="rotate(12 46 69)"
                  />
                  <rect
                    x="-98"
                    y="-52"
                    width="196"
                    height="104"
                    rx="12"
                    transform="rotate(-8)"
                  />
                </g>
                <circle
                  className="ck-jalur"
                  r="146"
                  fill="none"
                  stroke="var(--emas)"
                  strokeWidth="7"
                />
                <circle
                  className="ck-waktu"
                  r="146"
                  fill="none"
                  stroke="var(--hijau-tua)"
                  strokeWidth="7"
                  strokeLinecap="round"
                  pathLength="100"
                  strokeDasharray="100"
                  transform="rotate(-90)"
                />
              </g>

              <g className="ck-kartu">
                <rect
                  x="-102"
                  y="-76"
                  width="204"
                  height="152"
                  rx="10"
                  fill="var(--tinta)"
                />
                <rect
                  x="-91"
                  y="-65"
                  width="182"
                  height="130"
                  rx="3"
                  fill="var(--putih)"
                />
                <rect
                  x="-75"
                  y="-52"
                  width="28"
                  height="28"
                  rx="3"
                  fill="var(--putih)"
                  stroke="var(--garis)"
                />
                <rect
                  x="47"
                  y="-52"
                  width="28"
                  height="28"
                  rx="3"
                  fill="var(--strip-abu)"
                />
              </g>

              <g className="ck-strip">
                <rect
                  className="ck-bayang"
                  x="-86"
                  y="-31"
                  width="172"
                  height="62"
                  rx="7"
                  fill="var(--tinta)"
                />
                <rect
                  x="-86"
                  y="-31"
                  width="172"
                  height="62"
                  rx="7"
                  fill="var(--putih)"
                  stroke="var(--garis-pemisah)"
                />
                <clipPath id="ck-zona-boraks">
                  <rect x="-73" y="-21" width="56" height="42" rx="5" />
                </clipPath>
                <g clipPath="url(#ck-zona-boraks)">
                  <rect
                    x="-73"
                    y="-21"
                    width="56"
                    height="42"
                    fill="var(--strip-boraks)"
                  />
                  <path
                    className="ck-warna"
                    d="M-73 -21 C-62 -29 -54 -13 -45 -21 S-28 -29 -17 -21 V24 H-73 Z"
                    fill="var(--strip-boraks-berubah)"
                  />
                </g>
                <rect
                  x="17"
                  y="-21"
                  width="56"
                  height="42"
                  rx="5"
                  fill="var(--strip-formalin)"
                />
              </g>

              <g className="ck-kotak" fill="none" stroke="var(--tinta)" strokeWidth="2.5">
                <rect x="-71" y="-48" width="20" height="20" rx="3" />
                <rect x="51" y="-48" width="20" height="20" rx="3" />
                <rect x="-55" y="21" width="20" height="20" rx="3" />
                <rect x="35" y="21" width="20" height="20" rx="3" />
              </g>

              <g className="ck-hp">
                <g className="ck-kamera">
                  <path
                    d="M-111 128 H111 V166 A24 24 0 0 1 87 190 H-87 A24 24 0 0 1 -111 166 Z"
                    fill="var(--tinta)"
                  />
                  <circle
                    cy="159"
                    r="21"
                    fill="none"
                    stroke="var(--putih)"
                    strokeWidth="3"
                  />
                  <circle className="ck-rana" cy="159" r="15" fill="var(--putih)" />
                </g>
                <g className="ck-layar">
                  <rect
                    x="-111"
                    y="-190"
                    width="222"
                    height="380"
                    rx="24"
                    fill="var(--latar)"
                  />
                  <text
                    x="-94"
                    y="-140"
                    fontSize="19"
                    fontWeight="800"
                    fill="var(--tinta)"
                  >
                    Contoh hasil
                  </text>
                  <g className="ck-hasil ck-hasil--satu">
                    <rect
                      x="-95"
                      y="-120"
                      width="190"
                      height="124"
                      rx="12"
                      fill="var(--merah-pucat)"
                      stroke="var(--merah-terang)"
                    />
                    <text
                      x="-80"
                      y="-92"
                      fontSize="13"
                      fontWeight="700"
                      fill="var(--tinta)"
                    >
                      Boraks
                    </text>
                    <circle cx="-73" cy="-68" r="6" fill="var(--merah)" />
                    <text
                      x="-60"
                      y="-62"
                      fontSize="18"
                      fontWeight="800"
                      fill="var(--merah)"
                    >
                      Terindikasi
                    </text>
                    <rect
                      x="-80"
                      y="-34"
                      width="160"
                      height="12"
                      rx="6"
                      fill="url(#ck-skala-boraks)"
                    />
                    <rect
                      className="ck-penanda ck-penanda--jauh"
                      x="-80"
                      y="-40"
                      width="5"
                      height="24"
                      rx="2.5"
                      fill="var(--tinta)"
                    />
                  </g>
                  <g className="ck-hasil ck-hasil--dua">
                    <rect
                      x="-95"
                      y="16"
                      width="190"
                      height="124"
                      rx="12"
                      fill="var(--putih)"
                      stroke="var(--garis-pemisah)"
                    />
                    <text
                      x="-80"
                      y="44"
                      fontSize="13"
                      fontWeight="700"
                      fill="var(--tinta)"
                    >
                      Formalin
                    </text>
                    <circle
                      cx="-73"
                      cy="68"
                      r="5"
                      fill="none"
                      stroke="var(--tinta)"
                      strokeWidth="2.4"
                    />
                    <text
                      x="-60"
                      y="74"
                      fontSize="16"
                      fontWeight="800"
                      fill="var(--tinta)"
                    >
                      Tidak terindikasi
                    </text>
                    <rect
                      x="-80"
                      y="102"
                      width="160"
                      height="12"
                      rx="6"
                      fill="url(#ck-skala-formalin)"
                    />
                    <rect
                      className="ck-penanda ck-penanda--dekat"
                      x="-80"
                      y="96"
                      width="5"
                      height="24"
                      rx="2.5"
                      fill="var(--tinta)"
                    />
                  </g>
                </g>
                <rect
                  className="ck-kilat"
                  x="-111"
                  y="-190"
                  width="222"
                  height="380"
                  rx="24"
                  fill="var(--putih)"
                />
                <rect
                  x="-115"
                  y="-194"
                  width="230"
                  height="388"
                  rx="28"
                  fill="none"
                  stroke="var(--tinta)"
                  strokeWidth="9"
                />
                <rect
                  x="-22"
                  y="-181"
                  width="44"
                  height="9"
                  rx="4.5"
                  fill="var(--tinta)"
                />
              </g>

              <defs>
                <linearGradient id="ck-skala-boraks">
                  <stop stopColor="var(--strip-boraks)" />
                  <stop offset="1" stopColor="var(--strip-boraks-berubah)" />
                </linearGradient>
                <linearGradient id="ck-skala-formalin">
                  <stop stopColor="var(--strip-formalin)" />
                  <stop offset="1" stopColor="var(--strip-formalin-berubah)" />
                </linearGradient>
              </defs>
            </svg>
            <button
              type="button"
              onClick={() => setBerjalan((nilai) => !nilai)}
              aria-label={berjalan ? 'Jeda animasi' : 'Putar animasi'}
              className="timbul timbul-kecil absolute right-2 bottom-2 flex size-11 items-center justify-center rounded-full border border-garis-tombol bg-putih text-hijau-tua hover:border-hijau-tua"
            >
              <svg
                aria-hidden="true"
                viewBox="0 0 24 24"
                width="20"
                height="20"
                fill="currentColor"
              >
                <path
                  d={
                    berjalan
                      ? 'M7 5 H10.5 V19 H7 Z M13.5 5 H17 V19 H13.5 Z'
                      : 'M8 5 L19 12 L8 19 Z'
                  }
                />
              </svg>
            </button>
          </div>
        </Muncul>

        <ol className="flex flex-col gap-1">
          {LANGKAH.map(({ judul, isi }, indeks) => {
            const dipilih = indeks === langkah;
            return (
              <Muncul sebagai="li" dari="kanan" jedaLaptop={indeks * 120} key={judul}>
                <button
                  type="button"
                  onClick={() => pilihLangkah(indeks)}
                  aria-current={dipilih ? 'step' : undefined}
                  className={`flex w-full items-start gap-4 rounded-tombol px-3 py-3 text-left transition-colors duration-300 lg:px-5 lg:py-4 ${
                    dipilih ? 'bg-hijau-pucat' : 'hover:bg-emas-pucat'
                  }`}
                >
                  <span
                    className={`flex size-8 flex-none items-center justify-center rounded-full font-extrabold transition-colors duration-300 ${
                      dipilih
                        ? 'bg-hijau-tua text-putih'
                        : 'bg-hijau-pucat text-hijau-tua'
                    }`}
                  >
                    {indeks + 1}
                  </span>
                  <span className="min-w-0 pt-1">
                    <span className="block font-bold lg:text-xl">{judul}</span>
                    <span className="mt-0.5 block text-tinta-redup">{isi}</span>
                  </span>
                </button>
              </Muncul>
            );
          })}
        </ol>
      </div>
    </section>
  );
}
