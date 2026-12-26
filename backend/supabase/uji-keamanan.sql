-- Uji aturan keamanan. Jalankan di SQL Editor setiap kali keamanan.sql berubah.
-- Semua data uji dibatalkan di akhir (rollback), jadi database tidak berubah.
-- Berhasil bila muncul "SEMUA UJI LOLOS". Bila gagal, muncul "GAGAL: ...".
begin;

create function pg_temp.masuk(id uuid) returns void language plpgsql as $$
begin
  perform set_config('role', case when id is null then 'anon' else 'authenticated' end, true);
  perform set_config('request.jwt.claims', case when id is null then '{}' else json_build_object('sub', id, 'role', 'authenticated')::text end, true);
  perform set_config('request.jwt.claim.sub', coalesce(id::text, ''), true);
end $$;
create function pg_temp.cek(nama text, benar boolean) returns void language plpgsql as $$
begin if benar is not true then raise exception 'GAGAL: %', nama; end if; end $$;
-- Menjalankan perintah yang seharusnya ditolak, atau tidak mengenai baris apa pun.
create function pg_temp.harus_gagal(nama text, perintah text) returns void language plpgsql as $$
declare n bigint;
begin
  begin
    execute perintah; get diagnostics n = row_count;
  exception when others then return;
  end;
  if n > 0 then raise exception 'GAGAL: % (perintah berhasil)', nama; end if;
end $$;
grant execute on all functions in schema pg_temp to public;

insert into auth.users (id, email) values
  ('00000000-0000-4000-8000-00000000000a', 'uji-a@contoh.test'),
  ('00000000-0000-4000-8000-00000000000b', 'uji-b@contoh.test'),
  ('00000000-0000-4000-8000-00000000000c', 'uji-lab@contoh.test'),
  ('00000000-0000-4000-8000-00000000000d', 'uji-admin@contoh.test');
select pg_temp.cek('profil dibuat otomatis', (select count(*) = 4 from public.profil where id::text like '00000000-0000-4000-8000-00000000000%'));
insert into public.anggota_tim (profil_id, peran) values
  ('00000000-0000-4000-8000-00000000000c', 'LAB'), ('00000000-0000-4000-8000-00000000000d', 'ADMIN');
select pg_temp.cek('semua tabel memakai RLS', not exists (select 1 from pg_tables where schemaname = 'public' and not rowsecurity and tablename <> '_prisma_migrations'));

-- Pengguna A menyimpan hasil
select pg_temp.masuk('00000000-0000-4000-8000-00000000000a');
select public.simpan_hasil('10000000-0000-4000-8000-000000000001', ' Tahu putih ', now(), (select kode from public.versi_kalibrasi v join public.pengaturan_aplikasi p on p.kalibrasi_aktif_id = v.id),
  '[{"zona":"BORAKS","kategori":"TERINDIKASI","skor":65,"jarak":1,"rgb_asli":[237,141,101],"rgb":[255,176,162]},{"zona":"FORMALIN","kategori":"TIDAK_DIKENALI","skor":0,"jarak":null,"rgb_asli":[1,2,3],"rgb":[1,2,3]}]');
select public.simpan_hasil('10000000-0000-4000-8000-000000000001', 'Kirim ulang', now(), 'x', '[]');
select pg_temp.cek('kirim ulang tidak menggandakan', (select count(*) = 1 and min(makanan) = 'Tahu putih' from public.hasil_uji));
select pg_temp.cek('dua zona tersimpan', (select count(*) = 2 from public.pembacaan_zona));
select pg_temp.harus_gagal('mengangkat diri jadi admin', $q$insert into public.anggota_tim values ('00000000-0000-4000-8000-00000000000a', 'ADMIN')$q$);
select pg_temp.harus_gagal('menyimpan atas nama orang lain', $q$insert into public.hasil_uji (id, profil_id, versi_id, makanan, diuji_pada) select gen_random_uuid(), '00000000-0000-4000-8000-00000000000b', id, 'x', now() from public.versi_kalibrasi limit 1$q$);
select pg_temp.harus_gagal('memindahkan pemilik', $q$update public.hasil_uji set profil_id = '00000000-0000-4000-8000-00000000000b'$q$);
select pg_temp.harus_gagal('mengubah kategori', $q$update public.pembacaan_zona set kategori = 'TIDAK_TERINDIKASI'$q$);
select pg_temp.harus_gagal('mengubah kalibrasi', $q$update public.aturan_zona set batas_atas = 99$q$);
select pg_temp.harus_gagal('menandai tervalidasi', $q$update public.versi_kalibrasi set tervalidasi = true$q$);
select pg_temp.harus_gagal('membuat draf kalibrasi', $q$insert into public.versi_kalibrasi (kode) values ('palsu')$q$);
select pg_temp.harus_gagal('menerbitkan kalibrasi', $q$select public.terbitkan_kalibrasi('literatur-1')$q$);
select pg_temp.harus_gagal('satu zona saja', $q$select public.simpan_hasil(gen_random_uuid(), 'x', now(), 'literatur-1', '[{"zona":"BORAKS"}]')$q$);
select pg_temp.harus_gagal('rgb di luar rentang', $q$select public.simpan_hasil(gen_random_uuid(), 'x', now(), 'literatur-1', '[{"zona":"BORAKS","kategori":"MERAGUKAN","skor":1,"rgb_asli":[1,2,999],"rgb":[1,2,3]},{"zona":"FORMALIN","kategori":"MERAGUKAN","skor":1,"rgb_asli":[1,2,3],"rgb":[1,2,3]}]')$q$);
select pg_temp.cek('data lab tersembunyi', (select count(*) = 0 from public.batch_strip));

