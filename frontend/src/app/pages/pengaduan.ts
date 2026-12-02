import { Component, inject } from '@angular/core';
import { toSignal } from '@angular/core/rxjs-interop';
import { RouterLink } from '@angular/router';
import { catchError, map, of } from 'rxjs';
import { Footer } from '../components/footer';
import { Header } from '../components/header';
import { PengaduanSection } from '../components/pengaduan-section';
import { UmkmService } from '../core/umkm.service';

@Component({
  selector: 'app-pengaduan-page',
  imports: [RouterLink, Header, Footer, PengaduanSection],
  template: `
    <app-header />
    <main id="top" class="pengaduan-page-main">
      <div class="container pengaduan-page-bar">
        <a routerLink="/" class="pengaduan-back-link">← Kembali ke Beranda</a>
      </div>
      <app-pengaduan-section [kecamatanList]="kecamatan()" />
    </main>
    <app-footer id="kontak" />
  `,
})
export class PengaduanPage {
  private readonly api = inject(UmkmService);

  protected readonly kecamatan = toSignal(
    this.api.kecamatan().pipe(
      map((r) => r.data),
      catchError(() => of<string[]>([])),
    ),
    { initialValue: [] as string[] },
  );
}