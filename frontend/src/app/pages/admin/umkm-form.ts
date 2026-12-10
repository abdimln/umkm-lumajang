import { Component, inject, input, signal } from '@angular/core';
import { takeUntilDestroyed, toObservable, toSignal } from '@angular/core/rxjs-interop';
import {
  FormArray,
  FormControl,
  FormGroup,
  NonNullableFormBuilder,
  ReactiveFormsModule,
  Validators,
} from '@angular/forms';
import { Router, RouterLink } from '@angular/router';
import { catchError, filter, firstValueFrom, forkJoin, map, of, switchMap } from 'rxjs';
import { AdminService } from '../../core/admin.service';
import { MasterItem, Produk, UmkmDetail, UmkmRequest } from '../../core/models';
import { UmkmService } from '../../core/umkm.service';
import { assetUrl, errorMessage } from '../../core/utils';

const URL_PATTERN = /^$|^(https?:\/\/|\/uploads\/).+/;
const PHONE_PATTERN = /^(\+62|62|0)\d{8,13}$/;
const MAX_IMAGE_BYTES = 5 * 1024 * 1024;
const ALLOWED_IMAGE_EXT = /\.(jpe?g|png|webp)$/i;

@Component({
  selector: 'app-umkm-form',
  imports: [ReactiveFormsModule, RouterLink],
  styles: `
    .photo-preview {
      display: block;
      width: 140px;
      height: 96px;
      object-fit: cover;
      border-radius: 10px;
      border: 1px solid var(--border, #d8c8b4);
      margin-top: 8px;
    }

    .photo-thumb {
      width: 56px;
      height: 44px;
      object-fit: cover;
      border-radius: 8px;
      border: 1px solid var(--border, #d8c8b4);
      flex-shrink: 0;
    }

    .btn-xs {
      min-height: 36px;
      padding: 0 12px;
      font-size: 13px;
    }
  `,
  template: `
    <div class="page-head">
      <h1>{{ id() ? 'Ubah UMKM' : 'Tambah UMKM' }}</h1>
      <a class="btn btn-outline" routerLink="/admin/umkm">Batal</a>
    </div>

    @if (loading()) {
      <div class="status">Memuat data…</div>
    } @else {
      <form class="panel form" [formGroup]="form" (ngSubmit)="simpan()" novalidate>
        @if (error()) { <div class="alert" role="alert">{{ error() }}</div> }

        <h2>Informasi usaha</h2>
        <div class="form-grid">
          <div class="field span-2">
            <label for="nama">Nama usaha *</label>
            <input id="nama" formControlName="nama" maxlength="120" />
            @if (bad('nama')) { <small class="field-error">Wajib diisi (maks. 120 karakter)</small> }
          </div>
          <div class="field">
            <label for="kategoriId">Kategori *</label>
            <select id="kategoriId" formControlName="kategoriId">
              <option [ngValue]="0" disabled>Pilih kategori</option>
              @for (k of kategori(); track k.id) { <option [ngValue]="k.id">{{ k.nama }}</option> }
            </select>
            @if (bad('kategoriId')) { <small class="field-error">Pilih kategori</small> }
          </div>
          <div class="field">
            <label for="kecamatanId">Kecamatan *</label>
            <select id="kecamatanId" formControlName="kecamatanId">
              <option [ngValue]="0" disabled>Pilih kecamatan</option>
              @for (k of kecamatan(); track k.id) { <option [ngValue]="k.id">{{ k.nama }}</option> }
            </select>
            @if (bad('kecamatanId')) { <small class="field-error">Pilih kecamatan</small> }
          </div>
          <div class="field">
            <label for="pemilik">Nama pemilik *</label>
            <input id="pemilik" formControlName="pemilik" maxlength="100" />
            @if (bad('pemilik')) { <small class="field-error">Wajib diisi</small> }
          </div>
          <div class="field">
            <label for="telepon">Telepon / WhatsApp *</label>
            <input id="telepon" formControlName="telepon" inputmode="tel" placeholder="081234567890" />
            @if (bad('telepon')) { <small class="field-error">Format tidak valid (contoh 081234567890)</small> }
          </div>
          <div class="field">
            <label for="jamBuka">Jam buka</label>
            <input id="jamBuka" formControlName="jamBuka" maxlength="50" />
          </div>
          <div class="field span-2">
            <label for="alamat">Alamat *</label>
            <input id="alamat" formControlName="alamat" maxlength="255" />
            @if (bad('alamat')) { <small class="field-error">Wajib diisi</small> }
          </div>
          <div class="field span-2">
            <label for="deskripsi">Deskripsi *</label>
            <textarea id="deskripsi" rows="4" formControlName="deskripsi"></textarea>
            @if (bad('deskripsi')) { <small class="field-error">Wajib diisi</small> }
          </div>
        </div>

        <h2>Lokasi di peta</h2>
        <p class="muted">Di Google Maps: klik kanan pada lokasi usaha, lalu klik angka koordinat untuk menyalin (latitude, longitude).</p>
        <div class="form-grid">
          <div class="field">
            <label for="lat">Latitude *</label>
            <input id="lat" type="number" step="any" formControlName="lat" />
            @if (bad('lat')) { <small class="field-error">Antara -90 dan 90</small> }
          </div>
          <div class="field">
            <label for="lng">Longitude *</label>
            <input id="lng" type="number" step="any" formControlName="lng" />
            @if (bad('lng')) { <small class="field-error">Antara -180 dan 180</small> }
          </div>
        </div>

        <h2>Foto &amp; Galeri</h2>
        <div class="field">
          <label for="foto">Foto utama (URL atau upload file JPG/PNG/WEBP, maks. 5 MB)</label>
          <div class="row-line" style="margin-bottom: 0">
            <input id="foto" formControlName="foto" placeholder="https://... atau pilih file" />
            <input
              #mainPhotoInput
              type="file"
              accept="image/*"
              class="sr-only"
              (change)="onMainPhotoFile($event, mainPhotoInput)"
            />
            <button type="button" class="btn btn-outline btn-xs" [disabled]="uploading()" (click)="mainPhotoInput.click()">
              {{ uploading() ? 'Mengunggah…' : 'Upload foto' }}
            </button>
          </div>
          @if (bad('foto')) { <small class="field-error">Gunakan URL http(s):// atau file gambar valid</small> }
          @if (form.controls.foto.value && !form.controls.foto.invalid) {
            <img class="photo-preview" [src]="preview(form.controls.foto.value)" alt="Preview foto utama" />
          }
        </div>

        <div formArrayName="galeri">
          @for (g of galeri.controls; track g; let i = $index) {
            <div class="row-line">
              @if (g.value && !g.invalid) {
                <img class="photo-thumb" [src]="preview(g.value)" [alt]="'Preview galeri ' + (i + 1)" />
              }
              <input
                [formControlName]="i"
                placeholder="URL foto galeri {{ i + 1 }} atau upload file"
                [attr.aria-label]="'URL foto galeri ' + (i + 1)"
              />
              <button type="button" class="btn btn-outline btn-xs" (click)="hapusGaleri(i)">Hapus</button>
            </div>
            @if (g.invalid && g.touched) { <small class="field-error">Gunakan URL http(s):// atau gambar valid</small> }
          }
        </div>

        <div class="row-line" style="gap: 10px">
          @if (galeri.length < 10) {
            <button type="button" class="btn btn-outline" (click)="tambahGaleri()">+ URL galeri</button>
            <input
              #galleryFilesInput
              type="file"
              accept="image/*"
              multiple
              class="sr-only"
              (change)="onGalleryFiles($event, galleryFilesInput)"
            />
            <button type="button" class="btn btn-outline" [disabled]="uploading()" (click)="galleryFilesInput.click()">
              {{ uploading() ? 'Mengunggah…' : '+ Upload foto galeri' }}
            </button>
          }
        </div>

        <h2>Produk</h2>
        <div formArrayName="produk">
          @for (p of produk.controls; track p; let i = $index) {
            <div class="produk-row" [formGroupName]="i">
              <input formControlName="nama" placeholder="Nama produk" [attr.aria-label]="'Nama produk ' + (i + 1)" />
              <input type="number" min="0" formControlName="harga" placeholder="Harga (Rp)" [attr.aria-label]="'Harga produk ' + (i + 1)" />
              <input formControlName="foto" placeholder="URL foto (opsional)" [attr.aria-label]="'URL foto produk ' + (i + 1)" />
              <button type="button" class="btn btn-outline" (click)="hapusProduk(i)">Hapus</button>
            </div>
            @if (p.invalid && p.touched) { <small class="field-error">Isi nama, harga (≥ 0), dan URL foto yang valid</small> }
          }
        </div>
        <button type="button" class="btn btn-outline" (click)="tambahProduk()">+ Produk</button>

        <div class="form-actions">
          <button class="btn btn-lg" type="submit" [disabled]="saving() || uploading()">{{ saving() ? 'Menyimpan…' : 'Simpan' }}</button>
          <a class="btn btn-lg btn-outline" routerLink="/admin/umkm">Batal</a>
        </div>
      </form>
    }
  `,
})
export class UmkmForm {
  /** Terisi dari URL /admin/umkm/:id/edit. Kosong = mode tambah. */
  readonly id = input<string>();

