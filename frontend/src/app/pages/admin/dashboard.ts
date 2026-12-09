import { Component, computed, inject, OnDestroy, signal } from '@angular/core';
import { toObservable, toSignal } from '@angular/core/rxjs-interop';
import { RouterLink } from '@angular/router';
import { catchError, map, of, startWith, switchMap } from 'rxjs';
import { AdminService } from '../../core/admin.service';
import { CountItem, Stats } from '../../core/models';
import { UmkmService } from '../../core/umkm.service';
import { errorMessage } from '../../core/utils';

interface State {
  loading: boolean;
  stats: Stats | null;
  error: string;
}

@Component({
  selector: 'app-dashboard',
  imports: [RouterLink],
  template: `
    <div class="page-head">
      <h1>Dasbor</h1>
      <a class="btn" routerLink="/admin/umkm/baru">+ Tambah UMKM</a>
    </div>

    @if (state().loading) {
      <div class="status">Memuat data…</div>
    } @else if (state().error) {
      <div class="alert" role="alert">{{ state().error }}</div>
    } @else if (state().stats; as s) {
      <section class="stat-grid" aria-label="Ringkasan">
        <div class="stat"><span>Total UMKM</span><strong>{{ s.totalUmkm }}</strong></div>
        <div class="stat"><span>Total Produk</span><strong>{{ s.totalProduk }}</strong></div>
        <div class="stat"><span>Kategori</span><strong>{{ s.totalKategori }}</strong></div>
        <div class="stat"><span>Kecamatan</span><strong>{{ s.totalKecamatan }}</strong></div>
      </section>

      <section class="panel-grid">
        <div class="panel">
          <h2>UMKM per kategori</h2>
          @for (c of s.perKategori; track c.nama) {
            <div class="bar-row">
              <span>{{ c.nama }}</span>
              <div class="bar"><i [style.width.%]="persen(c, maxKategori())"></i></div>
              <b>{{ c.jumlah }}</b>
            </div>
          } @empty { <p class="muted">Belum ada data.</p> }
        </div>
        <div class="panel">
          <h2>UMKM per kecamatan</h2>
          @for (c of s.perKecamatan; track c.nama) {
            <div class="bar-row">
              <span>{{ c.nama }}</span>
              <div class="bar"><i [style.width.%]="persen(c, maxKecamatan())"></i></div>
              <b>{{ c.jumlah }}</b>
            </div>
          } @empty { <p class="muted">Belum ada data.</p> }
        </div>
      </section>

      <section class="panel">
        <h2>UMKM terbaru</h2>
        <div class="table-wrap">
          <table>
            <thead><tr><th>Nama</th><th>Kategori</th><th>Kecamatan</th><th>Telepon</th><th></th></tr></thead>
            <tbody>
              @for (u of s.terbaru; track u.id) {
                <tr>
                  <td>{{ u.nama }}</td><td>{{ u.kategori }}</td><td>{{ u.kecamatan }}</td><td>{{ u.telepon }}</td>
                  <td class="actions-cell"><a [routerLink]="['/admin/umkm', u.id, 'edit']">Ubah</a></td>
                </tr>
              } @empty { <tr><td colspan="5" class="muted">Belum ada UMKM.</td></tr> }
            </tbody>
          </table>
        </div>
      </section>
    }
  `,
})
export class Dashboard implements OnDestroy {
  private readonly admin = inject(AdminService);
  private readonly umkmService = inject(UmkmService);
  private readonly focusTick = signal(0);

  private readonly onWindowFocus = (): void => {
    this.focusTick.update((n) => n + 1);
  };

  private readonly onVisibilityChange = (): void => {
    if (document.visibilityState === 'visible') {
      this.focusTick.update((n) => n + 1);
    }
  };

  protected readonly state = toSignal(
    toObservable(
      computed(() => ({
        version: this.umkmService.dataVersion(),
        focus: this.focusTick(),
      })),
    ).pipe(
      switchMap(() =>
        this.admin.stats().pipe(
          map((stats): State => ({ loading: false, stats, error: '' })),
          startWith<State>({ loading: true, stats: null, error: '' }),
          catchError((e) => of<State>({ loading: false, stats: null, error: errorMessage(e) })),
        ),
      ),
    ),
    { initialValue: { loading: true, stats: null, error: '' } as State },
  );

  constructor() {
    window.addEventListener('focus', this.onWindowFocus);
    document.addEventListener('visibilitychange', this.onVisibilityChange);
  }

  ngOnDestroy(): void {
    window.removeEventListener('focus', this.onWindowFocus);
    document.removeEventListener('visibilitychange', this.onVisibilityChange);
  }

  protected readonly maxKategori = computed(() => this.max(this.state().stats?.perKategori));
  protected readonly maxKecamatan = computed(() => this.max(this.state().stats?.perKecamatan));

  private max(items?: CountItem[]): number {
    return Math.max(1, ...(items ?? []).map((i) => i.jumlah));
  }

  protected persen(item: CountItem, max: number): number {
    return (item.jumlah / max) * 100;
  }
}