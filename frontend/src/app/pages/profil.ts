import { HttpErrorResponse } from '@angular/common/http';
import { Component, effect, inject, input, signal } from '@angular/core';
import { toObservable, toSignal } from '@angular/core/rxjs-interop';
import { Title } from '@angular/platform-browser';
import { catchError, map, of, startWith, switchMap } from 'rxjs';
import { Footer } from '../components/footer';
import { Header } from '../components/header';
import { Photo } from '../components/photo';
import { UmkmDetail } from '../core/models';
import { UmkmService } from '../core/umkm.service';
import { mapsLink, rupiah, waLink } from '../core/utils';

interface DetailState {
  loading: boolean;
  item: UmkmDetail | null;
  error: string | null;
}

@Component({
  selector: 'app-profil',
  imports: [Header, Footer, Photo],
  styles: `
    .thumbs .photo.is-selected {
      border-color: var(--primary);
      box-shadow: 0 0 0 2px rgba(140, 59, 0, 0.22);
    }

    .detail-badges {
      display: flex;
      flex-wrap: wrap;
      align-items: center;
      gap: 10px;
    }

    .copied-hint {
      font-size: 13px;
      font-weight: 700;
      color: var(--secondary);
    }

    .product-body {
      padding: 14px;
      display: flex;
      flex-direction: column;
      gap: 6px;
      flex: 1;
    }

    .product-ask-link {
      margin-top: auto;
      padding-top: 8px;
      font-size: 13px;
      font-weight: 700;
      text-decoration: none;
      color: var(--secondary);
    }

    .product-ask-link:hover {
      color: var(--primary);
      text-decoration: underline;
    }

    .skel-box {
      border-radius: 16px;
      background: linear-gradient(90deg, #efe4d0 25%, #f8f1e4 50%, #efe4d0 75%);
      background-size: 200% 100%;
      animation: skelPulse 1.35s ease-in-out infinite;
    }

    @keyframes skelPulse {
      0% { background-position: 200% 0; }
      100% { background-position: -200% 0; }
    }
  `,
  template: `
    <app-header [back]="true" />
    <main aria-live="polite">
      @if (state().loading) {
        <div class="container profile">
          <div class="gallery">
            <div class="skel-box" style="height: 340px"></div>
            <div class="thumbs">
              <div class="skel-box" style="height: 92px"></div>
              <div class="skel-box" style="height: 92px"></div>
              <div class="skel-box" style="height: 92px"></div>
            </div>
          </div>
          <div class="detail">
            <div class="skel-box" style="height: 28px; width: 140px"></div>
            <div class="skel-box" style="height: 44px; width: 85%"></div>
            <div class="skel-box" style="height: 88px; width: 100%"></div>
            <div class="skel-box" style="height: 150px; width: 100%"></div>
          </div>
        </div>
      } @else if (state().error) {
        <div class="container status">{{ state().error }}. Pastikan backend berjalan.</div>
      } @else if (state().item; as u) {
        <div class="container profile">
          <div class="gallery">
            <app-photo
              class="main"
              [url]="fotoUtamaAktif(u)"
              [alt]="'Foto utama ' + u.nama"
              placeholder="[Foto utama UMKM]"
            />
            <div class="thumbs">
              @for (i of [0, 1, 2]; track i) {
                <div
                  class="photo"
                  [class.is-selected]="selectedThumb() === i"
                  (click)="pilihThumb(i)"
                  style="cursor: pointer"
                >
                  <app-photo
                    [url]="galeri(u, i)"
                    [alt]="'Galeri ' + u.nama + ' ' + (i + 1)"
                    placeholder=""
                  />
                </div>
              }
            </div>
          </div>

          <div class="detail">
            <div class="detail-badges">
              <span class="kategori">{{ u.kategori }}</span>
              @if (statusBuka(u.jamBuka); as openStatus) {
                <span [class]="openStatus.isOpen ? 'badge-open' : 'badge-closed'">
                  {{ openStatus.label }}
                </span>
              }
            </div>

            <h1>{{ u.nama }}</h1>
            <p>{{ u.deskripsi }}</p>

            <div class="info">
              <div><strong>Pemilik: </strong>{{ u.pemilik }}</div>
              <div><strong>Alamat: </strong>{{ u.alamat }}</div>
              <div><strong>Jam buka: </strong>{{ u.jamBuka }}</div>
              <div><strong>Telp/WA: </strong>{{ u.telepon }}</div>
            </div>

            <div class="actions">
              <a class="btn btn-lg btn-wa" [href]="wa(u.telepon)" target="_blank" rel="noopener">
                Hubungi via WhatsApp
              </a>
              <button
                type="button"
                class="btn btn-lg btn-outline"
                (click)="salinTelepon(u.telepon)"
              >
                {{ copied() ? 'Nomor Tersalin' : 'Salin No. WA' }}
              </button>
              <a class="btn btn-lg btn-outline" [href]="peta(u)" target="_blank" rel="noopener">
                Lihat di peta
              </a>
            </div>
            @if (copied()) {
              <span class="copied-hint">Nomor {{ u.telepon }} berhasil disalin ke clipboard.</span>
            }
          </div>
        </div>

        <div class="container section">
          <h2>Produk</h2>
          <div class="grid products">
            @for (p of u.produk; track $index) {
              <div class="card">
                <app-photo
                  [url]="fotoProduk(u, p.foto, p.nama, $index)"
                  [alt]="p.nama"
                  placeholder=""
                />
                <div class="product-body">
                  <strong>{{ p.nama }}</strong>
                  <div>{{ rupiah(p.harga) }}</div>
                  <a
                    class="product-ask-link"
                    [href]="waProduk(u.telepon, p.nama, p.harga)"
                    target="_blank"
                    rel="noopener"
                  >
                    Tanya via WhatsApp →
                  </a>
                </div>
              </div>
            }
          </div>
        </div>
      }
    </main>
    <app-footer />
  `,
})
export class Profil {
  private readonly api = inject(UmkmService);
  private readonly title = inject(Title);