  private readonly fb = inject(NonNullableFormBuilder);
  private readonly admin = inject(AdminService);
  private readonly api = inject(UmkmService);
  private readonly router = inject(Router);

  protected readonly kategori = toSignal(
    this.admin.master('kategori').pipe(map((r) => r.data), catchError(() => of<MasterItem[]>([]))),
    { initialValue: [] as MasterItem[] });
  protected readonly kecamatan = toSignal(
    this.admin.master('kecamatan').pipe(map((r) => r.data), catchError(() => of<MasterItem[]>([]))),
    { initialValue: [] as MasterItem[] });

  protected readonly loading = signal(false);
  protected readonly uploading = signal(false);
  protected readonly saving = signal(false);
  protected readonly error = signal('');

  protected readonly galeri = new FormArray<FormControl<string>>([]);
  protected readonly produk = new FormArray<FormGroup>([]);

  protected readonly form = this.fb.group({
    nama: ['', [Validators.required, Validators.maxLength(120)]],
    kategoriId: [0, [Validators.required, Validators.min(1)]],
    kecamatanId: [0, [Validators.required, Validators.min(1)]],
    pemilik: ['', [Validators.required, Validators.maxLength(100)]],
    alamat: ['', [Validators.required, Validators.maxLength(255)]],
    jamBuka: ['08.00 - 17.00', [Validators.maxLength(50)]],
    telepon: ['', [Validators.required, Validators.pattern(PHONE_PATTERN)]],
    deskripsi: ['', [Validators.required]],
    foto: ['', [Validators.maxLength(500), Validators.pattern(URL_PATTERN)]],
    lat: [-8.1335, [Validators.required, Validators.min(-90), Validators.max(90)]],
    lng: [113.2225, [Validators.required, Validators.min(-180), Validators.max(180)]],
    galeri: this.galeri,
    produk: this.produk,
  });

