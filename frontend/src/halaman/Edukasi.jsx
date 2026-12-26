import Lipatan from '../komponen/Lipatan.jsx';
import { EDUKASI } from '../data/edukasi.js';

export default function Edukasi() {
  return (
    <main className="halaman edukasi">
      <div className="edukasi__kiri">
        <h1 className="edukasi__judul" tabIndex={-1}>
          Kenali bahannya
        </h1>
        <p className="edukasi__pembuka">Tekan pertanyaan untuk membuka jawabannya.</p>
      </div>
      <div className="edukasi__kanan">
        {EDUKASI.map((butir) => (
          <Lipatan
            key={butir.tanya}
            judul={butir.tanya}
            edukasi
            terbuka={butir.terbuka}
          >
            <p className="edukasi__jawab">{butir.jawab}</p>
            <p className="edukasi__sumber">{butir.sumber}</p>
          </Lipatan>
        ))}
      </div>
    </main>
  );
}
