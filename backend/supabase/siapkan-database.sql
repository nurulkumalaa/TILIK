-- DIBUAT OTOMATIS oleh gabung-sql.js. Jangan diubah langsung.
-- Menyiapkan database TILIK dari kosong: tabel, aturan keamanan, dan kalibrasi awal.
-- Tempel seluruh isinya di SQL Editor Supabase, lalu Run. Cukup sekali.
-- Bila ada yang gagal, semuanya dibatalkan, jadi database tidak setengah jadi.
begin;

-- CreateSchema
CREATE SCHEMA IF NOT EXISTS "public";

-- CreateEnum
CREATE TYPE "peran_tim" AS ENUM ('ADMIN', 'LAB', 'KONTEN');

-- CreateEnum
CREATE TYPE "zona" AS ENUM ('BORAKS', 'FORMALIN');

-- CreateEnum
CREATE TYPE "metode_baca" AS ENUM ('LAB', 'MAGENTA');

-- CreateEnum
CREATE TYPE "kategori" AS ENUM ('TIDAK_TERINDIKASI', 'MERAGUKAN', 'TERINDIKASI', 'TIDAK_DIKENALI');

-- CreateEnum
CREATE TYPE "kelompok_data" AS ENUM ('KALIBRASI', 'UJI');

-- CreateTable
CREATE TABLE "profil" (
    "id" UUID NOT NULL,
    "nama_tampilan" VARCHAR(60),
    "dibuat_pada" TIMESTAMPTZ(3) NOT NULL DEFAULT CURRENT_TIMESTAMP,
    "diperbarui_pada" TIMESTAMPTZ(3) NOT NULL DEFAULT CURRENT_TIMESTAMP,

    CONSTRAINT "profil_pkey" PRIMARY KEY ("id")
);

-- CreateTable
CREATE TABLE "anggota_tim" (
    "profil_id" UUID NOT NULL,
    "peran" "peran_tim" NOT NULL,
    "dibuat_pada" TIMESTAMPTZ(3) NOT NULL DEFAULT CURRENT_TIMESTAMP,

    CONSTRAINT "anggota_tim_pkey" PRIMARY KEY ("profil_id")
);

-- CreateTable
CREATE TABLE "hasil_uji" (
    "id" UUID NOT NULL,
    "profil_id" UUID NOT NULL,
    "versi_id" UUID NOT NULL,
    "makanan" VARCHAR(60) NOT NULL,
    "diuji_pada" TIMESTAMPTZ(3) NOT NULL,
    "dibuat_pada" TIMESTAMPTZ(3) NOT NULL DEFAULT CURRENT_TIMESTAMP,

    CONSTRAINT "hasil_uji_pkey" PRIMARY KEY ("id")
);

-- CreateTable
CREATE TABLE "pembacaan_zona" (
    "hasil_id" UUID NOT NULL,
    "zona" "zona" NOT NULL,
    "kategori" "kategori" NOT NULL,
    "skor" SMALLINT NOT NULL,
    "jarak" SMALLINT,
    "rgb_asli" SMALLINT[],
    "rgb" SMALLINT[],

    CONSTRAINT "pembacaan_zona_pkey" PRIMARY KEY ("hasil_id","zona")
);

-- CreateTable
CREATE TABLE "versi_kalibrasi" (
    "id" UUID NOT NULL DEFAULT gen_random_uuid(),
    "kode" VARCHAR(40) NOT NULL,
    "tervalidasi" BOOLEAN NOT NULL DEFAULT false,
    "catatan" TEXT,
    "dibuat_pada" TIMESTAMPTZ(3) NOT NULL DEFAULT CURRENT_TIMESTAMP,
    "diterbitkan_pada" TIMESTAMPTZ(3),

    CONSTRAINT "versi_kalibrasi_pkey" PRIMARY KEY ("id")
);

-- CreateTable
CREATE TABLE "aturan_zona" (
    "id" UUID NOT NULL DEFAULT gen_random_uuid(),
    "versi_id" UUID NOT NULL,
    "zona" "zona" NOT NULL,
    "metode" "metode_baca" NOT NULL,
    "satuan" VARCHAR(40) NOT NULL,
    "sumber" TEXT NOT NULL,
    "batas_bawah" SMALLINT NOT NULL,
    "batas_atas" SMALLINT NOT NULL,
    "jarak_maks" SMALLINT NOT NULL,

    CONSTRAINT "aturan_zona_pkey" PRIMARY KEY ("id")
);

