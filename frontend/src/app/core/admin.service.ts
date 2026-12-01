import { HttpClient } from '@angular/common/http';
import { Injectable, inject } from '@angular/core';
import { API_URL } from './config';
import { ItemResponse, Jenis, MasterItem, Stats, UmkmDetail, UmkmRequest } from './models';

/** Semua pemanggilan endpoint /api/admin/** (token ditambahkan oleh interceptor). */
@Injectable({ providedIn: 'root' })
export class AdminService {
  private readonly http = inject(HttpClient);
  private readonly base = `${API_URL}/admin`;

  stats() {
    return this.http.get<Stats>(`${this.base}/stats`);
  }

  create(body: UmkmRequest) {
    return this.http.post<ItemResponse<UmkmDetail>>(`${this.base}/umkm`, body);
  }
  update(id: string | number, body: UmkmRequest) {
    return this.http.put<ItemResponse<UmkmDetail>>(`${this.base}/umkm/${id}`, body);
  }
  remove(id: number) {
    return this.http.delete<void>(`${this.base}/umkm/${id}`);
  }

  master(jenis: Jenis) {
    return this.http.get<ItemResponse<MasterItem[]>>(`${this.base}/${jenis}`);
  }
  addMaster(jenis: Jenis, nama: string) {
    return this.http.post<ItemResponse<MasterItem>>(`${this.base}/${jenis}`, { nama });
  }
  removeMaster(jenis: Jenis, id: number) {
    return this.http.delete<void>(`${this.base}/${jenis}/${id}`);
  }
}
