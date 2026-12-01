export interface Lokasi { lat: number; lng: number; }

export interface UmkmRingkas {
  id: number;
  nama: string;
  kategori: string;
  kecamatan: string;
  telepon: string;
  foto: string;
  lokasi: Lokasi;
}

export interface Produk { nama: string; harga: number; foto: string; }

export interface UmkmDetail extends UmkmRingkas {
  pemilik: string;
  alamat: string;
  jamBuka: string;
  deskripsi: string;
  galeri: string[];
  produk: Produk[];
}

export interface Filters { q: string; kecamatan: string; kategori: string; }
export interface ListResponse<T> { total: number; data: T[]; }
export interface ItemResponse<T> { data: T; }

// ---- Admin ----
export interface LoginResponse { token: string; expiresIn: number; username: string; nama: string; }
export interface MasterItem { id: number; nama: string; jumlahUmkm: number; }
export interface CountItem { nama: string; jumlah: number; }
export interface Stats {
  totalUmkm: number; totalProduk: number; totalKategori: number; totalKecamatan: number;
  perKategori: CountItem[]; perKecamatan: CountItem[]; terbaru: UmkmRingkas[];
}
export interface UmkmRequest {
  nama: string; kategoriId: number; kecamatanId: number; pemilik: string; alamat: string;
  jamBuka: string; telepon: string; deskripsi: string; foto: string; lat: number; lng: number;
  galeri: string[]; produk: Produk[];
}
export type Jenis = 'kategori' | 'kecamatan';
