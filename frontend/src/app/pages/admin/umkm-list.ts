import { Component, computed, effect, inject, signal } from '@angular/core';
import { toObservable, toSignal } from '@angular/core/rxjs-interop';
import { RouterLink } from '@angular/router';
import { catchError, forkJoin, map, of, startWith, switchMap } from 'rxjs';
import { AdminService } from '../../core/admin.service';
import { MasterItem, UmkmRequest, UmkmRingkas } from '../../core/models';
import { UmkmService } from '../../core/umkm.service';
import { errorMessage } from '../../core/utils';

interface State {
  loading: boolean;
  items: UmkmRingkas[];
  error: string;
}

type SortField = 'nama' | 'kategori' | 'kecamatan';
type SortDir = 'asc' | 'desc';

interface CsvUmkmRow {
  nama: string;
  kategori: string;
  kecamatan: string;
  telepon: string;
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

    .admin-sort-group {
      display: flex;
      flex-wrap: wrap;
      align-items: center;
      gap: 8px;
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

    .bulk-bar {
      display: flex;
      flex-wrap: wrap;
      align-items: center;
      justify-content: space-between;
      gap: 12px;
      padding: 12px 16px;
      margin-bottom: 16px;
      border-radius: 12px;
      background: #fff4e8;
      border: 1px solid rgba(140, 59, 0, 0.25);
    }

    .bulk-actions {
      display: flex;
      flex-wrap: wrap;
      align-items: center;
      gap: 10px;
    }

    .btn-bulk-danger {
      min-height: 36px;
      padding: 0 14px;
      border-radius: 10px;
      border: 1px solid #b3261e;
      background: #b3261e;
      color: var(--white);
      font: inherit;
      font-size: 13px;
      font-weight: 700;
      cursor: pointer;
    }

    .btn-bulk-danger:hover:not(:disabled) {
      background: #8a1c0f;
    }

    .btn-bulk-danger:disabled {
      opacity: 0.6;
      cursor: not-allowed;
    }

    th.sortable {
      cursor: pointer;
      user-select: none;
    }

    th.sortable:hover {
      color: var(--primary);
    }

    .sort-icon {
      margin-left: 4px;
      font-size: 12px;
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
        <input
          #csvFileInput
          type="file"
          accept=".csv,text/csv"
          class="sr-only"
          (change)="onCsvSelected($event, csvFileInput)"
        />
        <button
          type="button"
          class="btn btn-outline"
          [disabled]="busy()"
          (click)="csvFileInput.click()"
        >
          {{ importing() ? 'Mengimpor...' : 'Import CSV' }}
        </button>
        <button
          type="button"
          class="btn btn-outline"
          [disabled]="sortedItems().length === 0 || busy()"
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

      <div class="admin-sort-group">
        <select
          class="admin-kec-select"
          aria-label="Urutkan data UMKM"
          [value]="sortField()"
          (change)="sortField.set($any($event.target).value)"
        >
          <option value="nama">Urutkan: Nama</option>
          <option value="kategori">Urutkan: Kategori</option>
          <option value="kecamatan">Urutkan: Kecamatan</option>
        </select>

        <button
          type="button"
          class="btn btn-outline btn-sm"
          style="min-height: 44px"
          [disabled]="busy()"
          (click)="toggleSortDir()"
        >
          {{ sortDir() === 'asc' ? 'A → Z' : 'Z → A' }}
        </button>

        <button
          type="button"
          class="btn btn-outline btn-sm"
          style="min-height: 44px"
          [disabled]="sortedItems().length === 0 || busy()"
          (click)="selectAllFiltered()"
        >
          Pilih semua hasil ({{ sortedItems().length }})
        </button>
      </div>
    </div>

    @if (selectedIds().length > 0) {
      <div class="bulk-bar">
        <span>
          <strong>{{ selectedIds().length }}</strong> UMKM dipilih.
        </span>
        <div class="bulk-actions">
          <button
            type="button"
            class="link-danger"
            [disabled]="busy()"
            (click)="clearSelection()"
          >
            Batalkan pilihan
          </button>
          <button
            type="button"
            class="btn-bulk-danger"
            [disabled]="busy()"
            (click)="hapusTerpilih()"
          >
            {{ deleting() ? 'Menghapus...' : 'Hapus terpilih (' + selectedIds().length + ')' }}
          </button>
        </div>
      </div>
    }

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
                <th style="width: 40px">
                  <input
                    type="checkbox"
                    aria-label="Pilih semua di halaman ini"
                    [checked]="allPageSelected()"
                    [disabled]="pagedItems().length === 0 || deleting()"
                    (change)="togglePageSelection($any($event.target).checked)"
                  />
                </th>
                <th class="sortable" (click)="setSort('nama')">
                  Nama <span class="sort-icon">{{ sortIcon('nama') }}</span>
                </th>
                <th class="sortable" (click)="setSort('kategori')">
                  Kategori <span class="sort-icon">{{ sortIcon('kategori') }}</span>
                </th>
                <th class="sortable" (click)="setSort('kecamatan')">
                  Kecamatan <span class="sort-icon">{{ sortIcon('kecamatan') }}</span>
                </th>
                <th>Telepon</th>
                <th>Aksi</th>
              </tr>
            </thead>
            <tbody>
              @for (u of pagedItems(); track u.id) {
                <tr>
                  <td>
                    <input
                      type="checkbox"
                      aria-label="Pilih {{ u.nama }}"
                      [checked]="isSelected(u.id)"
                      [disabled]="deleting()"
                      (change)="toggleItem(u.id)"
                    />
                  </td>
                  <td><strong>{{ u.nama }}</strong></td>
                  <td>{{ u.kategori }}</td>
                  <td>{{ u.kecamatan }}</td>
                  <td>{{ u.telepon }}</td>
                  <td class="actions-cell">
                    <a [routerLink]="['/profil', u.id]" target="_blank">Lihat</a>
                    <a [routerLink]="['/admin/umkm', u.id, 'edit']">Ubah</a>
                    <button
                      type="button"
                      class="link-danger"
                      [disabled]="deleting()"
                      (click)="hapus(u)"
                    >
                      Hapus
                    </button>
                  </td>
                </tr>
              } @empty {
                <tr><td colspan="6" class="muted">UMKM tidak ditemukan.</td></tr>
              }
            </tbody>
          </table>
        </div>

        <div class="pagination-bar">
          <p class="muted" style="margin: 0">
            Menampilkan {{ rangeLabel() }} dari {{ sortedItems().length }} UMKM
          </p>

          @if (totalPages() > 1) {
            <div class="pagination-actions">
              <button
                type="button"
                class="btn btn-outline btn-sm"
                [disabled]="page() <= 1 || deleting()"
                (click)="prevPage()"
              >
                Sebelumnya
              </button>
              <span class="muted">Halaman {{ page() }} / {{ totalPages() }}</span>
              <button
                type="button"
                class="btn btn-outline btn-sm"
                [disabled]="page() >= totalPages() || deleting()"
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
  protected readonly sortField = signal<SortField>('nama');
  protected readonly sortDir = signal<SortDir>('asc');
  protected readonly selectedIds = signal<number[]>([]);
  protected readonly deleting = signal(false);
  protected readonly importing = signal(false);
  protected readonly busy = computed(() => this.deleting() || this.importing());
  protected readonly pesan = signal('');
  protected readonly page = signal(1);
  protected readonly pageSize = 15;

  protected readonly kecamatanList = toSignal(
    this.api.kecamatan().pipe(map((r) => r.data), catchError(() => of<string[]>([]))),
    { initialValue: [] as string[] },
  );

  private readonly masterKategori = toSignal(
    this.admin.master('kategori').pipe(map((r) => r.data), catchError(() => of<MasterItem[]>([]))),
    { initialValue: [] as MasterItem[] },
  );

  private readonly masterKecamatan = toSignal(
    this.admin.master('kecamatan').pipe(map((r) => r.data), catchError(() => of<MasterItem[]>([]))),
    { initialValue: [] as MasterItem[] },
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

  protected readonly sortedItems = computed(() => {
    const field = this.sortField();
    const dir = this.sortDir() === 'asc' ? 1 : -1;
    return [...this.filteredItems()].sort((a, b) => {
      const av = String(a[field] ?? '');
      const bv = String(b[field] ?? '');
      return av.localeCompare(bv, 'id', { sensitivity: 'base' }) * dir;
    });
  });

  protected readonly totalPages = computed(() =>
    Math.max(1, Math.ceil(this.sortedItems().length / this.pageSize)),
  );

  protected readonly pagedItems = computed(() => {
    const all = this.sortedItems();
    const current = Math.min(this.page(), this.totalPages());
    const start = (current - 1) * this.pageSize;
    return all.slice(start, start + this.pageSize);
  });

  protected readonly allPageSelected = computed(() => {
    const rows = this.pagedItems();
    if (!rows.length) return false;
    const selectedSet = new Set(this.selectedIds());
    return rows.every((u) => selectedSet.has(u.id));
  });

  protected readonly rangeLabel = computed(() => {
    const total = this.sortedItems().length;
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

    effect(() => {
      const validIds = new Set<number>(this.state().items.map((u) => u.id));
      const current = this.selectedIds();
      const filtered = current.filter((id) => validIds.has(id));
      if (filtered.length !== current.length) {
        this.selectedIds.set(filtered);
      }
    });
  }

  protected cari(event: Event, q: string): void {
    event.preventDefault();
    this.q.set(q.trim());
  }

  protected setSort(field: SortField): void {
    if (this.sortField() === field) {
      this.toggleSortDir();
    } else {
      this.sortField.set(field);
      this.sortDir.set('asc');
    }
    this.page.set(1);
  }

  protected toggleSortDir(): void {
    this.sortDir.set(this.sortDir() === 'asc' ? 'desc' : 'asc');
    this.page.set(1);
  }

  protected sortIcon(field: SortField): string {
    if (this.sortField() !== field) return '↕';
    return this.sortDir() === 'asc' ? '↑' : '↓';
  }

  protected isSelected(id: number): boolean {
    return this.selectedIds().includes(id);
  }

  protected toggleItem(id: number): void {
    const current = this.selectedIds();
    this.selectedIds.set(
      current.includes(id) ? current.filter((itemId) => itemId !== id) : [...current, id],
    );
  }

  protected togglePageSelection(checked: boolean): void {
    const pageIds = this.pagedItems().map((u) => u.id);
    const nextSet = new Set<number>(this.selectedIds());
    if (checked) {
      pageIds.forEach((id) => nextSet.add(id));
    } else {
      pageIds.forEach((id) => nextSet.delete(id));
    }
    this.selectedIds.set([...nextSet]);
  }

  protected selectAllFiltered(): void {
    this.selectedIds.set(this.sortedItems().map((u) => u.id));
  }

  protected clearSelection(): void {
    this.selectedIds.set([]);
  }

  protected prevPage(): void {
    this.page.update((p) => Math.max(1, p - 1));
  }

  protected nextPage(): void {
    this.page.update((p) => Math.min(this.totalPages(), p + 1));
  }

  protected exportCsv(): void {
    const rows = this.sortedItems();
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

  private parseCsvRows(text: string): CsvUmkmRow[] {
    const clean = text.replace(/^\uFEFF/, '').trim();
    if (!clean) return [];

    const rawLines = clean.split(/\r?\n/).filter((line) => line.trim().length > 0);
    if (!rawLines.length) return [];

    const delimiter = rawLines[0].includes(';') && !rawLines[0].includes(',') ? ';' : ',';

    const splitLine = (line: string): string[] => {
      const cells: string[] = [];
      let current = '';
      let inQuotes = false;

      for (let i = 0; i < line.length; i++) {
        const ch = line[i];
        if (ch === '"') {
          if (inQuotes && line[i + 1] === '"') {
            current += '"';
            i++;
          } else {
            inQuotes = !inQuotes;
          }
        } else if (ch === delimiter && !inQuotes) {
          cells.push(current.trim());
          current = '';
        } else {
          current += ch;
        }
      }
      cells.push(current.trim());
      return cells;
    };

    const firstCells = splitLine(rawLines[0]).map((c) => c.toLowerCase());
    const hasHeader =
      firstCells.includes('nama') ||
      firstCells.includes('kategori') ||
      firstCells.includes('kecamatan');
    const startIdx = hasHeader ? 1 : 0;

    let idxNama = 0;
    let idxKategori = 1;
    let idxKecamatan = 2;
    let idxTelepon = 3;

    if (hasHeader) {
      const mappedNama = firstCells.findIndex((c) => c === 'nama' || c === 'nama_umkm');
      const mappedKategori = firstCells.findIndex((c) => c === 'kategori');
      const mappedKecamatan = firstCells.findIndex((c) => c === 'kecamatan');
      const mappedTelepon = firstCells.findIndex(
        (c) => c === 'telepon' || c === 'no_hp' || c === 'wa',
      );

      idxNama = mappedNama >= 0 ? mappedNama : firstCells.includes('id') ? 1 : 0;
      idxKategori = mappedKategori >= 0 ? mappedKategori : idxNama + 1;
      idxKecamatan = mappedKecamatan >= 0 ? mappedKecamatan : idxNama + 2;
      idxTelepon = mappedTelepon >= 0 ? mappedTelepon : idxNama + 3;
    }

    const result: CsvUmkmRow[] = [];
    for (let i = startIdx; i < rawLines.length; i++) {
      const cells = splitLine(rawLines[i]);
      const nama = (cells[idxNama] ?? '').trim();
      if (!nama) continue;

      result.push({
        nama,
        kategori: (cells[idxKategori] ?? '').trim(),
        kecamatan: (cells[idxKecamatan] ?? '').trim(),
        telepon: (cells[idxTelepon] ?? '').trim(),
      });
    }
    return result;
  }

  private resolveMasterId(list: MasterItem[], name: string): number {
    const target = name.trim().toLowerCase();
    if (target) {
      const exact = list.find((item) => item.nama.trim().toLowerCase() === target);
      if (exact) return exact.id;
    }
    return list[0]?.id ?? 0;
  }

  private normalizePhone(raw: string): string {
    let digits = (raw ?? '').replace(/\D+/g, '');
    if (digits.startsWith('62')) {
      digits = '0' + digits.slice(2);
    }
    if (!digits.startsWith('0') || digits.length < 9 || digits.length > 15) {
      return '081234567890';
    }
    return digits;
  }

  private toUmkmRequest(row: CsvUmkmRow): UmkmRequest {
    const kategoriId = this.resolveMasterId(this.masterKategori(), row.kategori);
    const kecamatanId = this.resolveMasterId(this.masterKecamatan(), row.kecamatan);
    const kecLabel = row.kecamatan || this.kecamatanList()[0] || 'Lumajang';

    return {
      nama: row.nama,
      kategoriId,
      kecamatanId,
      pemilik: '-',
      alamat: kecLabel,
      jamBuka: '08:00 - 20:00',
      telepon: this.normalizePhone(row.telepon),
      deskripsi: `UMKM ${row.nama} di ${kecLabel}.`,
      foto: '',
      lat: -8.1335,
      lng: 113.2246,
      galeri: [],
      produk: [],
    };
  }

  protected async onCsvSelected(event: Event, inputEl: HTMLInputElement): Promise<void> {
    const file = inputEl.files?.[0];
    inputEl.value = '';
    if (!file || this.busy()) return;

    this.pesan.set('');
    const content = await file.text();
    const rows = this.parseCsvRows(content);

    if (!rows.length) {
      this.pesan.set('File CSV kosong atau tidak memiliki baris data UMKM yang valid.');
      return;
    }

    this.importing.set(true);
    const payloads = rows.map((row) => this.toUmkmRequest(row));

    forkJoin(payloads.map((body) => this.admin.create(body))).subscribe({
      next: () => {
        this.importing.set(false);
        this.pesan.set(`${payloads.length} data UMKM berhasil diimpor dari CSV.`);
        this.refresh.update((n) => n + 1);
      },
      error: (e) => {
        this.importing.set(false);
        this.pesan.set(errorMessage(e));
        this.refresh.update((n) => n + 1);
      },
    });
  }

  protected hapus(u: UmkmRingkas): void {
    if (this.busy()) return;
    if (!confirm(`Hapus "${u.nama}" beserta produk dan fotonya? Tindakan ini tidak dapat dibatalkan.`)) return;
    this.pesan.set('');
    this.deleting.set(true);
    this.admin.remove(u.id).subscribe({
      next: () => {
        this.deleting.set(false);
        this.selectedIds.update((ids) => ids.filter((id) => id !== u.id));
        this.refresh.update((n) => n + 1);
      },
      error: (e) => {
        this.deleting.set(false);
        this.pesan.set(errorMessage(e));
      },
    });
  }

  protected hapusTerpilih(): void {
    const ids = this.selectedIds();
    if (!ids.length || this.busy()) return;
    if (
      !confirm(
        `Hapus ${ids.length} UMKM terpilih beserta produk dan fotonya? Tindakan ini tidak dapat dibatalkan.`,
      )
    ) {
      return;
    }

    this.pesan.set('');
    this.deleting.set(true);

    forkJoin(ids.map((id) => this.admin.remove(id))).subscribe({
      next: () => {
        this.deleting.set(false);
        this.selectedIds.set([]);
        this.pesan.set(`${ids.length} data UMKM berhasil dihapus.`);
        this.refresh.update((n) => n + 1);
      },
      error: (e) => {
        this.deleting.set(false);
        this.pesan.set(errorMessage(e));
        this.refresh.update((n) => n + 1);
      },
    });
  }
}