import { HttpErrorResponse } from '@angular/common/http';
import { Component, computed, inject, signal } from '@angular/core';
import { toObservable, toSignal } from '@angular/core/rxjs-interop';
import { catchError, map, of, startWith, switchMap } from 'rxjs';
import { Footer } from '../components/footer';
import { Header } from '../components/header';
import { UmkmCard } from '../components/umkm-card';
import { UmkmMap } from '../components/umkm-map';
import { Filters, UmkmRingkas } from '../core/models';
import { UmkmService } from '../core/umkm.service';

interface ListState { loading: boolean; items: UmkmRingkas[]; error: string | null; }

@Component({
  selector: 'app-beranda',
  imports: [Header, Footer, UmkmCard, UmkmMap],
  template: `
    <app-header />
    <main>
      <section class="container hero">
        <h1>Kenali dan hubungi UMKM di Kabupaten Lumajang.</h1>
        <p>Temukan usaha lokal berdasarkan kategori dan lokasi, lihat fotonya, lalu hubungi langsung pemiliknya.</p>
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
          <button class="chip" type="button"
                  [attr.aria-pressed]="filters().kategori === c.value"
                  (click)="pilihKategori(c.value)">{{ c.label }}</button>
        }
      </div>

      <section class="container section" id="daftar">
        <h2>Daftar UMKM</h2>
        <div class="grid" aria-live="polite">
          @if (state().loading) {
            <div class="status">Memuat data…</div>
          } @else if (state().error) {
            <div class="status">Gagal memuat: {{ state().error }}. Pastikan backend berjalan.</div>
          } @else if (!state().items.length) {
            <div class="status">UMKM tidak ditemukan. Coba ubah kata kunci atau filter.</div>
          } @else {
            @for (u of state().items; track u.id) {
              <app-umkm-card [item]="u" />
            }
          }
        </div>
      </section>

      <section class="container section" id="lokasi">
        <h2>Peta Lokasi UMKM</h2>
        <app-umkm-map [items]="state().items" />
      </section>
    </main>
    <app-footer />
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

  /** Setiap filter berubah -> panggil API; permintaan lama otomatis dibatalkan (switchMap). */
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

  protected cari(event: Event, q: string, kecamatan: string): void {
    event.preventDefault();
    this.filters.update((f) => ({ ...f, q: q.trim(), kecamatan }));
  }

  protected pilihKategori(kategori: string): void {
    this.filters.update((f) => ({ ...f, kategori }));
  }
}
