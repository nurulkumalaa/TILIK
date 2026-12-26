export default function Menu({ rute }) {
  const ujiAktif = rute === '/scan' || rute === '/hasil';

  return (
    <nav className="menu" aria-label="Menu utama">
      <a
        className="menu__tautan"
        href="#/"
        aria-current={rute === '/' ? 'page' : undefined}
      >
        Beranda
      </a>
      <a
        className="menu__tautan"
        href="#/scan"
        aria-current={ujiAktif ? 'page' : undefined}
      >
        Uji
      </a>
    </nav>
  );
}
