import { Component } from '@angular/core';
import { SITE } from '../core/config';

@Component({
  selector: 'app-footer',
  template: `<footer id="kontak">UMKM Lumajang · {{ site.kontak }} · {{ site.alamat }}</footer>`,
})
export class Footer {
  protected readonly site = SITE;
}
