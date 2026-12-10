import { Component, computed, inject, input, signal } from '@angular/core';
import {
  JenisPengaduan as JenisLaporan,
  PengaduanService,
} from '../core/pengaduan.service';

export type { JenisLaporan };

@Component({
  selector: 'app-pengaduan-section',
  template: `
    <section class="container pengaduan-outer" id="pengaduan" aria-labelledby="judul-pengaduan">
      <div class="pengaduan-panel">
        <div class="pengaduan-top">
          <div class="pengaduan-intro">
            <span class="pengaduan-kicker">PARTISIPASI MASYARAKAT &amp; PELAKU USAHA</span>
            <h2 id="judul-pengaduan" class="pengaduan-heading">Pengaduan, Kritik &amp; Masukan</h2>
            <p class="pengaduan-desc">
              Ada info UMKM yang perlu diperbarui, kendala layanan, atau ide untuk memajukan UMKM Lumajang? Sampaikan di sini.
            </p>
          </div>

          <button
            class="pengaduan-cta-btn"
            type="button"
            [attr.aria-expanded]="formOpen()"
            (click)="toggleForm()"
          >
            {{ formOpen() ? 'Tutup Form' : '+ Tulis Masukan' }}
          </button>
        </div>

        @if (toastMsg()) {
          <div class="pengaduan-alert-success" role="status" aria-live="polite">
            <span>{{ toastMsg() }}</span>
            <button
              type="button"
              class="pengaduan-alert-close"
              (click)="toastMsg.set('')"
              aria-label="Tutup notifikasi"
            >
              ×
            </button>
          </div>
        }

        @if (formOpen()) {
          <form class="pengaduan-form-box" (submit)="kirim($event)" novalidate>
            <div class="pengaduan-jenis-row" role="group" aria-label="Pilih jenis masukan">
              @for (opt of jenisOptions; track opt.value) {
                <button
                  type="button"
                  class="pengaduan-type-btn"
                  [class.is-active]="jenis() === opt.value"
                  (click)="jenis.set(opt.value)"
                >
                  {{ opt.label }}
                </button>
              }
            </div>

            <div class="pengaduan-preset-row">
              <span class="pengaduan-preset-label">Isi cepat:</span>
              <button type="button" class="pengaduan-preset-btn" (click)="pakaiTemplate('UPDATE')">
                Update Info UMKM
              </button>
              <button type="button" class="pengaduan-preset-btn" (click)="pakaiTemplate('SARAN')">
                Saran Fitur / Kategori
              </button>
              <button type="button" class="pengaduan-preset-btn" (click)="pakaiTemplate('PETA')">
                Koreksi Titik Peta
              </button>
            </div>

            <div class="pengaduan-grid-2">
              <div class="pengaduan-field">
                <label for="namaPelapor">Nama Lengkap *</label>
                <input
                  id="namaPelapor"
                  type="text"
                  placeholder="Contoh: Raka Pratama"
                  [value]="namaPelapor()"
                  (input)="namaPelapor.set($any($event.target).value)"
                />
              </div>

              <div class="pengaduan-field">
                <label for="kontakPelapor">No. WA / Email (opsional)</label>
                <input
                  id="kontakPelapor"
                  type="text"
                  placeholder="08xx / email@contoh.com"
                  [value]="kontak()"
                  (input)="kontak.set($any($event.target).value)"
                />
              </div>
            </div>

            <div class="pengaduan-grid-2">
              <div class="pengaduan-field">
                <label for="kecamatanLaporan">Kecamatan Terkait</label>
                <select
                  id="kecamatanLaporan"
                  [value]="kecamatan()"
                  (change)="kecamatan.set($any($event.target).value)"
                >
                  <option value="">Umum / Kabupaten Lumajang</option>
                  @for (k of kecamatanList(); track k) {
                    <option [value]="k">{{ k }}</option>
                  }
                </select>
              </div>

              <div class="pengaduan-field">
                <label for="namaUmkmLaporan">Nama UMKM Terkait (opsional)</label>
                <input
                  id="namaUmkmLaporan"
                  type="text"
                  placeholder="Contoh: Batik Tulis Arum Dalem"
                  [value]="namaUmkm()"
                  (input)="namaUmkm.set($any($event.target).value)"
                />
              </div>
            </div>

            <div class="pengaduan-field">
              <label for="judulLaporan">Ringkasan / Judul *</label>
              <input
                id="judulLaporan"
                type="text"
                placeholder="Contoh: Perlu pembaruan nomor WhatsApp & jam buka"
                [value]="judul()"
                (input)="judul.set($any($event.target).value)"
              />
            </div>

            <div class="pengaduan-field">
              <label for="pesanLaporan">Detail Pengaduan / Kritik / Saran *</label>
              <textarea
                id="pesanLaporan"
                rows="4"
                placeholder="Tuliskan detailnya secara jelas agar mudah ditindaklanjuti..."
                [value]="pesan()"
                (input)="pesan.set($any($event.target).value)"
              ></textarea>
              <div class="pengaduan-field-meta">
                <span>Semakin jelas detailnya, semakin cepat ditindaklanjuti.</span>
                <span>{{ pesan().length }} karakter</span>
              </div>
            </div>

            @if (formError()) {
              <p class="pengaduan-error-text" role="alert">{{ formError() }}</p>
            }

            <div class="pengaduan-submit-row">
              <button class="pengaduan-cta-btn" type="submit" [disabled]="submitting()">
                {{ submitting() ? 'Mengirim…' : 'Kirim Masukan' }}
              </button>
            </div>
          </form>
        }

        <div class="pengaduan-feed">
          <div class="pengaduan-feed-head">
            <h3 class="pengaduan-feed-title">Aspirasi &amp; Catatan Terbaru</h3>
            <div class="pengaduan-filter-pills" role="group" aria-label="Filter daftar masukan">
              <button
                type="button"
                class="pengaduan-pill-btn"
                [class.is-active]="filterJenis() === 'SEMUA'"
                (click)="filterJenis.set('SEMUA')"
              >
                Semua
              </button>
              <button
                type="button"
                class="pengaduan-pill-btn"
                [class.is-active]="filterJenis() === 'PENGADUAN'"
                (click)="filterJenis.set('PENGADUAN')"
              >
                Pengaduan
              </button>
              <button
                type="button"
                class="pengaduan-pill-btn"
                [class.is-active]="filterJenis() === 'KRITIK'"
                (click)="filterJenis.set('KRITIK')"
              >
                Kritik
              </button>
              <button
                type="button"
                class="pengaduan-pill-btn"
                [class.is-active]="filterJenis() === 'SARAN'"
                (click)="filterJenis.set('SARAN')"
              >
                Saran
              </button>
            </div>
          </div>

          <div class="pengaduan-cards-grid">
            @for (item of filteredItems(); track item.id) {
              <article class="pengaduan-item">
                <div class="pengaduan-item-author">
                  <span class="pengaduan-item-avatar" aria-hidden="true">
                    {{ item.namaPelapor.charAt(0).toUpperCase() }}
                  </span>
                  <div class="pengaduan-item-identity">
                    <strong>{{ item.namaPelapor }}</strong>
                    <span>{{ item.dibuatPada }}</span>
                  </div>
                  <span class="pengaduan-item-quote-mark" aria-hidden="true">“</span>
                </div>
                <div class="pengaduan-item-header">
                  <span class="pengaduan-badge" [attr.data-jenis]="item.jenis">{{ item.jenis }}</span>
                  <span class="pengaduan-ticket">{{ item.kodeTiket }} · {{ item.status }}</span>
                </div>
                <h4 class="pengaduan-item-title">{{ item.judul }}</h4>
                <p class="pengaduan-item-desc">{{ item.pesan }}</p>
                <div class="pengaduan-item-footer">
                  @if (item.kecamatan) {
                    <span>Kec. {{ item.kecamatan }}</span>
                  }
                  @if (item.namaUmkm) {
                    <span>· {{ item.namaUmkm }}</span>
                  }
                </div>
              </article>
            } @empty {
              <div class="pengaduan-empty">Belum ada masukan pada kategori ini.</div>
            }
          </div>
        </div>
      </div>
    </section>
  `,
})
export class PengaduanSection {
  private readonly pengaduanService = inject(PengaduanService);
  readonly kecamatanList = input<string[]>([]);