  constructor() {
    toObservable(this.id)
      .pipe(
        filter((id): id is string => !!id),
        switchMap((id) => {
          this.loading.set(true);
          return forkJoin({
            detail: this.api.get(id),
            kat: this.admin.master('kategori'),
            kec: this.admin.master('kecamatan'),
          });
        }),
        takeUntilDestroyed(),
      )
      .subscribe({
        next: ({ detail, kat, kec }) => {
          this.isi(detail.data, kat.data, kec.data);
          this.loading.set(false);
        },
        error: (e) => {
          this.error.set(errorMessage(e));
          this.loading.set(false);
        },
      });
  }

  protected bad(path: string): boolean {
    const c = this.form.get(path);
    return !!c && c.invalid && c.touched;
  }

  /** Validasi ringan di browser, lalu unggah ke backend (/api/admin/upload). Mengembalikan path /uploads/... */
  private async uploadImage(file: File): Promise<string> {
    if (!ALLOWED_IMAGE_EXT.test(file.name)) {
      throw new Error(`Format "${file.name}" tidak didukung. Gunakan JPG, PNG, atau WEBP.`);
    }
    if (file.size > MAX_IMAGE_BYTES) {
      throw new Error(`Ukuran gambar "${file.name}" melebihi 5 MB.`);
    }
    try {
      const res = await firstValueFrom(this.admin.uploadFoto(file));
      return res.url;
    } catch (e) {
      throw new Error(errorMessage(e));
    }
  }

  protected preview(url: string | null | undefined): string {
    return assetUrl(url);
  }

