export default function Menu({ rute }) {
  const ujiAktif = rute === '/panduan' || rute === '/scan' || rute === '/hasil';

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
        href="#/panduan"
        aria-current={ujiAktif ? 'page' : undefined}
      >
        Uji
      </a>
      <a
        className="menu__tautan"
        href="#/edukasi"
        aria-current={rute === '/edukasi' ? 'page' : undefined}
      >
        Edukasi
      </a>
    </nav>
  );
}
