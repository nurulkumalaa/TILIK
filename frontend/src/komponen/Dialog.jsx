import { useEffect, useId, useRef } from 'react';

/** Jendela tanya. Fokus dan tombol Esc diurus oleh elemen dialog bawaan browser. */
export default function Dialog({ judul, onTutup, children }) {
  const ref = useRef(null);
  const id = useId();

  useEffect(() => {
    const dialog = ref.current;
    dialog.showModal();
    return () => dialog.close();
  }, []);

  return (
    <dialog
      ref={ref}
      aria-labelledby={id}
      onCancel={(peristiwa) => {
        peristiwa.preventDefault();
        onTutup();
      }}
      className="m-auto w-[calc(100%-40px)] max-w-[420px] animate-muncul rounded-panel bg-putih p-5 text-tinta backdrop:bg-[color-mix(in_srgb,var(--tinta)_55%,transparent)]"
    >
      <h2 id={id} className="text-subjudul">
        {judul}
      </h2>
      {children}
    </dialog>
  );
}