-- CreateTable
CREATE TABLE "titik_kalibrasi" (
    "id" UUID NOT NULL DEFAULT gen_random_uuid(),
    "aturan_id" UUID NOT NULL,
    "kadar" DECIMAL(10,3) NOT NULL,
    "skor" SMALLINT NOT NULL,
    "lab" DECIMAL(6,2)[],
    "magenta" DECIMAL(5,2),
    "rgb" SMALLINT[],

    CONSTRAINT "titik_kalibrasi_pkey" PRIMARY KEY ("id")
);

-- CreateTable
CREATE TABLE "pengaturan_aplikasi" (
    "id" SMALLINT NOT NULL DEFAULT 1,
    "kalibrasi_aktif_id" UUID NOT NULL,
    "diperbarui_pada" TIMESTAMPTZ(3) NOT NULL DEFAULT CURRENT_TIMESTAMP,

    CONSTRAINT "pengaturan_aplikasi_pkey" PRIMARY KEY ("id")
);

-- CreateTable
CREATE TABLE "batch_strip" (
    "id" UUID NOT NULL DEFAULT gen_random_uuid(),
    "kode" VARCHAR(40) NOT NULL,
    "dibuat_tgl" DATE NOT NULL,
    "catatan" TEXT,
    "dibuat_pada" TIMESTAMPTZ(3) NOT NULL DEFAULT CURRENT_TIMESTAMP,

    CONSTRAINT "batch_strip_pkey" PRIMARY KEY ("id")
);

-- CreateTable
CREATE TABLE "strip_uji" (
    "id" UUID NOT NULL DEFAULT gen_random_uuid(),
    "batch_id" UUID NOT NULL,
    "zona" "zona" NOT NULL,
    "kadar" DECIMAL(10,3) NOT NULL,
    "satuan" VARCHAR(40) NOT NULL,
    "ulangan" SMALLINT NOT NULL,
    "kelompok" "kelompok_data" NOT NULL,

    CONSTRAINT "strip_uji_pkey" PRIMARY KEY ("id")
);

-- CreateTable
CREATE TABLE "foto_lab" (
    "id" UUID NOT NULL DEFAULT gen_random_uuid(),
    "strip_id" UUID NOT NULL,
    "hp" VARCHAR(60) NOT NULL,
    "cahaya" VARCHAR(40) NOT NULL,
    "menit_baca" DECIMAL(5,1) NOT NULL,
    "rgb_asli" SMALLINT[],
    "rgb" SMALLINT[],
    "dibuat_pada" TIMESTAMPTZ(3) NOT NULL DEFAULT CURRENT_TIMESTAMP,

    CONSTRAINT "foto_lab_pkey" PRIMARY KEY ("id")
);

-- CreateTable
CREATE TABLE "artikel_edukasi" (
    "id" UUID NOT NULL DEFAULT gen_random_uuid(),
    "slug" VARCHAR(80) NOT NULL,
    "judul" VARCHAR(120) NOT NULL,
    "isi" TEXT NOT NULL,
    "sumber" TEXT NOT NULL,
    "urutan" SMALLINT NOT NULL DEFAULT 0,
    "terbit" BOOLEAN NOT NULL DEFAULT false,
    "diperbarui_pada" TIMESTAMPTZ(3) NOT NULL DEFAULT CURRENT_TIMESTAMP,

    CONSTRAINT "artikel_edukasi_pkey" PRIMARY KEY ("id")
);

-- CreateIndex
CREATE INDEX "hasil_uji_profil_id_diuji_pada_idx" ON "hasil_uji"("profil_id", "diuji_pada" DESC);

-- CreateIndex
CREATE INDEX "hasil_uji_versi_id_idx" ON "hasil_uji"("versi_id");

-- CreateIndex
CREATE UNIQUE INDEX "versi_kalibrasi_kode_key" ON "versi_kalibrasi"("kode");

-- CreateIndex
CREATE UNIQUE INDEX "aturan_zona_versi_id_zona_key" ON "aturan_zona"("versi_id", "zona");

