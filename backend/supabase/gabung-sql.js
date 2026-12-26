// Menggabungkan migrasi, keamanan, dan data awal menjadi satu file yang bisa
// ditempel ke SQL Editor Supabase. Jalankan `npm run db:gabung` setiap kali
// salah satu sumbernya berubah.
import { createHash } from 'node:crypto';
import { readFileSync, readdirSync, writeFileSync } from 'node:fs';
import { dirname, join } from 'node:path';
import { fileURLToPath } from 'node:url';

const FOLDER = dirname(fileURLToPath(import.meta.url));
const MIGRASI = join(FOLDER, '..', 'prisma', 'migrations');
const baca = (alamat) => readFileSync(alamat, 'utf8').replace(/\r\n/g, '\n');
// Setiap sumber punya begin/commit sendiri. Di file gabungan cukup satu.
const tanpaTransaksi = (sql) => sql.replace(/^(begin|commit);\n?/gm, '');

const migrasi = readdirSync(MIGRASI, { withFileTypes: true })
  .filter((butir) => butir.isDirectory())
  .map((butir) => butir.name)
  .sort()
  .map((nama) => ({ nama, sql: baca(join(MIGRASI, nama, 'migration.sql')) }));

const catatan = migrasi.map(({ nama, sql }) => {
  const sidik = createHash('sha256').update(sql).digest('hex');
  return `insert into public._prisma_migrations (id, checksum, finished_at, migration_name, applied_steps_count)
values (gen_random_uuid()::text, '${sidik}', now(), '${nama}', 1);`;
});

const isi = `-- DIBUAT OTOMATIS oleh gabung-sql.js. Jangan diubah langsung.
-- Menyiapkan database TILIK dari kosong: tabel, aturan keamanan, dan kalibrasi awal.
-- Tempel seluruh isinya di SQL Editor Supabase, lalu Run. Cukup sekali.
-- Bila ada yang gagal, semuanya dibatalkan, jadi database tidak setengah jadi.
begin;

${migrasi.map(({ sql }) => sql).join('\n')}
-- Catatan supaya Prisma tahu migrasi di atas sudah terpasang.
create table public._prisma_migrations (
  id varchar(36) primary key not null,
  checksum varchar(64) not null,
  finished_at timestamptz,
  migration_name varchar(255) not null,
  logs text,
  rolled_back_at timestamptz,
  started_at timestamptz not null default now(),
  applied_steps_count integer not null default 0
);
${catatan.join('\n')}

${tanpaTransaksi(baca(join(FOLDER, 'keamanan.sql')))}
${tanpaTransaksi(baca(join(FOLDER, 'data-awal.sql')))}
commit;
select 'DATABASE SIAP' as hasil;
`;

writeFileSync(join(FOLDER, 'siapkan-database.sql'), isi);
