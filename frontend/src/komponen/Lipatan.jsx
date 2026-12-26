export default function Lipatan({ judul, children }) {
  return (
    <details className="lipatan">
      <summary className="lipatan__ringkas">{judul}</summary>
      <div className="lipatan__isi">{children}</div>
    </details>
  );
}
