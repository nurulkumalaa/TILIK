const BENTUK = {
  jam: (
    <>
      <path d="M4 12 a8 8 0 1 0 2.6 -5.9" />
      <path d="M4 4.5 V8.5 H8" />
      <path d="M12 8 V12.5 L15 14.5" />
    </>
  ),
  orang: (
    <>
      <circle cx="12" cy="8.5" r="4" />
      <path d="M4.5 20 C5.5 15.5 8.5 14.5 12 14.5 S18.5 15.5 19.5 20" />
    </>
  ),
  hapus: (
    <path d="M5 7 H19 M9.5 7 V4.5 H14.5 V7 M7 7 L8 20 H16 L17 7 M10.5 11 V16.5 M13.5 11 V16.5" />
  ),
  ubah: <path d="M4 20 L5 15.5 L15.5 5 L19 8.5 L8.5 19 Z M13.5 7 L17 10.5" />,
  kiri: <path d="M15 5 L8 12 L15 19" />,
  kanan: <path d="M9 5 L16 12 L9 19" />,
  foto: (
    <>
      <rect x="3.5" y="5" width="17" height="14" rx="2.5" />
      <circle cx="8.8" cy="10" r="1.6" />
      <path d="M4 17 L9 13 L12.5 15.5 L16 12 L20.5 16" />
    </>
  ),
  gembok: (
    <>
      <rect x="5" y="10.5" width="14" height="9" rx="2.2" />
      <path d="M8 10.5 V8 A4 4 0 0 1 16 8 V10.5" />
    </>
  ),
  panah: <path d="M5 12 H19 M13 6 L19 12 L13 18" />,
};

export default function Ikon({ nama, ukuran = 20 }) {
  return (
    <svg
      className="flex-none"
      aria-hidden="true"
      viewBox="0 0 24 24"
      width={ukuran}
      height={ukuran}
      fill="none"
      stroke="currentColor"
      strokeWidth="1.8"
      strokeLinecap="round"
      strokeLinejoin="round"
    >
      {BENTUK[nama]}
    </svg>
  );
}
