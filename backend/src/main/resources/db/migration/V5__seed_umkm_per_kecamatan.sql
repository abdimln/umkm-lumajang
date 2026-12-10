-- V5: Melengkapi data UMKM agar Kecamatan Lumajang punya minimal 40 data
-- dan setiap kecamatan lain di tabel kecamatan punya minimal 30 data,
-- dengan penamaan alami tanpa akhiran '#nomor'.

WITH target_kecamatan AS (
    SELECT
        k.id AS kecamatan_id,
        k.nama AS nama_kecamatan,
        CASE
            WHEN LOWER(k.nama) = 'lumajang' THEN 40
            ELSE 30
        END AS min_data
    FROM kecamatan k
),
jumlah_eksisting AS (
    SELECT
        kecamatan_id,
        COUNT(*)::int AS total_ada
    FROM umkm
    GROUP BY kecamatan_id
),
selisih_data AS (
    SELECT
        t.kecamatan_id,
        t.nama_kecamatan,
        GREATEST(t.min_data - COALESCE(e.total_ada, 0), 0) AS perlu_tambah,
        COALESCE(e.total_ada, 0) AS mulai_ke
    FROM target_kecamatan t
    LEFT JOIN jumlah_eksisting e ON e.kecamatan_id = t.kecamatan_id
),
baris_baru AS (
    SELECT
        s.kecamatan_id,
        s.nama_kecamatan,
        s.mulai_ke + gs AS nomor_urut
    FROM selisih_data s
    CROSS JOIN LATERAL generate_series(1, s.perlu_tambah) AS gs
    WHERE s.perlu_tambah > 0
),
kategori_tersedia AS (
    SELECT
        id,
        nama,
        ROW_NUMBER() OVER (ORDER BY id) AS rn,
        COUNT(*) OVER () AS total_kat
    FROM kategori
),
profil_kategori AS (
    SELECT
        kt.id AS kategori_id,
        kt.nama AS nama_kategori,
        kt.rn,
        kt.total_kat,
        CASE
            WHEN LOWER(kt.nama) LIKE '%kopi%' OR LOWER(kt.nama) LIKE '%kafe%' THEN
                ARRAY[
                    'Warkop Puncak', 'Kedai Kopi Lereng', 'Kopi Tetes', 'Warung Kopi',
                    'Kedai Seduh', 'Kopi Pagi', 'Sudut Kopi', 'Kedai Hangat'
                ]
            WHEN LOWER(kt.nama) LIKE '%kuliner%' THEN
                ARRAY[
                    'Warung Makan', 'Depot Sedap', 'Rumah Makan', 'Warung Pojok',
                    'Dapur Nusantara', 'Warung Bu', 'Kedai Masakan', 'Warung Keluarga'
                ]
            WHEN LOWER(kt.nama) LIKE '%oleh%' THEN
                ARRAY[
                    'Griya Oleh-Oleh', 'Camilan Khas', 'Sentra Buah Tangan', 'Toko Camilan',
                    'Olahan Pisang & Keripik', 'Dapur Camilan', 'Kios Oleh-Oleh', 'Rasa Lokal'
                ]
            WHEN LOWER(kt.nama) LIKE '%fashion%' THEN
                ARRAY[
                    'Butik Kain', 'Rumah Jahit', 'Galeri Busana', 'Kriya Busana',
                    'Toko Sandang', 'Atelier Lokal', 'Griya Batik & Busana', 'Busana Kreatif'
                ]
            WHEN LOWER(kt.nama) LIKE '%kerajinan%' THEN
                ARRAY[
                    'Sanggar Kriya', 'Kriya Tangan', 'Studio Kerajinan', 'Anyaman & Kayu',
                    'Karya Seni Lokal', 'Galeri Kriya', 'Workshop Kerajinan', 'Griya Anyaman'
                ]
            WHEN LOWER(kt.nama) LIKE '%pertanian%' THEN
                ARRAY[
                    'Tani Makmur', 'Kebun Segar', 'Hasil Bumi', 'Sumber Tani',
                    'Agro Mandiri', 'Kios Tani', 'Kebun Nusantara', 'Panen Raya'
                ]
            ELSE
                ARRAY[
                    'Usaha Mandiri', 'Karya Lokal', 'Griya Usaha', 'Mitra Warga',
                    'Sumber Rezeki', 'Berkah Usaha', 'Sentra Lokal', 'Warga Kreatif'
                ]
        END AS daftar_brand,
        CASE
            WHEN LOWER(kt.nama) LIKE '%kopi%' OR LOWER(kt.nama) LIKE '%kafe%'
                THEN 'https://images.unsplash.com/photo-1501339847302-ac426a4a7cbb?auto=format&fit=crop&w=900&q=80'
            WHEN LOWER(kt.nama) LIKE '%kuliner%'
                THEN 'https://images.unsplash.com/photo-1504674900247-0877df9cc836?auto=format&fit=crop&w=900&q=80'
            WHEN LOWER(kt.nama) LIKE '%oleh%'
                THEN 'https://images.unsplash.com/photo-1604908176997-125f25cc6f3d?auto=format&fit=crop&w=900&q=80'
            WHEN LOWER(kt.nama) LIKE '%fashion%'
                THEN 'https://images.unsplash.com/photo-1523381210434-271e8be1f52b?auto=format&fit=crop&w=900&q=80'
            WHEN LOWER(kt.nama) LIKE '%kerajinan%'
                THEN 'https://images.unsplash.com/photo-1610701596007-11502861dcfa?auto=format&fit=crop&w=900&q=80'
            WHEN LOWER(kt.nama) LIKE '%pertanian%'
                THEN 'https://images.unsplash.com/photo-1540420773420-3366772f4999?auto=format&fit=crop&w=900&q=80'
            ELSE 'https://images.unsplash.com/photo-1555396273-367ea4eb4db5?auto=format&fit=crop&w=900&q=80'
        END AS foto_url
    FROM kategori_tersedia kt
),
nama_orang AS (
    SELECT unnest(ARRAY[
        'Hendra', 'Dewi', 'Raka', 'Siti', 'Bambang', 'Ratna', 'Yudi', 'Ayu',
        'Fajar', 'Wulan', 'Teguh', 'Indah', 'Dimas', 'Lina', 'Agus', 'Maya',
        'Rizal', 'Nadia', 'Wahyu', 'Putri', 'Bagas', 'Rina', 'Arif', 'Sari'
    ]) AS nama_depan
),
titik_kecamatan AS (
    SELECT nama_kec, lat0, lng0
    FROM (VALUES
        ('Lumajang',     -8.133500::double precision, 113.223500::double precision),
        ('Klakah',       -7.986500, 113.253500),
        ('Pasirian',     -8.211000, 113.111000),
        ('Senduro',      -8.056000, 113.289000),
        ('Tempeh',       -8.184000, 113.162000),
        ('Sukodono',     -8.109500, 113.211500),
        ('Kunir',        -8.217000, 113.148000),
        ('Yosowilangun', -8.248000, 113.228000),
        ('Candipuro',    -8.198000, 113.064000),
        ('Pronojiwo',    -8.204000, 112.938000),
        ('Jatiroto',     -8.153000, 113.347000),
        ('Randuagung',   -8.041000, 113.243500),
        ('Tekung',       -8.162000, 113.268000),
        ('Rowokangkung', -8.123000, 113.307000),
        ('Pasrujambe',   -8.132500, 113.109500)
    ) AS v(nama_kec, lat0, lng0)
),
data_siap_insert AS (
    SELECT
        bb.kecamatan_id,
        bb.nama_kecamatan,
        bb.nomor_urut,
        pk.kategori_id,
        pk.nama_kategori,
        pk.daftar_brand[
            1 + (abs(hashtext('brand-' || bb.nama_kecamatan || '-' || bb.nomor_urut::text)) % array_length(pk.daftar_brand, 1))
        ] AS brand_terpilih,
        (
            SELECT no.nama_depan
            FROM nama_orang no
            OFFSET (abs(hashtext('org-' || bb.nama_kecamatan || '-' || bb.nomor_urut::text)) % 24)
            LIMIT 1
        ) AS orang_terpilih,
        pk.foto_url,
        COALESCE(tk.lat0, -8.133500) AS lat0,
        COALESCE(tk.lng0, 113.223500) AS lng0
    FROM baris_baru bb
    JOIN profil_kategori pk
      ON pk.rn = ((bb.nomor_urut - 1) % pk.total_kat) + 1
    LEFT JOIN titik_kecamatan tk
      ON LOWER(tk.nama_kec) = LOWER(bb.nama_kecamatan)
),
nama_final AS (
    SELECT
        d.*,
        CASE
            WHEN d.brand_terpilih LIKE '%Bu' THEN d.brand_terpilih || ' ' || d.orang_terpilih || ' (' || d.nama_kecamatan || ')'
            WHEN (d.nomor_urut % 2) = 0 THEN d.brand_terpilih || ' ' || d.orang_terpilih
            ELSE d.brand_terpilih || ' ' || d.nama_kecamatan
        END AS judul_usaha
    FROM data_siap_insert d
)
INSERT INTO umkm (
    nama,
    kategori_id,
    kecamatan_id,
    pemilik,
    alamat,
    jam_buka,
    telepon,
    deskripsi,
    foto,
    lat,
    lng
)
SELECT
    nf.judul_usaha AS nama,
    nf.kategori_id,
    nf.kecamatan_id,
    nf.orang_terpilih || ' Wijaya' AS pemilik,
    'Jl. Raya ' || nf.nama_kecamatan || ' No. ' || (10 + nf.nomor_urut) || ', Kec. ' || nf.nama_kecamatan || ', Lumajang' AS alamat,
    '08.00 - 20.00' AS jam_buka,
    '08' || LPAD((8500000000::bigint + (abs(hashtext(nf.nama_kecamatan || '-' || nf.nomor_urut::text)) % 499999999))::text, 10, '0') AS telepon,
    'Unit usaha ' || nf.nama_kategori || ' di Kecamatan ' || nf.nama_kecamatan || ', Kabupaten Lumajang, yang melayani pembelian langsung maupun pesanan lokal.' AS deskripsi,
    nf.foto_url AS foto,
    nf.lat0 + (((abs(hashtext('lat-' || nf.nama_kecamatan || '-' || nf.nomor_urut::text)) % 180) - 90) * 0.00035) AS lat,
    nf.lng0 + (((abs(hashtext('lng-' || nf.nama_kecamatan || '-' || nf.nomor_urut::text)) % 180) - 90) * 0.00035) AS lng
FROM nama_final nf
WHERE NOT EXISTS (
    SELECT 1
    FROM umkm u
    WHERE u.kecamatan_id = nf.kecamatan_id
      AND LOWER(u.nama) = LOWER(nf.judul_usaha)
);

SELECT setval(pg_get_serial_sequence('umkm', 'id'), COALESCE((SELECT MAX(id) FROM umkm), 1));