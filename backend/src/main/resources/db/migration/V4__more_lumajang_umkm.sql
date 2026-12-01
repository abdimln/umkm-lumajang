-- Tambahan kategori (tetap kompatibel dengan 4 kategori awal: 1 Fashion, 2 Kerajinan, 3 Kuliner, 4 Pertanian)
INSERT INTO kategori (id, nama) VALUES
  (5, 'Kopi & Kafe'),
  (6, 'Oleh-Oleh')
ON CONFLICT (id) DO NOTHING;

-- Tambahan kecamatan sekitar Kota Lumajang & jalur utama (awal 1..5: Klakah, Lumajang, Pasirian, Senduro, Tempeh)
INSERT INTO kecamatan (id, nama) VALUES
  (6, 'Sukodono'),
  (7, 'Kunir'),
  (8, 'Yosowilangun'),
  (9, 'Candipuro'),
  (10, 'Pronojiwo'),
  (11, 'Jatiroto'),
  (12, 'Randuagung'),
  (13, 'Tekung'),
  (14, 'Rowokangkung'),
  (15, 'Pasrujambe')
ON CONFLICT (id) DO NOTHING;

-- Lengkapi foto & alamat UMKM awal (ID 1 - 9)
UPDATE umkm SET
  alamat = 'Jl. Raya Sukodono No. 12, Kec. Lumajang, Lumajang',
  foto = 'https://images.unsplash.com/photo-1604908176997-125f25cc6f3d?auto=format&fit=crop&w=900&q=80'
WHERE id = 1;

UPDATE umkm SET
  alamat = 'Jl. Raya Pasirian No. 45, Kec. Pasirian, Lumajang',
  foto = 'https://images.unsplash.com/photo-1590736969955-71cc94901144?auto=format&fit=crop&w=900&q=80'
WHERE id = 2;

UPDATE umkm SET
  alamat = 'Jl. Raya Tempeh No. 19, Kec. Tempeh, Lumajang',
  foto = 'https://images.unsplash.com/photo-1571771894821-ce9b6c11b08e?auto=format&fit=crop&w=900&q=80'
WHERE id = 3;

UPDATE umkm SET
  alamat = 'Jl. Raya Senduro No. 8, Kec. Senduro, Lumajang',
  foto = 'https://images.unsplash.com/photo-1582555172866-f73bb12a2ab3?auto=format&fit=crop&w=900&q=80'
WHERE id = 4;

UPDATE umkm SET
  alamat = 'Jl. Raya Klakah No. 23, Kec. Klakah, Lumajang',
  foto = 'https://images.unsplash.com/photo-1555939594-58d7cb561ad1?auto=format&fit=crop&w=900&q=80'
WHERE id = 5;

UPDATE umkm SET
  alamat = 'Jl. Dr. Sutomo No. 17, Kec. Lumajang, Lumajang',
  foto = 'https://images.unsplash.com/photo-1610701596007-11502861dcfa?auto=format&fit=crop&w=900&q=80'
WHERE id = 6;

UPDATE umkm SET
  alamat = 'Jl. Raya Pasirian No. 78, Kec. Pasirian, Lumajang',
  foto = 'https://images.unsplash.com/photo-1544025162-d76694265947?auto=format&fit=crop&w=900&q=80'
WHERE id = 7;

UPDATE umkm SET
  alamat = 'Jl. Kebon Kopi No. 5, Kec. Tempeh, Lumajang',
  foto = 'https://images.unsplash.com/photo-1495474472287-4d71bcdd2085?auto=format&fit=crop&w=900&q=80'
WHERE id = 8;

UPDATE umkm SET
  alamat = 'Jl. Veteran No. 31, Kec. Lumajang, Lumajang',
  foto = 'https://images.unsplash.com/photo-1523381210434-271e8be1f52b?auto=format&fit=crop&w=900&q=80'
WHERE id = 9;

