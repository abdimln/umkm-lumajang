import { Component, input } from '@angular/core';
import { RouterLink } from '@angular/router';

@Component({
  selector: 'app-header',
  imports: [RouterLink],
  template: `
    <header class="topbar">
      <a class="brand" routerLink="/">UMKM Lumajang</a>
      @if (back()) {
        <a routerLink="/" style="font-weight: 600">Kembali ke daftar</a>
      } @else {
        <nav aria-label="Navigasi utama">
          <a routerLink="/">Beranda</a>
          <a routerLink="/" fragment="daftar">Daftar UMKM</a>
          <a routerLink="/" fragment="lokasi">Lokasi</a>
          <a routerLink="/" fragment="kontak">Kontak</a>
        </nav>
      }
    </header>
  `,
})
export class Header {
  /** true = tampilan halaman profil (tautan "Kembali ke daftar") */
  readonly back = input(false);
}
