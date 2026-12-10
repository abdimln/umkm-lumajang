import { API_ORIGIN } from './config';

export const rupiah = (n: number): string => 'Rp ' + new Intl.NumberFormat('id-ID').format(n);

/** 0812xxxx -> https://wa.me/62812xxxx */
export const waLink = (phone: string): string =>
  'https://wa.me/' + phone.replace(/\D/g, '').replace(/^0/, '62');

export const mapsLink = (lat: number, lng: number): string =>
  `https://www.google.com/maps?q=${lat},${lng}`;

/** Path upload backend (/uploads/xyz.jpg) diubah menjadi URL absolut; URL lain dibiarkan. */
export const assetUrl = (u: string | null | undefined): string => {
  const v = (u ?? '').trim();
  return v.startsWith('/uploads/') ? API_ORIGIN + v : v;
};

/** Mengambil pesan error dari respons backend ({ "message": "..." }). */
export const errorMessage = (e: unknown): string => {
  const err = e as { status?: number; error?: { message?: string } };
  if (err?.status === 0) return 'Server tidak merespons. Pastikan backend berjalan';
  return err?.error?.message ?? 'Terjadi kesalahan';
};
