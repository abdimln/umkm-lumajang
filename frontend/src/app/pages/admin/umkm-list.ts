import { Component, computed, effect, inject, signal } from '@angular/core';
import { toObservable, toSignal } from '@angular/core/rxjs-interop';
import { RouterLink } from '@angular/router';
import { catchError, map, of, startWith, switchMap } from 'rxjs';
import { AdminService } from '../../core/admin.service';
import { UmkmRingkas } from '../../core/models';
import { UmkmService } from '../../core/umkm.service';
import { errorMessage } from '../../core/utils';

interface State {
  loading: boolean;
  items: UmkmRingkas[];
  error: string;
}

@Component({
  selector: 'app-umkm-list',
  imports: [RouterLink],
  styles: `
    .admin-toolbar-row {
      display: flex;
      flex-wrap: wrap;
      align-items: center;
      justify-content: space-between;
      gap: 12px;
      margin-bottom: 16px;
    }

    .admin-filter-group {
      display: flex;
      flex-wrap: wrap;
      gap: 10px;
      flex: 1 1 360px;
    }

    .admin-kec-select {
      min-height: 44px;
      padding: 0 12px;
      border-radius: 10px;
      border: 1px solid var(--border);
      background: var(--white);
      color: var(--text);
      font: inherit;
      font-size: 14px;
    }

    .pagination-bar {
      display: flex;
      flex-wrap: wrap;
      align-items: center;
      justify-content: space-between;
      gap: 12px;
      margin-top: 16px;
    }

    .pagination-actions {
      display: flex;
      align-items: center;
      gap: 8px;
    }

    .btn-sm {
      min-height: 36px;
      padding: 0 14px;
      font-size: 13px;
    }
  `,
  template: `
    <div class="page-head">
      <h1>Data UMKM</h1>
      <div style="display: flex; flex-wrap: wrap; gap: 10px">
        <button
          type="button"
          class="btn btn-outline"
          [disabled]="filteredItems().length === 0"
          (click)="exportCsv()"
        >
          Export CSV
        </button>
        <a class="btn" routerLink="/admin/umkm/baru">+ Tambah UMKM</a>
      </div>
    </div>

    <div class="admin-toolbar-row">
      <form
        class="search admin-search admin-filter-group"
        style="margin-bottom: 0"
        role="search"
        (submit)="cari($event, cariEl.value)"
      >
        <label class="sr-only" for="q">Cari UMKM</label>
        <input #cariEl id="q" type="search" placeholder="Cari nama UMKM atau produk" />
        <select
          class="admin-kec-select"
          aria-label="Filter kecamatan"
          [value]="kecamatan()"
          (change)="kecamatan.set($any($event.target).value)"
        >
          <option value="">Semua kecamatan</option>
          @for (k of kecamatanList(); track k) {
            <option [value]="k">{{ k }}</option>
          }
        </select>
        <button class="btn" type="submit">Cari</button>
      </form>
    </div>

    @if (pesan()) {
      <div class="alert" role="alert">{{ pesan() }}</div>
    }

    <div class="panel">
      @if (state().loading) {
        <div class="status">Memuat data…</div>
      } @else if (state().error) {
        <div class="alert" role="alert">{{ state().error }}</div>
      } @else {
        <div class="table-wrap">
          <table>
            <thead>
              <tr>
                <th>Nama</th>
                <th>Kategori</th>
                <th>Kecamatan</th>
                <th>Telepon</th>
                <th>Aksi</th>
              </tr>
            </thead>
            <tbody>
              @for (u of pagedItems(); track u.id) {
                <tr>
                  <td><strong>{{ u.nama }}</strong></td>
                  <td>{{ u.kategori }}</td>
                  <td>{{ u.kecamatan }}</td>
                  <td>{{ u.telepon }}</td>
                  <td class="actions-cell">
                    <a [routerLink]="['/profil', u.id]" target="_blank">Lihat</a>
                    <a [routerLink]="['/admin/umkm', u.id, 'edit']">Ubah</a>
                    <button type="button" class="link-danger" (click)="hapus(u)">Hapus</button>
                  </td>
                </tr>
              } @empty {
                <tr><td colspan="5" class="muted">UMKM tidak ditemukan.</td></tr>
              }
            </tbody>
          </table>
        </div>

        <div class="pagination-bar">
          <p class="muted" style="margin: 0">
            Menampilkan {{ rangeLabel() }} dari {{ filteredItems().length }} UMKM
          </p>

          @if (totalPages() > 1) {
            <div class="pagination-actions">
              <button
                type="button"
                class="btn btn-outline btn-sm"
                [disabled]="page() <= 1"
                (click)="prevPage()"
              >
                Sebelumnya
              </button>
              <span class="muted">Halaman {{ page() }} / {{ totalPages() }}</span>
              <button
                type="button"
                class="btn btn-outline btn-sm"
                [disabled]="page() >= totalPages()"
                (click)="nextPage()"
              >
                Berikutnya
              </button>
            </div>
          }
        </div>
      }
    </div>
  `,
})
export class UmkmList {
  private readonly api = inject(UmkmService);
  private readonly admin = inject(AdminService);

