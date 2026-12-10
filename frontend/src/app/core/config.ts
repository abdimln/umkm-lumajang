/** Alamat backend Spring Boot. Ubah di sini jika port/host backend berubah. */
export const API_URL = 'http://localhost:8080/api';

/** Origin backend (tanpa /api), dipakai untuk memuat file hasil upload (/uploads/...). */
export const API_ORIGIN = API_URL.replace(/\/api\/?$/, '');

/** Identitas yang tampil di footer. */
export const SITE = {
  kontak: '[Kontak pengelola]',
  alamat: '[Alamat]',
};