-- CreateIndex
CREATE UNIQUE INDEX "titik_kalibrasi_aturan_id_kadar_key" ON "titik_kalibrasi"("aturan_id", "kadar");

-- CreateIndex
CREATE INDEX "pengaturan_aplikasi_kalibrasi_aktif_id_idx" ON "pengaturan_aplikasi"("kalibrasi_aktif_id");

-- CreateIndex
CREATE UNIQUE INDEX "batch_strip_kode_key" ON "batch_strip"("kode");

-- CreateIndex
CREATE UNIQUE INDEX "strip_uji_batch_id_zona_kadar_satuan_ulangan_key" ON "strip_uji"("batch_id", "zona", "kadar", "satuan", "ulangan");

-- CreateIndex
CREATE INDEX "foto_lab_strip_id_idx" ON "foto_lab"("strip_id");

-- CreateIndex
CREATE UNIQUE INDEX "artikel_edukasi_slug_key" ON "artikel_edukasi"("slug");

-- CreateIndex
CREATE INDEX "artikel_edukasi_terbit_urutan_idx" ON "artikel_edukasi"("terbit", "urutan");

-- AddForeignKey
ALTER TABLE "anggota_tim" ADD CONSTRAINT "anggota_tim_profil_id_fkey" FOREIGN KEY ("profil_id") REFERENCES "profil"("id") ON DELETE CASCADE ON UPDATE CASCADE;

-- AddForeignKey
ALTER TABLE "hasil_uji" ADD CONSTRAINT "hasil_uji_profil_id_fkey" FOREIGN KEY ("profil_id") REFERENCES "profil"("id") ON DELETE CASCADE ON UPDATE CASCADE;

-- AddForeignKey
ALTER TABLE "hasil_uji" ADD CONSTRAINT "hasil_uji_versi_id_fkey" FOREIGN KEY ("versi_id") REFERENCES "versi_kalibrasi"("id") ON DELETE RESTRICT ON UPDATE CASCADE;

-- AddForeignKey
ALTER TABLE "pembacaan_zona" ADD CONSTRAINT "pembacaan_zona_hasil_id_fkey" FOREIGN KEY ("hasil_id") REFERENCES "hasil_uji"("id") ON DELETE CASCADE ON UPDATE CASCADE;

-- AddForeignKey
ALTER TABLE "aturan_zona" ADD CONSTRAINT "aturan_zona_versi_id_fkey" FOREIGN KEY ("versi_id") REFERENCES "versi_kalibrasi"("id") ON DELETE CASCADE ON UPDATE CASCADE;

-- AddForeignKey
ALTER TABLE "titik_kalibrasi" ADD CONSTRAINT "titik_kalibrasi_aturan_id_fkey" FOREIGN KEY ("aturan_id") REFERENCES "aturan_zona"("id") ON DELETE CASCADE ON UPDATE CASCADE;

-- AddForeignKey
ALTER TABLE "pengaturan_aplikasi" ADD CONSTRAINT "pengaturan_aplikasi_kalibrasi_aktif_id_fkey" FOREIGN KEY ("kalibrasi_aktif_id") REFERENCES "versi_kalibrasi"("id") ON DELETE RESTRICT ON UPDATE CASCADE;

-- AddForeignKey
ALTER TABLE "strip_uji" ADD CONSTRAINT "strip_uji_batch_id_fkey" FOREIGN KEY ("batch_id") REFERENCES "batch_strip"("id") ON DELETE CASCADE ON UPDATE CASCADE;

-- AddForeignKey
ALTER TABLE "foto_lab" ADD CONSTRAINT "foto_lab_strip_id_fkey" FOREIGN KEY ("strip_id") REFERENCES "strip_uji"("id") ON DELETE CASCADE ON UPDATE CASCADE;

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
insert into public._prisma_migrations (id, checksum, finished_at, migration_name, applied_steps_count)
values (gen_random_uuid()::text, '47fd56510249200fbf7b3f27439e41e2a3d20375437df7453a78195fb535eb9b', now(), '20261226000000_awal', 1);

-- Aturan keamanan TILIK. Jalankan SETELAH migrasi Prisma, setiap kali struktur tabel berubah.
-- Aman dijalankan berulang kali.

