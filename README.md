# Profil UMKM Lumajang

Aplikasi web direktori dan peta UMKM Kabupaten Lumajang untuk mencari usaha lokal berdasarkan nama/produk, kecamatan, dan kategori, melihat profil usaha, serta menghubungkan ke WhatsApp dan peta lokasi.

## Gambaran Umum
* **Halaman Utama:** Pencarian UMKM, filter kategori & kecamatan, daftar kartu usaha, dan peta lokasi interaktif.
* **Halaman Profil:** Detail UMKM, galeri foto, produk & harga, tautan WhatsApp, dan penunjuk lokasi.
* **Area Pengelola:** Halaman khusus pengelola untuk mengatur data UMKM, produk, kategori, kecamatan, serta ekspor data.

## Teknologi
* **Backend:** Java, Spring Boot, Maven, Spring Data JPA, Flyway
* **Frontend:** Angular, TypeScript, Leaflet
* **Database:** PostgreSQL

## Menjalankan Proyek (Untuk Anggota Kelompok)

### 1. Ambil Kode Terbaru
```bash
git clone [https://github.com/abdimln/umkm-lumajang.git](https://github.com/abdimln/umkm-lumajang.git)
cd umkm-lumajang

2. Jalankan Backend
Pastikan database PostgreSQL sudah siap dan konfigurasi koneksi lokal sudah disesuaikan di lingkungan masing-masing (detail kredensial dibagikan di grup internal tim).

Bash
cd backend
mvn spring-boot:run

3. Jalankan Frontend
Bash
cd frontend
npm install
npm start
Alur Kerja Tim di GitHub
Sebelum mulai ngoding (ambil update terbaru):

Bash
git checkout main
git pull origin main
Kirim perubahan ke GitHub:

Bash
git status
git add .
git commit -m "pesan singkat perubahan"
git push origin main
Kerja di branch terpisah (opsional agar lebih aman):

Bash
git checkout -b nama-fitur
git add .
git commit -m "deskripsi perubahan"
git push -u origin nama-fitur

Catatan Keamanan
Jangan mengunggah kredensial asli, kunci rahasia, atau file sensitif ke repository publik.

Koordinasikan perubahan struktur database atau konfigurasi penting dengan anggota tim sebelum di-push ke main.


---