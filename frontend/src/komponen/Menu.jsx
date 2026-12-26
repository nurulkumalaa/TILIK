export default function Menu({ rute }) {
  const ujiAktif = rute === '/panduan' || rute === '/scan' || rute === '/hasil';

  return (
    <nav className="menu" aria-label="Menu utama">
      <a
        className="menu__tautan"
        href="#/"
        aria-current={rute === '/' ? 'page' : undefined}
      >
        <svg
          className="menu__ikon"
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
          <path d="M4 11 L12 4 L20 11 V20 H14.5 V14.5 H9.5 V20 H4 Z" />
        </svg>
        <span>Beranda</span>
      </a>
      <a
        className="menu__tautan"
        href="#/panduan"
        aria-current={ujiAktif ? 'page' : undefined}
      >
        <svg
          className="menu__ikon"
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
          <rect x="5" y="5" width="14" height="16" rx="2" />
          <path d="M9 3.5 H15 V7 H9 Z" />
          <path d="M9 12 H15 M9 16 H13" />
        </svg>
        <span>Uji</span>
      </a>
      <a
        className="menu__tautan"
        href="#/edukasi"
        aria-current={rute === '/edukasi' ? 'page' : undefined}
      >
        <svg
          className="menu__ikon"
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
          <path d="M12 6.5 C10 5 7 4.5 3.5 5 V18.5 C7 18 10 18.5 12 20 C14 18.5 17 18 20.5 18.5 V5 C17 4.5 14 5 12 6.5 Z M12 6.5 V20" />
        </svg>
        <span>Edukasi</span>
      </a>
    </nav>
  );
}
