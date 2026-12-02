import { HttpClient, HttpParams } from '@angular/common/http';
import { Injectable, inject } from '@angular/core';
import { forkJoin } from 'rxjs';
import { API_URL } from './config';
import { Filters, ItemResponse, ListResponse, UmkmDetail, UmkmRingkas } from './models';

/** Satu-satunya tempat yang berbicara dengan backend. */
@Injectable({ providedIn: 'root' })
export class UmkmService {
  private readonly http = inject(HttpClient);

  list(filters: Filters = { q: '', kecamatan: '', kategori: '' }) {
    let params = new HttpParams();
    for (const [key, value] of Object.entries(filters)) {
      if (value) params = params.set(key, value);
    }
    return this.http.get<ListResponse<UmkmRingkas>>(`${API_URL}/umkm`, { params });
  }

  get(id: string | number) {
    return this.http.get<ItemResponse<UmkmDetail>>(`${API_URL}/umkm/${encodeURIComponent(String(id))}`);
  }

  delete(id: string | number) {
    return this.http.delete<unknown>(`${API_URL}/umkm/${encodeURIComponent(String(id))}`);
  }

  deleteMany(ids: Array<string | number>) {
    return forkJoin(ids.map((id) => this.delete(id)));
  }

  kategori() {
    return this.http.get<ItemResponse<string[]>>(`${API_URL}/kategori`);
  }

  kecamatan() {
    return this.http.get<ItemResponse<string[]>>(`${API_URL}/kecamatan`);
  }
}