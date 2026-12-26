export default function Lipatan({ judul, children, edukasi = false, terbuka = false }) {
  return (
    <details
      className="group kartu px-[18px]"
      open={edukasi && terbuka ? true : undefined}
    >
      <summary
        className={`flex list-none items-center justify-between py-3.5 font-bold underline-offset-3 hover:underline [&::-webkit-details-marker]:hidden ${
          edukasi
            ? 'min-h-[58px] gap-4 text-[17px] leading-[25px] lg:min-h-[68px] lg:py-[18px] lg:text-2xl lg:leading-[30px]'
            : 'min-h-[54px] gap-3'
        }`}
      >
        <span>{judul}</span>
        <svg
          className={`flex-none text-hijau-tua ${edukasi ? 'lg:size-[22px]' : ''}`}
          aria-hidden="true"
          viewBox="0 0 20 20"
          width="20"
          height="20"
          fill="none"
          stroke="currentColor"
          strokeWidth="2.2"
          strokeLinecap="round"
        >
          <path d="M3 10 H17" />
          <path
            className="origin-center transition-[scale,opacity] duration-300 group-open:scale-y-0 group-open:opacity-0"
            d="M10 3 V17"
          />
        </svg>
      </summary>
      <div className={edukasi ? '' : 'flex flex-col gap-4 pt-3 pb-4 wrap-anywhere'}>
        {children}
      </div>
    </details>
  );
}
