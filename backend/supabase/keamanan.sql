-- Aturan keamanan TILIK. Jalankan SETELAH migrasi Prisma, setiap kali struktur tabel berubah.
-- Aman dijalankan berulang kali.
begin;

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

commit;
