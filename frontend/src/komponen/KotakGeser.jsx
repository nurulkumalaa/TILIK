import { useRef } from 'react';
import { NAMA_KOTAK, batasiKotak, hitungGeometri } from '../lib/gambar.js';

const LABEL_KOTAK = {
  putih: 'Putih',
  abu: 'Abu',
  boraks: 'Boraks',
  formalin: 'Formalin',
};

export default function KotakGeser({ foto, posisi, onUbahKotak }) {
  const wadahRef = useRef(null);
  const geserRef = useRef(null);
  const { sisiKotak } = hitungGeometri(foto.lebar, foto.tinggi);

  function mulaiGeser(peristiwa, nama) {
    if (peristiwa.pointerType === 'mouse' && peristiwa.button !== 0) return;
    const wadah = wadahRef.current;
    if (!wadah) return;
    const bidang = wadah.getBoundingClientRect();
    if (!bidang.width || !bidang.height) return;

    peristiwa.currentTarget.setPointerCapture(peristiwa.pointerId);
    const titik = posisi[nama];
    geserRef.current = {
      id: peristiwa.pointerId,
      nama,
      awalX: peristiwa.clientX,
      awalY: peristiwa.clientY,
      titikX: titik.x,
      titikY: titik.y,
      skalaX: foto.lebar / bidang.width,
      skalaY: foto.tinggi / bidang.height,
    };
  }

  function lanjutGeser(peristiwa) {
    const geser = geserRef.current;
    if (!geser || geser.id !== peristiwa.pointerId) return;
    const x = geser.titikX + (peristiwa.clientX - geser.awalX) * geser.skalaX;
    const y = geser.titikY + (peristiwa.clientY - geser.awalY) * geser.skalaY;
    onUbahKotak(
      geser.nama,
      batasiKotak({ x, y }, sisiKotak, foto.lebar, foto.tinggi),
    );
  }

  function akhiriGeser(peristiwa) {
    const geser = geserRef.current;
    if (!geser || geser.id !== peristiwa.pointerId) return;
    geserRef.current = null;
  }

  function tekanTombol(peristiwa, nama) {
    const langkahX = foto.lebar * 0.01;
    const langkahY = foto.tinggi * 0.01;
    let selisihX = 0;
    let selisihY = 0;

    if (peristiwa.key === 'ArrowLeft') selisihX = -langkahX;
    else if (peristiwa.key === 'ArrowRight') selisihX = langkahX;
    else if (peristiwa.key === 'ArrowUp') selisihY = -langkahY;
    else if (peristiwa.key === 'ArrowDown') selisihY = langkahY;
    else return;

    peristiwa.preventDefault();
    const titik = posisi[nama];
    onUbahKotak(
      nama,
      batasiKotak(
        { x: titik.x + selisihX, y: titik.y + selisihY },
        sisiKotak,
        foto.lebar,
        foto.tinggi,
      ),
    );
  }

  function gayaKotak(nama) {
    const titik = posisi[nama];
    return {
      left: `${(titik.x / foto.lebar) * 100}%`,
      top: `${(titik.y / foto.tinggi) * 100}%`,
      width: `${(sisiKotak / foto.lebar) * 100}%`,
      height: `${(sisiKotak / foto.tinggi) * 100}%`,
    };
  }

  return (
    <div className="kotak-geser" ref={wadahRef}>
      <img
        className="kotak-geser__foto"
        src={foto.url}
        alt="Foto strip yang dipaskan"
        width={foto.lebar}
        height={foto.tinggi}
      />
      <div className="kotak-geser__lapis">
        {NAMA_KOTAK.map((nama) => (
          <button
            key={nama}
            type="button"
            className="kotak-geser__kotak"
            style={gayaKotak(nama)}
            aria-label={`Kotak ${LABEL_KOTAK[nama]}. Geser dengan tombol panah.`}
            onPointerDown={(peristiwa) => mulaiGeser(peristiwa, nama)}
            onPointerMove={lanjutGeser}
            onPointerUp={akhiriGeser}
            onPointerCancel={akhiriGeser}
            onLostPointerCapture={akhiriGeser}
            onKeyDown={(peristiwa) => tekanTombol(peristiwa, nama)}
          >
            <span className="kotak-geser__garis" aria-hidden="true" />
            <span className="kotak-geser__label" aria-hidden="true">
              {LABEL_KOTAK[nama]}
            </span>
          </button>
        ))}
      </div>
    </div>
  );
}
