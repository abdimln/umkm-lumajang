import { Component } from '@angular/core';

@Component({
  selector: 'app-footer',
  template: `
    <footer class="contact-footer" aria-label="Kontak dan informasi instansi">
      <div class="contact-footer-grid">
        <div>
          <h2 class="contact-brand-title">
            DINAS KOPERASI, USAHA KECIL MENENGAH, PERINDUSTRIAN DAN PERDAGANGAN
          </h2>
          <p class="contact-brand-desc">
            Instansi pemerintah yang bertanggung jawab dalam membina koperasi, mengembangkan
            UMKM, serta mengelola perindustrian dan perdagangan di wilayah Lumajang
          </p>

          <h3 class="contact-menu-heading">Menu</h3>
          <div class="contact-menu-links">
            <a href="#top">Beranda</a>
            <a href="#daftar">Daftar UMKM</a>
            <a href="#lokasi">Lokasi</a>
            <a href="#kontak">Kontak</a>
          </div>
        </div>

        <div>
          <h2 class="contact-visit-title">Kunjungi Kami</h2>
          <div class="contact-items">
            <div class="contact-item">
              <svg width="20" height="20" viewBox="0 0 24 24" fill="currentColor" aria-hidden="true">
                <path d="M12 2C8.13 2 5 5.13 5 9c0 5.25 7 13 7 13s7-7.75 7-13c0-3.87-3.13-7-7-7zm0 9.5A2.5 2.5 0 1 1 12 6.5a2.5 2.5 0 0 1 0 5z"/>
              </svg>
              <span>Jl. Letkol Slamet Wardoyo 43-45<br />Citrodiwangsan</span>
            </div>

            <div class="contact-item">
              <svg width="20" height="20" viewBox="0 0 24 24" fill="currentColor" aria-hidden="true">
                <path d="M20 4H4c-1.1 0-2 .9-2 2v12c0 1.1.9 2 2 2h16c1.1 0 2-.9 2-2V6c0-1.1-.9-2-2-2zm0 4-8 5-8-5V6l8 5 8-5v2z"/>
              </svg>
              <a href="mailto:diskopindag@lumajangkab.go.id">diskopindag&#64;lumajangkab.go.id</a>
            </div>

            <div class="contact-item">
              <svg width="20" height="20" viewBox="0 0 24 24" fill="currentColor" aria-hidden="true">
                <path d="M6.62 10.79a15.05 15.05 0 0 0 6.59 6.59l2.2-2.2a1 1 0 0 1 1.01-.24c1.12.37 2.33.57 3.58.57a1 1 0 0 1 1 1V20a1 1 0 0 1-1 1C10.61 21 3 13.39 3 4a1 1 0 0 1 1-1h3.5a1 1 0 0 1 1 1c0 1.25.2 2.46.57 3.58a1 1 0 0 1-.24 1.01l-2.2 2.2z"/>
              </svg>
              <a href="tel:085339500704">085339500704</a>
            </div>

            <div class="contact-item">
              <svg width="20" height="20" viewBox="0 0 24 24" fill="currentColor" aria-hidden="true">
                <path d="M20.5 3l-.16.03L15 5.1 9 3 3.36 4.9c-.21.07-.36.25-.36.48V20.5c0 .28.22.5.5.5l.16-.03L9 18.9l6 2.1 5.64-1.9c.21-.07.36-.25.36-.48V3.5c0-.28-.22-.5-.5-.5zM15 19l-6-2.11V5l6 2.11V19z"/>
              </svg>
              <a
                href="https://www.google.com/maps/search/?api=1&query=Jl.+Letkol+Slamet+Wardoyo+43-45+Citrodiwangsan+Lumajang"
                target="_blank"
                rel="noopener noreferrer"
              >
                Lihat di Google Maps
              </a>
            </div>
          </div>

          <div class="contact-socials" aria-label="Media sosial">
            <a class="contact-social-btn" href="https://facebook.com" target="_blank" rel="noopener noreferrer" aria-label="Facebook">f</a>
            <a class="contact-social-btn" href="https://instagram.com" target="_blank" rel="noopener noreferrer" aria-label="Instagram">◎</a>
            <a class="contact-social-btn" href="https://twitter.com" target="_blank" rel="noopener noreferrer" aria-label="Twitter">𝕏</a>
            <a class="contact-social-btn" href="https://youtube.com" target="_blank" rel="noopener noreferrer" aria-label="YouTube">▶</a>
          </div>
        </div>
      </div>

      <div class="contact-bottom">
        <span>UMKM Lumajang</span>
        <span>Portal Informasi Usaha Mikro, Kecil, dan Menengah Kabupaten Lumajang</span>
      </div>
    </footer>
  `,
})
export class Footer {}