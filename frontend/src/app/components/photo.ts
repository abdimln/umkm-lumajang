import { Component, input } from '@angular/core';

/** Menampilkan foto bila ada, jika tidak tampil kotak placeholder seperti desain. */
@Component({
  selector: 'app-photo',
  host: { class: 'photo' },
  template: `
    @if (url()) {
      <img [src]="url()" [alt]="alt()" loading="lazy" />
    } @else {
      {{ placeholder() }}
    }
  `,
})
export class Photo {
  readonly url = input('');
  readonly alt = input('');
  readonly placeholder = input('Foto belum tersedia');
}
