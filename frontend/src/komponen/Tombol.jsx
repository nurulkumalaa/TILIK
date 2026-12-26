export default function Tombol({
  jenis = 'utama',
  className = '',
  type = 'button',
  children,
  ...sisa
}) {
  const kelas = ['tombol', `tombol--${jenis}`, className].filter(Boolean).join(' ');
  return (
    <button type={type} className={kelas} {...sisa}>
      {children}
    </button>
  );
}
