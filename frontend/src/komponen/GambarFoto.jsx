// Gambar strip di bagian Foto.

function Strip({ nama = false }) {
  return (
    <g>
      <rect
        x="3"
        y="4"
        width="216"
        height="78"
        rx="7"
        fill="var(--tinta)"
        opacity="0.2"
      />
      <rect
        width="216"
        height="78"
        rx="7"
        fill="var(--putih)"
        stroke="var(--garis-pemisah)"
      />
      <rect x="22" y="10" width="60" height="46" rx="5" fill="var(--strip-boraks)" />
      <path
        d="M22 38 C36 28 44 46 56 36 S74 28 82 34 V51 A5 5 0 0 1 77 56 H27 A5 5 0 0 1 22 51 Z"
        fill="var(--strip-boraks-berubah)"
      />
      <rect x="134" y="10" width="60" height="46" rx="5" fill="var(--strip-formalin)" />
      {nama && (
        <g fontSize="12" fontWeight="700" textAnchor="middle" fill="var(--tinta)">
          <text x="52" y="71">
            Boraks
          </text>
          <text x="164" y="71">
            Formalin
          </text>
        </g>
      )}
    </g>
  );
}

/** HP yang sedang membidik strip. */
export function GambarKamera({ className = '' }) {
  return (
    <svg
      className={`h-auto ${className}`}
      aria-hidden="true"
      viewBox="0 0 300 250"
      width="300"
      height="250"
    >
      <g transform="translate(6 142) rotate(-9 100 40) scale(1.08)">
        <Strip nama />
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
        <g transform="translate(16 70) scale(0.4)">
          <Strip />
        </g>
        <path
          d="M10.5 70 V61 H19.5 M98.5 61 H107.5 V70 M107.5 102 V111 H98.5 M19.5 111 H10.5 V102"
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

/** Dua lembar foto, yang depan berisi foto strip. */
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
        <g transform="translate(15 27) scale(0.43)">
          <Strip />
        </g>
      </g>
    </svg>
  );
}
