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

    const icon = L.divIcon({ className: 'pin', iconSize: [18, 18] });
    for (const u of items) {
      L.marker([u.lokasi.lat, u.lokasi.lng], { icon })
        .bindPopup(this.popup(u))
        .addTo(this.layer);
    }
    if (items.length) {
      const points = items.map((u): L.LatLngTuple => [u.lokasi.lat, u.lokasi.lng]);
      this.map.fitBounds(L.latLngBounds(points), { padding: [30, 30], maxZoom: 13 });
    }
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