-- ========== 1. Kunci semua tabel dulu ==========
do $$
declare t text;
begin
  for t in select tablename from pg_tables where schemaname = 'public' loop
    execute format('alter table public.%I enable row level security', t);
    execute format('revoke all on table public.%I from anon, authenticated', t);
  end loop;
end $$;

-- Tabel baru di masa depan juga terkunci sampai izinnya ditulis di file ini.
alter default privileges in schema public revoke all on tables from anon, authenticated;
alter default privileges in schema public revoke execute on functions from public, anon, authenticated;

-- ========== 2. Fungsi bantu di skema yang tidak terbuka ke API ==========
create schema if not exists privat;
revoke all on schema privat from public;
grant usage on schema privat to authenticated;

create or replace function privat.punya_peran(variadic daftar public.peran_tim[])
returns boolean language sql stable security definer set search_path = '' as $$
  select exists (
    select 1 from public.anggota_tim a
    where a.profil_id = (select auth.uid()) and a.peran = any (daftar)
  );
$$;
revoke execute on function privat.punya_peran(public.peran_tim[]) from public, anon;
grant execute on function privat.punya_peran(public.peran_tim[]) to authenticated;

-- ========== 3. Profil mengikuti akun ==========
create or replace function privat.akun_dibuat()
returns trigger language plpgsql security definer set search_path = '' as $$
begin
  insert into public.profil (id) values (new.id) on conflict (id) do nothing;
  return new;
end $$;

create or replace function privat.akun_dihapus()
returns trigger language plpgsql security definer set search_path = '' as $$
begin
  delete from public.profil where id = old.id; -- riwayat ikut terhapus lewat cascade
  return old;
end $$;
revoke execute on function privat.akun_dibuat(), privat.akun_dihapus() from public, anon, authenticated;

drop trigger if exists tilik_akun_dibuat on auth.users;
create trigger tilik_akun_dibuat after insert on auth.users
  for each row execute function privat.akun_dibuat();
drop trigger if exists tilik_akun_dihapus on auth.users;
create trigger tilik_akun_dihapus after delete on auth.users
  for each row execute function privat.akun_dihapus();

-- ========== 4. Batas isi data ==========
-- Pemeriksaan ulang di database, karena data dari HP bisa diubah pengirimnya.
create or replace function privat.rgb_sah(warna smallint[])
returns boolean language sql immutable set search_path = '' as $$
  select coalesce(array_ndims(warna) = 1 and cardinality(warna) = 3
    and array_position(warna, null) is null
    and 0 <= all (warna) and 255 >= all (warna), false);
$$;
grant execute on function privat.rgb_sah(smallint[]) to authenticated;

alter table public.hasil_uji drop constraint if exists hasil_uji_makanan_cek;
alter table public.hasil_uji add constraint hasil_uji_makanan_cek check (char_length(btrim(makanan)) between 1 and 60);

alter table public.pembacaan_zona drop constraint if exists pembacaan_zona_nilai_cek;
alter table public.pembacaan_zona add constraint pembacaan_zona_nilai_cek
  check (skor between 0 and 100 and (jarak is null or jarak >= 0) and privat.rgb_sah(rgb_asli) and privat.rgb_sah(rgb));

alter table public.aturan_zona drop constraint if exists aturan_zona_batas_cek;
alter table public.aturan_zona add constraint aturan_zona_batas_cek
  check (batas_bawah > 0 and batas_bawah < batas_atas and batas_atas <= 100 and jarak_maks > 0);

alter table public.titik_kalibrasi drop constraint if exists titik_kalibrasi_nilai_cek;
alter table public.titik_kalibrasi add constraint titik_kalibrasi_nilai_cek
  check (kadar >= 0 and skor between 0 and 100 and privat.rgb_sah(rgb));

alter table public.foto_lab drop constraint if exists foto_lab_nilai_cek;
alter table public.foto_lab add constraint foto_lab_nilai_cek
  check (menit_baca >= 0 and privat.rgb_sah(rgb_asli) and privat.rgb_sah(rgb));

alter table public.strip_uji drop constraint if exists strip_uji_nilai_cek;
alter table public.strip_uji add constraint strip_uji_nilai_cek check (kadar >= 0 and ulangan > 0);

