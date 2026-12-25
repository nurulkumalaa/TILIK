# Prompt: Ubah kalibrasi strip TILIK jadi skill

Task yang paling sering berulang di proyek ini adalah **memperbarui kalibrasi setiap kali lab membuat batch strip baru**. Jalankan prompt ini setelah kamu menyelesaikannya satu kali, di chat yang sama.

---

Kita baru saja menyelesaikan satu task bersama. Ubah jadi reusable Skill supaya saya tidak perlu menjelaskannya lagi.

**Task-nya:** memperbarui `kalibrasi.json` TILIK dari CSV data strip baru, menentukan batas kategori, dan mengukur akurasinya.

Hasilkan:
1. **Nama**: singkat, action-oriented. Usulan: `kalibrasi-strip-tilik`.
2. **Deskripsi**: trigger yang presisi. Harus terpicu oleh "ada data strip baru", "update kalibrasi", "batch strip baru", "hitung akurasi strip". Tidak boleh terpicu oleh perubahan tampilan web, pertanyaan umum tentang boraks atau formalin, atau kalibrasi alat lain.
3. **Instructions**: bernomor, untuk model tanpa konteks sebelumnya. Sertakan apa yang dicek duluan, apa yang ditanyakan ke user, dan urutannya. Minimal mencakup:
   - Cek kolom CSV: `zona, kadar, satuan, ulangan, hp, cahaya, menit_baca, r, g, b`.
   - Pisahkan data kalibrasi dan data uji **per strip**, bukan per foto. Foto dari strip yang sama tidak boleh ada di kedua sisi.
   - Hitung median warna per kadar, lalu cek apakah perubahannya searah.
   - Tentukan `batas` dari sebaran kontrol 0 dan kadar terendah yang bisa dibedakan.
   - Ukur negatif palsu, positif palsu, konsistensi antar-HP, dan antar-cahaya pada data uji.
4. **Rules dan constraint**: tidak mengarang angka yang kosong, tidak membuang data aneh tanpa melapor, tidak menggeser batas setelah melihat hasil data uji, tidak mengubah `tervalidasi` menjadi `true` tanpa persetujuan saya.
5. **Output format**: template `kalibrasi.json` baru, tabel metrik, dan daftar data yang dicurigai.
6. **Contoh lengkap**: satu contoh input sampai output. Tandai jelas bahwa angkanya contoh.
7. **Failure mode**: 3–5 cara task ini biasa gagal dan cara menghindarinya. Misalnya satuan % dan ppm tertukar, kontrol 0 tidak ada, semua foto dari satu HP, atau warna berbalik arah di kadar tinggi.

Tulis supaya berdiri sendiri. Anggap pembacanya tidak tahu apa-apa soal project ini.
