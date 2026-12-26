import { useState } from 'react';
import Dialog from './Dialog.jsx';
import Isian from './Isian.jsx';
import Pesan from './Pesan.jsx';
import Tombol from './Tombol.jsx';

/**
 * Meminta kepastian sebelum menghapus. Bila kataKunci diisi, pengguna harus
 * mengetiknya dulu.
 */
export default function DialogHapus({
  judul,
  tombol,
  kataKunci = '',
  onSetuju,
  onTutup,
  children,
}) {
  const [ketikan, setKetikan] = useState('');
  const [sibuk, setSibuk] = useState(false);
  const [galat, setGalat] = useState('');
  const cocok = ketikan.trim().toUpperCase() === kataKunci;

  async function setuju() {
    setSibuk(true);
    setGalat('');
    try {
      await onSetuju();
    } catch (kesalahan) {
      setGalat(kesalahan.message);
      setSibuk(false);
    }
  }

  return (
    <Dialog judul={judul} onTutup={onTutup}>
      <div className="mt-2 flex flex-col gap-4">
        <div>{children}</div>
        {kataKunci && (
          <Isian
            label={`Ketik ${kataKunci} untuk melanjutkan`}
            nilai={ketikan}
            onUbah={setKetikan}
            autoCapitalize="characters"
          />
        )}
        <Pesan>{galat}</Pesan>
        <div className="flex flex-col gap-3">
          <Tombol jenis="hapus" onClick={setuju} disabled={sibuk || !cocok}>
            {sibuk ? 'Menghapus' : tombol}
          </Tombol>
          <Tombol jenis="kedua" onClick={onTutup} disabled={sibuk}>
            Batal
          </Tombol>
        </div>
      </div>
    </Dialog>
  );
}
