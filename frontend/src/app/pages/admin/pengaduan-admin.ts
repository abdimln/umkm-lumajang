import { Component, computed, inject, signal } from '@angular/core';
import {
  JenisPengaduan,
  PengaduanService,
  StatusPengaduan,
} from '../../core/pengaduan.service';

type FilterTab = 'SEMUA' | JenisPengaduan | 'TERSEMBUNYI';
type StatusFilter = 'SEMUA' | StatusPengaduan;

@Component({
  selector: 'app-pengaduan-admin',
  styles: `
    .admin-pgd-toolbar {
      display: flex;
      flex-wrap: wrap;
      align-items: center;
      justify-content: space-between;
      gap: 12px;
      margin-bottom: 16px;
    }

    .admin-pgd-tabs {
      display: flex;
      flex-wrap: wrap;
      gap: 8px;
    }

    .admin-pgd-filters {
      display: flex;
      flex-wrap: wrap;
      align-items: center;
      gap: 10px;
    }

    .admin-pgd-search {
      min-height: 38px;
      min-width: 220px;
      padding: 0 12px;
      border-radius: 10px;
      border: 1px solid var(--border);
      background: var(--white);
      color: var(--text);
      font-family: inherit;
      font-size: 13px;
    }

    .admin-pgd-tab {
      padding: 7px 14px;
      border-radius: 999px;
      border: 1px solid var(--border);
      background: var(--white);
      color: var(--text);
      font-family: inherit;
      font-size: 13px;
      font-weight: 700;
      cursor: pointer;
    }

    .admin-pgd-tab.is-active {
      background: var(--primary);
      border-color: var(--primary);
      color: var(--white);
    }

    .btn-danger-solid {
      min-height: 40px;
      padding: 0 16px;
      border-radius: 10px;
      border: 1px solid #b3261e;
      background: #b3261e;
      color: #ffffff;
      font-family: inherit;
      font-size: 13px;
      font-weight: 700;
      cursor: pointer;
    }

    .btn-danger-solid:hover:not(:disabled) {
      background: #8a1c0f;
    }

    .btn-danger-solid:disabled {
      opacity: 0.5;
      cursor: not-allowed;
    }

    .vis-badge {
      display: inline-flex;
      align-items: center;
      padding: 4px 10px;
      border-radius: 999px;
      font-size: 12px;
      font-weight: 700;
    }

    .vis-shown {
      background: rgba(30, 77, 43, 0.14);
      color: #14532d;
    }

    .vis-hidden {
      background: rgba(107, 114, 128, 0.18);
      color: #374151;
    }

    .status-select {
      padding: 6px 10px;
      border-radius: 8px;
      border: 1px solid var(--border);
      background: var(--white);
      color: var(--text);
      font-family: inherit;
      font-size: 12px;
      font-weight: 700;
    }

    .row-actions {
      display: flex;
      flex-wrap: wrap;
      align-items: center;
      gap: 10px;
    }

    .btn-mini {
      padding: 6px 12px;
      border-radius: 8px;
      border: 1px solid var(--border);
      background: #faf5ea;
      color: var(--text);
      font-family: inherit;
      font-size: 12px;
      font-weight: 700;
      cursor: pointer;
    }

    .btn-mini:hover {
      border-color: var(--primary);
      color: var(--primary);
    }

    .pgd-msg-title {
      display: block;
      font-weight: 700;
      color: var(--text);
      margin-bottom: 2px;
    }

    .pgd-msg-body {
      display: block;
      font-size: 13px;
      color: var(--muted);
      max-width: 340px;
    }
  `,
  template: `
    <div class="page-head">
      <div>
        <h1>Kelola Pengaduan &amp; Masukan</h1>
        <p class="muted" style="margin: 4px 0 0">
          Atur mana saja masukan warga yang tampil di halaman web publik atau hapus data secara penuh.
        </p>
      </div>

      <button
        type="button"
        class="btn-danger-solid"
        [disabled]="service.semuaItems().length === 0"
        (click)="hapusSemua()"
      >
        Hapus Semua ({{ service.semuaItems().length }})
      </button>
    </div>

    <div class="stat-grid" style="margin-bottom: 20px">
      <div class="stat">
        <span>Total Masuk</span>
        <strong>{{ service.semuaItems().length }}</strong>
      </div>
      <div class="stat">
        <span>Tampil di Web</span>
        <strong>{{ totalTampil() }}</strong>
      </div>
      <div class="stat">
        <span>Disembunyikan</span>
        <strong>{{ totalTersembunyi() }}</strong>
      </div>
    </div>

    @if (notif()) {
      <div class="alert" role="status" style="background: #ecfdf3; color: #14532d; border-color: #86efac">
        {{ notif() }}
      </div>
    }

    <div class="panel">
      <div class="admin-pgd-toolbar">
        <div class="admin-pgd-tabs" role="tablist" aria-label="Filter data pengaduan">
          @for (t of tabs; track t.value) {
            <button
              type="button"
              class="admin-pgd-tab"
              [class.is-active]="activeTab() === t.value"
              (click)="activeTab.set(t.value)"
            >
              {{ t.label }}
            </button>
          }
        </div>

        <div class="admin-pgd-filters">
          <input
            type="search"
            class="admin-pgd-search"
            placeholder="Cari tiket, pelapor, atau pesan…"
            aria-label="Cari pengaduan"
            [value]="searchQuery()"
            (input)="searchQuery.set($any($event.target).value)"
          />
          <select
            class="status-select"
            aria-label="Filter status tiket"
            [value]="statusFilter()"
            (change)="statusFilter.set($any($event.target).value)"
          >
            <option value="SEMUA">Semua Status</option>
            <option value="DITERIMA">DITERIMA</option>
            <option value="DITINJAU">DITINJAU</option>
            <option value="SELESAI">SELESAI</option>
          </select>
          @if (hasActiveFilter()) {
            <button type="button" class="btn-mini" (click)="resetFilter()">Reset</button>
          }
        </div>
      </div>

      <div class="table-wrap">
        <table>
          <thead>
            <tr>
              <th>Tiket &amp; Jenis</th>
              <th>Pelapor</th>
              <th>Isi Masukan</th>
              <th>Status</th>
              <th>Visibilitas Web</th>
              <th>Aksi Admin</th>
            </tr>
          </thead>
          <tbody>
            @for (item of filteredItems(); track item.id) {
              <tr>
                <td>
                  <strong>{{ item.kodeTiket }}</strong>
                  <div class="muted">{{ item.jenis }} · {{ item.dibuatPada }}</div>
                </td>
                <td>
                  <strong>{{ item.namaPelapor }}</strong>
                  <div class="muted">Kec. {{ item.kecamatan }}</div>
                  @if (item.namaUmkm) {
                    <div class="muted">UMKM: {{ item.namaUmkm }}</div>
                  }
                </td>
                <td>
                  <span class="pgd-msg-title">{{ item.judul }}</span>
                  <span class="pgd-msg-body">{{ item.pesan }}</span>
                </td>
                <td>
                  <select
                    class="status-select"
                    [value]="item.status"
                    aria-label="Ubah status tiket"
                    (change)="onStatusChange(item.id, $event)"
                  >
                    <option value="DITERIMA">DITERIMA</option>
                    <option value="DITINJAU">DITINJAU</option>
                    <option value="SELESAI">SELESAI</option>
                  </select>
                </td>
                <td>
                  <span
                    class="vis-badge"
                    [class.vis-shown]="item.tampil"
                    [class.vis-hidden]="!item.tampil"
                  >
                    {{ item.tampil ? 'Tampil di Web' : 'Disembunyikan' }}
                  </span>
                </td>
                <td>
                  <div class="row-actions">
                    <button
                      type="button"
                      class="btn-mini"
                      (click)="toggleTampil(item.id)"
                    >
                      {{ item.tampil ? 'Sembunyikan' : 'Tampilkan' }}
                    </button>
                    <button
                      type="button"
                      class="link-danger"
                      (click)="hapusSatu(item.id, item.kodeTiket)"
                    >
                      Hapus
                    </button>
                  </div>
                </td>
              </tr>
            } @empty {
              <tr>
                <td colspan="6" class="muted" style="text-align: center; padding: 24px">
                  Belum ada data pengaduan pada filter ini.
                </td>
              </tr>
            }
          </tbody>
        </table>
      </div>
    </div>
  `,
})
export class PengaduanAdmin {
  protected readonly service = inject(PengaduanService);
  protected readonly activeTab = signal<FilterTab>('SEMUA');
  protected readonly statusFilter = signal<StatusFilter>('SEMUA');
  protected readonly searchQuery = signal('');
  protected readonly notif = signal('');