alter table public.pengaturan_aplikasi drop constraint if exists pengaturan_aplikasi_satu_baris;
alter table public.pengaturan_aplikasi add constraint pengaturan_aplikasi_satu_baris check (id = 1);

-- Batas 500 hasil per akun supaya database gratis tidak bisa dipenuhi satu orang.
create or replace function privat.batasi_hasil()
returns trigger language plpgsql security definer set search_path = '' as $$
begin
  perform pg_advisory_xact_lock(hashtextextended(new.profil_id::text, 0));
  if (select count(*) from public.hasil_uji where profil_id = new.profil_id) >= 500 then
    raise exception 'RIWAYAT_PENUH' using errcode = 'P0001';
  end if;
  return new;
end $$;
revoke execute on function privat.batasi_hasil() from public, anon, authenticated;
drop trigger if exists tilik_batasi_hasil on public.hasil_uji;
create trigger tilik_batasi_hasil before insert on public.hasil_uji
  for each row execute function privat.batasi_hasil();

create or replace function privat.catat_perubahan()
returns trigger language plpgsql set search_path = '' as $$
begin
  new.diperbarui_pada := now();
  return new;
end $$;
drop trigger if exists tilik_catat_profil on public.profil;
create trigger tilik_catat_profil before update on public.profil for each row execute function privat.catat_perubahan();
drop trigger if exists tilik_catat_artikel on public.artikel_edukasi;
create trigger tilik_catat_artikel before update on public.artikel_edukasi for each row execute function privat.catat_perubahan();
drop trigger if exists tilik_catat_pengaturan on public.pengaturan_aplikasi;
create trigger tilik_catat_pengaturan before update on public.pengaturan_aplikasi for each row execute function privat.catat_perubahan();

-- ========== 5. Izin dan policy ==========
-- Hapus policy lama supaya file ini selalu menjadi satu-satunya sumber.
do $$
declare p record;
begin
  for p in select tablename, policyname from pg_policies where schemaname = 'public' loop
    execute format('drop policy %I on public.%I', p.policyname, p.tablename);
  end loop;
end $$;

-- Profil: hanya milik sendiri.
grant select, update (nama_tampilan) on public.profil to authenticated;
create policy profil_baca on public.profil for select to authenticated using (id = (select auth.uid()));
create policy profil_ubah on public.profil for update to authenticated
  using (id = (select auth.uid())) with check (id = (select auth.uid()));

-- Anggota tim: hanya bisa membaca perannya sendiri. Penambahan lewat SQL Editor.
grant select on public.anggota_tim to authenticated;
create policy anggota_baca on public.anggota_tim for select to authenticated using (profil_id = (select auth.uid()));

-- Hasil uji: baca, buat, ganti nama makanan, dan hapus milik sendiri.
grant select, insert, delete, update (makanan) on public.hasil_uji to authenticated;
create policy hasil_baca on public.hasil_uji for select to authenticated using (profil_id = (select auth.uid()));
create policy hasil_buat on public.hasil_uji for insert to authenticated with check (
  profil_id = (select auth.uid())
  and exists (select 1 from public.versi_kalibrasi v where v.id = versi_id and v.diterbitkan_pada is not null)
);
create policy hasil_ubah on public.hasil_uji for update to authenticated
  using (profil_id = (select auth.uid())) with check (profil_id = (select auth.uid()));
create policy hasil_hapus on public.hasil_uji for delete to authenticated using (profil_id = (select auth.uid()));

-- Pembacaan zona: mengikuti pemilik hasilnya, tidak bisa diubah.
grant select, insert on public.pembacaan_zona to authenticated;
create policy pembacaan_baca on public.pembacaan_zona for select to authenticated using (
  exists (select 1 from public.hasil_uji h where h.id = hasil_id and h.profil_id = (select auth.uid()))
);
create policy pembacaan_buat on public.pembacaan_zona for insert to authenticated with check (
  exists (select 1 from public.hasil_uji h where h.id = hasil_id and h.profil_id = (select auth.uid()))
);

-- Kalibrasi: versi terbit bisa dibaca semua orang. Draf hanya untuk tim lab.
grant select on public.versi_kalibrasi, public.aturan_zona, public.titik_kalibrasi, public.pengaturan_aplikasi to anon, authenticated;
grant insert (kode, tervalidasi, catatan), update (kode, tervalidasi, catatan), delete on public.versi_kalibrasi to authenticated;
grant insert, update, delete on public.aturan_zona, public.titik_kalibrasi to authenticated;