  /** Terisi otomatis dari URL /profil/:id (withComponentInputBinding) */
  readonly id = input.required<string>();
  protected readonly selectedThumb = signal<number | null>(null);
  protected readonly copied = signal(false);

  protected readonly rupiah = rupiah;
  protected readonly wa = waLink;

  protected readonly state = toSignal(
    toObservable(this.id).pipe(
      switchMap((id) =>
        this.api.get(id).pipe(
          map((r): DetailState => ({ loading: false, item: r.data, error: null })),
          startWith<DetailState>({ loading: true, item: null, error: null }),
          catchError((e: HttpErrorResponse) =>
            of<DetailState>({ loading: false, item: null, error: e.error?.message ?? 'Server tidak merespons' }),
          ),
        ),
      ),
    ),
    { initialValue: { loading: true, item: null, error: null } as DetailState },
  );

  constructor() {
    effect(() => {
      const item = this.state().item;
      this.selectedThumb.set(null);
      this.copied.set(false);
      if (item) this.title.setTitle(`${item.nama} - UMKM Lumajang`);
    });
  }

  protected pilihThumb(index: number): void {
    this.selectedThumb.set(this.selectedThumb() === index ? null : index);
  }

  protected fotoUtamaAktif(u: UmkmDetail): string {
    const idx = this.selectedThumb();
    if (idx !== null) {
      return this.galeri(u, idx);
    }
    return this.resolveFoto(u.foto, u.kategori, u.nama, 0, u.foto);
  }

  protected galeri(u: UmkmDetail, i: number): string {
    const raw = (u.galeri?.[i] ?? '').trim();
    return this.resolveFoto(raw, u.kategori, `${u.nama}-galeri-${i}`, i + 1, u.foto);
  }