-- Tambahan 41 UMKM baru (ID 10 - 50) sehingga total ada 50 UMKM
INSERT INTO umkm (id, nama, kategori_id, kecamatan_id, pemilik, alamat, jam_buka, telepon, deskripsi, foto, lat, lng) VALUES
  (10, 'Warung Makan & Rujak Cingur Bu Tini', 3, 2, 'Tini Handayani', 'Jl. PB Sudirman No. 48, Tompokersan, Kec. Lumajang', '08.00 - 20.30', '081234560010', 'Rumah makan khas Jawa Timur di pusat Kota Lumajang dengan rujak cingur, rawon, dan aneka penyetan.', 'https://images.unsplash.com/photo-1504674900247-0877df9cc836?auto=format&fit=crop&w=900&q=80', -8.1338, 113.2242),
  (11, 'Kopi & Kedai Lereng Semeru', 5, 2, 'Dimas Pratama', 'Jl. Jend. Ahmad Yani No. 112, Kepuharjo, Kec. Lumajang', '10.00 - 23.00', '081234560011', 'Kedai kopi dan tempat nongkrong hangat dengan sajian kopi robusta Lumajang, singkong keju, dan nasi goreng rempah.', 'https://images.unsplash.com/photo-1501339847302-ac426a4a7cbb?auto=format&fit=crop&w=900&q=80', -8.1282, 113.2298),
  (12, 'Depot Pecel & Rawon Alun-Alun', 3, 2, 'Wahyu Santoso', 'Jl. Alun-Alun Utara No. 15, Citrodiwangsan, Kec. Lumajang', '06.30 - 21.00', '081234560012', 'Pilihan sarapan hingga makan malam favorit dekat Alun-Alun Lumajang dengan bumbu kacang segar dan empal suwir.', 'https://images.unsplash.com/photo-1512621776951-a57141f2eefd?auto=format&fit=crop&w=900&q=80', -8.1319, 113.2226),
  (13, 'Oleh-Oleh Pisang Agung Mbak Yanti', 6, 6, 'Siti Yanti', 'Jl. Raya Sukodono No. 88, Kec. Sukodono, Lumajang', '07.30 - 19.00', '081234560013', 'Sentra oleh-oleh camilan berbahan dasar pisang agung lokal: keripik manis, asin, coklat, dan bolen pisang.', 'https://images.unsplash.com/photo-1563805042-7684c019e1cb?auto=format&fit=crop&w=900&q=80', -8.1124, 113.2148),
  (14, 'Bakso & Mie Ayam Mas Hendra', 3, 2, 'Hendra Wijaya', 'Jl. Dr. Sutomo No. 64, Jogoyudan, Kec. Lumajang', '09.00 - 21.30', '081234560014', 'Bakso urat kenyal dan mie ayam kampung dengan kuah kaldu gurih yang ramai dikunjungi warga kota.', 'https://images.unsplash.com/photo-1569718212165-3a8278d5f624?auto=format&fit=crop&w=900&q=80', -8.1375, 113.2271),
  (15, 'Rumah Makan Ayam Lodho Semeru', 3, 4, 'Supriyadi', 'Jl. Raya Senduro No. 27, Kec. Senduro, Lumajang', '08.00 - 19.00', '081234560015', 'Ayam kampung lodho berkuah santan pedas gurih dengan lalapan segar khas udara sejuk lereng pegunungan.', 'https://images.unsplash.com/photo-1598515214211-89d3c73ae83b?auto=format&fit=crop&w=900&q=80', -8.0612, 113.2835),
  (16, 'Batik Tulis Arum Dalem', 1, 2, 'Ratna Kusuma', 'Jl. Kartini No. 33, Rogotrunan, Kec. Lumajang', '08.30 - 17.00', '081234560016', 'Workshop dan galeri batik tulis kontemporer dengan motif daun pisang, kopi, dan panorama Semeru.', 'https://images.unsplash.com/photo-1610030469983-98e56b41c479?auto=format&fit=crop&w=900&q=80', -8.1351, 113.2204),
  (17, 'Butik Kebaya & Tenun Lumajang', 1, 5, 'Nadia Permata', 'Jl. Raya Tempeh No. 104, Kec. Tempeh, Lumajang', '09.00 - 18.00', '081234560017', 'Menyediakan busana siap pakai, outer tenun, dan kebaya modern untuk acara wisuda maupun hajatan.', 'https://images.unsplash.com/photo-1558769132-cb1aea458c5e?auto=format&fit=crop&w=900&q=80', -8.1812, 113.1645),
  (18, 'Anyaman Bambu & Rotan Sumberasih', 2, 6, 'Karno Santoso', 'Jl. Raya Sumberasih, Kec. Sukodono, Lumajang', '08.00 - 17.00', '081234560018', 'Produk kerajinan tangan dari bambu dan rotan: lampu gantung, keranjang parcel, dan furnitur kecil.', 'https://images.unsplash.com/photo-1519710164239-da123dc03ef4?auto=format&fit=crop&w=900&q=80', -8.1058, 113.2082),
  (19, 'Gerabah & Keramik Klakah', 2, 1, 'Lilik Suryani', 'Jl. Raya Klakah No. 52, Kec. Klakah, Lumajang', '08.00 - 16.30', '081234560019', 'Kerajinan tanah liat berbentuk pot tanaman, vas estetik, dan cangkir tanah liat karya perajin lokal.', 'https://images.unsplash.com/photo-1565193566173-7a0ee3dbe261?auto=format&fit=crop&w=900&q=80', -7.9894, 113.2512),
  (20, 'Madu & Hasil Hutan Pronojiwo', 4, 10, 'Joko Susilo', 'Jl. Raya Pronojiwo No. 19, Kec. Pronojiwo, Lumajang', '07.30 - 17.00', '081234560020', 'Madu hutan murni, gula aren cetak, dan kapulaga pilihan dari kawasan perbukitan selatan Semeru.', 'https://images.unsplash.com/photo-1587049352846-4a222e784d38?auto=format&fit=crop&w=900&q=80', -8.2045, 112.9378),
  (21, 'Kebun Buah & Alpukat Candipuro', 4, 9, 'Ahmad Fauzi', 'Jl. Raya Candipuro No. 77, Kec. Candipuro, Lumajang', '07.00 - 16.30', '081234560021', 'Menyediakan alpukat mentega, durian lokal, dan bibit tanaman buah unggul hasil budidaya warga.', 'https://images.unsplash.com/photo-1601004890684-d8cbf643f5f2?auto=format&fit=crop&w=900&q=80', -8.1982, 113.0641),
  (22, 'Warung Sate & Gule Pak Kumis', 3, 2, 'Mochamad Rosyid', 'Jl. Panglima Besar Sudirman No. 140, Kec. Lumajang', '10.00 - 22.00', '081234560022', 'Sate kambing dan sate ayam bakar bumbu kecap-kacang dengan gule hangat khas Lumajang.', 'https://images.unsplash.com/photo-1529042410759-befb1204b468?auto=format&fit=crop&w=900&q=80', -8.1362, 113.2259),
  (23, 'Roti & Pastry Rumahan Lumajang', 6, 2, 'Dian Maharani', 'Jl. Hos Cokroaminoto No. 29, Ditotrunan, Kec. Lumajang', '07.00 - 20.00', '081234560023', 'Aneka roti sobek, brownies kukus pisang, dan kue kering untuk hantaran maupun camilan sore.', 'https://images.unsplash.com/photo-1509440159596-0249088772ff?auto=format&fit=crop&w=900&q=80', -8.1296, 113.2191),
  (24, 'Kriya Kulit & Tas Lokal Kunir', 2, 7, 'Rudi Hartono', 'Jl. Raya Kunir No. 41, Kec. Kunir, Lumajang', '08.30 - 17.00', '081234560024', 'Produk tas selempang, dompet, dan ikat pinggang kulit buatan tangan dengan jahitan rapi.', 'https://images.unsplash.com/photo-1548036328-c9fa89d128fa?auto=format&fit=crop&w=900&q=80', -8.2156, 113.1492),
  (25, 'Kopi Nusantara Sukodono', 5, 6, 'Bagus Wibowo', 'Jl. Raya Sukodono No. 154, Kec. Sukodono, Lumajang', '09.00 - 22.00', '081234560025', 'Roastery rumahan dan kedai kopi dengan biji pilihan dari lereng Semeru dan Argopuro.', 'https://images.unsplash.com/photo-1447933601403-0c6688de566e?auto=format&fit=crop&w=900&q=80', -8.1178, 113.2115),
  (26, 'Rumah Makan Sea Food & Ikan Bakar Yosowilangun', 3, 8, 'Heri Purnomo', 'Jl. Raya Yosowilangun No. 63, Kec. Yosowilangun, Lumajang', '09.00 - 21.00', '081234560026', 'Olahan ikan segar, udang bakar madu, dan sayur asem khas pesisir selatan Lumajang.', 'https://images.unsplash.com/photo-1519708227418-c8fd9a32b7a2?auto=format&fit=crop&w=900&q=80', -8.2485, 113.2284),
  (27, 'Distro & Kaos Lokal Jatiroto', 1, 11, 'Fajar Ramadhan', 'Jl. Raya Jatiroto No. 92, Kec. Jatiroto, Lumajang', '10.00 - 21.00', '081234560027', 'Kaos katun combed, hoodie, dan topi sablon bertema budaya serta destinasi wisata Lumajang.', 'https://images.unsplash.com/photo-1521572163474-6864f9cf17ab?auto=format&fit=crop&w=900&q=80', -8.1521, 113.3489),
  (28, 'Pusat Oleh-Oleh Pia & Sale Randuagung', 6, 12, 'Sri Wahyuni', 'Jl. Raya Randuagung No. 38, Kec. Randuagung, Lumajang', '07.30 - 19.30', '081234560028', 'Menyediakan pia pisang, sale kering, dan aneka keripik buah untuk buah tangan perjalanan.', 'https://images.unsplash.com/photo-1558961363-fa8fdf82db35?auto=format&fit=crop&w=900&q=80', -8.0412, 113.2435),
  (29, 'Warung Nasi Jagung & Lodeh Lumajang', 3, 2, 'Bu Marsini', 'Jl. Brigjen Katamso No. 21, Tompokersan, Kec. Lumajang', '06.00 - 15.00', '081234560029', 'Nasi jagung pulen dengan sayur lodeh, ikan asin, dadar jagung, dan sambal terasi segar.', 'https://images.unsplash.com/photo-1546069901-ba9599a7e63c?auto=format&fit=crop&w=900&q=80', -8.1345, 113.2289),
  (30, 'Kafe Senja Taman Kota Lumajang', 5, 2, 'Rizky Amelia', 'Jl. Abu Bakar No. 11, Kec. Lumajang, Lumajang', '13.00 - 23.00', '081234560030', 'Kafe keluarga dan mahasiswa dengan menu kopi susu, matcha, toast, dan aneka camilan ringan.', 'https://images.unsplash.com/photo-1554118811-1e0d58224f24?auto=format&fit=crop&w=900&q=80', -8.1311, 113.2254),
  (31, 'Kerajinan Topeng & Ukiran Lumajang', 2, 5, 'Cahyo Nugroho', 'Jl. Raya Tempeh No. 215, Kec. Tempeh, Lumajang', '08.00 - 17.00', '081234560031', 'Ukiran kayu dan hiasan dinding bernuansa seni tradisional Jawa Timur untuk dekorasi ruang.', 'https://images.unsplash.com/photo-1578749556568-bc2c40e68b61?auto=format&fit=crop&w=900&q=80', -8.1879, 113.1592),
  (32, 'Tani Organik & Sayur Dataran Tinggi Senduro', 4, 4, 'Budi Santoso', 'Jl. Raya Burno, Kec. Senduro, Lumajang', '06.00 - 14.00', '081234560032', 'Wortel, kubis, kentang, dan daun bawang segar langsung dari kebun dataran tinggi Senduro.', 'https://images.unsplash.com/photo-1540420773420-3366772f4999?auto=format&fit=crop&w=900&q=80', -8.0548, 113.2964),
  (33, 'Rumah Makan Soto & Kikil Lumajang', 3, 2, 'Haji Salim', 'Jl. Kyai Ilyas No. 49, Rogotrunan, Kec. Lumajang', '07.00 - 20.00', '081234560033', 'Soto daging sapi berkuah bening gurih dan kikil empuk favorit warga di tengah kota.', 'https://images.unsplash.com/photo-1547592166-23ac45744acd?auto=format&fit=crop&w=900&q=80', -8.1368, 113.2187),
  (34, 'Ecoprint & Kain Kreatif Sukodono', 1, 6, 'Maya Anggraini', 'Jl. Raya Sukodono No. 203, Kec. Sukodono, Lumajang', '09.00 - 17.00', '081234560034', 'Kain scarf, totebag, dan kemeja ecoprint menggunakan daun dan bunga alami sekitar.', 'https://images.unsplash.com/photo-1562157873-818bc0726f68?auto=format&fit=crop&w=900&q=80', -8.1089, 113.2121),
  (35, 'Kedai Kopi & Coklat Pisang Lumajang', 5, 2, 'Adit Saputra', 'Jl. Suwandak No. 84, Kec. Lumajang, Lumajang', '11.00 - 22.30', '081234560035', 'Perpaduan minuman kopi, coklat hangat, dan pisang goreng coklat keju khas Lumajang.', 'https://images.unsplash.com/photo-1461023058943-07fcbe16d735?auto=format&fit=crop&w=900&q=80', -8.1274, 113.2218),
  (36, 'Warung Lalapan & Bebek Goreng Tekung', 3, 13, 'Zainul Arifin', 'Jl. Raya Tekung No. 56, Kec. Tekung, Lumajang', '10.00 - 22.00', '081234560036', 'Bebek goreng renyah di luar dan empuk di dalam dengan sambal pencit serta lalapan segar.', 'https://images.unsplash.com/photo-1562967914-608f82629710?auto=format&fit=crop&w=900&q=80', -8.1618, 113.2684),
  (37, 'Sentra Keripik & Snack Rowokangkung', 6, 14, 'Yuliana Sari', 'Jl. Raya Rowokangkung No. 44, Kec. Rowokangkung, Lumajang', '08.00 - 18.00', '081234560037', 'Aneka camilan lokal: keripik singkong balado, pisang manis, dan kacang bawang gurih.', 'https://images.unsplash.com/photo-1621939514649-280e2ee25f60?auto=format&fit=crop&w=900&q=80', -8.1229, 113.3072),
  (38, 'Kopi Tetes Pasrujambe', 5, 15, 'Dwi Cahyono', 'Jl. Raya Pasrujambe No. 30, Kec. Pasrujambe, Lumajang', '08.30 - 21.00', '081234560038', 'Seduhan kopi manual brew dan kopi tubruk khas pegunungan Pasrujambe dengan suasana tenang.', 'https://images.unsplash.com/photo-1511920170033-f8396924c348?auto=format&fit=crop&w=900&q=80', -8.1325, 113.1094),
  (39, 'Rumah Makan Nasi Tempong & Ikan Asap', 3, 2, 'Bu Sukarmi', 'Jl. Basuki Rahmat No. 95, Kec. Lumajang, Lumajang', '08.00 - 21.00', '081234560039', 'Menu nasi hangat, ikan asap, terong penyet, dan sambal pedas segar yang menggugah selera.', 'https://images.unsplash.com/photo-1565299624946-b28f40a0ae38?auto=format&fit=crop&w=900&q=80', -8.1391, 113.2215),
  (40, 'Kerajinan Besek & Kemasan Ramah Lingkungan', 2, 5, 'Teguh Widodo', 'Jl. Raya Tempeh No. 168, Kec. Tempeh, Lumajang', '08.00 - 17.00', '081234560040', 'Besek bambu aneka ukuran untuk berkat, nasi kotak, dan kemasan hampers UMKM.', 'https://images.unsplash.com/photo-1606722590583-6951b5ea92ad?auto=format&fit=crop&w=900&q=80', -8.1842, 113.1621),
  (41, 'Toko Busana Muslim & Gamis Lumajang', 1, 2, 'Aisyah Putri', 'Jl. Panglima Sudirman No. 82, Kec. Lumajang, Lumajang', '09.00 - 20.00', '081234560041', 'Koleksi gamis, koko bordir, dan hijab voal dengan bahan adem untuk aktivitas harian.', 'https://images.unsplash.com/photo-1489987707025-afc232f7ea0f?auto=format&fit=crop&w=900&q=80', -8.1349, 113.2251),
  (42, 'Kopi & Roti Bakar Semeru Corner', 5, 2, 'Kevin Pratama', 'Jl. Gubernur Suryo No. 47, Kec. Lumajang, Lumajang', '12.00 - 23.30', '081234560042', 'Tempat santai malam hari dengan kopi susu, coklat panas, roti bakar, dan pisang keju.', 'https://images.unsplash.com/photo-1509042239860-f550ce710b93?auto=format&fit=crop&w=900&q=80', -8.1302, 113.2278),
  (43, 'Kebun Bibit & Tanaman Hias Lumajang', 4, 6, 'Pak Mansur', 'Jl. Raya Sukodono No. 240, Kec. Sukodono, Lumajang', '07.30 - 17.00', '081234560043', 'Menyediakan bibit pisang agung, tanaman hias indoor/outdoor, dan media tanam siap pakai.', 'https://images.unsplash.com/photo-1466692476868-aef1dfb1e735?auto=format&fit=crop&w=900&q=80', -8.1034, 113.2106),
  (44, 'Rumah Makan Cap Cay & Chinese Food Kota', 3, 2, 'Vincent Tan', 'Jl. Kenanga No. 18, Kec. Lumajang, Lumajang', '10.00 - 21.30', '081234560044', 'Cap cay kuah, fu yung hai, dan mie goreng porsi keluarga dengan rasa gurih pas.', 'https://images.unsplash.com/photo-1585032226651-759b368d7246?auto=format&fit=crop&w=900&q=80', -8.1327, 113.2235),
  (45, 'Oleh-Oleh Keripik Talas & Singkong Semeru', 6, 4, 'Endah Lestari', 'Jl. Raya Senduro No. 61, Kec. Senduro, Lumajang', '08.00 - 18.30', '081234560045', 'Camilan renyah dari talas dan singkong pegunungan dengan varian original, pedas manis, dan keju.', 'https://images.unsplash.com/photo-1599490659213-e2b9527bd087?auto=format&fit=crop&w=900&q=80', -8.0579, 113.2871),
  (46, 'Sanggar Lukis & Suvenir Lumajang', 2, 2, 'Bima Sakti', 'Jl. Hayam Wuruk No. 26, Kec. Lumajang, Lumajang', '09.00 - 18.00', '081234560046', 'Lukisan kanvas bertema alam Lumajang, plakat kayu, dan suvenir custom instansi/wisata.', 'https://images.unsplash.com/photo-1513364776144-60967b0f800f?auto=format&fit=crop&w=900&q=80', -8.1358, 113.2231),
  (47, 'Warung Kopi & Sarapan Pagi Klakah', 5, 1, 'Cak Mat', 'Jl. Stasiun Klakah No. 12, Kec. Klakah, Lumajang', '05.30 - 14.00', '081234560047', 'Kopi hitam panas, gorengan hangat, dan nasi campur pagi hari untuk pelancong maupun warga.', 'https://images.unsplash.com/photo-1495474472287-4d71bcdd2085?auto=format&fit=crop&w=900&q=80', -7.9867, 113.2539),
  (48, 'Konveksi Seragam & Sablon Lumajang', 1, 11, 'Arif Rahman', 'Jl. Raya Jatiroto No. 145, Kec. Jatiroto, Lumajang', '08.00 - 17.00', '081234560048', 'Produksi seragam komunitas, kaos event, dan jaket kelas dengan sablon plastisol maupun DTF.', 'https://images.unsplash.com/photo-1441986300917-64674bd600d8?auto=format&fit=crop&w=900&q=80', -8.1548, 113.3452),
  (49, 'Pertanian & Olahan Salak Kunir', 4, 7, 'Suryono', 'Jl. Raya Kunir No. 98, Kec. Kunir, Lumajang', '07.00 - 16.30', '081234560049', 'Buah salak segar pilihan serta manisan dan keripik salak khas kebun warga.', 'https://images.unsplash.com/photo-1550258987-190a2d41a8b3?auto=format&fit=crop&w=900&q=80', -8.2189, 113.1465),
  (50, 'Rumah Makan Ayam Bakar & Gurame Lumajang', 3, 2, 'Hj. Fatimah', 'Jl. PB Sudirman No. 190, Kec. Lumajang, Lumajang', '09.30 - 21.30', '081234560050', 'Ayam bakar madu, gurame goreng terbang, dan aneka lalapan sambal terasi untuk keluarga.', 'https://images.unsplash.com/photo-1555939594-58d7cb561ad1?auto=format&fit=crop&w=900&q=80', -8.1384, 113.2267);

