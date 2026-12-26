let acaraPasang = null;
let terpasang = false;
let sudahMulai = false;
const pendengar = new Set();

function beriTahu() {
  pendengar.forEach((fungsi) => fungsi(ambilStatusPasang()));
}

export function adalahIos(nav = typeof navigator !== 'undefined' ? navigator : undefined) {
  if (!nav) {
    return false;
  }

  const agen = nav.userAgent || '';
  if (/iPhone|iPad|iPod/i.test(agen)) {
    return true;
  }

  return nav.platform === 'MacIntel' && (nav.maxTouchPoints || 0) > 1;
}

export function sudahTerpasang(win = typeof window !== 'undefined' ? window : undefined) {
  if (!win) {
    return false;
  }

  if (win.navigator?.standalone === true) {
    return true;
  }

  if (typeof win.matchMedia === 'function') {
    return win.matchMedia('(display-mode: standalone)').matches;
  }

  return false;
}

export function ambilStatusPasang() {
  return {
    bisaPasang: acaraPasang !== null,
    ios: adalahIos(),
    terpasang: terpasang || sudahTerpasang(),
  };
}

export function mulaiPasang() {
  if (sudahMulai || typeof window === 'undefined') {
    return;
  }

  sudahMulai = true;
  terpasang = sudahTerpasang();

  window.addEventListener('beforeinstallprompt', (acara) => {
    acara.preventDefault();
    acaraPasang = acara;
    beriTahu();
  });

  window.addEventListener('appinstalled', () => {
    acaraPasang = null;
    terpasang = true;
    beriTahu();
  });
}

export function pantauPasang(fungsi) {
  pendengar.add(fungsi);
  return () => {
    pendengar.delete(fungsi);
  };
}

export async function mintaPasang() {
  if (!acaraPasang) {
    return null;
  }

  const acara = acaraPasang;
  acaraPasang = null;
  await acara.prompt();
  const hasil = await acara.userChoice;

  if (hasil?.outcome === 'accepted') {
    terpasang = true;
  }

  beriTahu();
  return hasil?.outcome || null;
}
