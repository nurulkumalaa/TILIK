import { useState } from 'react';
import Dialog from './Dialog.jsx';
import Pesan from './Pesan.jsx';
import Tombol from './Tombol.jsx';

/** Meminta kepastian sebelum menghapus. Tombolnya terkunci sampai kotaknya dicentang. */
export default function DialogHapus({
  judul,
  tombol,
  persetujuan = 'Saya yakin ingin menghapusnya.',
  onSetuju,
  onTutup,
  children,
}) {
  const [yakin, setYakin] = useState(false);
  const [sibuk, setSibuk] = useState(false);
  const [galat, setGalat] = useState('');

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
        <label className="flex cursor-pointer items-start gap-3 rounded-tombol border-[1.5px] border-garis-tombol p-3.5 font-semibold has-checked:border-merah has-checked:bg-merah-pucat">
          <input
            type="checkbox"
            checked={yakin}
            disabled={sibuk}
            onChange={(peristiwa) => setYakin(peristiwa.target.checked)}
            className="mt-0.5 size-[22px] flex-none cursor-pointer accent-merah"
          />
          <span>{persetujuan}</span>
        </label>
        <Pesan>{galat}</Pesan>
        <div className="flex flex-col gap-3">
          <Tombol jenis="hapus" onClick={setuju} disabled={sibuk || !yakin}>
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
