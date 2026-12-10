import { Component, inject, signal } from '@angular/core';
import { AdminService } from '../../core/admin.service';
import { Jenis, MasterItem } from '../../core/models';
import { errorMessage } from '../../core/utils';

@Component({
  selector: 'app-master-data',
  template: `
    <div class="page-head"><h1>Kategori &amp; Kecamatan</h1></div>
    @if (pesan()) { <div class="alert" role="alert">{{ pesan() }}</div> }

    <div class="panel-grid">
      @for (p of panels; track p.jenis) {
        <section class="panel">
          <h2>{{ p.judul }}</h2>
          <form class="row-line" (submit)="tambah($event, p.jenis, namaEl)">
            <label class="sr-only" [for]="'nama-' + p.jenis">Nama {{ p.judul }} baru</label>
            <input #namaEl [id]="'nama-' + p.jenis" maxlength="50" [placeholder]="'Nama ' + p.judul.toLowerCase() + ' baru'" />
            <button class="btn" type="submit">Tambah</button>
          </form>

          <div class="table-wrap">
            <table>
              <thead><tr><th>Nama</th><th>Jumlah UMKM</th><th></th></tr></thead>
              <tbody>
                @for (m of data()[p.jenis]; track m.id) {
                  <tr>
                    <td>{{ m.nama }}</td>
                    <td>{{ m.jumlahUmkm }}</td>
                    <td class="actions-cell">
                      <button type="button" class="link-danger" (click)="hapus(p.jenis, m)">Hapus</button>
                    </td>
                  </tr>
                } @empty { <tr><td colspan="3" class="muted">Belum ada data.</td></tr> }
              </tbody>
            </table>
          </div>
        </section>
      }
    </div>
  `,
})
export class MasterData {
  private readonly admin = inject(AdminService);

  protected readonly panels: { jenis: Jenis; judul: string }[] = [
    { jenis: 'kategori', judul: 'Kategori' },
    { jenis: 'kecamatan', judul: 'Kecamatan' },
  ];
  protected readonly data = signal<Record<Jenis, MasterItem[]>>({ kategori: [], kecamatan: [] });
  protected readonly pesan = signal('');

  constructor() {
    this.muat('kategori');
    this.muat('kecamatan');
  }

  private muat(jenis: Jenis): void {
    this.admin.master(jenis).subscribe({
      next: (r) => this.data.update((d) => ({ ...d, [jenis]: r.data })),
      error: (e) => this.pesan.set(errorMessage(e)),
    });
  }

  protected tambah(event: Event, jenis: Jenis, input: HTMLInputElement): void {
    event.preventDefault();
    const nama = input.value.trim();
    if (!nama) return;
    this.pesan.set('');
    this.admin.addMaster(jenis, nama).subscribe({
      next: () => { input.value = ''; this.muat(jenis); },
      error: (e) => this.pesan.set(errorMessage(e)),
    });
  }

  protected hapus(jenis: Jenis, item: MasterItem): void {
    if (!confirm(`Hapus "${item.nama}"?`)) return;
    this.pesan.set('');
    this.admin.removeMaster(jenis, item.id).subscribe({
      next: () => this.muat(jenis),
      error: (e) => this.pesan.set(errorMessage(e)),
    });
  }
}
