import { useState } from 'react';
import { rapikanNama } from '../lib/validasi.js';
import Dialog from './Dialog.jsx';
import Isian from './Isian.jsx';
import Tombol from './Tombol.jsx';

export default function DialogNama({ awal, onSimpan, onTutup }) {
  const [nama, setNama] = useState(awal);
  const [sibuk, setSibuk] = useState(false);
  const [galat, setGalat] = useState('');

  async function simpan(peristiwa) {
    peristiwa.preventDefault();
    const rapi = rapikanNama(nama);
    if (!rapi) {
      setGalat('Isi nama makanannya dulu.');
      return;
    }
    setSibuk(true);
    setGalat('');
    try {
      await onSimpan(rapi);
    } catch (kesalahan) {
      setGalat(kesalahan.message);
      setSibuk(false);
    }
  }

  return (
    <Dialog judul="Ubah nama" onTutup={onTutup}>
      <form onSubmit={simpan} className="mt-3 flex flex-col gap-4">
        <Isian label="Nama makanan" nilai={nama} onUbah={setNama} galat={galat} />
        <div className="flex flex-col gap-3">
          <Tombol type="submit" disabled={sibuk}>
            {sibuk ? 'Menyimpan' : 'Simpan nama'}
          </Tombol>
          <Tombol jenis="kedua" onClick={onTutup} disabled={sibuk}>
            Batal
          </Tombol>
        </div>
      </form>
    </Dialog>
  );
}