-- Galeri tambahan untuk beberapa UMKM unggulan
INSERT INTO umkm_galeri (umkm_id, url, urutan) VALUES
  (1, 'https://images.unsplash.com/photo-1604908176997-125f25cc6f3d?auto=format&fit=crop&w=900&q=80', 1),
  (1, 'https://images.unsplash.com/photo-1571771894821-ce9b6c11b08e?auto=format&fit=crop&w=900&q=80', 2),
  (10, 'https://images.unsplash.com/photo-1504674900247-0877df9cc836?auto=format&fit=crop&w=900&q=80', 1),
  (10, 'https://images.unsplash.com/photo-1555939594-58d7cb561ad1?auto=format&fit=crop&w=900&q=80', 2),
  (11, 'https://images.unsplash.com/photo-1501339847302-ac426a4a7cbb?auto=format&fit=crop&w=900&q=80', 1),
  (11, 'https://images.unsplash.com/photo-1495474472287-4d71bcdd2085?auto=format&fit=crop&w=900&q=80', 2),
  (15, 'https://images.unsplash.com/photo-1598515214211-89d3c73ae83b?auto=format&fit=crop&w=900&q=80', 1),
  (16, 'https://images.unsplash.com/photo-1610030469983-98e56b41c479?auto=format&fit=crop&w=900&q=80', 1),
  (26, 'https://images.unsplash.com/photo-1519708227418-c8fd9a32b7a2?auto=format&fit=crop&w=900&q=80', 1),
  (30, 'https://images.unsplash.com/photo-1554118811-1e0d58224f24?auto=format&fit=crop&w=900&q=80', 1);

