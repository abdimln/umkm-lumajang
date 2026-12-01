import { Component, computed, inject, signal } from '@angular/core';
import { toObservable, toSignal } from '@angular/core/rxjs-interop';
import { RouterLink } from '@angular/router';
import { catchError, map, of, startWith, switchMap } from 'rxjs';
import { AdminService } from '../../core/admin.service';
import { UmkmRingkas } from '../../core/models';
import { UmkmService } from '../../core/umkm.service';
import { errorMessage } from '../../core/utils';

interface State { loading: boolean; items: UmkmRingkas[]; error: string; }

@Component({
  selector: 'app-umkm-list',
  imports: [RouterLink],
  template: `
    <div class="page-head">
      <h1>Data UMKM</h1>
      <a class="btn" routerLink="/admin/umkm/baru">+ Tambah UMKM</a>
    </div>

    <form class="search admin-search" role="search" (submit)="cari($event, cariEl.value)">
      <label class="sr-only" for="q">Cari UMKM</label>
      <input #cariEl id="q" type="search" placeholder="Cari nama UMKM atau produk" />
      <button class="btn" type="submit">Cari</button>
    </form>

    @if (pesan()) { <div class="alert" role="alert">{{ pesan() }}</div> }

    <div class="panel">
      @if (state().loading) {
        <div class="status">Memuat data…</div>
      } @else if (state().error) {
        <div class="alert" role="alert">{{ state().error }}</div>
      } @else {
        <div class="table-wrap">
          <table>
            <thead><tr><th>Nama</th><th>Kategori</th><th>Kecamatan</th><th>Telepon</th><th>Aksi</th></tr></thead>
            <tbody>
              @for (u of state().items; track u.id) {
                <tr>
                  <td><strong>{{ u.nama }}</strong></td><td>{{ u.kategori }}</td>
                  <td>{{ u.kecamatan }}</td><td>{{ u.telepon }}</td>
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
        <p class="muted">{{ state().items.length }} UMKM</p>
      }
    </div>
  `,
})
export class UmkmList {
  private readonly api = inject(UmkmService);
  private readonly admin = inject(AdminService);

  private readonly q = signal('');
  private readonly refresh = signal(0);
  protected readonly pesan = signal('');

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

  protected cari(event: Event, q: string): void {
    event.preventDefault();
    this.q.set(q.trim());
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
