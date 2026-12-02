import { Component, computed, effect, inject, signal } from '@angular/core';
import { RouterLink } from '@angular/router';
import { PengaduanService } from '../core/pengaduan.service';

@Component({
  selector: 'app-pengaduan-preview',
  imports: [RouterLink],
  styles: `
    :host {
      display: block;
    }

    .pengaduan-home-section {
      padding-top: 8px;
      padding-bottom: 48px;
      scroll-margin-top: 84px;
    }

    .pengaduan-home-banner {
      position: relative;
      padding: 44px 36px 36px;
      border-radius: 26px;
      background:
        radial-gradient(circle at 14% 16%, rgba(217, 130, 43, 0.32), transparent 48%),
        radial-gradient(circle at 86% 20%, rgba(30, 77, 43, 0.28), transparent 52%),
        linear-gradient(135deg, #3b1c08 0%, #68310d 52%, #24422a 100%);
      box-shadow: 0 20px 40px -10px rgba(43, 29, 14, 0.22);
      color: #ffffff;
      overflow: hidden;
    }

    .pengaduan-home-title {
      margin: 0 0 8px;
      text-align: center;
      font-family: var(--font-display, 'Playfair Display', Georgia, serif);
      font-size: 34px;
      font-weight: 800;
      color: #ffffff;
    }

    .pengaduan-home-subtitle {
      margin: 0 auto 28px;
      max-width: 560px;
      text-align: center;
      font-size: 14px;
      line-height: 1.6;
      color: rgba(255, 252, 245, 0.88);
    }

    .pengaduan-carousel-wrap {
      display: grid;
      grid-template-columns: 44px minmax(0, 1fr) 44px;
      align-items: center;
      gap: 14px;
    }

    .pengaduan-nav-btn {
      width: 44px;
      height: 44px;
      border-radius: 999px;
      border: 1px solid rgba(255, 250, 240, 0.42);
      background: rgba(255, 250, 240, 0.2);
      color: #ffffff;
      font-size: 22px;
      font-weight: 700;
      line-height: 1;
      display: inline-flex;
      align-items: center;
      justify-content: center;
      cursor: pointer;
      transition: transform 0.18s ease, background-color 0.18s ease;
    }

    .pengaduan-nav-btn:hover {
      background: rgba(255, 250, 240, 0.32);
      transform: scale(1.05);
    }

    .pengaduan-nav-btn:active {
      transform: scale(0.95);
    }

    .pengaduan-home-grid {
      display: grid;
      grid-template-columns: repeat(2, minmax(0, 1fr));
      gap: 22px;
    }

    .pengaduan-glass-card {
      display: flex;
      flex-direction: column;
      align-items: center;
      text-align: center;
      padding: 26px 22px;
      border-radius: 20px;
      background: rgba(255, 250, 240, 0.18);
      border: 1px solid rgba(255, 250, 240, 0.32);
      box-shadow: 0 10px 22px rgba(18, 9, 3, 0.22);
      transition: transform 0.2s ease, background-color 0.2s ease;
    }

    .pengaduan-glass-card:hover {
      transform: translateY(-4px);
      background: rgba(255, 250, 240, 0.24);
    }

    .pengaduan-glass-author {
      display: block;
      font-size: 18px;
      font-weight: 700;
      color: #ffffff;
      margin-bottom: 4px;
    }

    .pengaduan-glass-meta {
      display: block;
      font-size: 13px;
      color: rgba(255, 250, 240, 0.86);
    }

    .pengaduan-glass-divider {
      width: 68%;
      height: 1px;
      margin: 16px 0;
      background: rgba(255, 250, 240, 0.28);
    }

    .pengaduan-glass-quote {
      margin: 0 0 20px;
      font-style: italic;
      font-size: 14px;
      line-height: 1.65;
      color: rgba(255, 252, 245, 0.96);
      max-width: 420px;
    }

    .pengaduan-glass-btn {
      margin-top: auto;
      display: inline-flex;
      align-items: center;
      justify-content: center;
      padding: 10px 22px;
      border-radius: 999px;
      background: #ffffff;
      color: #4b2004;
      font-size: 13px;
      font-weight: 700;
      text-decoration: none;
      box-shadow: 0 6px 16px rgba(0, 0, 0, 0.2);
      transition: transform 0.2s ease, background-color 0.2s ease, color 0.2s ease;
    }

    .pengaduan-glass-btn:hover {
      background: #faf4e8;
      color: #8c3b00;
      transform: translateY(-2px);
    }

    .pengaduan-empty-home {
      text-align: center;
      padding: 24px 16px;
      color: rgba(255, 252, 245, 0.9);
    }

    .pengaduan-dots {
      display: flex;
      justify-content: center;
      align-items: center;
      gap: 8px;
      margin-top: 22px;
    }

    .pengaduan-dot {
      width: 8px;
      height: 8px;
      padding: 0;
      border: none;
      border-radius: 999px;
      background: rgba(255, 252, 245, 0.42);
      cursor: pointer;
      transition: width 0.22s ease, background-color 0.22s ease;
    }

    .pengaduan-dot.is-active {
      width: 22px;
      background: #ffffff;
    }

    @media (max-width: 820px) {
      .pengaduan-home-banner {
        padding: 30px 16px 26px;
        border-radius: 20px;
      }

      .pengaduan-carousel-wrap {
        grid-template-columns: 36px minmax(0, 1fr) 36px;
        gap: 8px;
      }

      .pengaduan-nav-btn {
        width: 36px;
        height: 36px;
        font-size: 18px;
      }

      .pengaduan-home-grid {
        grid-template-columns: 1fr;
      }
    }
  `,
  template: `
    <section class="container section pengaduan-home-section" id="pengaduan-preview" aria-labelledby="judul-pengaduan-home">
      <div class="pengaduan-home-banner">
        <h2 id="judul-pengaduan-home" class="pengaduan-home-title">Pengaduan</h2>
        <p class="pengaduan-home-subtitle">
          Suara warga &amp; pelaku usaha untuk pembaruan data, layanan, dan kemajuan UMKM Lumajang.
        </p>

        @if (publicItems().length > 0) {
          <div class="pengaduan-carousel-wrap">
            <button
              type="button"
              class="pengaduan-nav-btn"
              aria-label="Pengaduan sebelumnya"
              (click)="prevPage()"
            >
              &lsaquo;
            </button>

            <div class="pengaduan-home-grid">
              @for (item of visibleItems(); track item.id) {
                <article class="pengaduan-glass-card">
                  <div class="pengaduan-glass-head">
                    <strong class="pengaduan-glass-author">{{ item.namaPelapor }}</strong>
                    <span class="pengaduan-glass-meta">
                      {{ formatTanggal(item.dibuatPada) }}@if (item.kecamatan) {, Kec. {{ item.kecamatan }}}
                    </span>
                  </div>

                  <div class="pengaduan-glass-divider" aria-hidden="true"></div>

                  <blockquote class="pengaduan-glass-quote">
                    "{{ cuplikan(item.pesan) }}"
                  </blockquote>

                  <a routerLink="/pengaduan" class="pengaduan-glass-btn">
                    Lihat Detail →
                  </a>
                </article>
              }
            </div>

            <button
              type="button"
              class="pengaduan-nav-btn"
              aria-label="Pengaduan berikutnya"
              (click)="nextPage()"
            >
              &rsaquo;
            </button>
          </div>

          @if (totalPages() > 1) {
            <div class="pengaduan-dots" role="tablist" aria-label="Halaman cuplikan pengaduan">
              @for (page of pages(); track page) {
                <button
                  type="button"
                  class="pengaduan-dot"
                  [class.is-active]="activePage() === page"
                  [attr.aria-label]="'Halaman pengaduan ' + (page + 1)"
                  (click)="activePage.set(page)"
                ></button>
              }
            </div>
          }
        } @else {
          <div class="pengaduan-empty-home">
            <p style="margin: 0 0 14px">Belum ada pengaduan yang ditampilkan ke publik saat ini.</p>
            <a routerLink="/pengaduan" class="pengaduan-glass-btn">Kirim Masukan →</a>
          </div>
        }
      </div>
    </section>
  `,
})
export class PengaduanPreview {
  private readonly service = inject(PengaduanService);

