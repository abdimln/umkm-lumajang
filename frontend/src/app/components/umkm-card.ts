import { Component, input } from '@angular/core';
import { RouterLink } from '@angular/router';
import { UmkmRingkas } from '../core/models';
import { Photo } from './photo';

@Component({
  selector: 'app-umkm-card',
  imports: [RouterLink, Photo],
  template: `
    <article class="card">
      <app-photo [url]="item().foto" [alt]="'Foto ' + item().nama" placeholder="[Foto UMKM]" />
      <div class="card-body">
        <strong>{{ item().nama }}</strong>
        <span class="meta">{{ item().kategori }} · Kec. {{ item().kecamatan }}</span>
        <span style="font-size: 14px">Telp/WA: {{ item().telepon }}</span>
        <a [routerLink]="['/profil', item().id]">Lihat profil</a>
      </div>
    </article>
  `,
})
export class UmkmCard {
  readonly item = input.required<UmkmRingkas>();
}
