-- Data awal: kalibrasi sementara dari jurnal. Dibuat dari frontend/src/data/kalibrasi.json.
-- Jalankan sekali di SQL Editor setelah keamanan.sql. Aman diulang.
begin;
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
