import HalamanSendiri from '../komponen/HalamanSendiri.jsx';

const DISIMPAN = [
  { data: 'Nama dan email dari Google', guna: 'Untuk masuk ke akunmu.' },
  {
    data: 'Nama makanan, waktu uji, hasil, dan angka warna',
    guna: 'Hanya setelah kamu menekan Simpan ke riwayat.',
  },
  { data: 'Nama tampilan', guna: 'Hanya kalau kamu mengisinya di halaman Akun.' },
];

const TIDAK_DISIMPAN = [
  'Foto strip. Fotonya dibaca di HP dan tidak dikirim ke mana pun.',
  'Lokasi, kontak, dan nama pedagang.',
];

export default function Privasi() {
  return (
    <HalamanSendiri
      judul="Privasi"
      keterangan="Sementara, belum ditinjau tim."
      kembali={{ href: '#/masuk', label: 'Kembali' }}
    >
      <section>
        <h2 className="mb-2 text-subjudul">Yang disimpan</h2>
        <dl className="kartu px-[18px]">
          {DISIMPAN.map(({ data, guna }) => (
            <div
              key={data}
              className="border-b border-garis-pemisah py-4 last:border-b-0"
            >
              <dt className="font-bold">{data}</dt>
              <dd className="mt-0.5 text-tinta-redup">{guna}</dd>
            </div>
          ))}
        </dl>
      </section>
      <section>
        <h2 className="mb-2 text-subjudul">Yang tidak disimpan</h2>
        <ul className="kartu px-[18px]">
          {TIDAK_DISIMPAN.map((isi) => (
            <li key={isi} className="border-b border-garis-pemisah py-4 last:border-b-0">
              {isi}
            </li>
          ))}
        </ul>
      </section>
      <section>
        <h2 className="mb-2 text-subjudul">Siapa yang bisa melihat</h2>
        <p>
          Lewat aplikasi, riwayatmu hanya bisa dibuka dari akunmu sendiri. Pengelola
          database TILIK secara teknis bisa mengaksesnya. Datanya disimpan di layanan
          Supabase.
        </p>
      </section>
      <section>
        <h2 className="mb-2 text-subjudul">Menghapus data</h2>
        <p>
          Kamu bisa menghapus satu hasil, semua riwayat, atau seluruh akun kapan saja
          lewat halaman Riwayat dan Akun.
        </p>
      </section>
    </HalamanSendiri>
  );
}
