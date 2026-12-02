import { Component, input, signal } from '@angular/core';
import { RouterLink } from '@angular/router';

@Component({
  selector: 'app-header',
  imports: [RouterLink],
  styles: `
    .brand {
      display: inline-flex;
      align-items: center;
      gap: 10px;
    }

    .brand-logo {
      width: 30px;
      height: 36px;
      object-fit: contain;
      flex-shrink: 0;
    }
  `,
  template: `
    <header class="topbar">
      <a class="brand" routerLink="/">
        @if (!logoError()) {
          <img
            src="assets/logolmj_Regency.svg.webp"
            alt="Logo Kabupaten Lumajang"
            class="brand-logo"
            (error)="onLogoError($event)"
          />
        }
        <span>UMKM Lumajang</span>
      </a>
      @if (back()) {
        <a routerLink="/" style="font-weight: 600">Kembali ke daftar</a>
      } @else {
        <nav aria-label="Navigasi utama">
          <a routerLink="/">Beranda</a>
          <a routerLink="/" fragment="daftar">Daftar UMKM</a>
          <a routerLink="/" fragment="lokasi">Lokasi</a>
          <a routerLink="/pengaduan">Pengaduan</a>
          <a routerLink="/" fragment="kontak">Kontak</a>
        </nav>
      }
    </header>
  `,
})
export class Header {
  /** true = tampilan halaman profil (tautan "Kembali ke daftar") */
  readonly back = input(false);
  protected readonly logoError = signal(false);
  private fallbackTried = false;

  protected onLogoError(event: Event): void {
    const img = event.target as HTMLImageElement;
    if (!this.fallbackTried) {
      this.fallbackTried = true;
      img.src = 'logolmj_Regency.svg.webp';
      return;
    }
    this.logoError.set(true);
  }
}