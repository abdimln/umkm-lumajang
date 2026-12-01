# Profil UMKM Lumajang

Direktori web UMKM Kabupaten Lumajang: cari usaha lokal berdasarkan nama/produk, kecamatan, dan kategori, lihat profil lengkap, lalu hubungi pemilik lewat WhatsApp. Sesuai desain "Profil UMKM Lumajang" (halaman **Beranda** dan **Profil UMKM**).

| Bagian | Teknologi | Alamat lokal |
|---|---|---|
| Backend (REST API) | Java 20, Spring Boot 3.5, Spring Data JPA, Flyway, Maven | http://localhost:8081 |
| Frontend | Angular 20 (standalone, signals), Leaflet | http://localhost:4200 |
| Database | PostgreSQL 16 | localhost:5433 / `umkm-lumajang` |

## 1. Struktur Proyek

```
umkm-lumajang/
├── backend/
│   ├── pom.xml                                  dependensi & build Maven
│   └── src/main/
│       ├── resources/
│       │   ├── application.properties           port 8081, koneksi DB, CORS
│       │   └── db/migration/
│       │       ├── V1__schema.sql               membuat 5 tabel
│       │       ├── V2__seed_data.sql            data contoh (fiktif)
│       │       └── V3__admin_user.sql           tabel akun admin
│       └── java/com/umkm/lumajang/
│           ├── UmkmLumajangApplication.java     titik masuk
│           ├── config/                          CorsConfig, SecurityConfig (aturan akses),
│           │                                    JwtConfig (token), AdminSeeder (admin pertama)
│           ├── controller/                      UmkmController, AuthController (login),
│           │                                    AdminController, AdminMasterController
│           ├── service/                         logika & pencarian dinamis
│           ├── repo/                            akses database (Spring Data JPA)
│           ├── entity/                          pemetaan tabel -> kelas Java
│           ├── dto/                             bentuk JSON yang dikirim ke frontend
│           └── exception/                       penanganan error -> JSON
└── frontend/
    ├── package.json, angular.json, tsconfig*.json
    └── src/
        ├── index.html, main.ts, styles.css      styles.css = desain (warna, kartu, dll.)
        └── app/
            ├── app.ts, app.config.ts, app.routes.ts
            ├── core/    config.ts, models.ts, umkm.service.ts, utils.ts,
            │            auth.service.ts, auth.guard.ts, auth.interceptor.ts, admin.service.ts
            ├── components/  header, footer, photo, umkm-card, umkm-map
            └── pages/   beranda.ts, profil.ts
                └── admin/  login, admin-layout, dashboard, umkm-list, umkm-form, master-data
```

## 2. Menjalankan di Terminal (Windows PowerShell)

### Langkah 0 - Cek lingkungan
Jalankan perintah berikut di PowerShell:
```powershell
node -v
npm -v                     # Node 20.19+/22.12+/24, npm
java -version
mvn -v                     # cek Java 20 dan versi Maven
psql --version
```

**Java**: proyek bertarget Java 20. Pastikan perintah `mvn` menggunakan JDK 20 (baris `Java version` pada keluaran `mvn -v`). Jika ada beberapa JDK, atur lokasi instalasi JDK 20 untuk sesi PowerShell ini:
```powershell
$env:JAVA_HOME = 'C:\Program Files\Eclipse Adoptium\jdk-20'
$env:Path = "$env:JAVA_HOME\bin;$env:Path"
mvn -v
```
Sesuaikan lokasi `JAVA_HOME` dengan folder JDK 20 yang terpasang.

### Langkah 1 - Pastikan database ada
Database `umkm-lumajang` di port 5433 sudah aktif. Jika belum dibuat (perhatikan tanda kutip karena ada tanda minus):
```powershell
psql -h localhost -p 5433 -U postgres -c 'CREATE DATABASE "umkm-lumajang";'
```
Database sebaiknya **kosong**; tabel dibuat otomatis oleh Flyway saat backend pertama kali jalan.

