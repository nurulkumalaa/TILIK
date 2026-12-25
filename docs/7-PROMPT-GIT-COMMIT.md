# Prompt: Tulis git commit TILIK yang rapi

---

Review perubahan saya saat ini (staged dan unstaged) dan susun jadi commit yang rapi.

1. Rangkum apa yang benar-benar berubah dan kenapa, dikelompokkan berdasarkan intent.
2. Pecah jadi commit atomic, satu perubahan logis per commit. Kalau ada yang mencampur fix dan refactor, pisahkan.
3. Untuk tiap commit, tulis pesan Conventional Commits: `type(scope): ringkasan imperatif singkat`, di bawah 60 karakter, dalam bahasa Indonesia. Lalu baris kosong dan body yang menjelaskan KENAPA perubahan ini diperlukan beserta tradeoff-nya. Tandai breaking change dengan `BREAKING CHANGE:`.
4. Urutkan commit supaya repo tetap build dan test pass di setiap langkah.
5. Keluarkan perintah git yang persis dan berurutan, termasuk file mana masuk commit yang mana. Jangan jalankan sebelum saya setuju.
6. Setelah saya setuju, jalankan commit-nya, lalu `git push`. Repo: https://github.com/nurulkumalaa/TILIK.git

Tipe: feat, fix, refactor, perf, docs, test, chore, style, build, ci
Scope TILIK: warna, kalibrasi, scan, hasil, riwayat, panduan, edukasi, pwa, desain, auth, db, keamanan, docs

**Aturan khusus TILIK:**
- Perubahan angka di `kalibrasi.json` selalu commit sendiri. Body wajib menyebut sumber data, jumlah strip, dan versi lama ke versi baru.
- Perubahan `tervalidasi` menjadi `true` selalu commit sendiri. Body wajib berisi hasil metrik validasi.
- **Repo ini publik.** Sebelum commit, cari `sb_secret_`, `service_role`, `postgresql://`, dan kata sandi di semua perubahan. Bila ada, berhenti dan beri tahu saya.
- Perubahan `schema.prisma`, file migrasinya, dan `keamanan.sql` untuk tabel yang sama masuk satu commit, supaya tidak pernah ada tabel tanpa aturan akses.
- Periksa dulu supaya `.env`, foto strip pribadi, `node_modules`, dan `dist` tidak ikut.

Jangan pernah tulis pesan samar seperti "update", "fix stuff", "changes", atau "wip".

**Contoh yang benar:**

```
feat(kalibrasi): pakai data strip TILIK batch 1

Ganti acuan jurnal (literatur-1) dengan [jumlah] strip buatan tim,
karena strip jurnal lebih pucat dan warna kunyit TILIK selalu
ditolak. Versi menjadi tilik-1. tervalidasi tetap false sampai
uji dengan strip terpisah selesai.
```
