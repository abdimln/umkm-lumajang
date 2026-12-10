import { Component, effect, input, signal } from '@angular/core';
import { assetUrl } from '../core/utils';

/** Menampilkan foto bila ada; jika kosong atau gagal dimuat, jatuh ke gambar fallback/placeholder. */
@Component({
  selector: 'app-photo',
  host: { class: 'photo' },
  template: `
    @if (activeSrc()) {
      <img
        [src]="activeSrc()"
        [alt]="alt()"
        loading="lazy"
        (error)="onImgError()"
      />
    } @else {
      {{ placeholder() }}
    }
  `,
})
export class Photo {
  readonly url = input<string | null | undefined>('');
  readonly alt = input('');
  readonly kategori = input('');
  readonly placeholder = input('Foto belum tersedia');

  protected readonly activeSrc = signal('');
  private triedFallback = false;

  private readonly fallbackByCategory: Record<string, string> = {
    kopi: 'https://images.unsplash.com/photo-1509042239860-f550ce710b93?auto=format&fit=crop&w=800&q=80',
    kafe: 'https://images.unsplash.com/photo-1509042239860-f550ce710b93?auto=format&fit=crop&w=800&q=80',
    kuliner: 'https://images.unsplash.com/photo-1504674900247-0877df9cc836?auto=format&fit=crop&w=800&q=80',
    oleh: 'https://images.unsplash.com/photo-1571771894821-ce9b6c11b08e?auto=format&fit=crop&w=800&q=80',
    fashion: 'https://images.unsplash.com/photo-1523381210434-271e8be1f52b?auto=format&fit=crop&w=800&q=80',
    kerajinan: 'https://images.unsplash.com/photo-1513519245088-0e12902e5a38?auto=format&fit=crop&w=800&q=80',
    pertanian: 'https://images.unsplash.com/photo-1542838132-92c53300491e?auto=format&fit=crop&w=800&q=80',
  };

  private readonly defaultPhoto =
    'https://images.unsplash.com/photo-1555396273-367ea4eb4db5?auto=format&fit=crop&w=800&q=80';

  constructor() {
    effect(() => {
      const clean = assetUrl(this.url());
      this.triedFallback = false;
      this.activeSrc.set(clean || this.categoryPhoto());
    });
  }

  protected onImgError(): void {
    if (!this.triedFallback) {
      this.triedFallback = true;
      const catUrl = this.categoryPhoto();
      if (this.activeSrc() !== catUrl) {
        this.activeSrc.set(catUrl);
        return;
      }
    }
    if (this.activeSrc() !== this.defaultPhoto) {
      this.activeSrc.set(this.defaultPhoto);
    } else {
      this.activeSrc.set('');
    }
  }

  private categoryPhoto(): string {
    const k = (this.kategori() ?? '').toLowerCase();
    for (const [key, fallbackUrl] of Object.entries(this.fallbackByCategory)) {
      if (k.includes(key)) return fallbackUrl;
    }
    return this.defaultPhoto;
  }
}