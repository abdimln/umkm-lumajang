import { HttpClient } from '@angular/common/http';
import { Injectable, inject } from '@angular/core';
import { tap } from 'rxjs';
import { API_URL } from './config';
import { ItemResponse, Jenis, MasterItem, Stats, UmkmDetail, UmkmRequest } from './models';
import { UmkmService } from './umkm.service';

/** Semua pemanggilan endpoint /api/admin/** (token ditambahkan oleh interceptor). */
@Injectable({ providedIn: 'root' })
export class AdminService {
  private readonly http = inject(HttpClient);
  private readonly umkmService = inject(UmkmService);
  private readonly base = `${API_URL}/admin`;

  /** Unggah foto (JPG/PNG/WEBP) ke backend; mengembalikan path /uploads/... */
  uploadFoto(file: File) {
    const form = new FormData();
    form.append('file', file);
    return this.http.post<{ filename: string; url: string }>(`${this.base}/upload`, form);
  }

  stats() {
    return this.http.get<Stats>(`${this.base}/stats`);
  }

  create(body: UmkmRequest) {
    return this.http
      .post<ItemResponse<UmkmDetail>>(`${this.base}/umkm`, body)
      .pipe(tap(() => this.umkmService.notifyDataChanged()));
  }

  update(id: string | number, body: UmkmRequest) {
    return this.http
      .put<ItemResponse<UmkmDetail>>(`${this.base}/umkm/${id}`, body)
      .pipe(tap(() => this.umkmService.notifyDataChanged()));
  }

  remove(id: number) {
    return this.http
      .delete<void>(`${this.base}/umkm/${id}`)
      .pipe(tap(() => this.umkmService.notifyDataChanged()));
  }

  master(jenis: Jenis) {
    return this.http.get<ItemResponse<MasterItem[]>>(`${this.base}/${jenis}`);
  }

  addMaster(jenis: Jenis, nama: string) {
    return this.http
      .post<ItemResponse<MasterItem>>(`${this.base}/${jenis}`, { nama })
      .pipe(tap(() => this.umkmService.notifyDataChanged()));
  }

  removeMaster(jenis: Jenis, id: number) {
    return this.http
      .delete<void>(`${this.base}/${jenis}/${id}`)
      .pipe(tap(() => this.umkmService.notifyDataChanged()));
  }
}