  protected fotoProduk(u: UmkmDetail, rawFoto: string | null | undefined, namaProduk: string, index: number): string {
    const trimmed = (rawFoto ?? '').trim();
    return this.resolveFoto(trimmed, `${u.kategori} ${namaProduk}`, `${u.nama}-produk-${namaProduk}-${index}`, index + 2, u.foto);
  }

  protected peta(u: UmkmDetail): string {
    return mapsLink(u.lokasi.lat, u.lokasi.lng);
  }

  protected waProduk(telepon: string, namaProduk: string, harga: number): string {
    const base = waLink(telepon);
    const teks = encodeURIComponent(
      `Halo, saya ingin menanyakan ketersediaan produk "${namaProduk}" (${rupiah(harga)}) dari UMKM Lumajang.`,
    );
    return base.includes('?') ? `${base}&text=${teks}` : `${base}?text=${teks}`;
  }

  protected salinTelepon(telepon: string): void {
    const bersih = (telepon ?? '').trim();
    if (!bersih) return;
    if (navigator.clipboard?.writeText) {
      navigator.clipboard.writeText(bersih).catch(() => {});
    }
    this.copied.set(true);
    setTimeout(() => this.copied.set(false), 2500);
  }

  protected statusBuka(jamBuka: string | null | undefined): { isOpen: boolean; label: string } | null {
    if (!jamBuka) return null;
    if (/24\s*jam/i.test(jamBuka)) {
      return { isOpen: true, label: 'Buka 24 Jam' };
    }
    const match = jamBuka.match(/(\d{1,2})[:.](\d{2})\s*[-–—sampai]+\s*(\d{1,2})[:.](\d{2})/i);
    if (!match) return null;

    const startMin = Number(match[1]) * 60 + Number(match[2]);
    let endMin = Number(match[3]) * 60 + Number(match[4]);
    const now = new Date();
    const curMin = now.getHours() * 60 + now.getMinutes();

    if (endMin <= startMin) {
      endMin += 24 * 60;
      const adjustedCur = curMin < startMin ? curMin + 24 * 60 : curMin;
      const isOpen = adjustedCur >= startMin && adjustedCur <= endMin;
      return { isOpen, label: isOpen ? 'Buka Sekarang' : 'Tutup' };
    }

    const isOpen = curMin >= startMin && curMin <= endMin;
    return { isOpen, label: isOpen ? 'Buka Sekarang' : 'Tutup' };
  }

  private resolveFoto(
    candidate: string | null | undefined,
    kategori: string | null | undefined,
    seed: string,
    slotIndex: number,
    mainFoto: string | null | undefined,
  ): string {
    const clean = (candidate ?? '').trim();
    const mainClean = (mainFoto ?? '').trim();

    if (clean && (slotIndex === 0 || clean !== mainClean)) {
      return clean;
    }

    const kat = (kategori ?? 'umkm').toLowerCase();
    const pools = kat.includes('batik') || kat.includes('fashion') || kat.includes('kain') || kat.includes('selendang') || kat.includes('kemeja')
      ? ['batik', 'textile', 'fabric', 'sewing']
      : kat.includes('kopi') || kat.includes('kafe') || kat.includes('cafe')
        ? ['coffee', 'espresso', 'cafe', 'roasting']
        : kat.includes('kuliner') || kat.includes('makan') || kat.includes('warung') || kat.includes('mie')
          ? ['food', 'meal', 'dish', 'culinary']
          : kat.includes('pertanian') || kat.includes('oleh') || kat.includes('keripik') || kat.includes('pisang')
            ? ['harvest', 'fruit', 'snacks', 'market']
            : ['craft', 'handmade', 'artisan', 'workshop'];

    const tag = pools[(slotIndex + this.hash(seed)) % pools.length];
    const lock = (this.hash(`${seed}-${slotIndex}`) % 85) + 15;
    return `https://loremflickr.com/640/420/${tag}?lock=${lock}`;
  }

  private hash(text: string): number {
    let h = 0;
    for (let i = 0; i < text.length; i++) {
      h = (h * 31 + text.charCodeAt(i)) >>> 0;
    }
    return h;
  }
}