### Langkah 2 - Jalankan backend (Terminal 1)
Jalankan dari folder utama proyek `umkm-lumajang`:
```powershell
cd .\backend

# username & password PostgreSQL Anda (default konfigurasi: postgres / macha)
$env:DB_USER = 'postgres'
$env:DB_PASSWORD = 'password-anda'

# akun admin pertama & kunci token (lihat bagian 3B)
$env:ADMIN_USERNAME = 'admin'
$env:ADMIN_PASSWORD = 'password-admin-yang-kuat'
$env:JWT_SECRET = ([guid]::NewGuid().ToString() + [guid]::NewGuid().ToString())

mvn spring-boot:run
```
Pertama kali, Maven mengunduh dependensi (beberapa menit). Berhasil jika log menampilkan `Successfully applied 3 migrations` dan `Started UmkmLumajangApplication`.

Tes (terminal lain atau browser):
```powershell
Invoke-RestMethod 'http://localhost:8081/api/health'
Invoke-RestMethod 'http://localhost:8081/api/umkm'
Invoke-RestMethod 'http://localhost:8081/api/umkm?q=kopi'
Invoke-RestMethod 'http://localhost:8081/api/umkm/1'
```

Alternatif tanpa variabel lingkungan: edit `spring.datasource.username` dan `spring.datasource.password` di `backend/src/main/resources/application.properties`.

### Langkah 3 - Jalankan frontend (Terminal 2)
Jalankan dari folder utama proyek `umkm-lumajang`:
```powershell
cd .\frontend
npm install
npm start
```
Tunggu `Local: http://localhost:4200/`, lalu buka di browser. Hentikan server dengan `Ctrl + C`.

## 3. Menyambungkan DBeaver (PostgreSQL)

1. Buka DBeaver → ikon **plug +** (**New Database Connection**) → pilih **PostgreSQL** → **Next**.
2. Tab **Main**:

| Kolom | Nilai |
|---|---|
| Host | `localhost` |
| Port | `5433` |
| Database | `umkm-lumajang` |
| Username | sama dengan `DB_USER` |
| Password | sama dengan `DB_PASSWORD` (centang *Save password*) |

3. Klik **Test Connection** (unduh driver bila diminta, lalu ulangi) → **Finish**.
4. Buka: `umkm-lumajang` → **Schemas** → **public** → **Tables**. Ada `kategori`, `kecamatan`, `umkm`, `umkm_galeri`, `produk`, dan `flyway_schema_history` (catatan migrasi; jangan diubah).
5. **Edit data**: klik dua kali tabel `umkm` → tab **Data** → edit sel atau klik **+** untuk baris baru → **Save**. Refresh website, perubahan langsung tampil.
6. **Diagram relasi**: klik kanan `public` → **View Diagram**.
7. **SQL Editor**: `Ctrl + ]`, jalankan dengan `Ctrl + Enter`.

Contoh SQL:
```sql
-- UMKM lengkap dengan kategori & kecamatan
SELECT u.id, u.nama, k.nama AS kategori, kc.nama AS kecamatan, u.telepon
FROM umkm u
JOIN kategori k   ON k.id  = u.kategori_id
JOIN kecamatan kc ON kc.id = u.kecamatan_id;

-- Kategori & kecamatan baru (otomatis muncul di filter website)
INSERT INTO kategori (nama)  VALUES ('Jasa');
INSERT INTO kecamatan (nama) VALUES ('Candipuro');

-- UMKM baru (kategori_id & kecamatan_id = angka id dari tabelnya)
INSERT INTO umkm (nama, kategori_id, kecamatan_id, pemilik, alamat, jam_buka, telepon, deskripsi, lat, lng)
VALUES ('Nama UMKM', 3, 2, 'Nama Pemilik', 'Alamat lengkap', '08.00 - 17.00',
        '081234567890', 'Deskripsi singkat.', -8.1335, 113.2225);

-- Produk & foto galeri
INSERT INTO produk (umkm_id, nama, harga) VALUES (1, 'Keripik Pisang Balado', 17000);
INSERT INTO umkm_galeri (umkm_id, url, urutan) VALUES (1, 'https://contoh.com/foto1.jpg', 1);

UPDATE umkm SET telepon = '081200000000' WHERE id = 1;
```
Catatan: **jangan mengedit** `V1__schema.sql` / `V2__seed_data.sql` setelah backend pernah jalan (Flyway menolak karena checksum berubah). Perubahan struktur: buat file baru `V3__nama.sql`. Perubahan data: lewat DBeaver.

