import { HttpErrorResponse } from '@angular/common/http';
import { Component, effect, inject, input } from '@angular/core';
import { toObservable, toSignal } from '@angular/core/rxjs-interop';
import { Title } from '@angular/platform-browser';
import { catchError, map, of, startWith, switchMap } from 'rxjs';
import { Footer } from '../components/footer';
import { Header } from '../components/header';
import { Photo } from '../components/photo';
import { UmkmDetail } from '../core/models';
import { UmkmService } from '../core/umkm.service';
import { mapsLink, rupiah, waLink } from '../core/utils';

interface DetailState { loading: boolean; item: UmkmDetail | null; error: string | null; }

@Component({
  selector: 'app-profil',
  imports: [Header, Footer, Photo],
  template: `
    <app-header [back]="true" />
    <main aria-live="polite">
      @if (state().loading) {
        <div class="container status">Memuat data…</div>
      } @else if (state().error) {
        <div class="container status">{{ state().error }}. Pastikan backend berjalan.</div>
      } @else if (state().item; as u) {
        <div class="container profile">
          <div class="gallery">
            <app-photo class="main" [url]="u.foto" [alt]="'Foto utama ' + u.nama" placeholder="[Foto utama UMKM]" />
            <div class="thumbs">
              @for (i of [0, 1, 2]; track i) {
                <app-photo [url]="galeri(u, i)" [alt]="'Galeri ' + u.nama + ' ' + (i + 1)" placeholder="" />
              }
            </div>
          </div>

          <div class="detail">
            <span class="kategori">{{ u.kategori }}</span>
            <h1>{{ u.nama }}</h1>
            <p>{{ u.deskripsi }}</p>
            <div class="info">
              <div><strong>Pemilik: </strong>{{ u.pemilik }}</div>
              <div><strong>Alamat: </strong>{{ u.alamat }}</div>
              <div><strong>Jam buka: </strong>{{ u.jamBuka }}</div>
              <div><strong>Telp/WA: </strong>{{ u.telepon }}</div>
            </div>
            <div class="actions">
              <a class="btn btn-lg" [href]="wa(u.telepon)" target="_blank" rel="noopener">Hubungi via WhatsApp</a>
              <a class="btn btn-lg btn-outline" [href]="peta(u)" target="_blank" rel="noopener">Lihat di peta</a>
            </div>
          </div>
        </div>

        <div class="container section">
          <h2>Produk</h2>
          <div class="grid products">
            @for (p of u.produk; track $index) {
              <div class="card">
                <app-photo [url]="p.foto" [alt]="p.nama" placeholder="" />
                <div class="product-body">
                  <strong>{{ p.nama }}</strong>
                  <div>{{ rupiah(p.harga) }}</div>
                </div>
              </div>
            }
          </div>
        </div>
      }
    </main>
    <app-footer />
  `,
})
export class Profil {
  private readonly api = inject(UmkmService);
  private readonly title = inject(Title);

  /** Terisi otomatis dari URL /profil/:id (withComponentInputBinding) */
  readonly id = input.required<string>();

  protected readonly rupiah = rupiah;
  protected readonly wa = waLink;

  protected readonly state = toSignal(
    toObservable(this.id).pipe(
      switchMap((id) =>
        this.api.get(id).pipe(
          map((r): DetailState => ({ loading: false, item: r.data, error: null })),
          startWith<DetailState>({ loading: true, item: null, error: null }),
          catchError((e: HttpErrorResponse) =>
            of<DetailState>({ loading: false, item: null, error: e.error?.message ?? 'Server tidak merespons' }),
          ),
        ),
      ),
    ),
    { initialValue: { loading: true, item: null, error: null } as DetailState },
  );

  constructor() {
    effect(() => {
      const item = this.state().item;
      if (item) this.title.setTitle(`${item.nama} - UMKM Lumajang`);
    });
  }

  protected galeri(u: UmkmDetail, i: number): string {
    return u.galeri[i] ?? '';
  }

  protected peta(u: UmkmDetail): string {
    return mapsLink(u.lokasi.lat, u.lokasi.lng);
  }
}
