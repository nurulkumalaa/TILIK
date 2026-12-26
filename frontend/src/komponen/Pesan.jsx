const JENIS = {
  error: 'border-merah-terang bg-merah-pucat p-4 text-merah',
  peringatan: 'flex gap-3 border-transparent bg-oranye-pucat p-4 text-teks-peringatan',
};

function IkonPeringatan() {
  return (
    <svg
      className="flex-none"
      aria-hidden="true"
      viewBox="0 0 24 24"
      width="24"
      height="24"
      fill="none"
      strokeWidth="1.8"
      strokeLinecap="round"
      strokeLinejoin="round"
    >
      <path d="M12 4 L21 19.5 H3 Z" fill="var(--emas)" stroke="var(--oranye)" />
      <path d="M12 10 V14 M12 16.8 V17" stroke="var(--teks-peringatan)" strokeWidth="2" />
    </svg>
  );
}

export default function Pesan({ jenis = 'error', children, className = '', ...sisa }) {
  if (!children) return null;
  const peringatan = jenis === 'peringatan';
  return (
    <p
      className={`rounded-2xl border ${JENIS[jenis]} ${className}`}
      role={peringatan ? 'status' : 'alert'}
      {...sisa}
    >
      {peringatan && <IkonPeringatan />}
      {peringatan ? <span className="min-w-0">{children}</span> : children}
    </p>
  );
}