-- Pengguna B tidak boleh menyentuh data A
select pg_temp.masuk('00000000-0000-4000-8000-00000000000b');
select pg_temp.cek('B tidak melihat hasil A', (select count(*) = 0 from public.hasil_uji) and (select count(*) = 0 from public.pembacaan_zona));
select pg_temp.cek('B hanya melihat profil sendiri', (select count(*) = 1 from public.profil));
select pg_temp.harus_gagal('B menghapus hasil A', $q$delete from public.hasil_uji$q$);
select pg_temp.harus_gagal('B mengganti nama makanan A', $q$update public.hasil_uji set makanan = 'x'$q$);
select pg_temp.harus_gagal('B memakai id milik A', $q$select public.simpan_hasil('10000000-0000-4000-8000-000000000001', 'x', now(), 'literatur-1', '[{"zona":"BORAKS","kategori":"MERAGUKAN","skor":1,"rgb_asli":[1,2,3],"rgb":[1,2,3]},{"zona":"FORMALIN","kategori":"MERAGUKAN","skor":1,"rgb_asli":[1,2,3],"rgb":[1,2,3]}]')$q$);

-- Tanpa login
select pg_temp.masuk(null);
select pg_temp.cek('kalibrasi terbit terbaca tanpa login', (select count(*) > 0 from public.titik_kalibrasi));
select pg_temp.harus_gagal('membaca riwayat tanpa login', 'select * from public.hasil_uji');
select pg_temp.harus_gagal('membaca profil tanpa login', 'select * from public.profil');
select pg_temp.harus_gagal('menyimpan tanpa login', $q$select public.simpan_hasil(gen_random_uuid(), 'x', now(), 'literatur-1', '[]')$q$);

-- Tim lab
select pg_temp.masuk('00000000-0000-4000-8000-00000000000c');
insert into public.batch_strip (kode, dibuat_tgl) values ('uji-batch', current_date);
insert into public.versi_kalibrasi (kode) values ('uji-draf');
insert into public.aturan_zona (versi_id, zona, metode, satuan, sumber, batas_bawah, batas_atas, jarak_maks)
  select id, 'BORAKS', 'LAB', 'ppm', 'uji', 10, 20, 5 from public.versi_kalibrasi where kode = 'uji-draf';
select pg_temp.harus_gagal('lab mengubah versi terbit', $q$update public.aturan_zona set batas_atas = 99 where versi_id in (select id from public.versi_kalibrasi where diterbitkan_pada is not null)$q$);
select pg_temp.harus_gagal('lab menerbitkan', $q$select public.terbitkan_kalibrasi('uji-draf')$q$);
select pg_temp.cek('lab tidak melihat riwayat pengguna', (select count(*) = 0 from public.hasil_uji));
select pg_temp.masuk(null);
select pg_temp.cek('draf tersembunyi dari umum', (select count(*) = 0 from public.versi_kalibrasi where kode = 'uji-draf'));

-- Admin
select pg_temp.masuk('00000000-0000-4000-8000-00000000000d');
select pg_temp.harus_gagal('menerbitkan kalibrasi yang belum lengkap', $q$select public.terbitkan_kalibrasi('uji-draf')$q$);
select public.terbitkan_kalibrasi('literatur-1');

-- Hapus akun: tanpa login ditolak, dengan login hanya akun sendiri yang hilang
select pg_temp.masuk(null);
select pg_temp.harus_gagal('hapus akun tanpa login', $q$select public.hapus_akun_saya()$q$);
select pg_temp.masuk('00000000-0000-4000-8000-00000000000a');
select public.hapus_akun_saya();
reset role;
select pg_temp.cek('hapus akun hanya menghapus akun sendiri', (select count(*) = 3 from auth.users where id::text like '00000000-0000-4000-8000-00000000000%'));
select pg_temp.cek('hapus akun menghapus riwayat', (select count(*) = 0 from public.hasil_uji where profil_id = '00000000-0000-4000-8000-00000000000a'));

rollback;
select 'SEMUA UJI LOLOS' as hasil;