  private readonly q = signal('');
  private readonly refresh = signal(0);
  protected readonly kecamatan = signal('');
  protected readonly pesan = signal('');
  protected readonly page = signal(1);
  protected readonly pageSize = 15;

  protected readonly kecamatanList = toSignal(
    this.api.kecamatan().pipe(map((r) => r.data), catchError(() => of<string[]>([]))),
    { initialValue: [] as string[] },
  );

  protected readonly state = toSignal(
    toObservable(computed(() => ({ q: this.q(), n: this.refresh() }))).pipe(
      switchMap(({ q }) =>
        this.api.list({ q, kecamatan: '', kategori: '' }).pipe(
          map((r): State => ({ loading: false, items: r.data, error: '' })),
          startWith<State>({ loading: true, items: [], error: '' }),
          catchError((e) => of<State>({ loading: false, items: [], error: errorMessage(e) })),
        ),
      ),
    ),
    { initialValue: { loading: true, items: [], error: '' } as State },
  );

  protected readonly filteredItems = computed(() => {
    const kec = this.kecamatan().trim();
    const list = this.state().items;
    if (!kec) return list;
    return list.filter((u) => u.kecamatan === kec);
  });

  protected readonly totalPages = computed(() =>
    Math.max(1, Math.ceil(this.filteredItems().length / this.pageSize)),
  );

  protected readonly pagedItems = computed(() => {
    const all = this.filteredItems();
    const current = Math.min(this.page(), this.totalPages());
    const start = (current - 1) * this.pageSize;
    return all.slice(start, start + this.pageSize);
  });

  protected readonly rangeLabel = computed(() => {
    const total = this.filteredItems().length;
    if (!total) return '0';
    const current = Math.min(this.page(), this.totalPages());
    const start = (current - 1) * this.pageSize + 1;
    const end = Math.min(total, current * this.pageSize);
    return `${start}–${end}`;
  });

  constructor() {
    effect(() => {
      this.q();
      this.kecamatan();
      this.refresh();
      this.page.set(1);
    });
  }

  protected cari(event: Event, q: string): void {
    event.preventDefault();
    this.q.set(q.trim());
  }

  protected prevPage(): void {
    this.page.update((p) => Math.max(1, p - 1));
  }

  protected nextPage(): void {
    this.page.update((p) => Math.min(this.totalPages(), p + 1));
  }

  protected exportCsv(): void {
    const rows = this.filteredItems();
    if (!rows.length) return;
    const header = ['ID', 'Nama', 'Kategori', 'Kecamatan', 'Telepon'];
    const lines = [
      header.join(','),
      ...rows.map((u) =>
        [u.id, u.nama, u.kategori, u.kecamatan, u.telepon]
          .map((val) => `"${String(val ?? '').replace(/"/g, '""')}"`)
          .join(','),
      ),
    ];
    const blob = new Blob([lines.join('\n')], { type: 'text/csv;charset=utf-8;' });
    const url = URL.createObjectURL(blob);
    const a = document.createElement('a');
    a.href = url;
    a.download = `data-umkm-lumajang-${new Date().toISOString().slice(0, 10)}.csv`;
    a.click();
    URL.revokeObjectURL(url);
  }

  protected hapus(u: UmkmRingkas): void {
    if (!confirm(`Hapus "${u.nama}" beserta produk dan fotonya? Tindakan ini tidak dapat dibatalkan.`)) return;
    this.pesan.set('');
    this.admin.remove(u.id).subscribe({
      next: () => this.refresh.update((n) => n + 1),
      error: (e) => this.pesan.set(errorMessage(e)),
    });
  }
}