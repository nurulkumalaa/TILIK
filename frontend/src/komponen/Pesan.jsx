export default function Pesan({
  jenis = 'error',
  children,
  className = '',
  ...sisa
}) {
  if (!children) return null;
  const kelas = ['pesan', `pesan--${jenis}`, className].filter(Boolean).join(' ');
  return (
    <p className={kelas} {...sisa}>
      {children}
    </p>
  );
}
