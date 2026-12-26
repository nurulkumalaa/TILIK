const DASAR =
  'inline-flex min-h-[54px] items-center justify-center gap-2.5 rounded-tombol border-[1.5px] px-5 text-center font-bold underline-offset-3 transition-[background-color,border-color,color,transform] duration-150 hover:underline active:translate-y-px lg:min-h-14 disabled:translate-y-0 disabled:cursor-not-allowed disabled:border-garis-pemisah disabled:bg-putih disabled:text-tinta-redup disabled:no-underline';

const JENIS = {
  utama:
    'border-hijau-tua bg-hijau-tua text-putih hover:bg-[color-mix(in_srgb,var(--hijau-tua)_88%,black)] active:bg-[color-mix(in_srgb,var(--hijau-tua)_78%,black)]',
  kedua: 'border-garis-tombol bg-putih text-hijau-tua hover:bg-emas-pucat active:bg-emas',
};

/** Tombol, atau tautan bertampilan tombol bila diberi href. */
export default function Tombol({
  jenis = 'utama',
  className = 'w-full',
  href,
  children,
  ...sisa
}) {
  const kelas = `${DASAR} ${JENIS[jenis]} ${className}`;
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