  protected readonly tabs: { label: string; value: FilterTab }[] = [
    { label: 'Semua', value: 'SEMUA' },
    { label: 'Pengaduan', value: 'PENGADUAN' },
    { label: 'Kritik', value: 'KRITIK' },
    { label: 'Saran', value: 'SARAN' },
    { label: 'Disembunyikan', value: 'TERSEMBUNYI' },
  ];

  protected readonly hasActiveFilter = computed(
    () =>
      this.activeTab() !== 'SEMUA' ||
      this.statusFilter() !== 'SEMUA' ||
      this.searchQuery().trim().length > 0,
  );

  protected readonly totalTampil = computed(
    () => this.service.semuaItems().filter((x) => x.tampil).length,
  );

  protected readonly totalTersembunyi = computed(
    () => this.service.semuaItems().filter((x) => !x.tampil).length,
  );

  protected readonly filteredItems = computed(() => {
    const tab = this.activeTab();
    const status = this.statusFilter();
    const q = this.searchQuery().trim().toLowerCase();

    return this.service.semuaItems().filter((x) => {
      const matchTab =
        tab === 'SEMUA' ||
        (tab === 'TERSEMBUNYI' ? !x.tampil : x.jenis === tab);
      const matchStatus = status === 'SEMUA' || x.status === status;
      const matchQuery =
        !q ||
        [
          x.kodeTiket,
          x.namaPelapor,
          x.kecamatan,
          x.namaUmkm ?? '',
          x.judul,
          x.pesan,
        ]
          .join(' ')
          .toLowerCase()
          .includes(q);

      return matchTab && matchStatus && matchQuery;
    });
  });

