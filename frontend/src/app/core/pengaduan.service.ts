import { HttpClient } from '@angular/common/http';
import { Injectable, computed, inject, signal } from '@angular/core';
import { catchError, of, tap } from 'rxjs';

export type JenisPengaduan = 'PENGADUAN' | 'KRITIK' | 'SARAN';
export type StatusPengaduan = 'DITERIMA' | 'DITINJAU' | 'SELESAI';

export interface ItemPengaduan {
  id: string;
  kodeTiket: string;
  namaPelapor: string;
  jenis: JenisPengaduan;
  kecamatan: string;
  namaUmkm?: string;
  judul: string;
  pesan: string;
  status: StatusPengaduan;
  tampil: boolean;
  dibuatPada: string;
}

export interface InputPengaduanBaru {
  namaPelapor: string;
  jenis: JenisPengaduan;
  kecamatan: string;
  namaUmkm?: string;
  judul: string;
  pesan: string;
}

const STORAGE_KEY = 'umkm_lumajang_pengaduan_v1';

const DEFAULT_PENGADUAN: ItemPengaduan[] = [
  {
    id: 'pgd-104',
    kodeTiket: 'SRN-20261201-104',
    namaPelapor: 'Dewi Anggraini',
    jenis: 'SARAN',
    kecamatan: 'Lumajang',
    namaUmkm: 'Batik Tulis Arum Dalem',
    judul: 'Tambahkan katalog kisaran harga produk',
    pesan: 'Akan sangat membantu pembeli luar kota kalau di profil UMKM ada estimasi harga atau jam operasional.',
    status: 'DITERIMA',
    tampil: true,
    dibuatPada: '2026-12-01',
  },
  {
    id: 'pgd-218',
    kodeTiket: 'ADU-20261201-218',
    namaPelapor: 'Hendro Wijaya',
    jenis: 'PENGADUAN',
    kecamatan: 'Senduro',
    judul: 'Titik pin lokasi beberapa usaha perlu diperjelas',
    pesan: 'Beberapa pin di area perbukitan agak berdekatan saat zoom out, semoga makin presisi.',
    status: 'DITINJAU',
    tampil: true,
    dibuatPada: '2026-12-01',
  },
  {
    id: 'pgd-019',
    kodeTiket: 'KRT-20261202-019',
    namaPelapor: 'Raka Pratama',
    jenis: 'KRITIK',
    kecamatan: 'Pasirian',
    judul: 'Perlu pembaruan jam buka beberapa lapak kuliner sore',
    pesan: 'Beberapa warung di jalur utama sudah buka lebih awal dibanding info yang tertera di profil.',
    status: 'DITERIMA',
    tampil: true,
    dibuatPada: '2026-12-02',
  },
  {
    id: 'pgd-045',
    kodeTiket: 'SRN-20261202-045',
    namaPelapor: 'Siti Rahmawati',
    jenis: 'SARAN',
    kecamatan: 'Tempeh',
    judul: 'Tambahkan filter produk unggulan khas kecamatan',
    pesan: 'Supaya pengunjung bisa langsung melihat komoditas unggulan tiap kecamatan sebelum membuka peta.',
    status: 'DITINJAU',
    tampil: true,
    dibuatPada: '2026-12-02',
  },
];

@Injectable({ providedIn: 'root' })
export class PengaduanService {
  private readonly http = inject(HttpClient);
  private readonly _items = signal<ItemPengaduan[]>(this.loadFromStorage());

  /** Semua item untuk panel admin */
  readonly semuaItems = this._items.asReadonly();

  /** Hanya item yang diizinkan tampil oleh admin untuk halaman publik */
  readonly itemsPublik = computed(() => this._items().filter((item) => item.tampil));

  constructor() {
    this.http
      .get<{ data?: Partial<ItemPengaduan>[] }>('/api/pengaduan')
      .pipe(catchError(() => of(null)))
      .subscribe((res) => {
        if (res?.data && Array.isArray(res.data) && res.data.length > 0) {
          const normalized = res.data.map((raw, idx) => this.normalizeItem(raw, idx));
          this.setAndPersist(normalized);
        }
      });
  }

