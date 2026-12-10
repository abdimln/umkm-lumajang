import {
  Component,
  DestroyRef,
  ElementRef,
  afterNextRender,
  effect,
  inject,
  input,
  signal,
  viewChild,
} from '@angular/core';
import { Router } from '@angular/router';
import * as L from 'leaflet';
import { UmkmRingkas } from '../core/models';

/** Peta OpenStreetMap (Leaflet). Penanda mengikuti daftar UMKM yang sedang tampil. */
@Component({
  selector: 'app-umkm-map',
  template: `<div class="map" #mapEl role="region" aria-label="Peta persebaran UMKM"></div>`,
})
export class UmkmMap {
  readonly items = input.required<UmkmRingkas[]>();

  private readonly mapEl = viewChild.required<ElementRef<HTMLDivElement>>('mapEl');
  private readonly router = inject(Router);
  private readonly ready = signal(false);
  private map?: L.Map;
  private layer?: L.LayerGroup;
  private resizeObserver?: ResizeObserver;
  private lastBoundsKey = '';

  constructor() {
    afterNextRender(() => {
      const container = this.mapEl().nativeElement;
      this.map = L.map(container, { preferCanvas: true }).setView([-8.1335, 113.2225], 12);

      L.tileLayer('https://tile.openstreetmap.org/{z}/{x}/{y}.png', {
        maxZoom: 18,
        attribution: '&copy; OpenStreetMap',
      }).addTo(this.map);

      this.layer = L.layerGroup().addTo(this.map);

      if (typeof ResizeObserver !== 'undefined') {
        this.resizeObserver = new ResizeObserver(() => {
          this.map?.invalidateSize({ animate: false });
        });
        this.resizeObserver.observe(container);
      }

      this.ready.set(true);
      requestAnimationFrame(() => {
        this.map?.invalidateSize({ animate: false });
        this.render(this.items());
      });
    });

    effect(() => {
      const items = this.items();
      if (this.ready()) {
        this.render(items);
      }
    });

    inject(DestroyRef).onDestroy(() => {
      this.resizeObserver?.disconnect();
      this.map?.remove();
    });
  }

  private hasValidCoords(u: UmkmRingkas): boolean {
    const lat = Number(u.lokasi?.lat);
    const lng = Number(u.lokasi?.lng);
    return (
      Number.isFinite(lat) &&
      Number.isFinite(lng) &&
      lat !== 0 &&
      lng !== 0 &&
      lat >= -9 &&
      lat <= -7 &&
      lng >= 112 &&
      lng <= 115
    );
  }

  private render(items: UmkmRingkas[]): void {
    if (!this.map || !this.layer) return;
    this.layer.clearLayers();

    const validItems = items.filter((u) => this.hasValidCoords(u));

    // Kelompokkan per koordinat agar pin yang sama persis tidak menumpuk dan menghitam
    const grouped = new Map<string, { lat: number; lng: number; list: UmkmRingkas[] }>();
    for (const u of validItems) {
      const lat = Number(u.lokasi.lat);
      const lng = Number(u.lokasi.lng);
      const key = `${lat.toFixed(5)},${lng.toFixed(5)}`;
      const entry = grouped.get(key);
      if (entry) {
        entry.list.push(u);
      } else {
        grouped.set(key, { lat, lng, list: [u] });
      }
    }

    for (const group of grouped.values()) {
      const first = group.list[0];
      L.marker([group.lat, group.lng], { icon: this.categoryIcon(first.kategori) })
        .bindPopup(this.popupGroup(group.list))
        .addTo(this.layer);
    }

    this.map.invalidateSize({ animate: false });

    const boundsKey = validItems
      .map((u) => `${u.id}:${Number(u.lokasi.lat).toFixed(4)},${Number(u.lokasi.lng).toFixed(4)}`)
      .join('|');

    if (boundsKey !== this.lastBoundsKey) {
      this.lastBoundsKey = boundsKey;

      if (validItems.length === 1) {
        const u = validItems[0];
        this.map.setView([Number(u.lokasi.lat), Number(u.lokasi.lng)], 13, { animate: false });
      } else if (validItems.length > 1) {
        const points = validItems.map((u): L.LatLngTuple => [Number(u.lokasi.lat), Number(u.lokasi.lng)]);
        this.map.fitBounds(L.latLngBounds(points), { padding: [32, 32], maxZoom: 12, animate: false });
      } else {
        this.map.setView([-8.1335, 113.2225], 12, { animate: false });
      }
    }
  }

  private categoryIcon(kategori?: string): L.DivIcon {
    const raw = (kategori ?? '').toLowerCase();

    let emoji = '📍';
    let key = 'default';

    if (raw.includes('kopi') || raw.includes('kafe') || raw.includes('cafe')) {
      emoji = '☕';
      key = 'kopi';
    } else if (raw.includes('kuliner') || raw.includes('makan') || raw.includes('warung')) {
      emoji = '🍜';
      key = 'kuliner';
    } else if (raw.includes('oleh')) {
      emoji = '🎁';
      key = 'oleh';
    } else if (raw.includes('fashion') || raw.includes('batik')) {
      emoji = '👗';
      key = 'fashion';
    } else if (raw.includes('kerajinan')) {
      emoji = '🎨';
      key = 'kerajinan';
    } else if (raw.includes('pertanian')) {
      emoji = '🌱';
      key = 'pertanian';
    }

    return L.divIcon({
      className: 'custom-pin-wrap',
      html: `<div class="pin-marker" data-kategori="${key}"><span>${emoji}</span></div>`,
      iconSize: [38, 38],
      iconAnchor: [19, 38],
      popupAnchor: [0, -34],
    });
  }

  /** Konten popup dibuat via DOM (textContent) agar aman dari XSS. */
  private popupGroup(list: UmkmRingkas[]): HTMLElement {
    const box = document.createElement('div');
    if (list.length === 1) {
      const u = list[0];
      const name = document.createElement('strong');
      name.textContent = u.nama;
      const link = document.createElement('a');
      link.href = `/profil/${u.id}`;
      link.textContent = 'Lihat profil';
      link.addEventListener('click', (e) => {
        e.preventDefault();
        this.router.navigate(['/profil', u.id]);
      });
      box.append(name, document.createElement('br'), link);
      return box;
    }

    const heading = document.createElement('strong');
    heading.textContent = `${list.length} UMKM di titik ini`;
    box.appendChild(heading);

    for (const u of list.slice(0, 8)) {
      const row = document.createElement('div');
      row.style.marginTop = '4px';
      const link = document.createElement('a');
      link.href = `/profil/${u.id}`;
      link.textContent = u.nama;
      link.addEventListener('click', (e) => {
        e.preventDefault();
        this.router.navigate(['/profil', u.id]);
      });
      row.appendChild(link);
      box.appendChild(row);
    }

    if (list.length > 8) {
      const more = document.createElement('div');
      more.style.marginTop = '4px';
      more.style.fontSize = '12px';
      more.textContent = `+${list.length - 8} UMKM lainnya`;
      box.appendChild(more);
    }

    return box;
  }
}