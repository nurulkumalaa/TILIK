# TILIK

**Tes Identifikasi Lewat Indikator Kertas.** Web pendamping strip uji untuk skrining awal boraks dan formalin pada makanan. Proyek PKM-K.

> Status: tahap perancangan. Kalibrasi masih memakai data jurnal, jadi hasilnya belum boleh dipakai untuk menilai makanan.

## Isi folder

| Folder | Isi |
|---|---|
| [`frontend/`](frontend/README.md) | Aplikasi web React (Vite) + PWA |
| [`backend/`](backend/README.md) | Struktur tabel dan aturan akses Supabase |
| `docs/` | PRD, desain, standar, dan prompt |
| `data/` | Angka mentah dari jurnal |
| `.opencode/skills/` | [antislop](https://github.com/miqdadbadjuber/anti-slop) 4.1.7, lisensi MIT |

## Urutan pemakaian

| Urutan | File | Yang dilakukan |
|---|---|---|
| 1 | [`docs/0-SUMBER-DATA.md`](docs/0-SUMBER-DATA.md), `data/` | Cocokkan angka dengan jurnal |
| 2 | [`docs/1-PRD.md`](docs/1-PRD.md) | Bahas bagian 10 dengan tim |
| 3 | [`docs/2-DESIGN-BRIEF.md`](docs/2-DESIGN-BRIEF.md) | Setujui tampilannya |
| 4 | [`docs/11-SECURITY-STANDARDS.md`](docs/11-SECURITY-STANDARDS.md), [`docs/12-CODING-STANDARDS.md`](docs/12-CODING-STANDARDS.md) | Baca sebelum menulis kode |
| 5 | [`docs/2b-PROMPT-BANGUN-APLIKASI.md`](docs/2b-PROMPT-BANGUN-APLIKASI.md) | Bangun aplikasi, tahap 1–5 |
| 6 | [`docs/9-DATABASE-ARCHITECTURE.md`](docs/9-DATABASE-ARCHITECTURE.md), [`docs/10-PRISMA-SCHEMA.md`](docs/10-PRISMA-SCHEMA.md) | Siapkan Supabase, lalu lanjut tahap 6–7 |
| 7 | [`docs/3-PROMPT-AUDIT-KEAMANAN.md`](docs/3-PROMPT-AUDIT-KEAMANAN.md) | Sebelum online |
| 8 | [`docs/5-PROMPT-E2E-PLAYWRIGHT.md`](docs/5-PROMPT-E2E-PLAYWRIGHT.md) | Setelah audit beres |

Kapan saja: [debug](docs/4-PROMPT-DEBUG.md), [bersihkan kode](docs/6-PROMPT-BERSIHKAN-KODE.md), [git commit](docs/7-PROMPT-GIT-COMMIT.md), [jadikan skill](docs/8-PROMPT-JADIKAN-SKILL.md).
