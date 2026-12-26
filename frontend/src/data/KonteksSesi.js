import { createContext, useContext } from 'react';

export const KonteksSesi = createContext(null);

/**
 * keadaan: 'memuat' | 'keluar' | 'masuk'. akun berisi id dan email saat 'masuk'.
 */
export function useSesi() {
  return useContext(KonteksSesi);
}
