export default function Pesan({
  jenis = 'error',
  children,
  className = '',
  ...sisa
}) {
  if (!children) return null;
  const kelas = ['pesan', `pesan--${jenis}`, className].filter(Boolean).join(' ');
  const peran = jenis === 'error' ? 'alert' : jenis === 'peringatan' ? 'status' : undefined;
  return (
    <p className={kelas} role={peran} {...sisa}>
      {jenis === 'peringatan' && (
        <svg
          className="ikon-peringatan"
          aria-hidden="true"
          viewBox="0 0 24 24"
          width="24"
          height="24"
          fill="none"
          stroke="currentColor"
          strokeWidth="1.8"
          strokeLinecap="round"
          strokeLinejoin="round"
        >
          <path
            d="M12 4 L21 19.5 H3 Z"
            fill="var(--emas)"
            stroke="var(--oranye)"
          />
          <path
            d="M12 10 V14 M12 16.8 V17"
            stroke="var(--teks-peringatan)"
            strokeWidth="2"
          />
        </svg>
      )}
      {jenis === 'peringatan' ? <span>{children}</span> : children}
    </p>
  );
}
