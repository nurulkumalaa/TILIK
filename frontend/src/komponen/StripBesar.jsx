const LABEL_STRIP =
  'Strip kertas dengan zona boraks kuning dan zona formalin merah muda yang mulai berubah warna';

export default function StripBesar() {
  return (
    <>
      <svg
        className="strip-besar strip-besar--hp"
        role="img"
        aria-label={LABEL_STRIP}
        viewBox="0 0 390 232"
        width="390"
        height="232"
      >
        <g transform="rotate(-11 195 116)">
          <rect
            x="-60"
            y="44"
            width="432"
            height="144"
            fill="var(--putih)"
            stroke="var(--tinta)"
            strokeWidth="2"
          />
          <rect x="30" y="58" width="136" height="92" fill="var(--strip-boraks)" />
          <path
            d="M30 150 V120 C48 104 66 124 86 110 S126 86 142 98 S158 96 166 88 V150 Z"
            fill="var(--strip-boraks-berubah)"
          />
          <rect
            x="30"
            y="58"
            width="136"
            height="92"
            fill="none"
            stroke="var(--tinta)"
            strokeWidth="2"
          />
          <rect x="190" y="58" width="136" height="92" fill="var(--strip-formalin)" />
          <path
            d="M190 150 V104 C206 96 220 116 238 104 S272 84 290 100 S314 112 326 98 V150 Z"
            fill="var(--strip-formalin-berubah)"
          />
          <rect
            x="190"
            y="58"
            width="136"
            height="92"
            fill="none"
            stroke="var(--tinta)"
            strokeWidth="2"
          />
          <text x="30" y="175" fontSize="20" fontWeight="800" fill="var(--tinta)">
            Boraks
          </text>
          <text x="190" y="175" fontSize="20" fontWeight="800" fill="var(--tinta)">
            Formalin
          </text>
        </g>
      </svg>
      <svg
        className="strip-besar strip-besar--laptop"
        role="img"
        aria-label={LABEL_STRIP}
        viewBox="0 0 620 520"
        width="620"
        height="520"
      >
        <g transform="rotate(-11 310 260)">
          <rect
            x="44"
            y="112"
            width="760"
            height="296"
            fill="var(--putih)"
            stroke="var(--tinta)"
            strokeWidth="3"
          />
          <rect x="80" y="142" width="250" height="190" fill="var(--strip-boraks)" />
          <path
            d="M80 332 V270 C112 238 146 280 184 250 S258 202 288 226 S318 222 330 206 V332 Z"
            fill="var(--strip-boraks-berubah)"
          />
          <rect
            x="80"
            y="142"
            width="250"
            height="190"
            fill="none"
            stroke="var(--tinta)"
            strokeWidth="3"
          />
          <rect x="370" y="142" width="250" height="190" fill="var(--strip-formalin)" />
          <path
            d="M370 332 V238 C400 220 426 262 460 236 S522 196 556 230 S598 250 620 222 V332 Z"
            fill="var(--strip-formalin-berubah)"
          />
          <rect
            x="370"
            y="142"
            width="250"
            height="190"
            fill="none"
            stroke="var(--tinta)"
            strokeWidth="3"
          />
          <text x="80" y="380" fontSize="36" fontWeight="800" fill="var(--tinta)">
            Boraks
          </text>
          <text x="370" y="380" fontSize="36" fontWeight="800" fill="var(--tinta)">
            Formalin
          </text>
        </g>
      </svg>
    </>
  );
}