## 3B. Login & Dasbor Admin

Buka **http://localhost:4200/admin/login** (tidak ada tautan di situs publik; alamatnya hanya untuk pengelola).

### Akun admin pertama
Saat backend pertama kali jalan dan tabel `admin_user` kosong, akun dibuat otomatis dari environment variable:

| Variable | Fungsi | Default (hanya untuk uji coba) |
|---|---|---|
| `ADMIN_USERNAME` | username | `admin` |
| `ADMIN_PASSWORD` | password | `admin123` |
| `ADMIN_NAMA` | nama tampilan | `Administrator` |
| `JWT_SECRET` | kunci penanda tangan token (min. 32 karakter) | nilai dev di `application.properties` |
| `JWT_EXPIRATION_MINUTES` | lama sesi login | `480` (8 jam) |

**Penting**: password disimpan sebagai hash BCrypt, bukan teks asli. Seeder hanya berjalan saat tabel kosong. Untuk mengganti akun/password: di DBeaver jalankan `DELETE FROM admin_user;`, atur `ADMIN_USERNAME`/`ADMIN_PASSWORD` baru, lalu jalankan ulang backend. Jangan memakai default `admin123` di server sungguhan.

### Halaman admin
- **Login** (`/admin/login`): username + password, tombol tampilkan password, pesan error jelas.
- **Dasbor** (`/admin`): kartu ringkasan (total UMKM, produk, kategori, kecamatan), grafik batang UMKM per kategori dan per kecamatan, serta 5 UMKM terbaru.
- **Data UMKM** (`/admin/umkm`): tabel dengan pencarian, tombol Lihat (profil publik), Ubah, Hapus (dengan konfirmasi).
- **Tambah / Ubah UMKM** (`/admin/umkm/baru`, `/admin/umkm/:id/edit`): form lengkap (informasi usaha, koordinat peta, foto utama, galeri hingga 10 foto, daftar produk dinamis). Validasi dilakukan di browser **dan** di server.
- **Kategori & Kecamatan** (`/admin/master`): tambah dan hapus. Yang masih dipakai UMKM tidak bisa dihapus (muncul pesan).

### Cara kerja keamanan
1. `POST /api/auth/login` memeriksa password dengan BCrypt, lalu mengembalikan **token JWT** (HS256, berumur sesuai `JWT_EXPIRATION_MINUTES`).
2. Angular menyimpan token di `localStorage`; **interceptor** menambahkan `Authorization: Bearer <token>` ke semua `/api/admin/**`.
3. Spring Security memeriksa tanda tangan dan masa berlaku token. Tanpa token valid: HTTP 401, dan Angular otomatis mengembalikan ke halaman login.
4. **Route guard** Angular menutup halaman `/admin/**` bagi yang belum login (ini hanya kenyamanan; penjaga sebenarnya adalah server).
5. Endpoint publik (`GET /api/umkm`, kategori, kecamatan) tetap terbuka tanpa token.

Pesan gagal login sengaja sama untuk "username salah" dan "password salah". Catatan produksi: pakai HTTPS, `JWT_SECRET` acak yang panjang, batasi percobaan login (rate limiting), dan pertimbangkan cookie `HttpOnly` bila ingin mengurangi risiko pencurian token lewat XSS.

