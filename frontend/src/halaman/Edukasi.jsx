import Lipatan from '../komponen/Lipatan.jsx';
import Muncul from '../komponen/Muncul.jsx';
import { EDUKASI } from '../data/edukasi.js';

export default function Edukasi() {
  return (
    <section
      id="edukasi"
      aria-labelledby="judul-edukasi"
      className="bagian pt-5 pb-7 lg:grid lg:grid-cols-[349px_minmax(0,1fr)] lg:gap-x-[72px] lg:py-14 lg:text-lg lg:leading-7"
    >
      <Muncul dari="kiri">
        <h2 id="judul-edukasi" className="judul-bagian" data-judul tabIndex={-1}>
          Kenali bahannya
        </h2>
        <p className="mt-3 mb-4 lg:mt-4 lg:mb-0">
          Tekan pertanyaan untuk membuka jawabannya.
        </p>
      </Muncul>
      <div className="flex min-w-0 flex-col gap-3">
        {EDUKASI.map((butir, indeks) => (
          <Muncul key={butir.tanya} jedaLaptop={indeks * 100}>
            <Lipatan judul={butir.tanya} edukasi terbuka={butir.terbuka}>
              <p className="pb-4 lg:max-w-[620px]">{butir.jawab}</p>
            </Lipatan>
          </Muncul>
        ))}
      </div>
    </section>
  );
}