create policy versi_baca on public.versi_kalibrasi for select to anon, authenticated using (diterbitkan_pada is not null);
create policy versi_baca_draf on public.versi_kalibrasi for select to authenticated using ((select privat.punya_peran('LAB', 'ADMIN')));
create policy versi_buat on public.versi_kalibrasi for insert to authenticated
  with check (diterbitkan_pada is null and (select privat.punya_peran('LAB', 'ADMIN')));
create policy versi_ubah on public.versi_kalibrasi for update to authenticated
  using (diterbitkan_pada is null and (select privat.punya_peran('LAB', 'ADMIN'))) with check (diterbitkan_pada is null);
create policy versi_hapus on public.versi_kalibrasi for delete to authenticated
  using (diterbitkan_pada is null and (select privat.punya_peran('LAB', 'ADMIN')));

-- Aturan dan titik ikut hak baca versinya, dan hanya bisa diubah selama masih draf.
create policy aturan_baca on public.aturan_zona for select to anon, authenticated using (
  exists (select 1 from public.versi_kalibrasi v where v.id = versi_id)
);
create policy aturan_tulis on public.aturan_zona for all to authenticated
  using ((select privat.punya_peran('LAB', 'ADMIN')) and exists (select 1 from public.versi_kalibrasi v where v.id = versi_id and v.diterbitkan_pada is null))
  with check ((select privat.punya_peran('LAB', 'ADMIN')) and exists (select 1 from public.versi_kalibrasi v where v.id = versi_id and v.diterbitkan_pada is null));
create policy titik_baca on public.titik_kalibrasi for select to anon, authenticated using (
  exists (select 1 from public.aturan_zona a where a.id = aturan_id)
);
create policy titik_tulis on public.titik_kalibrasi for all to authenticated
  using ((select privat.punya_peran('LAB', 'ADMIN')) and exists (select 1 from public.aturan_zona a join public.versi_kalibrasi v on v.id = a.versi_id where a.id = aturan_id and v.diterbitkan_pada is null))
  with check ((select privat.punya_peran('LAB', 'ADMIN')) and exists (select 1 from public.aturan_zona a join public.versi_kalibrasi v on v.id = a.versi_id where a.id = aturan_id and v.diterbitkan_pada is null));
create policy pengaturan_baca on public.pengaturan_aplikasi for select to anon, authenticated using (true);

-- Data lab: hanya tim lab.
grant select, insert, update, delete on public.batch_strip, public.strip_uji, public.foto_lab to authenticated;
create policy batch_tim on public.batch_strip for all to authenticated
  using ((select privat.punya_peran('LAB', 'ADMIN'))) with check ((select privat.punya_peran('LAB', 'ADMIN')));
create policy strip_tim on public.strip_uji for all to authenticated
  using ((select privat.punya_peran('LAB', 'ADMIN'))) with check ((select privat.punya_peran('LAB', 'ADMIN')));
create policy foto_tim on public.foto_lab for all to authenticated
  using ((select privat.punya_peran('LAB', 'ADMIN'))) with check ((select privat.punya_peran('LAB', 'ADMIN')));

-- Edukasi: yang terbit untuk semua orang, sisanya untuk tim konten.
grant select on public.artikel_edukasi to anon, authenticated;
grant insert, update, delete on public.artikel_edukasi to authenticated;
create policy artikel_baca on public.artikel_edukasi for select to anon, authenticated using (terbit);
create policy artikel_tim on public.artikel_edukasi for all to authenticated
  using ((select privat.punya_peran('KONTEN', 'ADMIN'))) with check ((select privat.punya_peran('KONTEN', 'ADMIN')));

