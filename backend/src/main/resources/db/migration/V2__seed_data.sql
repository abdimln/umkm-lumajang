-- Data contoh (FIKTIF). Ganti/tambah data asli lewat DBeaver.

INSERT INTO kategori (id, nama) VALUES
  (1, 'Fashion'),
  (2, 'Kerajinan'),
  (3, 'Kuliner'),
  (4, 'Pertanian');

INSERT INTO kecamatan (id, nama) VALUES
  (1, 'Klakah'),
  (2, 'Lumajang'),
  (3, 'Pasirian'),
  (4, 'Senduro'),
  (5, 'Tempeh');

INSERT INTO umkm (id, nama, kategori_id, kecamatan_id, pemilik, alamat, jam_buka, telepon, deskripsi, foto, lat, lng) VALUES
  (1, 'Keripik Pisang Bu Sari', 3, 2, 'Sari Wulandari', 'Jl. Contoh No. 1, Kec. Lumajang, Lumajang', '08.00 - 17.00', '081234560001', 'Keripik pisang agung khas Lumajang dengan aneka rasa, dibuat dari pisang pilihan petani lokal.', '', -8.1305, 113.2255),
  (2, 'Sentra Tenun Semeru', 2, 3, 'Hadi Prasetyo', 'Jl. Contoh No. 2, Kec. Pasirian, Lumajang', '09.00 - 16.00', '081234560002', 'Kerajinan tenun dan anyaman bambu dengan motif terinspirasi lereng Semeru.', '', -8.217, 113.103),
  (3, 'Tani Makmur Tempeh', 4, 5, 'Slamet Riyadi', 'Jl. Contoh No. 3, Kec. Tempeh, Lumajang', '06.00 - 15.00', '081234560003', 'Hasil kebun segar langsung dari petani Tempeh: pisang, sayur, dan buah musiman.', '', -8.185, 113.161),
  (4, 'Batik Senduro Asri', 1, 4, 'Dewi Lestari', 'Jl. Contoh No. 4, Kec. Senduro, Lumajang', '08.00 - 16.00', '081234560004', 'Batik tulis dan cap bermotif khas pegunungan Senduro, tersedia kain dan pakaian jadi.', '', -8.05, 113.292),
  (5, 'Warung Sambal Klakah', 3, 1, 'Eko Setiawan', 'Jl. Contoh No. 5, Kec. Klakah, Lumajang', '07.00 - 20.00', '081234560005', 'Aneka sambal dan olahan rumahan dengan resep turun-temurun, tanpa pengawet.', '', -7.985, 113.255),
  (6, 'Kriya Kayu Lumajang', 2, 2, 'Agus Salim', 'Jl. Contoh No. 6, Kec. Lumajang, Lumajang', '08.00 - 17.00', '081234560006', 'Kerajinan kayu: hiasan dinding, peralatan dapur, dan suvenir khas Lumajang.', '', -8.1155, 113.2405),
  (7, 'Tempe Chips Pasirian', 3, 3, 'Siti Aminah', 'Jl. Contoh No. 7, Kec. Pasirian, Lumajang', '08.00 - 18.00', '081234560007', 'Camilan tempe renyah berbagai rasa, cocok untuk oleh-oleh dan stok camilan keluarga.', '', -8.202, 113.118),
  (8, 'Kebun Kopi Tempeh', 4, 5, 'Bambang Hartono', 'Jl. Contoh No. 8, Kec. Tempeh, Lumajang', '07.00 - 16.00', '081234560008', 'Kopi robusta lokal yang dipanen dan disangrai sendiri oleh kelompok tani.', '', -8.17, 113.176),
  (9, 'Konveksi Rajut Lumajang', 1, 2, 'Rina Marlina', 'Jl. Contoh No. 9, Kec. Lumajang, Lumajang', '09.00 - 17.00', '081234560009', 'Produk rajut tangan: tas, topi, dan aksesoris dengan desain modern.', '', -8.1065, 113.2495);

INSERT INTO produk (umkm_id, nama, harga, foto) VALUES
  (1, 'Keripik Pisang Original', 15000, ''),
  (1, 'Keripik Pisang Coklat', 18000, ''),
  (1, 'Sale Pisang', 20000, ''),
  (1, 'Paket Oleh-oleh', 50000, ''),
  (2, 'Taplak Tenun', 85000, ''),
  (2, 'Tas Anyaman', 65000, ''),
  (2, 'Tempat Tisu Bambu', 25000, ''),
  (2, 'Keranjang Hias', 45000, ''),
  (3, 'Pisang Agung 1 Sisir', 30000, ''),
  (3, 'Sayur Organik', 10000, ''),
  (3, 'Jahe Merah 1 Kg', 40000, ''),
  (3, 'Paket Sayur Keluarga', 35000, ''),
  (4, 'Kain Batik Tulis', 250000, ''),
  (4, 'Kemeja Batik', 175000, ''),
  (4, 'Selendang Batik', 90000, ''),
  (4, 'Masker Batik', 10000, ''),
  (5, 'Sambal Bawang', 22000, ''),
  (5, 'Sambal Terasi', 20000, ''),
  (5, 'Abon Ikan', 35000, ''),
  (5, 'Paket Sambal 3 Rasa', 55000, ''),
  (6, 'Talenan Kayu', 45000, ''),
  (6, 'Hiasan Dinding', 120000, ''),
  (6, 'Gantungan Kunci', 8000, ''),
  (6, 'Kotak Perhiasan', 95000, ''),
  (7, 'Tempe Chips Original', 14000, ''),
  (7, 'Tempe Chips Pedas', 15000, ''),
  (7, 'Tempe Sagu', 12000, ''),
  (7, 'Paket Hemat', 40000, ''),
  (8, 'Kopi Bubuk 200 g', 35000, ''),
  (8, 'Biji Kopi Sangrai 250 g', 45000, ''),
  (8, 'Kopi Hijau 1 Kg', 80000, ''),
  (8, 'Paket Hampers Kopi', 120000, ''),
  (9, 'Tas Rajut', 110000, ''),
  (9, 'Topi Rajut', 45000, ''),
  (9, 'Dompet Rajut', 35000, ''),
  (9, 'Bucket Hat', 60000, '');

-- Sinkronkan penghitung ID otomatis setelah insert dengan ID eksplisit
SELECT setval(pg_get_serial_sequence('kategori', 'id'),  (SELECT MAX(id) FROM kategori));
SELECT setval(pg_get_serial_sequence('kecamatan', 'id'), (SELECT MAX(id) FROM kecamatan));
SELECT setval(pg_get_serial_sequence('umkm', 'id'),      (SELECT MAX(id) FROM umkm));
