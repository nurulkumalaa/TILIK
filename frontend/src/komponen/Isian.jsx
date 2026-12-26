import { useId } from 'react';
import { PANJANG_NAMA } from '../lib/validasi.js';

export default function Isian({ label, nilai, onUbah, galat = '', ...sisa }) {
  const id = useId();
  return (
    <div>
      <label htmlFor={id} className="block font-bold">
        {label}
      </label>
      <input
        id={id}
        type="text"
        value={nilai}
        maxLength={PANJANG_NAMA}
        autoComplete="off"
        aria-invalid={galat ? true : undefined}
        aria-describedby={galat ? `${id}-galat` : undefined}
        onChange={(peristiwa) => onUbah(peristiwa.target.value)}
        className={`mt-2 h-[54px] w-full rounded-tombol border-[1.5px] bg-putih px-4 text-isi placeholder:text-tinta-redup ${
          galat ? 'border-merah' : 'border-garis'
        }`}
        {...sisa}
      />
      {galat && (
        <p id={`${id}-galat`} role="alert" className="mt-2 text-merah">
          {galat}
        </p>
      )}
    </div>
  );
}
