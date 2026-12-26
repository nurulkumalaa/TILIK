// Gambar di bagian Foto. Kartunya mengikuti public/kartu-acuan.svg.

function Kotak({ x, y, isi }) {
  return (
    <rect
      x={x}
      y={y}
      width="26"
      height="26"
      fill={isi}
      stroke="var(--tinta)"
      strokeWidth="0.5"
    />
  );
}

function KartuDenganStrip({ nama = false }) {
  return (
    <g>
      <rect
        x="1.5"
        y="2"
        width="150"
        height="100"
        rx="2"
        fill="var(--tinta)"
        opacity="0.2"
      />
      <rect width="150" height="100" rx="2" fill="var(--putih)" />
      <Kotak x="17" y="12" isi="var(--putih)" />
      <Kotak x="107" y="12" isi="var(--strip-abu)" />
      <rect
        x="17"
        y="53.5"
        width="116"
        height="31"
        rx="2"
        fill="var(--putih)"
        stroke="var(--garis-tombol)"
        strokeWidth="0.6"
      />
      <rect x="29" y="56" width="26" height="26" rx="1.5" fill="var(--strip-boraks)" />
      <path
        d="M29 72 C35 68 38 75 44 70.5 S51 67 55 69 V80.5 A1.5 1.5 0 0 1 53.5 82 H30.5 A1.5 1.5 0 0 1 29 80.5 Z"
        fill="var(--strip-boraks-berubah)"
      />
      <rect x="95" y="56" width="26" height="26" rx="1.5" fill="var(--strip-formalin)" />
      {nama && (
        <g fontSize="4.6" fontWeight="600" textAnchor="middle" fill="var(--tinta)">
          <text x="30" y="44">
            Putih
          </text>
          <text x="42" y="92">
            Boraks
          </text>
        </g>
      )}
    </g>
  );
}

/** HP yang sedang membidik kartu acuan. */
export function GambarKamera({ className = '' }) {
  return (
    <svg
      className={`h-auto ${className}`}
      aria-hidden="true"
      viewBox="0 0 300 250"
      width="300"
      height="250"
    >
      <g transform="translate(14 96) rotate(-7 105 70) scale(1.36)">
        <KartuDenganStrip nama />
      </g>
      <g transform="translate(154 8) rotate(9 60 105)">
        <rect
          x="4"
          y="7"
          width="118"
          height="208"
          rx="18"
          fill="var(--tinta)"
          opacity="0.18"
        />
        <rect width="118" height="208" rx="18" fill="var(--tinta)" />
        <rect x="6" y="8" width="106" height="160" rx="9" fill="var(--emas)" />
        <g transform="translate(14 56) scale(0.6)">
          <KartuDenganStrip />
        </g>
        <path
          d="M10.5 60 V51 H19.5 M98.5 51 H107.5 V60 M107.5 111 V120 H98.5 M19.5 120 H10.5 V111"
          fill="none"
          stroke="var(--tinta)"
          strokeWidth="2.4"
          strokeLinecap="round"
          strokeLinejoin="round"
        />
        <circle
          cx="59"
          cy="187"
          r="13"
          fill="none"
          stroke="var(--putih)"
          strokeWidth="2.5"
        />
        <circle cx="59" cy="187" r="8.5" fill="var(--putih)" />
      </g>
    </svg>
  );
}

/** Dua lembar foto, yang depan berisi kartu acuan. */
export function GambarGaleri({ className = '' }) {
  return (
    <svg
      className={`h-auto ${className}`}
      aria-hidden="true"
      viewBox="0 0 220 130"
      width="220"
      height="130"
    >
      <g transform="translate(16 26) rotate(-9 50 40)">
        <rect
          width="116"
          height="82"
          rx="8"
          fill="var(--putih)"
          stroke="var(--garis-pemisah)"
          strokeWidth="1.5"
        />
        <rect x="7" y="7" width="102" height="68" rx="4" fill="var(--hijau-pucat)" />
      </g>
      <g transform="translate(78 22) rotate(6 60 44)">
        <rect
          x="2"
          y="3"
          width="124"
          height="88"
          rx="8"
          fill="var(--tinta)"
          opacity="0.12"
        />
        <rect
          width="124"
          height="88"
          rx="8"
          fill="var(--putih)"
          stroke="var(--garis-pemisah)"
          strokeWidth="1.5"
        />
        <rect x="7" y="7" width="110" height="74" rx="4" fill="var(--emas)" />
        <g transform="translate(17 14) scale(0.6)">
          <KartuDenganStrip />
        </g>
      </g>
    </svg>
  );
}
