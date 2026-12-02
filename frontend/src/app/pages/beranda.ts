import { HttpErrorResponse } from '@angular/common/http';
import { Component, computed, inject, signal } from '@angular/core';
import { toObservable, toSignal } from '@angular/core/rxjs-interop';
import { RouterLink } from '@angular/router';
import { catchError, map, of, startWith, switchMap } from 'rxjs';
import { Footer } from '../components/footer';
import { Header } from '../components/header';
import { PengaduanPreview } from '../components/pengaduan-preview';
import { UmkmCard } from '../components/umkm-card';
import { UmkmMap } from '../components/umkm-map';
import { Filters, UmkmRingkas } from '../core/models';
import { UmkmService } from '../core/umkm.service';

interface ListState {
  loading: boolean;
  items: UmkmRingkas[];
  error: string | null;
}

@Component({
  selector: 'app-beranda',
  imports: [RouterLink, Header, Footer, UmkmCard, UmkmMap, PengaduanPreview],
  styles: `
    :host {
      display: block;
    }

    .beranda-surface {
      min-height: 100vh;
      background-color: #fbf5ea;
      background-image:
        radial-gradient(circle at 6% 3%, rgba(21, 83, 45, 0.14), transparent 36%),
        radial-gradient(circle at 94% 8%, rgba(180, 83, 9, 0.14), transparent 40%),
        radial-gradient(circle at 85% 62%, rgba(21, 128, 61, 0.11), transparent 42%),
        radial-gradient(circle at 12% 84%, rgba(154, 52, 18, 0.12), transparent 40%),
        linear-gradient(170deg, #fffdf9 0%, #fbf3e4 52%, #f3e4ca 100%);
    }

    .hero-box {
      position: relative;
      margin-top: 24px;
      margin-bottom: 22px;
      padding: 34px 32px 30px;
      border-radius: 24px;
      background-color: #fffaf0;
      background-image:
        linear-gradient(
          92deg,
          rgba(255, 251, 243, 0.96) 0%,
          rgba(255, 250, 240, 0.90) 46%,
          rgba(255, 248, 235, 0.52) 76%,
          rgba(255, 248, 235, 0.24) 100%
        ),
        url('/assets/bg-lumajang-hero.jpg');
      background-size: cover;
      background-position: right center;
      background-repeat: no-repeat;
      border: 1px solid rgba(20, 83, 45, 0.22);
      box-shadow: 0 16px 32px -16px rgba(20, 83, 45, 0.22);
      overflow: hidden;
    }

    .hero-box::after {
      content: '';
      position: absolute;
      inset: 0;
      background: radial-gradient(
        circle at 86% 24%,
        rgba(255, 255, 255, 0.14),
        transparent 52%
      );
      pointer-events: none;
    }

    .hero-kicker {
      position: relative;
      z-index: 1;
      display: inline-block;
      margin-bottom: 12px;
      padding: 5px 12px;
      border-radius: 999px;
      background: rgba(20, 83, 45, 0.14);
      border: 1px solid rgba(20, 83, 45, 0.2);
      color: #14532d;
      font-size: 11px;
      font-weight: 700;
      letter-spacing: 0.06em;
      text-transform: uppercase;
    }

    .hero-top {
      position: relative;
      z-index: 1;
      display: grid;
      grid-template-columns: minmax(0, 1.45fr) minmax(250px, 0.9fr);
      align-items: center;
      gap: 24px;
      margin-bottom: 22px;
    }

    .hero-title {
      margin: 0 0 10px;
      font-family: var(--font-display, 'Playfair Display', Georgia, serif);
      font-size: 40px;
      line-height: 1.15;
      font-weight: 800;
      color: #14532d;
    }

    .hero-desc {
      margin: 0;
      font-size: 15px;
      line-height: 1.65;
      color: #463726;
      max-width: 600px;
    }

    .hero-meta-row {
      display: flex;
      flex-wrap: wrap;
      gap: 8px;
      margin-top: 14px;
    }

    .hero-meta-pill {
      padding: 5px 11px;
      border-radius: 999px;
      background: rgba(255, 255, 255, 0.9);
      border: 1px solid rgba(20, 83, 45, 0.18);
      font-size: 12px;
      font-weight: 600;
      color: #1f3d2b;
    }

    .hero-stats {
      display: grid;
      grid-template-columns: repeat(3, minmax(0, 1fr));
      gap: 10px;
    }

    .hero-stat {
      padding: 14px 10px;
      border-radius: 14px;
      background: rgba(255, 255, 255, 0.92);
      border: 1px solid rgba(154, 52, 18, 0.22);
      backdrop-filter: blur(4px);
      text-align: center;
    }

    .hero-stat strong {
      display: block;
      font-family: var(--font-display, 'Playfair Display', Georgia, serif);
      font-size: 22px;
      line-height: 1.2;
      color: #9a3412;
    }

    .hero-stat span {
      display: block;
      margin-top: 4px;
      font-size: 11px;
      font-weight: 600;
      color: #463726;
    }

    .hero-box .search {
      position: relative;
      z-index: 1;
    }

    .skeleton-card {
      background: #ffffff;
      border-radius: 16px;
      border: 1px solid rgba(20, 83, 45, 0.16);
      overflow: hidden;
      padding-bottom: 16px;
    }

    .skeleton-shimmer {
      background: linear-gradient(90deg, #ede4d3 25%, #faf4e8 50%, #ede4d3 75%);
      background-size: 200% 100%;
      animation: skelShimmer 1.35s ease-in-out infinite;
    }

    .skeleton-thumb {
      height: 180px;
      width: 100%;
    }

    .skeleton-line {
      height: 14px;
      margin: 14px 18px 0;
      border-radius: 8px;
    }

    .skeleton-line.short {
      width: 55%;
      margin-top: 8px;
    }

    @keyframes skelShimmer {
      0% { background-position: 200% 0; }
      100% { background-position: -200% 0; }
    }

    @media (max-width: 860px) {
      .hero-box {
        padding: 24px 18px 22px;
        border-radius: 18px;
        background-image:
          linear-gradient(
            180deg,
            rgba(255, 251, 243, 0.96) 0%,
            rgba(255, 250, 240, 0.92) 68%,
            rgba(255, 248, 235, 0.72) 100%
          ),
          url('/assets/bg-lumajang-hero.jpg');
        background-position: center bottom;
      }

      .hero-top {
        grid-template-columns: 1fr;
        gap: 16px;
      }

      .hero-title {
        font-size: 30px;
      }
    }
  `,
  template: `
    <div class="beranda-surface">
      <app-header />
      <main id="top">
        <section class="container hero-box">
          <span class="hero-kicker">Kabupaten Lumajang</span>

          <div class="hero-top">
            <div>
              <h1 class="hero-title">UMKM dan Produk Lokal Kabupaten Lumajang</h1>
              <p class="hero-desc">
                Cari data usaha berdasarkan nama, produk, kategori, atau kecamatan. Lihat informasi usaha,
                sebarannya di peta, dan kontak langsung pemiliknya.
              </p>
              <div class="hero-meta-row">
                <span class="hero-meta-pill">Kontak WhatsApp pemilik</span>
                <span class="hero-meta-pill">15 kecamatan</span>
                <span class="hero-meta-pill">Peta &amp; katalog produk</span>
              </div>
            </div>

            <div class="hero-stats" aria-label="Ringkasan data">
              <div class="hero-stat">
                <strong>460+</strong>
                <span>UMKM</span>
              </div>
              <div class="hero-stat">
                <strong>15</strong>
                <span>Kecamatan</span>
              </div>
              <div class="hero-stat">
                <strong>6</strong>
                <span>Kategori</span>
              </div>
            </div>
          </div>

          <form class="search" role="search" (submit)="cari($event, cariEl.value, kecEl.value)">
            <label class="sr-only" for="cari">Cari UMKM</label>
            <input #cariEl id="cari" type="search" placeholder="Cari nama UMKM atau produk" />
            <label class="sr-only" for="kec">Kecamatan</label>
            <select #kecEl id="kec">
              <option value="">Semua kecamatan</option>
              @for (k of kecamatan(); track k) {
                <option [value]="k">{{ k }}</option>
              }
            </select>
            <button class="btn" type="submit">Cari</button>
          </form>
        </section>

        <div class="container chips" role="group" aria-label="Filter kategori">
          @for (c of chips(); track c.value) {
            <button
              class="chip"
              type="button"
              [attr.aria-pressed]="filters().kategori === c.value"
              (click)="pilihKategori(c.value)"
            >
              {{ c.label }}
            </button>
          }
        </div>

        <div class="container insight-strip" aria-label="Ringkasan dan navigasi cepat">
          <div class="insight-badges">
            <span class="insight-pill">{{ state().items.length }} UMKM tampil</span>
            @if (filters().kategori || filters().kecamatan || filters().q) {
              <span class="insight-active-label">
                Filter:
                {{ filters().kategori || 'Semua Kategori' }}
                · {{ filters().kecamatan || 'Semua Kecamatan' }}
                @if (filters().q) {
                  · "{{ filters().q }}"
                }
              </span>
              <button type="button" class="insight-reset" (click)="resetFilter(cariEl, kecEl)">
                Reset filter
              </button>
            }
          </div>
          <nav class="quick-nav" aria-label="Lompat bagian halaman">
            <a href="#daftar">Daftar</a>
            <a href="#pengaduan-preview">Pengaduan</a>
            <a href="#lokasi">Peta</a>
            <a href="#kontak">Kontak</a>
          </nav>
        </div>

        <section class="container section" id="daftar">
          <h2>Daftar UMKM</h2>
          <div aria-live="polite">
            @if (state().loading) {
              <div class="grid">
                @for (n of [1, 2, 3, 4]; track n) {
                  <div class="skeleton-card" aria-hidden="true">
                    <div class="skeleton-shimmer skeleton-thumb"></div>
                    <div class="skeleton-shimmer skeleton-line"></div>
                    <div class="skeleton-shimmer skeleton-line short"></div>
                  </div>
                }
              </div>
            } @else if (state().error) {
              <div class="grid"><div class="status">Gagal memuat: {{ state().error }}. Pastikan backend berjalan.</div></div>
            } @else if (!state().items.length) {
              <div class="grid"><div class="status">UMKM tidak ditemukan. Coba ubah kata kunci atau filter.</div></div>
            } @else if (useSlide()) {
              <div class="slider-viewport">
                <div class="grid-slide-right" [style.animation-duration]="slideDuration()">
                  @for (u of sliderItems(); track u.id + '-' + $index) {
                    <app-umkm-card [item]="u" />
                  }
                </div>
              </div>
            } @else {
              <div class="grid">
                @for (u of state().items; track u.id) {
                  <app-umkm-card [item]="u" />
                }
              </div>
            }
          </div>
        </section>

        <app-pengaduan-preview />

        <section class="container section" id="lokasi">
          <h2>Peta Lokasi UMKM</h2>
          <div class="map-legend" aria-label="Keterangan kategori pada peta">
            @for (k of kategori(); track k) {
              <span class="map-legend-item">
                <i class="map-dot"></i>
                {{ k }}
              </span>
            }
            @if (state().items.length > mapItems().length) {
              <span class="map-legend-item">
                Menampilkan {{ mapItems().length }} pin tercepat di peta
              </span>
            }
          </div>
          <app-umkm-map [items]="mapItems()" />
        </section>
      </main>
      <app-footer id="kontak" />
    </div>
  `,
})
export class Beranda {
  private readonly api = inject(UmkmService);

