export const seedProfil = [
 { id: 1, label: 'Jumlah penduduk', nilai: '3.420', satuan: 'jiwa', urutan: 1 },
 { id: 2, label: 'Kebun alpukat siger', nilai: '365', satuan: 'hektar', urutan: 2 },
 { id: 3, label: 'Dusun', nilai: '6', satuan: 'dusun', urutan: 3 },
 { id: 4, label: 'Masa panen', nilai: 'Sepanjang tahun', satuan: 'non-musim', urutan: 4 }]
export const seedKomoditas = [
 { id: 1, judul: 'Alpukat Siger “Ratu Puan”', kategori: 'Alpukat Siger', harga: 'Rp 18.000–25.000/kg (indikatif)', foto_url: '', urutan: 1,
   deskripsi: 'Varietas asli Girimulyo, terdaftar di Kementan RI dengan nomor 1666/PVL/2021. Buah 800–1.000 gram, biji kecil, daging tebal dan pulen, berbuah sepanjang tahun.' },
 { id: 2, judul: 'Wanatani Register 38 Gunung Balak', kategori: 'Agroforestri Hutan', harga: '', foto_url: '', urutan: 2,
   deskripsi: 'Perhutanan sosial di lereng batuan vulkanik purba: pohon keras, alpukat, dan tanaman sela menjaga tanah sekaligus dapur warga.' },
 { id: 3, judul: 'Tumpangsari Jagung & Palawija', kategori: 'Tumpangsari Jagung', harga: 'Rp 5.000–6.500/kg (indikatif)', foto_url: '', urutan: 3,
   deskripsi: 'Lahan sela di antara pohon alpukat muda ditanami jagung dan palawija untuk ketahanan pangan keluarga.' },
 { id: 4, judul: 'Gua Pandan & Petik Buah', kategori: 'Agrowisata (Gua Pandan)', harga: '', foto_url: '', urutan: 4,
   deskripsi: 'Kunjungan ke Gua Pandan digabung dengan petik alpukat langsung di kebun warga.' }]

export const seedKegiatan = [
  {
    id: 1,
    judul: 'Panen Raya & Bazar Hasil Bumi Desa',
    tanggal: '2026-12-20',
    lokasi: 'Kebun Kelompok Tani & Lapangan Balai Desa',
    status: 'Akan Datang',
    deskripsi: 'Panen bersama kelompok tani dan bazar produk lokal warga.',
  },
  {
    id: 2,
    judul: 'Musyawarah Desa',
    tanggal: '2026-12-12',
    lokasi: 'Balai Desa Girimulyo',
    status: 'Akan Datang',
    deskripsi: 'Pembahasan APBDes 2027.',
  },
  {
    id: 3,
    judul: 'Pelatihan Budidaya & Agroforestri Terpadu',
    tanggal: '2026-11-18',
    lokasi: 'Balai Desa Girimulyo',
    status: 'Selesai',
    deskripsi: 'Peningkatan kapasitas kelompok tani dan pengelolaan lahan desa.',
  },
  {
    id: 4,
    judul: 'Kerja Bakti Dusun',
    tanggal: '2026-11-08',
    lokasi: 'Seluruh dusun',
    status: 'Selesai',
    deskripsi: 'Pembersihan saluran dan jalan kebun.',
  },
]
export const seedWarga = [
 { nik: '1807010101800001', nama: 'Sutrisno', dusun: 'Dusun 1', status: 'Terdaftar', bantuan: 'PKH' },
 { nik: '1807014505850002', nama: 'Siti Aminah', dusun: 'Dusun 3', status: 'Terdaftar', bantuan: 'Tidak ada' }]
export const seedPerangkat = [
 { id: 1, nama: 'Sumarno', jabatan: 'Kepala Desa Girimulyo', foto_url: '', urutan: 1 },
 { id: 2, nama: 'Tri Waluyo, S.Sos.', jabatan: 'Sekretaris Desa', foto_url: '', urutan: 2 },
 { id: 3, nama: 'Dwi Handoko', jabatan: 'Kaur Pemerintahan', foto_url: '', urutan: 3 },
 { id: 4, nama: 'Sri Lestari', jabatan: 'Kasi Kesejahteraan', foto_url: '', urutan: 4 }]