## 4. Penjelasan Halaman

### Beranda
1. **Header**: logo + navigasi (Beranda, Daftar UMKM, Lokasi, Kontak) yang menggulir ke bagian terkait.
2. **Hero & pencarian**: kolom cari nama/produk, dropdown kecamatan (diisi dari database), tombol Cari.
3. **Chip kategori**: Semua + kategori dari database; chip aktif berwarna cokelat penuh.
4. **Daftar UMKM**: kartu foto, nama, kategori, kecamatan, telp/WA, tautan "Lihat profil". Ada status memuat, kosong, dan error.
5. **Peta**: OpenStreetMap dengan penanda tiap UMKM; klik penanda → "Lihat profil". Penanda mengikuti hasil filter.
6. **Footer**: kontak & alamat (ubah di `frontend/src/app/core/config.ts`).

### Profil UMKM (`/profil/:id`)
Galeri (foto utama + 3 thumbnail), kategori, nama, deskripsi, kartu info (pemilik, alamat, jam buka, telp/WA), tombol **Hubungi via WhatsApp** (`wa.me`, 08xx otomatis jadi 62xx) dan **Lihat di peta** (Google Maps), serta grid produk dengan harga Rupiah.

## 5. Dokumentasi API

Base URL: `http://localhost:8081/api`

| Method | Endpoint | Fungsi |
|---|---|---|
| GET | `/health` | cek server & koneksi database |
| GET | `/umkm` | daftar ringkas; query opsional `q`, `kecamatan`, `kategori` |
| GET | `/umkm/{id}` | detail lengkap (404 bila tidak ada) |
| GET | `/kategori` | daftar kategori |
| GET | `/kecamatan` | daftar kecamatan |
| POST | `/auth/login` | login admin -> `{ token, expiresIn, username, nama }` |
| GET | `/admin/stats` | 🔒 data dasbor |
| POST | `/admin/umkm` | 🔒 tambah UMKM (201) |
| PUT | `/admin/umkm/{id}` | 🔒 ubah UMKM |
| DELETE | `/admin/umkm/{id}` | 🔒 hapus UMKM (204) |
| GET / POST | `/admin/kategori`, `/admin/kecamatan` | 🔒 daftar (dengan jumlah UMKM) / tambah |
| DELETE | `/admin/kategori/{id}`, `/admin/kecamatan/{id}` | 🔒 hapus (409 bila masih dipakai) |

🔒 = wajib header `Authorization: Bearer <token>`.

Contoh uji API di PowerShell:
```powershell
$login = Invoke-RestMethod -Method Post -Uri 'http://localhost:8081/api/auth/login' `
  -ContentType 'application/json' `
  -Body '{"username":"admin","password":"password-admin-yang-kuat"}'
$token = $login.token
Invoke-RestMethod -Uri 'http://localhost:8081/api/admin/stats' `
  -Headers @{ Authorization = "Bearer $token" }
