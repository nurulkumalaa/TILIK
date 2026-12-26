import { useEffect, useRef, useState } from 'react';
import Tombol from './Tombol.jsx';
import { fotoDariVideo } from '../lib/gambar.js';

const PESAN_KAMERA = {
  IZIN: 'Kamera tidak bisa dibuka. Izinkan kamera di pengaturan browser, atau pakai Pilih foto.',
  TIDAK_ADA: 'Kamera tidak ditemukan. Pakai Pilih foto.',
  TANPA_HTTPS: 'Kamera hanya bisa dibuka lewat alamat HTTPS. Pakai Pilih foto.',
  LAIN: 'Kamera tidak bisa dibuka. Tutup aplikasi lain yang memakai kamera, atau pakai Pilih foto.',
};

function pesanGagalKamera(galat) {
  const nama = galat?.name || '';
  if (
    nama === 'NotAllowedError' ||
    nama === 'PermissionDeniedError' ||
    nama === 'SecurityError'
  ) {
    return PESAN_KAMERA.IZIN;
  }
  if (
    nama === 'NotFoundError' ||
    nama === 'DevicesNotFoundError' ||
    nama === 'OverconstrainedError'
  ) {
    return PESAN_KAMERA.TIDAK_ADA;
  }
  return PESAN_KAMERA.LAIN;
}

function hentikanStream(stream) {
  if (!stream) return;
  stream.getTracks().forEach((track) => track.stop());
}

export default function Kamera({ onAmbil, onBatal, onGagal, children }) {
  const videoRef = useRef(null);
  const streamRef = useRef(null);
  const aktifRef = useRef(true);
  const onAmbilRef = useRef(onAmbil);
  const onBatalRef = useRef(onBatal);
  const onGagalRef = useRef(onGagal);
  const [siap, setSiap] = useState(false);
  const [mengambil, setMengambil] = useState(false);

  useEffect(() => {
    onAmbilRef.current = onAmbil;
    onBatalRef.current = onBatal;
    onGagalRef.current = onGagal;
  });

  useEffect(() => {
    aktifRef.current = true;
    const video = videoRef.current;
    let dibatalkan = false;

    function hentikan() {
      const stream = streamRef.current;
      streamRef.current = null;
      hentikanStream(stream);
    }

    function tandaiSiap() {
      if (dibatalkan) return;
      const elemen = videoRef.current;
      if (elemen && elemen.readyState >= 2 && elemen.videoWidth > 0) {
        setSiap(true);
      }
    }

    async function buka() {
      if (!window.isSecureContext || !navigator.mediaDevices?.getUserMedia) {
        if (!dibatalkan) onGagalRef.current(PESAN_KAMERA.TANPA_HTTPS);
        return;
      }

      let stream;
      try {
        stream = await navigator.mediaDevices.getUserMedia({
          audio: false,
          video: {
            facingMode: { ideal: 'environment' },
            width: { ideal: 1920 },
            height: { ideal: 1080 },
          },
        });
      } catch (galat) {
        if (!dibatalkan) onGagalRef.current(pesanGagalKamera(galat));
        return;
      }

      if (dibatalkan) {
        hentikanStream(stream);
        return;
      }

      streamRef.current = stream;
      if (!video) {
        hentikan();
        return;
      }

      video.muted = true;
      video.srcObject = stream;
      try {
        await video.play();
      } catch {
        if (dibatalkan) return;
        hentikan();
        onGagalRef.current(PESAN_KAMERA.LAIN);
        return;
      }
      tandaiSiap();
    }

    function saatSembunyi() {
      if (!document.hidden) return;
      dibatalkan = true;
      aktifRef.current = false;
      hentikan();
      onBatalRef.current();
    }

    function saatTinggal() {
      dibatalkan = true;
      aktifRef.current = false;
      hentikan();
    }

    document.addEventListener('visibilitychange', saatSembunyi);
    window.addEventListener('pagehide', saatTinggal);
    buka();

    return () => {
      dibatalkan = true;
      aktifRef.current = false;
      document.removeEventListener('visibilitychange', saatSembunyi);
      window.removeEventListener('pagehide', saatTinggal);
      hentikan();
      if (video) video.srcObject = null;
    };
  }, []);

  function cekSiap() {
    if (!aktifRef.current) return;
    const elemen = videoRef.current;
    if (elemen && elemen.readyState >= 2 && elemen.videoWidth > 0) {
      setSiap(true);
    }
  }

  async function ambilFoto() {
    if (!siap || mengambil) return;
    const elemen = videoRef.current;
    if (!elemen) return;

    setMengambil(true);
    try {
      const hasil = await fotoDariVideo(elemen);
      if (!aktifRef.current) {
        URL.revokeObjectURL(hasil.url);
        return;
      }
      const stream = streamRef.current;
      streamRef.current = null;
      hentikanStream(stream);
      onAmbilRef.current(hasil);
    } catch {
      if (!aktifRef.current) return;
      const stream = streamRef.current;
      streamRef.current = null;
      hentikanStream(stream);
      onGagalRef.current(PESAN_KAMERA.LAIN);
    }
  }

  return (
    <div className="flex flex-col gap-4 lg:contents">
      <div className="relative aspect-3/2 w-full lg:col-start-2 lg:row-[1/span_2] overflow-hidden rounded-panel bg-tinta outline outline-offset-[-1px] outline-garis-pemisah">
        <video
          ref={videoRef}
          className="absolute inset-0 size-full object-cover"
          autoPlay
          playsInline
          muted
          disablePictureInPicture
          aria-label="Pratinjau kamera"
          onLoadedData={cekSiap}
          onCanPlay={cekSiap}
          onPlaying={cekSiap}
        />
        {siap && (
          <div
            data-panduan-kamera
            className="pointer-events-none absolute top-1/2 left-1/2 aspect-[2.8] w-[88%] -translate-1/2 rounded-sm border-2 border-tinta outline-2 outline-putih"
            aria-hidden="true"
          />
        )}
        {!siap && (
          <p className="absolute inset-0 flex items-center justify-center bg-tinta p-4 text-center text-putih">
            Membuka kamera
          </p>
        )}
      </div>
      <div className="flex flex-col gap-4 lg:col-start-1 lg:row-start-2">
        <Tombol onClick={ambilFoto} disabled={!siap || mengambil}>
          Ambil foto
        </Tombol>
        {children}
      </div>
    </div>
  );
}