  protected resetFilter(): void {
    this.activeTab.set('SEMUA');
    this.statusFilter.set('SEMUA');
    this.searchQuery.set('');
  }

  protected toggleTampil(id: string): void {
    this.service.toggleTampil(id);
    this.notif.set('Visibilitas pengaduan di halaman web sudah diperbarui.');
  }

  protected onStatusChange(id: string, event: Event): void {
    const select = event.target as HTMLSelectElement;
    this.service.updateStatus(id, select.value as StatusPengaduan);
    this.notif.set('Status tiket pengaduan berhasil diubah.');
  }

  protected hapusSatu(id: string, kodeTiket: string): void {
    if (!confirm(`Hapus pengaduan ${kodeTiket}? Tindakan ini tidak dapat dibatalkan.`)) return;
    this.service.hapusSatu(id);
    this.notif.set(`Pengaduan ${kodeTiket} berhasil dihapus.`);
  }

  protected hapusSemua(): void {
    const count = this.service.semuaItems().length;
    if (!count) return;
    if (
      !confirm(
        `Yakin ingin menghapus SEMUA (${count}) data pengaduan/masukan? Semua data akan terhapus permanen.`,
      )
    ) {
      return;
    }
    this.service.hapusSemua();
    this.notif.set('Semua data pengaduan berhasil dihapus.');
  }
}