Invoke-RestMethod -Uri 'http://localhost:8081/api/admin/stats' # tanpa token -> 401
```

Respons list: `{ "total": 1, "data": [ { "id": 8, "nama": "...", "kategori": "...", "kecamatan": "...", "telepon": "...", "foto": "", "lokasi": { "lat": -8.17, "lng": 113.15 } } ] }`
Respons error: `{ "message": "UMKM tidak ditemukan" }` (kegagalan validasi juga memuat `errors` per kolom)

## 6. Cara Kerja (Alur Satu Permintaan)

Pengguna menekan **Cari** → `Beranda` memperbarui signal `filters` → `toObservable` + `switchMap` memanggil `UmkmService.list()` (permintaan lama otomatis dibatalkan) → `GET /api/umkm?q=...` → `UmkmController` → `UmkmService` → `UmkmSpecifications` menyusun `WHERE` dinamis → `UmkmRepository` (JPA) menjalankan SQL ke PostgreSQL → entity diubah menjadi DTO → JSON → Angular memperbarui kartu dan peta.

## 7. Keputusan Teknis

- **Flyway**: struktur database berversi & reproduksibel; tim lain cukup menjalankan backend.
- **Pencarian dinamis (JPA Specification)**: filter hanya dipasang bila diisi; seluruhnya berparameter (aman SQL injection); karakter `%` `_` di-escape.
- **EntityGraph**: kategori & kecamatan diambil sekaligus (tanpa N+1).
- **DTO (record Java 20)**: entity tidak bocor langsung ke API.
- **GlobalExceptionHandler**: semua error berformat JSON konsisten.
- **CORS** dibatasi ke `localhost:4200` (ubah lewat `CORS_ORIGINS`).
- **Angular modern**: komponen standalone, signals, kontrol alur `@if/@for`, lazy-loaded route, route param → `input()`.
- **Aman dari XSS**: Angular otomatis meng-escape; popup peta dibuat via `textContent`.
- **Aksesibilitas**: label form, `aria-pressed`, `aria-live`, target sentuh ≥ 44px, fokus terlihat; **responsif** untuk ponsel.

## 8. Pemecahan Masalah

| Masalah | Penyebab & solusi |
|---|---|
| `password authentication failed for user` | `DB_USER`/`DB_PASSWORD` salah |
| `Connection refused` / `Connection to localhost:5433 refused` | PostgreSQL tidak jalan atau port salah |
| `database "umkm-lumajang" does not exist` | Buat dulu (Langkah 1) |
| `Found non-empty schema(s) "public" but no schema history table` | Database sudah berisi tabel lain. Kosongkan schema, atau tambahkan `spring.flyway.baseline-on-migrate=true` (hati-hati) |
| `Migration checksum mismatch` | File migrasi diubah setelah dijalankan. Kembalikan file, atau hapus semua tabel & jalankan ulang (data dev saja) |
| `Port 8081 was already in use` | Cek pemilik port dengan `Get-NetTCPConnection -LocalPort 8081 -State Listen | Select-Object -ExpandProperty OwningProcess`, lalu lihat prosesnya dengan `Get-Process -Id <PID>`. Jangan hentikan proses yang masih dibutuhkan; untuk sesi PowerShell ini jalankan `$env:SERVER_PORT = '8082'; mvn spring-boot:run`, lalu sesuaikan `API_URL` di `frontend/src/app/core/config.ts` menjadi `http://localhost:8082/api`. |
| Error build terkait versi Java | Pakai JDK 20 (lihat Langkah 0) |
| Browser: "Gagal memuat... Pastikan backend berjalan" | Backend belum jalan / `API_URL` di `core/config.ts` salah |
| Error CORS di console | Buka via `http://localhost:4200`, atau set `CORS_ORIGINS` |
| `ng: command not found` | Jalankan lewat `npm start` (memakai Angular lokal) |
| Peta kosong | Butuh internet (tile OpenStreetMap) |
| Login: "Username atau password salah" padahal benar | Akun lama sudah ada di tabel `admin_user` sehingga env baru diabaikan. `DELETE FROM admin_user;` lalu restart backend |
| `app.jwt.secret ... minimal 32 karakter` saat start | Isi `JWT_SECRET` dengan teks ≥ 32 karakter |
| Setelah login langsung terlempar ke login | Sesi habis / `JWT_SECRET` berubah sejak token dibuat: login ulang |
| 401 pada halaman publik | Tidak seharusnya terjadi; pastikan memanggil `/api/umkm` bukan `/api/admin/...` |
| `409` saat hapus kategori/kecamatan | Masih dipakai UMKM; pindahkan/hapus UMKM terkait dulu |

## 9. Pengembangan Lanjutan
Unggah foto langsung (bukan URL), banyak akun admin dengan peran, ubah password dari dasbor, pagination, dan deploy (Docker + PostgreSQL online).
