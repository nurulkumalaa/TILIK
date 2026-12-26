export const TEKS_KATEGORI = {
  tidakTerindikasi: {
    nama: 'Tidak terindikasi',
    simbol: '○',
    kalimat:
      'Perubahan warna tidak terbaca. Ini belum membuktikan makanan bebas dari bahan tersebut.',
  },
  meragukan: {
    nama: 'Meragukan',
    simbol: '△',
    kalimat: 'Warna sedikit berubah. Ulangi dengan strip baru.',
  },
  terindikasi: {
    nama: 'Terindikasi',
    simbol: '●',
    kalimat:
      'Warna berubah jelas. Jangan dikonsumsi dulu, dan pastikan lewat uji laboratorium.',
  },
  tidakDikenali: {
    nama: 'Warna tidak dikenali',
    simbol: '?',
    kalimat:
      'Warnanya di luar rentang strip. Cek posisi kotak atau ulangi dengan strip baru.',
  },
};

export const PESAN_FOTO_DITOLAK = {
  gelap: 'Foto terlalu gelap. Pindah ke tempat yang lebih terang.',
  silau: 'Foto terlalu silau. Jauhkan dari cahaya langsung, lalu foto ulang.',
  lampuBerwarna:
    'Cahaya lampu terlalu berwarna. Foto di dekat jendela atau di bawah lampu putih.',
  abuTidakSesuai:
    'Kotak Abu tidak terbaca dengan benar. Pastikan kotak Putih dan Abu sudah pas, dan kartu tidak kena bayangan.',
  tidakRata:
    'Warna di dalam kotak tidak rata. Geser kotak ke tengah warna, atau foto ulang tanpa bayangan.',
};
