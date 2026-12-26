const LABEL_STRIP =
  'Strip kertas dengan zona boraks kuning dan zona formalin merah muda yang mulai berubah warna';

export default function StripBesar() {
  return (
    <>
      <svg
        className="strip-besar strip-besar--hp"
        role="img"
        aria-label={LABEL_STRIP}
        viewBox="0 0 350 212"
        width="350"
        height="212"
      >
        <rect width="350" height="212" rx="22" fill="var(--emas)" />
        <g transform="translate(24 54) rotate(-10 150 60)">
          <rect
            x="8"
            y="9"
            width="300"
            height="124"
            rx="8"
            fill="color-mix(in srgb, var(--emas) 78%, #000)"
          />
          <rect width="300" height="124" rx="7.4" fill="var(--putih)" />
          <clipPath id="strip-hp-boraks">
            <rect x="30" y="18.6" width="108" height="69.4" rx="6.2" />
          </clipPath>
          <g clipPath="url(#strip-hp-boraks)">
            <rect
              x="30"
              y="18.6"
              width="108"
              height="69.4"
              fill="var(--strip-boraks)"
            />
            <path
              d="M30 88 V61.7 C53.8 46.4 68.9 75.5 92.6 53.3 S125 39.4 138 49.2 V88 Z"
              fill="var(--strip-boraks-berubah)"
            />
          </g>
          <clipPath id="strip-hp-formalin">
            <rect x="162" y="18.6" width="108" height="69.4" rx="6.2" />
          </clipPath>
          <g clipPath="url(#strip-hp-formalin)">
            <rect
              x="162"
              y="18.6"
              width="108"
              height="69.4"
              fill="var(--strip-formalin)"
            />
            <path
              d="M162 88 V61.7 C185.8 46.4 200.9 75.5 224.6 53.3 S257 39.4 270 49.2 V88 Z"
              fill="var(--strip-formalin-berubah)"
            />
          </g>
          <text
            x="30"
            y="110.4"
            fontSize="16.7"
            fontWeight="700"
            fill="var(--tinta)"
          >
            Boraks
          </text>
          <text
            x="162"
            y="110.4"
            fontSize="16.7"
            fontWeight="700"
            fill="var(--tinta)"
          >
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
        <rect width="620" height="520" rx="22" fill="var(--emas)" />
        <g transform="translate(35 145) rotate(-10 275 114)">
          <rect
            x="10"
            y="12"
            width="550"
            height="228"
            rx="14"
            fill="color-mix(in srgb, var(--emas) 78%, #000)"
          />
          <rect width="550" height="228" rx="12" fill="var(--putih)" />
          <clipPath id="strip-laptop-boraks">
            <rect x="55" y="34" width="198" height="128" rx="11" />
          </clipPath>
          <g clipPath="url(#strip-laptop-boraks)">
            <rect
              x="55"
              y="34"
              width="198"
              height="128"
              fill="var(--strip-boraks)"
            />
            <path
              d="M55 162 V112 C98.8 84 126.7 138 172.2 97.7 S231.6 72.4 253 90.3 V162 Z"
              fill="var(--strip-boraks-berubah)"
            />
          </g>
          <clipPath id="strip-laptop-formalin">
            <rect x="297" y="34" width="198" height="128" rx="11" />
          </clipPath>
          <g clipPath="url(#strip-laptop-formalin)">
            <rect
              x="297"
              y="34"
              width="198"
              height="128"
              fill="var(--strip-formalin)"
            />
            <path
              d="M297 162 V112 C340.8 84 368.7 138 414.2 97.7 S473.6 72.4 495 90.3 V162 Z"
              fill="var(--strip-formalin-berubah)"
            />
          </g>
          <text
            x="55"
            y="203"
            fontSize="30"
            fontWeight="700"
            fill="var(--tinta)"
          >
            Boraks
          </text>
          <text
            x="297"
            y="203"
            fontSize="30"
            fontWeight="700"
            fill="var(--tinta)"
          >
            Formalin
          </text>
        </g>
      </svg>
    </>
  );
}
