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
      {children}
    </p>
  );
}