  protected readonly filters = signal<Filters>({ q: '', kecamatan: '', kategori: '' });

  protected readonly kategori = toSignal(
    this.api.kategori().pipe(map((r) => r.data), catchError(() => of<string[]>([]))),
    { initialValue: [] as string[] },
  );
  protected readonly kecamatan = toSignal(
    this.api.kecamatan().pipe(map((r) => r.data), catchError(() => of<string[]>([]))),
    { initialValue: [] as string[] },
  );

  protected readonly chips = computed(() => [
    { label: 'Semua', value: '' },
    ...this.kategori().map((k) => ({ label: k, value: k })),
  ]);

  protected readonly state = toSignal(
    toObservable(this.filters).pipe(
      switchMap((f) =>
        this.api.list(f).pipe(
          map((r): ListState => ({ loading: false, items: r.data, error: null })),
          startWith<ListState>({ loading: true, items: [], error: null }),
          catchError((e: HttpErrorResponse) =>
            of<ListState>({ loading: false, items: [], error: e.error?.message ?? 'Server tidak merespons' }),
          ),
        ),
      ),
    ),
    { initialValue: { loading: true, items: [], error: null } as ListState },
  );

  protected readonly mapItems = computed(() => this.state().items.slice(0, 60));

  protected readonly useSlide = computed(() => this.state().items.length >= 5);

  protected readonly sliderItems = computed(() => {
    const items = this.state().items.slice(0, 16);
    return items.length >= 5 ? [...items, ...items] : items;
  });

  protected readonly slideDuration = computed(() => `${this.sliderItems().length * 3.5}s`);

  protected cari(event: Event, q: string, kecamatan: string): void {
    event.preventDefault();
    const kategoriAktif = this.filters().kategori;
    this.filters.set({ q: q.trim(), kecamatan, kategori: kategoriAktif });
  }

  protected pilihKategori(kategori: string): void {
    const { q, kecamatan } = this.filters();
    this.filters.set({ q, kecamatan, kategori });
  }

  protected resetFilter(cariEl: HTMLInputElement, kecEl: HTMLSelectElement): void {
    cariEl.value = '';
    kecEl.value = '';
    this.filters.set({ q: '', kecamatan: '', kategori: '' });
  }
}