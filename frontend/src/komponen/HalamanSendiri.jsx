import Ikon from './Ikon.jsx';
import Muncul from './Muncul.jsx';

/** Kerangka halaman di luar halaman gulir: judul di kiri, isi di kanan saat di laptop. */
export default function HalamanSendiri({
  judul,
  keterangan,
  kembali,
  aksi,
  samping,
  children,
}) {
  return (
    <div className="bagian flex flex-col gap-[18px] py-6 pb-12 lg:grid lg:grid-cols-[349px_minmax(0,1fr)] lg:gap-[72px] lg:py-14">
      <Muncul>
        {kembali && (
          <a
            href={kembali.href}
            className="mb-1 -ml-1 inline-flex min-h-11 items-center gap-1.5 font-bold text-hijau-tua underline-offset-3 hover:underline"
          >
            <Ikon nama="kiri" />
            {kembali.label}
          </a>
        )}
        <div className="flex items-start justify-between gap-3 lg:flex-col lg:gap-5">
          <div className="min-w-0">
            <h1 className="judul-bagian wrap-anywhere" data-judul tabIndex={-1}>
              {judul}
            </h1>
            {keterangan && (
              <p className="mt-0.5 wrap-anywhere text-tinta-redup lg:mt-3">
                {keterangan}
              </p>
            )}
          </div>
          {aksi}
        </div>
        {samping && <div className="mt-5 hidden lg:block">{samping}</div>}
      </Muncul>
      <Muncul jeda={120} className="flex min-w-0 flex-col gap-4 lg:max-w-[660px]">
        {children}
        {samping && <div className="lg:hidden">{samping}</div>}
      </Muncul>
    </div>
  );
}
