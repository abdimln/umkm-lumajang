import { HttpClient, HttpParams } from '@angular/common/http';
import { Injectable, inject, signal } from '@angular/core';
import { API_URL } from './config';
import { Filters, ItemResponse, ListResponse, UmkmDetail, UmkmRingkas } from './models';

/** Satu-satunya tempat yang berbicara dengan backend. */
@Injectable({ providedIn: 'root' })
export class UmkmService {
  private readonly http = inject(HttpClient);

  /** Naikkan nilainya setiap kali data UMKM berubah (create, update, delete, import CSV). */
  readonly dataVersion = signal(0);

  notifyDataChanged(): void {
    this.dataVersion.update((v) => v + 1);
  }

  list(filters: Filters) {
    let params = new HttpParams();
    for (const [key, value] of Object.entries(filters)) {
      if (value) params = params.set(key, value);
    }
    return this.http.get<ListResponse<UmkmRingkas>>(`${API_URL}/umkm`, { params });
  }

  get(id: string | number) {
    return this.http.get<ItemResponse<UmkmDetail>>(`${API_URL}/umkm/${encodeURIComponent(id)}`);
  }

  kategori() {
    return this.http.get<ItemResponse<string[]>>(`${API_URL}/kategori`);
  }

  kecamatan() {
    return this.http.get<ItemResponse<string[]>>(`${API_URL}/kecamatan`);
  }
}