-- Produk untuk UMKM baru (ID 10 - 50)
INSERT INTO produk (umkm_id, nama, harga, foto) VALUES
  (10, 'Rujak Cingur Spesial', 22000, 'https://images.unsplash.com/photo-1504674900247-0877df9cc836?auto=format&fit=crop&w=600&q=80'),
  (10, 'Rawon Daging Sapi', 25000, 'https://images.unsplash.com/photo-1544025162-d76694265947?auto=format&fit=crop&w=600&q=80'),
  (11, 'Kopi Robusta Semeru V60', 18000, 'https://images.unsplash.com/photo-1495474472287-4d71bcdd2085?auto=format&fit=crop&w=600&q=80'),
  (11, 'Es Kopi Susu Gula Aren', 20000, 'https://images.unsplash.com/photo-1501339847302-ac426a4a7cbb?auto=format&fit=crop&w=600&q=80'),
  (12, 'Nasi Pecel Komplit', 15000, 'https://images.unsplash.com/photo-1512621776951-a57141f2eefd?auto=format&fit=crop&w=600&q=80'),
  (12, 'Nasi Rawon Empal', 26000, 'https://images.unsplash.com/photo-1544025162-d76694265947?auto=format&fit=crop&w=600&q=80'),
  (13, 'Bolen Pisang Agung (Isi 8)', 38000, 'https://images.unsplash.com/photo-1563805042-7684c019e1cb?auto=format&fit=crop&w=600&q=80'),
  (13, 'Keripik Pisang Coklat Lumer', 22000, 'https://images.unsplash.com/photo-1604908176997-125f25cc6f3d?auto=format&fit=crop&w=600&q=80'),
  (14, 'Bakso Urat Komplit', 17000, 'https://images.unsplash.com/photo-1569718212165-3a8278d5f624?auto=format&fit=crop&w=600&q=80'),
  (14, 'Mie Ayam Pangsit', 15000, 'https://images.unsplash.com/photo-1569718212165-3a8278d5f624?auto=format&fit=crop&w=600&q=80'),
  (15, 'Paket Ayam Lodho Utuh', 85000, 'https://images.unsplash.com/photo-1598515214211-89d3c73ae83b?auto=format&fit=crop&w=600&q=80'),
  (15, 'Porsi Ayam Lodho + Nasi', 24000, 'https://images.unsplash.com/photo-1555939594-58d7cb561ad1?auto=format&fit=crop&w=600&q=80'),
  (16, 'Kain Batik Tulis Motif Pisang', 285000, 'https://images.unsplash.com/photo-1610030469983-98e56b41c479?auto=format&fit=crop&w=600&q=80'),
  (16, 'Kemeja Batik Lengan Panjang', 195000, 'https://images.unsplash.com/photo-1582555172866-f73bb12a2ab3?auto=format&fit=crop&w=600&q=80'),
  (17, 'Outer Tenun Etnik', 165000, 'https://images.unsplash.com/photo-1558769132-cb1aea458c5e?auto=format&fit=crop&w=600&q=80'),
  (17, 'Dress Modern Sentuhan Tenun', 220000, 'https://images.unsplash.com/photo-1523381210434-271e8be1f52b?auto=format&fit=crop&w=600&q=80'),
  (18, 'Lampu Gantung Bambu', 95000, 'https://images.unsplash.com/photo-1519710164239-da123dc03ef4?auto=format&fit=crop&w=600&q=80'),
  (18, 'Keranjang Parcel Rotan', 75000, 'https://images.unsplash.com/photo-1590736969955-71cc94901144?auto=format&fit=crop&w=600&q=80'),
  (19, 'Set Cangkir Gerabah (4 pcs)', 65000, 'https://images.unsplash.com/photo-1565193566173-7a0ee3dbe261?auto=format&fit=crop&w=600&q=80'),
  (19, 'Vas Keramik Minimalis', 80000, 'https://images.unsplash.com/photo-1610701596007-11502861dcfa?auto=format&fit=crop&w=600&q=80'),
  (20, 'Madu Hutan Botol 500 ml', 95000, 'https://images.unsplash.com/photo-1587049352846-4a222e784d38?auto=format&fit=crop&w=600&q=80'),
  (20, 'Gula Aren Organik 1 kg', 32000, 'https://images.unsplash.com/photo-1587049352846-4a222e784d38?auto=format&fit=crop&w=600&q=80'),
  (21, 'Alpukat Mentega 1 kg', 28000, 'https://images.unsplash.com/photo-1601004890684-d8cbf643f5f2?auto=format&fit=crop&w=600&q=80'),
  (21, 'Durian Lokal Pilihan', 55000, 'https://images.unsplash.com/photo-1601004890684-d8cbf643f5f2?auto=format&fit=crop&w=600&q=80'),
  (22, 'Sate Kambing 10 Tusuk', 35000, 'https://images.unsplash.com/photo-1529042410759-befb1204b468?auto=format&fit=crop&w=600&q=80'),
  (22, 'Gule Kambing Hangat', 23000, 'https://images.unsplash.com/photo-1555939594-58d7cb561ad1?auto=format&fit=crop&w=600&q=80'),
  (23, 'Brownies Kukus Pisang', 42000, 'https://images.unsplash.com/photo-1509440159596-0249088772ff?auto=format&fit=crop&w=600&q=80'),
  (23, 'Roti Sobek Coklat Keju', 25000, 'https://images.unsplash.com/photo-1509440159596-0249088772ff?auto=format&fit=crop&w=600&q=80'),
  (24, 'Tas Selempang Kulit', 185000, 'https://images.unsplash.com/photo-1548036328-c9fa89d128fa?auto=format&fit=crop&w=600&q=80'),
  (24, 'Dompet Kulit Lipat', 95000, 'https://images.unsplash.com/photo-1548036328-c9fa89d128fa?auto=format&fit=crop&w=600&q=80'),
  (25, 'Biji Kopi Sangrai 250 g', 48000, 'https://images.unsplash.com/photo-1447933601403-0c6688de566e?auto=format&fit=crop&w=600&q=80'),
  (25, 'Cold Brew Botol', 22000, 'https://images.unsplash.com/photo-1501339847302-ac426a4a7cbb?auto=format&fit=crop&w=600&q=80'),
  (26, 'Ikan Bakar Bumbu Khas', 38000, 'https://images.unsplash.com/photo-1519708227418-c8fd9a32b7a2?auto=format&fit=crop&w=600&q=80'),
  (26, 'Udang Bakar Madu', 42000, 'https://images.unsplash.com/photo-1519708227418-c8fd9a32b7a2?auto=format&fit=crop&w=600&q=80'),
  (27, 'Kaos Edisi Lumajang', 85000, 'https://images.unsplash.com/photo-1521572163474-6864f9cf17ab?auto=format&fit=crop&w=600&q=80'),
  (27, 'Hoodie Lokal Semeru', 160000, 'https://images.unsplash.com/photo-1523381210434-271e8be1f52b?auto=format&fit=crop&w=600&q=80'),
  (28, 'Pia Pisang Kotak', 30000, 'https://images.unsplash.com/photo-1558961363-fa8fdf82db35?auto=format&fit=crop&w=600&q=80'),
  (28, 'Sale Pisang Kering', 20000, 'https://images.unsplash.com/photo-1604908176997-125f25cc6f3d?auto=format&fit=crop&w=600&q=80'),
  (29, 'Nasi Jagung Komplit', 14000, 'https://images.unsplash.com/photo-1546069901-ba9599a7e63c?auto=format&fit=crop&w=600&q=80'),
  (29, 'Sayur Lodeh & Dadar Jagung', 12000, 'https://images.unsplash.com/photo-1512621776951-a57141f2eefd?auto=format&fit=crop&w=600&q=80'),
  (30, 'Matcha Latte', 22000, 'https://images.unsplash.com/photo-1554118811-1e0d58224f24?auto=format&fit=crop&w=600&q=80'),
  (30, 'Cinnamon Toast', 18000, 'https://images.unsplash.com/photo-1509440159596-0249088772ff?auto=format&fit=crop&w=600&q=80'),
  (31, 'Hiasan Ukiran Kayu', 145000, 'https://images.unsplash.com/photo-1578749556568-bc2c40e68b61?auto=format&fit=crop&w=600&q=80'),
  (31, 'Patung Dekorasi Mini', 75000, 'https://images.unsplash.com/photo-1610701596007-11502861dcfa?auto=format&fit=crop&w=600&q=80'),
  (32, 'Sayur Dataran Tinggi 1 Paket', 25000, 'https://images.unsplash.com/photo-1540420773420-3366772f4999?auto=format&fit=crop&w=600&q=80'),
  (32, 'Wortel Manis Senduro 1 kg', 15000, 'https://images.unsplash.com/photo-1540420773420-3366772f4999?auto=format&fit=crop&w=600&q=80'),
  (33, 'Soto Daging Sapi', 20000, 'https://images.unsplash.com/photo-1547592166-23ac45744acd?auto=format&fit=crop&w=600&q=80'),
  (33, 'Kikil Kuah Gurih', 24000, 'https://images.unsplash.com/photo-1544025162-d76694265947?auto=format&fit=crop&w=600&q=80'),
  (34, 'Scarf Ecoprint Daun', 95000, 'https://images.unsplash.com/photo-1562157873-818bc0726f68?auto=format&fit=crop&w=600&q=80'),
  (34, 'Totebag Ecoprint', 65000, 'https://images.unsplash.com/photo-1590736969955-71cc94901144?auto=format&fit=crop&w=600&q=80'),
  (35, 'Pisang Coklat Keju', 17000, 'https://images.unsplash.com/photo-1461023058943-07fcbe16d735?auto=format&fit=crop&w=600&q=80'),
  (35, 'Es Coklat Semeru', 18000, 'https://images.unsplash.com/photo-1501339847302-ac426a4a7cbb?auto=format&fit=crop&w=600&q=80'),
  (36, 'Bebek Goreng Sambal Pencit', 28000, 'https://images.unsplash.com/photo-1562967914-608f82629710?auto=format&fit=crop&w=600&q=80'),
  (36, 'Ayam Goreng Lalapan', 20000, 'https://images.unsplash.com/photo-1598515214211-89d3c73ae83b?auto=format&fit=crop&w=600&q=80'),
  (37, 'Keripik Singkong Balado', 14000, 'https://images.unsplash.com/photo-1621939514649-280e2ee25f60?auto=format&fit=crop&w=600&q=80'),
  (37, 'Kacang Bawang Gurih', 16000, 'https://images.unsplash.com/photo-1599490659213-e2b9527bd087?auto=format&fit=crop&w=600&q=80'),
  (38, 'Kopi Manual Brew Pasrujambe', 18000, 'https://images.unsplash.com/photo-1511920170033-f8396924c348?auto=format&fit=crop&w=600&q=80'),
  (38, 'Kopi Susu Hangat', 16000, 'https://images.unsplash.com/photo-1495474472287-4d71bcdd2085?auto=format&fit=crop&w=600&q=80'),
  (39, 'Nasi Ikan Asap Komplit', 21000, 'https://images.unsplash.com/photo-1565299624946-b28f40a0ae38?auto=format&fit=crop&w=600&q=80'),
  (39, 'Terong Penyet Sambal', 13000, 'https://images.unsplash.com/photo-1555939594-58d7cb561ad1?auto=format&fit=crop&w=600&q=80'),
  (40, 'Besek Bambu Isi 25 pcs', 45000, 'https://images.unsplash.com/photo-1606722590583-6951b5ea92ad?auto=format&fit=crop&w=600&q=80'),
  (40, 'Hampers Anyaman Bambu', 65000, 'https://images.unsplash.com/photo-1519710164239-da123dc03ef4?auto=format&fit=crop&w=600&q=80'),
  (41, 'Gamis Katun Polos', 135000, 'https://images.unsplash.com/photo-1489987707025-afc232f7ea0f?auto=format&fit=crop&w=600&q=80'),
  (41, 'Kemeja Koko Bordir', 125000, 'https://images.unsplash.com/photo-1582555172866-f73bb12a2ab3?auto=format&fit=crop&w=600&q=80'),
  (42, 'Roti Bakar Coklat Keju', 17000, 'https://images.unsplash.com/photo-1509042239860-f550ce710b93?auto=format&fit=crop&w=600&q=80'),
  (42, 'Kopi Susu Semeru Corner', 18000, 'https://images.unsplash.com/photo-1461023058943-07fcbe16d735?auto=format&fit=crop&w=600&q=80'),
  (43, 'Bibit Pisang Agung Unggul', 25000, 'https://images.unsplash.com/photo-1466692476868-aef1dfb1e735?auto=format&fit=crop&w=600&q=80'),
  (43, 'Tanaman Hias Pot', 35000, 'https://images.unsplash.com/photo-1565193566173-7a0ee3dbe261?auto=format&fit=crop&w=600&q=80'),
  (44, 'Cap Cay Kuah Spesial', 24000, 'https://images.unsplash.com/photo-1585032226651-759b368d7246?auto=format&fit=crop&w=600&q=80'),
  (44, 'Mie Goreng Spesial', 22000, 'https://images.unsplash.com/photo-1569718212165-3a8278d5f624?auto=format&fit=crop&w=600&q=80'),
  (45, 'Keripik Talas Original', 15000, 'https://images.unsplash.com/photo-1599490659213-e2b9527bd087?auto=format&fit=crop&w=600&q=80'),
  (45, 'Keripik Singkong Keju', 16000, 'https://images.unsplash.com/photo-1621939514649-280e2ee25f60?auto=format&fit=crop&w=600&q=80'),
  (46, 'Lukisan Kanvas Pemandangan', 250000, 'https://images.unsplash.com/photo-1513364776144-60967b0f800f?auto=format&fit=crop&w=600&q=80'),
  (46, 'Plakat Kayu Ukiran', 95000, 'https://images.unsplash.com/photo-1578749556568-bc2c40e68b61?auto=format&fit=crop&w=600&q=80'),
  (47, 'Kopi Hitam Klakah', 10000, 'https://images.unsplash.com/photo-1495474472287-4d71bcdd2085?auto=format&fit=crop&w=600&q=80'),
  (47, 'Nasi Campur Pagi', 15000, 'https://images.unsplash.com/photo-1546069901-ba9599a7e63c?auto=format&fit=crop&w=600&q=80'),
  (48, 'Kaos Sablon Custom', 75000, 'https://images.unsplash.com/photo-1521572163474-6864f9cf17ab?auto=format&fit=crop&w=600&q=80'),
  (48, 'Jaket Komunitas', 155000, 'https://images.unsplash.com/photo-1441986300917-64674bd600d8?auto=format&fit=crop&w=600&q=80'),
  (49, 'Salak Segar 1 kg', 18000, 'https://images.unsplash.com/photo-1550258987-190a2d41a8b3?auto=format&fit=crop&w=600&q=80'),
  (49, 'Keripik Salak Renyah', 20000, 'https://images.unsplash.com/photo-1604908176997-125f25cc6f3d?auto=format&fit=crop&w=600&q=80'),
  (50, 'Ayam Bakar Madu', 24000, 'https://images.unsplash.com/photo-1555939594-58d7cb561ad1?auto=format&fit=crop&w=600&q=80'),
  (50, 'Gurame Goreng Terbang', 65000, 'https://images.unsplash.com/photo-1519708227418-c8fd9a32b7a2?auto=format&fit=crop&w=600&q=80');

  -- Tambahan 20 UMKM khusus kawasan pusat Kota Lumajang & sekitar Alun-Alun (ID 51 - 70)
