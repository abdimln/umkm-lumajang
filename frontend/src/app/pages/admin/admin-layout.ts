import { Component, inject } from '@angular/core';
import { Router, RouterLink, RouterLinkActive, RouterOutlet } from '@angular/router';
import { AuthService } from '../../core/auth.service';

@Component({
  selector: 'app-admin-layout',
  imports: [RouterLink, RouterLinkActive, RouterOutlet],
  template: `
    <div class="admin-shell">
      <aside class="sidebar">
        <a class="sidebar-brand" routerLink="/admin">
          <span>UMKM Lumajang</span>
          <small>Panel Admin</small>
        </a>
        <nav aria-label="Menu admin">
          <a routerLink="/admin" routerLinkActive="active" [routerLinkActiveOptions]="{ exact: true }">Dasbor</a>
          <a routerLink="/admin/umkm" routerLinkActive="active" [routerLinkActiveOptions]="{ exact: true }">Data UMKM</a>
          <a routerLink="/admin/umkm/baru" routerLinkActive="active">Tambah UMKM</a>
          <a routerLink="/admin/master" routerLinkActive="active">Kategori &amp; Kecamatan</a>
          <a routerLink="/admin/pengaduan" routerLinkActive="active">Pengaduan</a>
        </nav>
      </aside>

      <div class="admin-main">
        <header class="admin-topbar">
          <a routerLink="/" target="_blank">Lihat situs publik</a>
          <button type="button" class="btn btn-outline" (click)="keluar()">Keluar</button>
        </header>
        <div class="admin-content">
          <router-outlet />
        </div>
      </div>
    </div>
  `,
})
export class AdminLayout {
  private readonly auth = inject(AuthService);
  private readonly router = inject(Router);

  protected keluar(): void {
    this.auth.logout();
    this.router.navigateByUrl('/admin/login');
  }
}