-- ========== 6. Fungsi yang dipanggil aplikasi ==========
-- Menyimpan satu hasil beserta dua zonanya sekaligus. Berjalan dengan izin
-- pengguna (security invoker), jadi semua policy di atas tetap berlaku.
-- Mengirim id yang sama dua kali tidak menggandakan data.
create or replace function public.simpan_hasil(
  p_id uuid, p_makanan text, p_diuji_pada timestamptz, p_versi text, p_pembacaan jsonb
) returns uuid language plpgsql security invoker set search_path = '' as $$
begin
  if exists (select 1 from public.hasil_uji where id = p_id) then
    return p_id;
  end if;
  if jsonb_typeof(p_pembacaan) is distinct from 'array' or jsonb_array_length(p_pembacaan) <> 2 then
    raise exception 'PEMBACAAN_TIDAK_LENGKAP' using errcode = 'P0001';
  end if;

  insert into public.hasil_uji (id, profil_id, versi_id, makanan, diuji_pada)
  select p_id, (select auth.uid()), v.id, btrim(p_makanan), p_diuji_pada
  from public.versi_kalibrasi v where v.kode = p_versi and v.diterbitkan_pada is not null;
  if not found then
    raise exception 'VERSI_TIDAK_DIKENAL' using errcode = 'P0001';
  end if;

  insert into public.pembacaan_zona (hasil_id, zona, kategori, skor, jarak, rgb_asli, rgb)
  select p_id, x.zona, x.kategori, x.skor, x.jarak, x.rgb_asli, x.rgb
  from jsonb_to_recordset(p_pembacaan) as x(
    zona public.zona, kategori public.kategori, skor smallint, jarak smallint, rgb_asli smallint[], rgb smallint[]
  );
  return p_id;
end $$;
revoke execute on function public.simpan_hasil(uuid, text, timestamptz, text, jsonb) from public, anon;
grant execute on function public.simpan_hasil(uuid, text, timestamptz, text, jsonb) to authenticated;

-- Menerbitkan versi kalibrasi dan langsung memakainya. Hanya ADMIN.
create or replace function privat.terbitkan_kalibrasi(p_kode text)
returns void language plpgsql security definer set search_path = '' as $$
declare v_id uuid;
begin
  if not privat.punya_peran('ADMIN') then
    raise exception 'BUKAN_ADMIN' using errcode = '42501';
  end if;
  select id into v_id from public.versi_kalibrasi where kode = p_kode for update;
  if v_id is null then
    raise exception 'VERSI_TIDAK_DIKENAL' using errcode = 'P0001';
  end if;
  if (select count(*) from public.aturan_zona where versi_id = v_id) <> 2
     or exists (select 1 from public.aturan_zona a where a.versi_id = v_id
                and (select count(*) from public.titik_kalibrasi t where t.aturan_id = a.id) < 2) then
    raise exception 'KALIBRASI_BELUM_LENGKAP' using errcode = 'P0001';
  end if;
  update public.versi_kalibrasi set diterbitkan_pada = coalesce(diterbitkan_pada, now()) where id = v_id;
  insert into public.pengaturan_aplikasi (id, kalibrasi_aktif_id) values (1, v_id)
    on conflict (id) do update set kalibrasi_aktif_id = excluded.kalibrasi_aktif_id;
end $$;
revoke execute on function privat.terbitkan_kalibrasi(text) from public, anon;
grant execute on function privat.terbitkan_kalibrasi(text) to authenticated;

create or replace function public.terbitkan_kalibrasi(p_kode text)
returns void language sql security invoker set search_path = '' as $$
  select privat.terbitkan_kalibrasi(p_kode);
$$;
revoke execute on function public.terbitkan_kalibrasi(text) from public, anon;
grant execute on function public.terbitkan_kalibrasi(text) to authenticated;

-- Menghapus akun yang sedang login beserta riwayatnya. Id diambil dari token,
-- bukan dari kiriman aplikasi, jadi tidak bisa dipakai menghapus akun orang lain.
create or replace function privat.hapus_akun_saya()
returns void language plpgsql security definer set search_path = '' as $$
declare v_id uuid := (select auth.uid());
begin
  if v_id is null then
    raise exception 'BELUM_MASUK' using errcode = '42501';
  end if;
  delete from auth.users where id = v_id; -- profil dan riwayat ikut lewat trigger dan cascade
end $$;
revoke execute on function privat.hapus_akun_saya() from public, anon;
grant execute on function privat.hapus_akun_saya() to authenticated;

create or replace function public.hapus_akun_saya()
returns void language sql security invoker set search_path = '' as $$
  select privat.hapus_akun_saya();
