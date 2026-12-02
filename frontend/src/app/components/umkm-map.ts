import { Component, DestroyRef, ElementRef, afterNextRender, effect, inject, input, signal, viewChild } from '@angular/core';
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

  constructor() {
    afterNextRender(() => {
      this.map = L.map(this.mapEl().nativeElement).setView([-8.1335, 113.2225], 10);
      L.tileLayer('https://tile.openstreetmap.org/{z}/{x}/{y}.png', {
        maxZoom: 18,
        attribution: '&copy; OpenStreetMap',
      }).addTo(this.map);
      this.layer = L.layerGroup().addTo(this.map);
      this.ready.set(true);
    });

    effect(() => {
      const items = this.items();
      if (this.ready()) this.render(items);
    });

    inject(DestroyRef).onDestroy(() => this.map?.remove());
  }

  private render(items: UmkmRingkas[]): void {
    if (!this.map || !this.layer) return;
    this.layer.clearLayers();

    for (const u of items) {
      L.marker([u.lokasi.lat, u.lokasi.lng], { icon: this.categoryIcon(u.kategori) })
        .bindPopup(this.popup(u))
        .addTo(this.layer);
    }
    if (items.length) {
      const points = items.map((u): L.LatLngTuple => [u.lokasi.lat, u.lokasi.lng]);
      this.map.fitBounds(L.latLngBounds(points), { padding: [30, 30], maxZoom: 13 });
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
      iconSize: [40, 40],
      iconAnchor: [20, 40],
      popupAnchor: [0, -36],
    });
  }

  /** Konten popup dibuat via DOM (textContent) agar aman dari XSS. */
  private popup(u: UmkmRingkas): HTMLElement {
    const box = document.createElement('div');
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
}