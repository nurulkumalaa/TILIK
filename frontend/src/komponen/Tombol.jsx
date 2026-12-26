const DASAR =
  'inline-flex items-center justify-center border-[1.5px] text-center font-bold underline-offset-3 transition-[background-color,border-color,color,transform] duration-150 hover:underline active:translate-y-px disabled:translate-y-0 disabled:cursor-not-allowed disabled:border-garis-pemisah disabled:bg-putih disabled:text-tinta-redup disabled:no-underline';

const UKURAN = {
  biasa: 'min-h-[54px] gap-2.5 rounded-tombol px-5 lg:min-h-14',
  kecil: 'min-h-11 gap-2 rounded-xl px-4 text-[15px]',
};

const JENIS = {
  utama:
    'border-hijau-tua bg-hijau-tua text-putih hover:bg-[color-mix(in_srgb,var(--hijau-tua)_88%,black)] active:bg-[color-mix(in_srgb,var(--hijau-tua)_78%,black)]',
  kedua: 'border-garis-tombol bg-putih text-hijau-tua hover:bg-emas-pucat active:bg-emas',
  polos: 'border-transparent text-hijau-tua underline hover:bg-hijau-pucat',
  hapus:
    'border-merah-terang bg-putih text-merah hover:bg-merah-pucat active:border-merah',
};

/** Tombol, atau tautan bertampilan tombol bila diberi href. */
export default function Tombol({
  jenis = 'utama',
  ukuran = 'biasa',
  className = ukuran === 'biasa' ? 'w-full' : '',
  href,
  children,
  ...sisa
}) {
  const kelas = `${DASAR} ${UKURAN[ukuran]} ${JENIS[jenis]} ${className}`;
  if (href) {
    return (
      <a href={href} className={kelas} {...sisa}>
        {children}
      </a>
    );
  }
  return (
    <button type="button" className={kelas} {...sisa}>
      {children}
    </button>
  );
}
