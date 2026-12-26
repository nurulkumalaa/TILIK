import { useEffect, useRef } from 'react';
import { amatiMuncul } from '../lib/muncul.js';

/**
 * Isi yang masuk pelan saat tergulir ke layar. Gerakannya ada di gaya/muncul.css.
 * @param {'bawah'|'kiri'|'kanan'|'kecil'} [props.dari]
 * @param {number} [props.jeda] milidetik, di semua ukuran layar
 * @param {number} [props.jedaLaptop] milidetik tambahan saat isinya berjajar di laptop
 */
export default function Muncul({
  sebagai: Elemen = 'div',
  dari = 'bawah',
  jeda = 0,
  jedaLaptop = 0,
  children,
  ...sisa
}) {
  const elemenRef = useRef(null);

  useEffect(() => amatiMuncul(elemenRef.current), []);

  return (
    <Elemen
      ref={elemenRef}
      data-muncul={dari}
      style={{ '--jeda': `${jeda}ms`, '--jeda-laptop': `${jedaLaptop}ms` }}
      {...sisa}
    >
      {children}
    </Elemen>
  );
}
