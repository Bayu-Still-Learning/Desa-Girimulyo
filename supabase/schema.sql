create table profil_desa (id bigint generated always as identity primary key, label text not null, nilai text not null, satuan text, urutan int default 0);
create table komoditas (id bigint generated always as identity primary key, judul text not null, kategori text not null, deskripsi text, foto_url text, harga text, urutan int default 0);
create table kegiatan (id bigint generated always as identity primary key, judul text not null, tanggal date not null, lokasi text, deskripsi text, status text default 'Akan Datang' check (status in ('Akan Datang','Selesai')));
create table warga (id bigint generated always as identity primary key, nik text unique not null, nama text not null, dusun text, status text default 'Terdaftar', bantuan text default 'Tidak ada');
create table perangkat_desa (id bigint generated always as identity primary key, nama text not null, jabatan text not null, foto_url text, urutan int default 0);
create table pengajuan_surat (id bigint generated always as identity primary key, nama text not null, nik text not null, jenis text not null, keperluan text, telepon text, status text default 'Menunggu' check (status in ('Menunggu','Diproses','Selesai')), created_at timestamptz default now());

alter table profil_desa enable row level security; alter table komoditas enable row level security; alter table kegiatan enable row level security;
alter table warga enable row level security; alter table pengajuan_surat enable row level security; alter table perangkat_desa enable row level security;

do $$ declare t text; begin
 foreach t in array array['profil_desa','komoditas','kegiatan','perangkat_desa'] loop
  execute format('create policy "public read" on %I for select using (true)', t);
 end loop;
 foreach t in array array['profil_desa','komoditas','kegiatan','warga','pengajuan_surat','perangkat_desa'] loop
  execute format('create policy "admin all" on %I for all to authenticated using (true) with check (true)', t);
 end loop;
end $$;

-- Warga tidak bisa dibaca publik; pencarian lewat fungsi yang menyamarkan data.
create policy "public submit" on pengajuan_surat for insert to anon with check (status = 'Menunggu');
create function cek_warga(q text) returns table (nik text, nama text, status text, bantuan text)
language sql security definer set search_path = public as $$
 select left(w.nik,4) || repeat('•',9) || right(w.nik,3),
        (select string_agg(left(p,1) || repeat('•',greatest(length(p)-1,1)),' ') from unnest(string_to_array(w.nama,' ')) p),
        w.status, w.bantuan
 from warga w where length(q) >= 3 and (w.nik = q or w.nama ilike '%' || q || '%') limit 5; $$;
grant execute on function cek_warga(text) to anon, authenticated;

insert into profil_desa (label,nilai,satuan,urutan) values ('Jumlah penduduk','3.420','jiwa',1),('Kebun alpukat siger','365','hektar',2),('Dusun','6','dusun',3),('Masa panen','Sepanjang tahun','non-musim',4);
insert into komoditas (judul,kategori,deskripsi,harga,urutan) values
('Alpukat Siger “Ratu Puan”','Alpukat Siger','Varietas asli Girimulyo, terdaftar di Kementan RI nomor 1666/PVL/2021. Buah 800–1.000 gram, biji kecil, daging tebal dan pulen.','Rp 18.000–25.000/kg (indikatif)',1),
('Wanatani Register 38 Gunung Balak','Agroforestri Hutan','Perhutanan sosial di lereng batuan vulkanik purba.','',2),
('Tumpangsari Jagung & Palawija','Tumpangsari Jagung','Lahan sela antar pohon alpukat untuk ketahanan pangan keluarga.','',3),
('Gua Pandan & Petik Buah','Agrowisata (Gua Pandan)','Ekowisata lokal dan petik buah di kebun warga.','',4);
insert into kegiatan (judul,tanggal,lokasi,deskripsi,status) values
('Panen Raya Alpukat Siger','2026-12-20','Kebun Gapoktan Sumber Jaya','Petik bersama dan penimbangan hasil.','Akan Datang'),
('Musyawarah Desa','2026-12-12','Balai Desa Girimulyo','Pembahasan APBDes 2027.','Akan Datang'),
('Pelatihan Gapoktan Sumber Jaya','2026-11-18','Balai Desa Girimulyo','Sambung pucuk dan pemupukan.','Selesai'),
('Kerja Bakti Dusun','2026-11-08','Seluruh dusun','Pembersihan saluran dan jalan kebun.','Selesai');

insert into perangkat_desa (nama,jabatan,urutan) values
 ('Sumarno','Kepala Desa Girimulyo',1),
 ('Tri Waluyo, S.Sos.','Sekretaris Desa',2),
 ('Dwi Handoko','Kaur Pemerintahan',3),
 ('Sri Lestari','Kasi Kesejahteraan',4);
