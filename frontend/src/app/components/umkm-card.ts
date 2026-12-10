import { Component, input } from '@angular/core';
import { RouterLink } from '@angular/router';
import { UmkmRingkas } from '../core/models';
import { Photo } from './photo';

@Component({
  selector: 'app-umkm-card',
  imports: [RouterLink, Photo],
  template: `
    <article class="umkm-card">
      <div class="umkm-card__frame">
        <app-photo [url]="item().foto" [alt]="'Foto ' + item().nama" placeholder="[Foto UMKM]" />
        <span class="umkm-card__script">{{ item().kategori }}</span>
      </div>
      <div class="umkm-card__body">
        <strong class="umkm-card__title">{{ item().nama }}</strong>
        <div class="umkm-card__facts">
          <p><small>Kec.</small> <span>{{ item().kecamatan }}</span></p>
          <p><small>Telp/WA</small> <span>{{ item().telepon }}</span></p>
        </div>
        <div class="umkm-card__foot">
          <i class="umkm-card__barcode" aria-hidden="true"></i>
          <a [routerLink]="['/profil', item().id]">Lihat profil</a>
        </div>
      </div>
    </article>
  `,
})
export class UmkmCard {
  readonly item = input.required<UmkmRingkas>();
}
