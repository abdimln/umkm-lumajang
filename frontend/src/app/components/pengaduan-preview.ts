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
        linear-gradient(to bottom right, #F4EAD8 0%, rgba(112, 2, 15, 0.4) 100%),
        #F4EAD8;
      box-shadow: 0 20px 40px -10px rgba(43, 29, 14, 0.22);
      color: #24170b;
      overflow: hidden;
    }

    .pengaduan-home-title {
      margin: 0 0 8px;
      text-align: center;
      font-family: 'Arsenica Antiqua', 'Gloock', var(--font-display, 'Playfair Display', Georgia, serif);
      font-size: 34px;
      font-weight: 800;
      color: #24170b;
    }

    .pengaduan-home-subtitle {
      margin: 0 auto 28px;
      max-width: 560px;
      text-align: center;
      font-size: 14px;
      line-height: 1.6;
      color: #5f4e38;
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
      border: 1px solid rgba(140, 59, 0, 0.36);
      background: rgba(140, 59, 0, 0.08);
      color: #8c3b00;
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
      background: rgba(140, 59, 0, 0.16);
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
      align-items: stretch;
      text-align: left;
      padding: 26px;
      border-radius: 24px;
      background: #FFF3E6;
      border: 1px solid rgba(140, 59, 0, 0.2);
      box-shadow: 0 10px 22px rgba(18, 9, 3, 0.22);
      transition: transform 0.2s ease;
    }

    .pengaduan-glass-card:hover {
      transform: translateY(-4px);
    }

    .pengaduan-glass-head {
      display: flex;
      align-items: center;
      gap: 14px;
    }

    .pengaduan-glass-avatar {
      width: 52px;
      height: 52px;
      flex: 0 0 52px;
      display: grid;
      place-items: center;
      border: 2px solid rgba(217, 130, 43, 0.8);
      border-radius: 50%;
      background: #8c3b00;
      color: #ffffff;
      font-size: 20px;
      font-weight: 700;
    }

    .pengaduan-glass-identity {
      min-width: 0;
    }

    .pengaduan-glass-author {
      display: block;
      font-size: 18px;
      font-weight: 700;
      color: #24170b;
      overflow-wrap: anywhere;
    }

    .pengaduan-glass-meta {
      display: block;
      font-size: 13px;
      color: #5f4e38;
    }

    .pengaduan-glass-meta-row {
      display: flex;
      flex-wrap: wrap;
      align-items: center;
      gap: 7px;
      margin-top: 3px;
    }

    .pengaduan-glass-type {
      padding: 2px 8px;
      border: 1px solid rgba(140, 59, 0, 0.24);
      border-radius: 999px;
      background: rgba(217, 130, 43, 0.2);
      color: #8c3b00;
      font-size: 10px;
      font-weight: 700;
      letter-spacing: 0.04em;
    }

    .pengaduan-glass-mark {
      margin-left: auto;
      align-self: flex-start;
      color: rgba(140, 59, 0, 0.24);
      font-family: Georgia, serif;
      font-size: 76px;
      font-weight: 700;
      line-height: 0.8;
    }

    .pengaduan-glass-divider {
      width: 100%;
      height: 1px;
      margin: 14px 0;
      background: rgba(140, 59, 0, 0.18);
    }

    .pengaduan-glass-title {
      margin: 0 0 8px;
      color: #24170b;
      font-size: 16px;
      line-height: 1.4;
    }

    .pengaduan-glass-quote {
      margin: 0 0 20px;
      font-style: italic;
      font-size: 15px;
      line-height: 1.65;
      color: #5f4e38;
    }

    .pengaduan-glass-btn {
      align-self: flex-start;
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
      color: #5f4e38;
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
      background: rgba(255, 250, 240, 0.42);
      cursor: pointer;
      transition: width 0.22s ease, background-color 0.22s ease;
    }

    .pengaduan-dot.is-active {
      width: 22px;
      background: #fffaf0;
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

      .pengaduan-glass-card {
        padding: 22px 18px;
      }

      .pengaduan-glass-mark {
        font-size: 64px;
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
                    <span class="pengaduan-glass-avatar" aria-hidden="true">
                      {{ item.namaPelapor.charAt(0).toUpperCase() }}
                    </span>
                    <div class="pengaduan-glass-identity">
                      <strong class="pengaduan-glass-author">{{ item.namaPelapor }}</strong>
                      <div class="pengaduan-glass-meta-row">
                        <span class="pengaduan-glass-type">{{ item.jenis }}</span>
                        <span class="pengaduan-glass-meta">
                          {{ formatTanggal(item.dibuatPada) }}@if (item.kecamatan) {, Kec. {{ item.kecamatan }}}
                        </span>
                      </div>
                    </div>
                    <span class="pengaduan-glass-mark" aria-hidden="true">“</span>
                  </div>

                  <div class="pengaduan-glass-divider" aria-hidden="true"></div>

                  <h3 class="pengaduan-glass-title">{{ item.judul }}</h3>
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