$$;
revoke execute on function public.hapus_akun_saya() from public, anon;
grant execute on function public.hapus_akun_saya() to authenticated;


-- Data awal: kalibrasi sementara dari jurnal. Dibuat dari frontend/src/data/kalibrasi.json.
-- Jalankan sekali di SQL Editor setelah keamanan.sql. Aman diulang.
insert into public.versi_kalibrasi (kode, tervalidasi, catatan, diterbitkan_pada)
values ('literatur-1', false, 'Sementara dari jurnal, bukan dari strip TILIK.', now())
on conflict (kode) do nothing;

insert into public.aturan_zona (versi_id, zona, metode, satuan, sumber, batas_bawah, batas_atas, jarak_maks)
select id, 'BORAKS', 'LAB', 'ppm asam borat', 'Wulandari dkk. (2022), Tabel III, hal. 816, doi 10.18517/IJASEIT.12.2.11550', 15, 34, 22
from public.versi_kalibrasi where kode = 'literatur-1'
on conflict (versi_id, zona) do nothing;
insert into public.titik_kalibrasi (aturan_id, kadar, skor, lab, magenta, rgb)
select a.id, t.kadar, t.skor, t.lab, t.magenta, t.rgb
from public.aturan_zona a
join public.versi_kalibrasi v on v.id = a.versi_id
cross join (values
  (0, 0, '{89.48,3.64,34.62}'::numeric[], null::numeric, '{255,220,159}'::smallint[]),
  (100, 15, '{86.78,10.34,32.63}'::numeric[], null::numeric, '{255,209,156}'::smallint[]),
  (200, 34, '{83.95,17.95,27.76}'::numeric[], null::numeric, '{255,196,158}'::smallint[]),
  (400, 41, '{82.03,20.61,28.16}'::numeric[], null::numeric, '{255,189,152}'::smallint[]),
  (600, 55, '{80.96,24.98,23.32}'::numeric[], null::numeric, '{255,183,159}'::smallint[]),
  (1000, 67, '{79.35,28.74,18.71}'::numeric[], null::numeric, '{255,176,163}'::smallint[]),
  (3000, 83, '{76.14,34.25,14.46}'::numeric[], null::numeric, '{255,163,163}'::smallint[]),
  (10000, 100, '{72.14,38.03,7.88}'::numeric[], null::numeric, '{246,149,164}'::smallint[])
) as t(kadar, skor, lab, magenta, rgb)
where v.kode = 'literatur-1' and a.zona = 'BORAKS'
on conflict (aturan_id, kadar) do nothing;

insert into public.aturan_zona (versi_id, zona, metode, satuan, sumber, batas_bawah, batas_atas, jarak_maks)
select id, 'FORMALIN', 'MAGENTA', '% formalin', 'Susanti dkk. (2026), Tabel 2, hal. 1761, NRFHH 6(22s)', 30, 80, 22
from public.versi_kalibrasi where kode = 'literatur-1'
on conflict (versi_id, zona) do nothing;
insert into public.titik_kalibrasi (aturan_id, kadar, skor, lab, magenta, rgb)
select a.id, t.kadar, t.skor, t.lab, t.magenta, t.rgb
from public.aturan_zona a
join public.versi_kalibrasi v on v.id = a.versi_id
cross join (values
  (0, 0, '{}'::numeric[], 21.4::numeric, '{235,185,208}'::smallint[]),
  (7, 30, '{}'::numeric[], 37.2::numeric, '{230,144,188}'::smallint[]),
  (17, 80, '{}'::numeric[], 62.8::numeric, '{218,81,145}'::smallint[]),
  (27, 91, '{}'::numeric[], 68.8::numeric, '{209,65,131}'::smallint[]),
  (37, 100, '{}'::numeric[], 73.4::numeric, '{200,53,118}'::smallint[])
) as t(kadar, skor, lab, magenta, rgb)
where v.kode = 'literatur-1' and a.zona = 'FORMALIN'
on conflict (aturan_id, kadar) do nothing;

insert into public.pengaturan_aplikasi (id, kalibrasi_aktif_id)
select 1, id from public.versi_kalibrasi where kode = 'literatur-1'
on conflict (id) do nothing;

commit;
select 'DATABASE SIAP' as hasil;
