import { Component, inject } from '@angular/core';
import { Router, RouterLink, RouterLinkActive, RouterOutlet } from '@angular/router';
import { AuthService } from '../../core/auth.service';

@Component({
  selector: 'app-admin-layout',
  imports: [RouterOutlet, RouterLink, RouterLinkActive],
  template: `
    <div class="admin-shell">
      <aside class="sidebar">
        <a class="sidebar-brand" routerLink="/admin">UMKM Lumajang<small>Panel Admin</small></a>
        <nav aria-label="Menu admin">
          <a routerLink="/admin" routerLinkActive="active" [routerLinkActiveOptions]="{ exact: true }">Dasbor</a>
          <a routerLink="/admin/umkm" routerLinkActive="active">Data UMKM</a>
          <a routerLink="/admin/master" routerLinkActive="active">Kategori &amp; Kecamatan</a>
          <a routerLink="/" target="_blank">Lihat situs ↗</a>
        </nav>
      </aside>

      <div class="admin-main">
        <header class="admin-topbar">
          <span>Halo, <strong>{{ auth.nama() || 'Admin' }}</strong></span>
          <button class="btn btn-outline" type="button" (click)="logout()">Keluar</button>
        </header>
        <main class="admin-content">
          <router-outlet />
        </main>
      </div>
    </div>
  `,
})
export class AdminLayout {
  protected readonly auth = inject(AuthService);
  private readonly router = inject(Router);

  protected logout(): void {
    this.auth.logout();
    this.router.navigate(['/admin/login']);
  }
}
