export default function Lipatan({
  judul,
  children,
  edukasi = false,
  terbuka = false,
}) {
  return (
    <details
      className={edukasi ? 'lipatan lipatan--edukasi' : 'lipatan'}
      open={edukasi && terbuka ? true : undefined}
    >
      <summary
        className={
          edukasi ? 'lipatan__ringkas lipatan__ringkas--edukasi' : 'lipatan__ringkas'
        }
      >
        <span>{judul}</span>
        {edukasi && (
          <svg
            className="lipatan__ikon"
            aria-hidden="true"
            viewBox="0 0 20 20"
            width="20"
            height="20"
          >
            <path
              className="lipatan__datar"
              d="M2 10 H18"
              stroke="currentColor"
              strokeWidth="3"
            />
            <path
              className="lipatan__tegak"
              d="M10 2 V18"
              stroke="currentColor"
              strokeWidth="3"
            />
          </svg>
        )}
      </summary>
      <div className="lipatan__isi">{children}</div>
    </details>
  );
}
