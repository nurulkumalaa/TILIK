export default function Logo() {
  return (
    <svg
      className="flex-none"
      aria-hidden="true"
      viewBox="0 0 28 28"
      width="28"
      height="28"
    >
      <rect width="28" height="28" rx="8" fill="var(--hijau-tua)" />
      <g transform="rotate(-14 14 14)">
        <rect x="4" y="9" width="20" height="10" rx="2" fill="var(--putih)" />
        <rect x="6.5" y="11" width="6" height="6" rx="1" fill="var(--emas)" />
        <rect
          x="15.5"
          y="11"
          width="6"
          height="6"
          rx="1"
          fill="var(--strip-formalin-berubah)"
        />
      </g>
    </svg>
  );
}