  protected async onMainPhotoFile(event: Event, inputEl: HTMLInputElement): Promise<void> {
    const file = inputEl.files?.[0];
    inputEl.value = '';
    if (!file) return;
    this.error.set('');
    try {
      this.uploading.set(true);
      const url = await this.uploadImage(file);
      this.form.controls.foto.setValue(url);
      this.form.controls.foto.markAsTouched();
    } catch (e) {
      this.error.set((e as Error).message);
    } finally {
      this.uploading.set(false);
    }
  }

  protected async onGalleryFiles(event: Event, inputEl: HTMLInputElement): Promise<void> {
    const files = Array.from(inputEl.files ?? []);
    inputEl.value = '';
    if (!files.length) return;
    this.error.set('');

    const remainingSlots = Math.max(0, 10 - this.galeri.length);
    const selectedFiles = files.slice(0, remainingSlots);

    try {
      this.uploading.set(true);
      for (const file of selectedFiles) {
        const url = await this.uploadImage(file);
        const ctrl = this.fb.control(url, [Validators.maxLength(500), Validators.pattern(URL_PATTERN)]);
        ctrl.markAsTouched();
        this.galeri.push(ctrl);
      }
    } catch (e) {
      this.error.set((e as Error).message);
    } finally {
      this.uploading.set(false);
    }
  }

  protected tambahGaleri(initialValue = ''): void {
    if (this.galeri.length >= 10) return;
    this.galeri.push(this.fb.control(initialValue, [Validators.maxLength(500), Validators.pattern(URL_PATTERN)]));
  }

  protected hapusGaleri(i: number): void {
    this.galeri.removeAt(i);
  }

  protected tambahProduk(p?: Produk): void {
    this.produk.push(
      this.fb.group({
        nama: [p?.nama ?? '', [Validators.required, Validators.maxLength(120)]],
        harga: [p?.harga ?? 0, [Validators.required, Validators.min(0)]],
        foto: [p?.foto ?? '', [Validators.maxLength(500), Validators.pattern(URL_PATTERN)]],
      }),
    );
  }

  protected hapusProduk(i: number): void {
    this.produk.removeAt(i);
  }

  private isi(d: UmkmDetail, kat: MasterItem[], kec: MasterItem[]): void {
    this.galeri.clear();
    this.produk.clear();
    d.galeri.forEach((url) => this.tambahGaleri(url));
    d.produk.forEach((p) => this.tambahProduk(p));
    this.form.patchValue({
      nama: d.nama,
      kategoriId: kat.find((k) => k.nama === d.kategori)?.id ?? 0,
      kecamatanId: kec.find((k) => k.nama === d.kecamatan)?.id ?? 0,
      pemilik: d.pemilik,
      alamat: d.alamat,
      jamBuka: d.jamBuka,
      telepon: d.telepon,
      deskripsi: d.deskripsi,
      foto: d.foto,
      lat: d.lokasi.lat,
      lng: d.lokasi.lng,
    });
  }

  private cleanPhone(raw: string): string {
    return raw.replace(/[\s-]/g, '').trim();
  }

  protected simpan(): void {
    const cleanedPhone = this.cleanPhone(this.form.controls.telepon.value);
    this.form.controls.telepon.setValue(cleanedPhone);

    if (this.form.invalid) {
      this.form.markAllAsTouched();
      this.error.set('Periksa kembali isian yang ditandai merah.');
      return;
    }

    const v = this.form.getRawValue();
    const body: UmkmRequest = {
      nama: v.nama,
      kategoriId: v.kategoriId,
      kecamatanId: v.kecamatanId,
      pemilik: v.pemilik,
      alamat: v.alamat,
      jamBuka: v.jamBuka,
      telepon: v.telepon,
      deskripsi: v.deskripsi,
      foto: v.foto,
      lat: v.lat,
      lng: v.lng,
      galeri: (v.galeri as string[]).map((u) => u.trim()).filter((u) => u !== ''),
      produk: v.produk as Produk[],
    };

    this.saving.set(true);
    this.error.set('');
    const id = this.id();
    const request = id ? this.admin.update(id, body) : this.admin.create(body);

    request.subscribe({
      next: () => this.router.navigate(['/admin/umkm']),
      error: (e) => {
        this.saving.set(false);
        this.error.set(errorMessage(e));
      },
    });
  }
}