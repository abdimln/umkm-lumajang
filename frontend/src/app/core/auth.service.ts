import { HttpClient } from '@angular/common/http';
import { Injectable, computed, inject, signal } from '@angular/core';
import { tap } from 'rxjs';
import { API_URL } from './config';
import { LoginResponse } from './models';

const TOKEN_KEY = 'umkm_admin_token';
const NAME_KEY = 'umkm_admin_nama';

/** Menyimpan token JWT admin dan status login. */
@Injectable({ providedIn: 'root' })
export class AuthService {
  private readonly http = inject(HttpClient);

  readonly token = signal<string | null>(this.read(TOKEN_KEY));
  readonly nama = signal<string>(this.read(NAME_KEY) ?? '');
  readonly loggedIn = computed(() => this.valid(this.token()));

  login(username: string, password: string) {
    return this.http
      .post<LoginResponse>(`${API_URL}/auth/login`, { username, password })
      .pipe(
        tap((res) => {
          this.write(TOKEN_KEY, res.token);
          this.write(NAME_KEY, res.nama);
          this.token.set(res.token);
          this.nama.set(res.nama);
        }),
      );
  }

  logout(): void {
    this.remove(TOKEN_KEY);
    this.remove(NAME_KEY);
    this.token.set(null);
    this.nama.set('');
  }

  /** Dipanggil guard setiap pindah halaman: token harus ada dan belum kedaluwarsa. */
  isLoggedIn(): boolean {
    const ok = this.valid(this.token());
    if (!ok && this.token()) this.logout();
    return ok;
  }

  private valid(token: string | null): boolean {
    if (!token) return false;
    try {
      const payload = JSON.parse(atob(token.split('.')[1].replace(/-/g, '+').replace(/_/g, '/')));
      return typeof payload.exp === 'number' && payload.exp * 1000 > Date.now();
    } catch {
      return false;
    }
  }

  private read(key: string): string | null {
    try { return localStorage.getItem(key); } catch { return null; }
  }
  private write(key: string, value: string): void {
    try { localStorage.setItem(key, value); } catch { /* penyimpanan dinonaktifkan */ }
  }
  private remove(key: string): void {
    try { localStorage.removeItem(key); } catch { /* abaikan */ }
  }
}