  protected readonly jenisOptions: { label: string; value: JenisLaporan }[] = [
    { label: 'Saran', value: 'SARAN' },
    { label: 'Kritik', value: 'KRITIK' },
    { label: 'Pengaduan', value: 'PENGADUAN' },
  ];

  protected readonly formOpen = signal(false);
  protected readonly submitting = signal(false);
  protected readonly formError = signal('');
  protected readonly toastMsg = signal('');
  protected readonly filterJenis = signal<'SEMUA' | JenisLaporan>('SEMUA');

  protected readonly jenis = signal<JenisLaporan>('SARAN');
  protected readonly namaPelapor = signal('');
  protected readonly kontak = signal('');
  protected readonly kecamatan = signal('');
  protected readonly namaUmkm = signal('');
  protected readonly judul = signal('');
  protected readonly pesan = signal('');

  protected readonly items = this.pengaduanService.itemsPublik;

  protected readonly filteredItems = computed(() => {
    const f = this.filterJenis();
    const list = this.items();
    return f === 'SEMUA' ? list : list.filter((i) => i.jenis === f);
  });

  protected toggleForm(): void {
    this.formOpen.update((v) => !v);
    this.formError.set('');
  }

  protected pakaiTemplate(tipe: 'UPDATE' | 'SARAN' | 'PETA'): void {
    this.formError.set('');
    if (tipe === 'UPDATE') {
      this.jenis.set('PENGADUAN');
      this.judul.set('Pembaruan informasi kontak atau jam buka UMKM');
      this.pesan.set('Mohon perbarui nomor WhatsApp / jam operasional UMKM berikut agar informasi yang tampil selalu akurat.');
    } else if (tipe === 'SARAN') {
      this.jenis.set('SARAN');
      this.judul.set('Usulan penambahan info produk unggulan & kisaran harga');
      this.pesan.set('Saran agar setiap kartu atau profil UMKM menampilkan highlight produk andalan dan kisaran harganya.');
    } else {
      this.jenis.set('KRITIK');
      this.judul.set('Penyesuaian titik koordinat pada peta lokasi');
      this.pesan.set('Beberapa lokasi usaha di kecamatan tertentu perlu disesuaikan titik pin-nya agar lebih pas di peta.');
    }
  }

  protected kirim(event: Event): void {
    event.preventDefault();
    this.formError.set('');

    if (!this.namaPelapor().trim() || !this.judul().trim() || !this.pesan().trim()) {
      this.formError.set('Mohon lengkapi Nama Lengkap, Judul, dan Detail Masukan.');
      return;
    }

    this.submitting.set(true);

    const created = this.pengaduanService.tambah({
      namaPelapor: this.namaPelapor(),
      jenis: this.jenis(),
      kecamatan: this.kecamatan() || 'Lumajang',
      namaUmkm: this.namaUmkm() || undefined,
      judul: this.judul(),
      pesan: this.pesan(),
    });

    this.toastMsg.set(
      `Terima kasih! Masukan Anda tersimpan dengan kode tiket ${created.kodeTiket} dan siap dikelola admin.`,
    );
    this.resetForm();
    this.formOpen.set(false);
    this.submitting.set(false);
  }

  private resetForm(): void {
    this.namaPelapor.set('');
    this.kontak.set('');
    this.kecamatan.set('');
    this.namaUmkm.set('');
    this.judul.set('');
    this.pesan.set('');
    this.jenis.set('SARAN');
  }
}