  protected readonly activePage = signal(0);
  protected readonly pageSize = 2;
  protected readonly publicItems = this.service.itemsPublik;

  protected readonly totalPages = computed(() =>
    Math.max(1, Math.ceil(this.publicItems().length / this.pageSize)),
  );

  protected readonly pages = computed(() =>
    Array.from({ length: this.totalPages() }, (_, idx) => idx),
  );

  protected readonly visibleItems = computed(() => {
    const list = this.publicItems();
    const safePage = Math.min(this.activePage(), Math.max(0, this.totalPages() - 1));
    const start = safePage * this.pageSize;
    return list.slice(start, start + this.pageSize);
  });

  constructor() {
    effect(() => {
      const maxPage = Math.max(0, this.totalPages() - 1);
      if (this.activePage() > maxPage) {
        this.activePage.set(maxPage);
      }
    });
  }

  protected prevPage(): void {
    const total = this.totalPages();
    this.activePage.update((p) => (p - 1 + total) % total);
  }

  protected nextPage(): void {
    const total = this.totalPages();
    this.activePage.update((p) => (p + 1) % total);
  }

  protected cuplikan(teks: string): string {
    const bersih = teks.trim();
    return bersih.length > 125 ? `${bersih.slice(0, 125).trim()}…` : bersih;
  }

  protected formatTanggal(raw?: string): string {
    if (!raw) return '02/12/2026';
    const d = new Date(raw);
    if (Number.isNaN(d.getTime())) return raw;
    const dd = String(d.getDate()).padStart(2, '0');
    const mm = String(d.getMonth() + 1).padStart(2, '0');
    const yyyy = d.getFullYear();
    return `${dd}/${mm}/${yyyy}`;
  }
}