INSERT INTO umkm (id, nama, kategori_id, kecamatan_id, pemilik, alamat, jam_buka, telepon, deskripsi, foto, lat, lng) VALUES
  (51, 'Angkringan & Wedang Ronde Alun-Alun Selatan', 5, 2, 'Mas Bayu', 'Jl. Alun-Alun Selatan No. 9, Rogotrunan, Kec. Lumajang', '16.00 - 23.30', '081234560051', 'Wedang ronde jahe hangat, nasi kucing, dan aneka sate bakar di sisi selatan Alun-Alun Lumajang.', 'https://images.unsplash.com/photo-1514432324607-a09d9b4aefdd?auto=format&fit=crop&w=900&q=80', -8.1332, 113.2229),
  (52, 'Warung Tauto & Soto Lamongan Alun-Alun Timur', 3, 2, 'Cak Yanto', 'Jl. Alun-Alun Timur No. 22, Tompokersan, Kec. Lumajang', '06.30 - 21.00', '081234560052', 'Soto ayam koya gurih dan soto daging hangat di seberang Alun-Alun Lumajang.', 'https://images.unsplash.com/photo-1547592166-23ac45744acd?auto=format&fit=crop&w=900&q=80', -8.1325, 113.2241),
  (53, 'Es Degan & Rujak Buah Alun-Alun Barat', 3, 2, 'Bu Sulastri', 'Jl. Alun-Alun Barat No. 14, Rogotrunan, Kec. Lumajang', '09.00 - 17.30', '081234560053', 'Es kelapa muda gula aren dan rujak buah segar bumbu kacang pedas manis untuk melepas dahaga siang hari.', 'https://images.unsplash.com/photo-1546173159-315724a31696?auto=format&fit=crop&w=900&q=80', -8.1324, 113.2215),
  (54, 'Kedai Kopi Pendopo & Roti Bakar', 5, 2, 'Raka Mahendra', 'Jl. Jend. Ahmad Yani No. 18, Tompokersan, Kec. Lumajang', '10.00 - 23.00', '081234560054', 'Kedai kopi santai dekat kawasan pendopo kabupaten dengan menu kopi susu gula aren, espresso, dan roti panggang.', 'https://images.unsplash.com/photo-1509042239860-f550ce710b93?auto=format&fit=crop&w=900&q=80', -8.1310, 113.2238),
  (55, 'Rumah Makan Padang & Rendang Kota', 3, 2, 'Uda Hendri', 'Jl. PB Sudirman No. 72, Tompokersan, Kec. Lumajang', '08.30 - 21.30', '081234560055', 'Masakan Minang autentik di jantung kota: rendang sapi empuk, ayam pop, dan gulai tunjang.', 'https://images.unsplash.com/photo-1555939594-58d7cb561ad1?auto=format&fit=crop&w=900&q=80', -8.1342, 113.2248),
  (56, 'Galeri Batik & Tenun Pendopo Lumajang', 1, 2, 'Ibu Kartika', 'Jl. Imam Bonjol No. 25, Citrodiwangsan, Kec. Lumajang', '08.30 - 18.00', '081234560056', 'Butik batik tulis, kain ecoprint, dan kemeja etnik khas Lumajang dekat kawasan pusat pemerintahan.', 'https://images.unsplash.com/photo-1610030469983-98e56b41c479?auto=format&fit=crop&w=900&q=80', -8.1301, 113.2221),
  (57, 'Pusat Oleh-Oleh Khas Kota Pisang', 6, 2, 'Hendra Kusuma', 'Jl. PB Sudirman No. 105, Tompokersan, Kec. Lumajang', '07.30 - 21.00', '081234560057', 'Toko oleh-oleh lengkap di jalan protokol kota: keripik pisang agung, tape manis, madu Semeru, dan kopi bubuk.', 'https://images.unsplash.com/photo-1604908176997-125f25cc6f3d?auto=format&fit=crop&w=900&q=80', -8.1355, 113.2254),
  (58, 'Warung Penyetan & Lele Bakar Cak Man', 3, 2, 'Lukman Hakim', 'Jl. Sastrodikoro No. 31, Citrodiwangsan, Kec. Lumajang', '11.00 - 22.30', '081234560058', 'Lele bakar madu, ayam penyet sambal bawang, dan tahu tempe penyet favorit makan malam warga kota.', 'https://images.unsplash.com/photo-1598515214211-89d3c73ae83b?auto=format&fit=crop&w=900&q=80', -8.1292, 113.2211),
  (59, 'Kafe Pustaka & Ruang Kreatif Lumajang', 5, 2, 'Nabila Azzahra', 'Jl. Mayjen Panjaitan No. 42, Citrodiwangsan, Kec. Lumajang', '09.00 - 22.00', '081234560059', 'Kafe nyaman untuk nugas dan diskusi komunitas dengan sajian kopi lokal, matcha, dan pasta rumahan.', 'https://images.unsplash.com/photo-1554118811-1e0d58224f24?auto=format&fit=crop&w=900&q=80', -8.1288, 113.2245),
  (60, 'Tahu Campur & Lontong Balap Citra Kota', 3, 2, 'Pak Slamet', 'Jl. Sultan Agung No. 54, Jogoyudan, Kec. Lumajang', '10.00 - 21.00', '081234560060', 'Tahu campur kikil dengan kuah petis gurih serta lontong balap lentho renyah.', 'https://images.unsplash.com/photo-1504674900247-0877df9cc836?auto=format&fit=crop&w=900&q=80', -8.1369, 113.2249),
  (61, 'Toko Kue Basah & Jajanan Pasar Alun-Alun', 6, 2, 'Bu Hj. Aminah', 'Jl. Alun-Alun Utara No. 28, Citrodiwangsan, Kec. Lumajang', '05.30 - 16.00', '081234560061', 'Aneka kue tradisional pagi hari: klepon, nagasari pisang, lemper ayam, dan risoles mayo.', 'https://images.unsplash.com/photo-1558961363-fa8fdf82db35?auto=format&fit=crop&w=900&q=80', -8.1315, 113.2233),
  (62, 'Studio Kerajinan Makrame & Rajut Kota', 2, 2, 'Clarissa Putri', 'Jl. Kapten Suwandak No. 37, Jogotrunan, Kec. Lumajang', '09.00 - 17.30', '081234560062', 'Hiasan dinding makrame, tas rajut tangan, dan suvenir pernikahan custom karya perajin muda Lumajang.', 'https://images.unsplash.com/photo-1590736969955-71cc94901144?auto=format&fit=crop&w=900&q=80', -8.1335, 113.2198),
  (63, 'Rumah Makan Mie Pangsit & Bakmi Jawa', 3, 2, 'Koh Andreas', 'Jl. Dr. Sutomo No. 22, Tompokersan, Kec. Lumajang', '08.00 - 20.30', '081234560063', 'Mie pangsit ayam jamur, bakmi godog Jawa, dan pangsit goreng renyah di tengah kota.', 'https://images.unsplash.com/photo-1569718212165-3a8278d5f624?auto=format&fit=crop&w=900&q=80', -8.1352, 113.2263),
  (64, 'Kedai Susu Segar & Roti Kukus Lumajang', 5, 2, 'Farhan Akbar', 'Jl. Jend. Ahmad Yani No. 65, Kepuharjo, Kec. Lumajang', '14.00 - 23.00', '081234560064', 'Susu sapi murni aneka rasa dari peternak lokal Senduro dipadukan roti kukus selai srikaya dan coklat.', 'https://images.unsplash.com/photo-1461023058943-07fcbe16d735?auto=format&fit=crop&w=900&q=80', -8.1295, 113.2274),
  (65, 'Tailor & Butik Jahit Kebaya Tompokersan', 1, 2, 'Ibu Rahmawati', 'Jl. Kolonel Seruji No. 19, Tompokersan, Kec. Lumajang', '08.30 - 17.30', '081234560065', 'Jasa jahit dan penjualan busana pesta, kebaya modern, serta seragam batik keluarga.', 'https://images.unsplash.com/photo-1558769132-cb1aea458c5e?auto=format&fit=crop&w=900&q=80', -8.1348, 113.2279),
  (66, 'Warung Nasi Uduk & Ayam Kremes Kota', 3, 2, 'Mbak Wulan', 'Jl. Brigjen Katamso No. 45, Tompokersan, Kec. Lumajang', '06.30 - 20.00', '081234560066', 'Nasi uduk gurih daun pandan dengan ayam goreng kremes, kering tempe, dan sambal terasi.', 'https://images.unsplash.com/photo-1512621776951-a57141f2eefd?auto=format&fit=crop&w=900&q=80', -8.1339, 113.2294),
  (67, 'Kriya Kayu & Framing Foto Lumajang', 2, 2, 'Agung Nugroho', 'Jl. Kyai Ghozali No. 28, Rogotrunan, Kec. Lumajang', '08.30 - 17.00', '081234560067', 'Pembuatan bingkai foto kayu jati belanda, jam dinding kayu custom, dan papan nama estetik.', 'https://images.unsplash.com/photo-1610701596007-11502861dcfa?auto=format&fit=crop&w=900&q=80', -8.1361, 113.2209),
  (68, 'Pasar Tani & Hidroponik Kota Lumajang', 4, 2, 'Ir. Bambang S.', 'Jl. Panjaitan No. 89, Citrodiwangsan, Kec. Lumajang', '06.30 - 15.00', '081234560068', 'Sayuran hidroponik bebas pestisida (selada, pakcoy, kale) dan buah segar langsung dari kebun kota.', 'https://images.unsplash.com/photo-1540420773420-3366772f4999?auto=format&fit=crop&w=900&q=80', -8.1279, 113.2258),
  (69, 'Martabak & Terang Bulan Spesial Alun-Alun', 3, 2, 'Koh Hendra', 'Jl. PB Sudirman No. 32, Tompokersan, Kec. Lumajang', '15.30 - 23.00', '081234560069', 'Terang bulan adonan lembut aneka topping premium dan martabak telur daging cincang tebal.', 'https://images.unsplash.com/photo-1509440159596-0249088772ff?auto=format&fit=crop&w=900&q=80', -8.1331, 113.2239),
  (70, 'Kopi Roastery & Espresso Bar Lumajang', 5, 2, 'Yoga Pratama', 'Jl. Sultan Agung No. 16, Jogoyudan, Kec. Lumajang', '09.00 - 22.30', '081234560070', 'Specialty coffee shop di pusat kota dengan biji arabika dan robusta pilihan Jawa Timur.', 'https://images.unsplash.com/photo-1501339847302-ac426a4a7cbb?auto=format&fit=crop&w=900&q=80', -8.1359, 113.2243);

