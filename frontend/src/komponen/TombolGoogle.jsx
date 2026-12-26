/** Mengikuti panduan merek Google: logo berwarna asli di atas latar putih. */
export default function TombolGoogle({ children, ...sisa }) {
  return (
    <button
      type="button"
      className="flex min-h-14 w-full items-center justify-center gap-3 rounded-tombol border-[1.5px] border-garis bg-putih px-5 font-bold text-tinta shadow-kartu transition-[background-color,transform] duration-150 hover:bg-emas-pucat active:translate-y-px disabled:cursor-not-allowed disabled:text-tinta-redup"
      {...sisa}
    >
      <img src="/google.svg" alt="" width="22" height="22" className="flex-none" />
      {children}
    </button>
  );
}
