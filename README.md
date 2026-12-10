# Profil UMKM Lumajang

Aplikasi web direktori dan peta UMKM Kabupaten Lumajang untuk mencari usaha lokal berdasarkan nama/produk, kecamatan, dan kategori, melihat profil usaha, serta menghubungkan ke WhatsApp dan peta lokasi.

## Fitur

- Halaman utama dengan pencarian, filter, daftar kartu UMKM, dan peta interaktif.
- Halaman profil berisi detail usaha, galeri foto, produk dan harga, WhatsApp, serta lokasi.
- Area pengelola untuk mengatur data UMKM, produk, kategori, dan kecamatan.

## Teknologi

- Backend: Java 21, Spring Boot, Maven, Spring Data JPA, dan Flyway.
- Frontend: Angular 20, TypeScript, dan Leaflet.
- Database: PostgreSQL 16.

## Menjalankan di macOS

Konfigurasi lingkungan:

- macOS 26.0.1, Apple Silicon (`arm64`)
- Node.js `24.16.0`, npm `11.13.0`
- JDK `25.0.2` untuk menjalankan aplikasi yang ditargetkan ke Java 21
- Maven `3.9.16`
- PostgreSQL `16.15` di `localhost:5433`, database `umkm-lumajang`

Pastikan PostgreSQL aktif dan database `umkm-lumajang` sudah dibuat. Kredensial database bergantung pada konfigurasi lokal Anda. Jangan menyimpan password asli ke repository.

### Backend

Dari direktori root proyek, jalankan di terminal:

```bash
cd backend
export DB_URL='jdbc:postgresql://localhost:5433/umkm-lumajang'
export DB_USER='postgres'
export DB_PASSWORD='password-postgres-anda'
export SERVER_PORT=8080
../mvnw spring-boot:run
```

Ganti `DB_USER` dan `DB_PASSWORD` sesuai role PostgreSQL lokal Anda. Maven Wrapper akan menggunakan Maven `3.9.16`; proyek tetap dikompilasi untuk Java `21` meskipun JDK lokal Anda versi `25`. API backend berjalan di `http://localhost:8080`. Flyway menerapkan migrasi skema dan data awal ketika backend terhubung ke database.

Akun admin awal adalah `admin` / `admin123`. Untuk menggantinya sebelum aplikasi pertama kali membuat akun admin, atur variabel `ADMIN_USERNAME` dan `ADMIN_PASSWORD`.

### Frontend

Buka terminal kedua dari direktori root proyek:

```bash
cd frontend
npm install
npm start
```

Frontend berjalan di `http://localhost:4200` dan memanggil API di `http://localhost:8080/api`.

## Konfigurasi backend

| Variabel | Default lokal |
| --- | --- |
| `SERVER_PORT` | `8080` |
| `DB_URL` | `jdbc:postgresql://localhost:5433/umkm-lumajang` |
| `DB_USER` | `postgres` |
| `DB_PASSWORD` | Kosong; isi dari environment lokal, jangan simpan di repository |
| `CORS_ORIGINS` | `http://localhost:4200,http://127.0.0.1:4200` |
| `ADMIN_USERNAME` | `admin` |
| `ADMIN_PASSWORD` | `admin123` |
| `JWT_SECRET` | Rahasia pengembangan; ganti untuk penggunaan selain lokal |

## Alur kerja GitHub

Ambil perubahan terbaru:

```bash
git checkout main
git pull origin main
```

Kerjakan fitur di branch terpisah:

```bash
git checkout -b nama-fitur
git add .
git commit -m "deskripsi perubahan"
git push -u origin nama-fitur
```

Jangan mengunggah kredensial database, kunci rahasia, atau file sensitif ke repository. Koordinasikan perubahan skema database dan konfigurasi penting dengan anggota tim sebelum digabungkan ke `main`.