-- Produk untuk UMKM ID 51 - 70
INSERT INTO produk (umkm_id, nama, harga, foto) VALUES
  (51, 'Wedang Ronde Jahe Hangat', 10000, 'https://images.unsplash.com/photo-1514432324607-a09d9b4aefdd?auto=format&fit=crop&w=600&q=80'),
  (51, 'Paket Nasi Kucing & Sate', 15000, 'https://images.unsplash.com/photo-1529042410759-befb1204b468?auto=format&fit=crop&w=600&q=80'),
  (52, 'Soto Ayam Koya Spesial', 16000, 'https://images.unsplash.com/photo-1547592166-23ac45744acd?auto=format&fit=crop&w=600&q=80'),
  (52, 'Soto Daging Sapi', 20000, 'https://images.unsplash.com/photo-1547592166-23ac45744acd?auto=format&fit=crop&w=600&q=80'),
  (53, 'Es Degan Gula Aren', 8000, 'https://images.unsplash.com/photo-1546173159-315724a31696?auto=format&fit=crop&w=600&q=80'),
  (53, 'Rujak Buah Manis Pedas', 12000, 'https://images.unsplash.com/photo-1546173159-315724a31696?auto=format&fit=crop&w=600&q=80'),
  (54, 'Kopi Susu Pendopo', 18000, 'https://images.unsplash.com/photo-1509042239860-f550ce710b93?auto=format&fit=crop&w=600&q=80'),
  (54, 'Roti Panggang Keju Susu', 15000, 'https://images.unsplash.com/photo-1509440159596-0249088772ff?auto=format&fit=crop&w=600&q=80'),
  (55, 'Nasi Rendang Sapi', 25000, 'https://images.unsplash.com/photo-1555939594-58d7cb561ad1?auto=format&fit=crop&w=600&q=80'),
  (55, 'Nasi Ayam Pop', 22000, 'https://images.unsplash.com/photo-1598515214211-89d3c73ae83b?auto=format&fit=crop&w=600&q=80'),
  (56, 'Kain Batik Tulis Lumajang', 275000, 'https://images.unsplash.com/photo-1610030469983-98e56b41c479?auto=format&fit=crop&w=600&q=80'),
  (56, 'Kemeja Batik Etnik', 185000, 'https://images.unsplash.com/photo-1582555172866-f73bb12a2ab3?auto=format&fit=crop&w=600&q=80'),
  (57, 'Paket Oleh-Oleh Kota Pisang', 65000, 'https://images.unsplash.com/photo-1604908176997-125f25cc6f3d?auto=format&fit=crop&w=600&q=80'),
  (57, 'Keripik Pisang Agung 250g', 20000, 'https://images.unsplash.com/photo-1604908176997-125f25cc6f3d?auto=format&fit=crop&w=600&q=80'),
  (58, 'Lele Bakar Madu + Nasi', 17000, 'https://images.unsplash.com/photo-1598515214211-89d3c73ae83b?auto=format&fit=crop&w=600&q=80'),
  (58, 'Ayam Penyet Sambal Bawang', 19000, 'https://images.unsplash.com/photo-1598515214211-89d3c73ae83b?auto=format&fit=crop&w=600&q=80'),
  (59, 'Caramel Macchiato', 22000, 'https://images.unsplash.com/photo-1554118811-1e0d58224f24?auto=format&fit=crop&w=600&q=80'),
  (59, 'Spaghetti Aglio Olio', 24000, 'https://images.unsplash.com/photo-1554118811-1e0d58224f24?auto=format&fit=crop&w=600&q=80'),
  (60, 'Tahu Campur Kikil', 18000, 'https://images.unsplash.com/photo-1504674900247-0877df9cc836?auto=format&fit=crop&w=600&q=80'),
  (60, 'Lontong Balap Spesial', 14000, 'https://images.unsplash.com/photo-1504674900247-0877df9cc836?auto=format&fit=crop&w=600&q=80'),
  (61, 'Box Jajanan Pasar (Isi 10)', 25000, 'https://images.unsplash.com/photo-1558961363-fa8fdf82db35?auto=format&fit=crop&w=600&q=80'),
  (61, 'Risoles Mayo (Isi 5)', 15000, 'https://images.unsplash.com/photo-1558961363-fa8fdf82db35?auto=format&fit=crop&w=600&q=80'),
  (62, 'Hiasan Dinding Makrame', 85000, 'https://images.unsplash.com/photo-1590736969955-71cc94901144?auto=format&fit=crop&w=600&q=80'),
  (62, 'Tas Rajut Selempang', 115000, 'https://images.unsplash.com/photo-1590736969955-71cc94901144?auto=format&fit=crop&w=600&q=80'),
  (63, 'Mie Pangsit Ayam Jamur', 18000, 'https://images.unsplash.com/photo-1569718212165-3a8278d5f624?auto=format&fit=crop&w=600&q=80'),
  (63, 'Bakmi Godog Jawa', 20000, 'https://images.unsplash.com/photo-1569718212165-3a8278d5f624?auto=format&fit=crop&w=600&q=80'),
  (64, 'Susu Segar Coklat Hangat', 12000, 'https://images.unsplash.com/photo-1461023058943-07fcbe16d735?auto=format&fit=crop&w=600&q=80'),
  (64, 'Roti Kukus Srikaya Pandan', 14000, 'https://images.unsplash.com/photo-1509440159596-0249088772ff?auto=format&fit=crop&w=600&q=80'),
  (65, 'Kebaya Modern Wisuda', 240000, 'https://images.unsplash.com/photo-1558769132-cb1aea458c5e?auto=format&fit=crop&w=600&q=80'),
  (65, 'Setelan Batik Keluarga', 320000, 'https://images.unsplash.com/photo-1558769132-cb1aea458c5e?auto=format&fit=crop&w=600&q=80'),
  (66, 'Nasi Uduk Ayam Kremes', 20000, 'https://images.unsplash.com/photo-1512621776951-a57141f2eefd?auto=format&fit=crop&w=600&q=80'),
  (66, 'Paket Nasi Uduk Komplit', 23000, 'https://images.unsplash.com/photo-1512621776951-a57141f2eefd?auto=format&fit=crop&w=600&q=80'),
  (67, 'Bingkai Kayu Jati Belanda', 55000, 'https://images.unsplash.com/photo-1610701596007-11502861dcfa?auto=format&fit=crop&w=600&q=80'),
  (67, 'Jam Dinding Kayu Custom', 95000, 'https://images.unsplash.com/photo-1610701596007-11502861dcfa?auto=format&fit=crop&w=600&q=80'),
  (68, 'Paket Sayur Hidroponik Segar', 22000, 'https://images.unsplash.com/photo-1540420773420-3366772f4999?auto=format&fit=crop&w=600&q=80'),
  (68, 'Selada & Pakcoy 500g', 15000, 'https://images.unsplash.com/photo-1540420773420-3366772f4999?auto=format&fit=crop&w=600&q=80'),
  (69, 'Terang Bulan Coklat Kacang Keju', 32000, 'https://images.unsplash.com/photo-1509440159596-0249088772ff?auto=format&fit=crop&w=600&q=80'),
  (69, 'Martabak Telur Spesial', 35000, 'https://images.unsplash.com/photo-1509440159596-0249088772ff?auto=format&fit=crop&w=600&q=80'),
  (70, 'Single Origin Semeru Arabika', 22000, 'https://images.unsplash.com/photo-1501339847302-ac426a4a7cbb?auto=format&fit=crop&w=600&q=80'),
  (70, 'Iced Spanish Latte', 24000, 'https://images.unsplash.com/photo-1501339847302-ac426a4a7cbb?auto=format&fit=crop&w=600&q=80');
-- Sinkronkan ulang sequence ID semua tabel
SELECT setval(pg_get_serial_sequence('kategori', 'id'),      COALESCE((SELECT MAX(id) FROM kategori), 1));
SELECT setval(pg_get_serial_sequence('kecamatan', 'id'),     COALESCE((SELECT MAX(id) FROM kecamatan), 1));
SELECT setval(pg_get_serial_sequence('umkm', 'id'),          COALESCE((SELECT MAX(id) FROM umkm), 1));
SELECT setval(pg_get_serial_sequence('umkm_galeri', 'id'),   COALESCE((SELECT MAX(id) FROM umkm_galeri), 1));
SELECT setval(pg_get_serial_sequence('produk', 'id'),        COALESCE((SELECT MAX(id) FROM produk), 1));