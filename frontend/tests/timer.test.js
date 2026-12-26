import test from 'node:test';
import assert from 'node:assert/strict';
import { WAKTU_TUNGGU_DETIK } from '../src/config.js';
import {
  KUNCI_WAKTU_TARGET,
  bacaWaktuTarget,
  formatMenitDetik,
  hapusWaktuTarget,
  periksaWaktuTarget,
  simpanWaktuTarget,
  sisaDetik,
} from '../src/lib/timer.js';

function pakaiSessionStorage(awal = {}) {
  const gudang = new Map(Object.entries(awal));
  globalThis.sessionStorage = {
    getItem: (kunci) => (gudang.has(kunci) ? gudang.get(kunci) : null),
    setItem: (kunci, nilai) => gudang.set(kunci, String(nilai)),
    removeItem: (kunci) => gudang.delete(kunci),
  };
  return gudang;
}

function withSessionStorage(awal, fn) {
  const asli = globalThis.sessionStorage;
  pakaiSessionStorage(awal);
  try {
    return fn();
  } finally {
    if (asli === undefined) {
      delete globalThis.sessionStorage;
    } else {
      globalThis.sessionStorage = asli;
    }
  }
}

test('sisa detik mengikuti waktu yang lewat walau layar sempat mati', () => {
  const mulai = 1_700_000_000_000;
  const target = mulai + WAKTU_TUNGGU_DETIK * 1000;

  assert.equal(sisaDetik(target, mulai), WAKTU_TUNGGU_DETIK);
  assert.equal(sisaDetik(target, mulai + 65_000), WAKTU_TUNGGU_DETIK - 65);
  assert.equal(sisaDetik(target, target - 1), 1);
});

test('sisa detik tidak pernah negatif', () => {
  const target = 1_700_000_000_000;
  assert.equal(sisaDetik(target, target), 0);
  assert.equal(sisaDetik(target, target + 60_000), 0);
  assert.equal(sisaDetik(Number.NaN, target), 0);
});

test('format menit:detik memakai dua digit detik', () => {
  assert.equal(formatMenitDetik(180), '3:00');
  assert.equal(formatMenitDetik(5), '0:05');
  assert.equal(formatMenitDetik(65), '1:05');
  assert.equal(formatMenitDetik(0), '0:00');
  assert.equal(formatMenitDetik(-10), '0:00');
});

test('periksa waktu target menolak nilai rusak, bukan angka, atau terlalu jauh', () => {
  const sekarang = 1_700_000_000_000;

  assert.equal(periksaWaktuTarget(sekarang + 60_000, sekarang), sekarang + 60_000);
  assert.equal(periksaWaktuTarget(sekarang - 60_000, sekarang), sekarang - 60_000);
  assert.equal(
    periksaWaktuTarget(sekarang + WAKTU_TUNGGU_DETIK * 1000, sekarang),
    sekarang + WAKTU_TUNGGU_DETIK * 1000,
  );

  assert.equal(
    periksaWaktuTarget(sekarang + (WAKTU_TUNGGU_DETIK + 1) * 1000, sekarang),
    null,
  );
  assert.equal(periksaWaktuTarget('180', sekarang), null);
  assert.equal(periksaWaktuTarget(null, sekarang), null);
  assert.equal(periksaWaktuTarget(Number.NaN, sekarang), null);
  assert.equal(periksaWaktuTarget(Number.POSITIVE_INFINITY, sekarang), null);
  assert.equal(periksaWaktuTarget({}, sekarang), null);
  assert.equal(periksaWaktuTarget(0, sekarang), null);
});

test('data tersimpan yang rusak dianggap belum mulai', () => {
  const sekarang = 1_700_000_000_000;

  withSessionStorage({ [KUNCI_WAKTU_TARGET]: 'bukan angka' }, () => {
    assert.equal(bacaWaktuTarget(sekarang), null);
  });

  for (const rusak of ['', '   ', '{', 'null', 'NaN', 'Infinity']) {
    withSessionStorage({ [KUNCI_WAKTU_TARGET]: rusak }, () => {
      assert.equal(bacaWaktuTarget(sekarang), null);
    });
  }

  const terlaluJauh = String(sekarang + (WAKTU_TUNGGU_DETIK + 5) * 1000);
  withSessionStorage({ [KUNCI_WAKTU_TARGET]: terlaluJauh }, () => {
    assert.equal(bacaWaktuTarget(sekarang), null);
  });
});

test('waktu target sah dibaca, disimpan, dan dihapus', () => {
  const sekarang = 1_700_000_000_000;
  const target = sekarang + 90_000;

  withSessionStorage({}, () => {
    simpanWaktuTarget(target);
    assert.equal(bacaWaktuTarget(sekarang), target);

    simpanWaktuTarget('bukan angka');
    assert.equal(bacaWaktuTarget(sekarang), target);

    hapusWaktuTarget();
    assert.equal(bacaWaktuTarget(sekarang), null);
  });
});

test('penyimpanan yang diblokir tidak membuat pembacaan gagal', () => {
  const asli = globalThis.sessionStorage;
  globalThis.sessionStorage = {
    getItem() {
      throw new Error('diblokir');
    },
    setItem() {
      throw new Error('diblokir');
    },
    removeItem() {
      throw new Error('diblokir');
    },
  };
  try {
    assert.equal(bacaWaktuTarget(1_700_000_000_000), null);
    assert.doesNotThrow(() => simpanWaktuTarget(1_700_000_090_000));
    assert.doesNotThrow(() => hapusWaktuTarget());
  } finally {
    if (asli === undefined) {
      delete globalThis.sessionStorage;
    } else {
      globalThis.sessionStorage = asli;
    }
  }
});