  tambah(input: InputPengaduanBaru): ItemPengaduan {
    const prefixMap: Record<JenisPengaduan, string> = {
      PENGADUAN: 'ADU',
      KRITIK: 'KRT',
      SARAN: 'SRN',
    };
    const now = new Date();
    const y = now.getFullYear();
    const m = String(now.getMonth() + 1).padStart(2, '0');
    const d = String(now.getDate()).padStart(2, '0');
    const rand = Math.floor(100 + Math.random() * 900);
    const kodeTiket = `${prefixMap[input.jenis]}-${y}${m}${d}-${rand}`;

    const baru: ItemPengaduan = {
      id: `pgd-${Date.now()}-${rand}`,
      kodeTiket,
      namaPelapor: input.namaPelapor.trim(),
      jenis: input.jenis,
      kecamatan: input.kecamatan.trim(),
      namaUmkm: input.namaUmkm?.trim() || undefined,
      judul: input.judul.trim(),
      pesan: input.pesan.trim(),
      status: 'DITERIMA',
      tampil: true,
      dibuatPada: `${y}-${m}-${d}`,
    };

    this.setAndPersist([baru, ...this._items()]);

    this.http
      .post('/api/pengaduan', baru)
      .pipe(
        tap(() => {}),
        catchError(() => of(null)),
      )
      .subscribe();

    return baru;
  }

  toggleTampil(id: string): void {
    const updated = this._items().map((item) =>
      item.id === id ? { ...item, tampil: !item.tampil } : item,
    );
    this.setAndPersist(updated);

    const target = updated.find((x) => x.id === id);
    if (target) {
      this.http
        .patch(`/api/pengaduan/${id}`, { tampil: target.tampil })
        .pipe(catchError(() => of(null)))
        .subscribe();
    }
  }

  updateStatus(id: string, status: StatusPengaduan): void {
    const updated = this._items().map((item) =>
      item.id === id ? { ...item, status } : item,
    );
    this.setAndPersist(updated);

    this.http
      .patch(`/api/pengaduan/${id}`, { status })
      .pipe(catchError(() => of(null)))
      .subscribe();
  }

  hapusSatu(id: string): void {
    const updated = this._items().filter((item) => item.id !== id);
    this.setAndPersist(updated);

    this.http
      .delete(`/api/pengaduan/${id}`)
      .pipe(catchError(() => of(null)))
      .subscribe();
  }

  hapusSemua(): void {
    this.setAndPersist([]);

    this.http
      .delete('/api/pengaduan')
      .pipe(catchError(() => of(null)))
      .subscribe();
  }

  private setAndPersist(items: ItemPengaduan[]): void {
    this._items.set(items);
    try {
      localStorage.setItem(STORAGE_KEY, JSON.stringify(items));
    } catch {
      // Abaikan jika storage penuh atau diblokir
    }
  }

  private loadFromStorage(): ItemPengaduan[] {
    try {
      const raw = localStorage.getItem(STORAGE_KEY);
      if (raw === null) return DEFAULT_PENGADUAN;
      const parsed = JSON.parse(raw);
      if (!Array.isArray(parsed)) return DEFAULT_PENGADUAN;
      return parsed.map((item, idx) => this.normalizeItem(item, idx));
    } catch {
      return DEFAULT_PENGADUAN;
    }
  }

  private normalizeItem(raw: Partial<ItemPengaduan>, idx: number): ItemPengaduan {
    const jenis: JenisPengaduan =
      raw.jenis === 'PENGADUAN' || raw.jenis === 'KRITIK' || raw.jenis === 'SARAN'
        ? raw.jenis
        : 'SARAN';
    const status: StatusPengaduan =
      raw.status === 'DITERIMA' || raw.status === 'DITINJAU' || raw.status === 'SELESAI'
        ? raw.status
        : 'DITERIMA';

    return {
      id: raw.id || `pgd-item-${idx}`,
      kodeTiket: raw.kodeTiket || `TKT-${idx + 1}`,
      namaPelapor: raw.namaPelapor || 'Warga Lumajang',
      jenis,
      kecamatan: raw.kecamatan || 'Lumajang',
      namaUmkm: raw.namaUmkm,
      judul: raw.judul || 'Masukan warga',
      pesan: raw.pesan || '',
      status,
      tampil: typeof raw.tampil === 'boolean' ? raw.tampil : true,
      dibuatPada: raw.dibuatPada || '2026-12-02',
    };
  }
}