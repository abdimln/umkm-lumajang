export const rupiah = (n: number): string => 'Rp ' + new Intl.NumberFormat('id-ID').format(n);

/** 0812xxxx -> https://wa.me/62812xxxx */
export const waLink = (phone: string): string =>
  'https://wa.me/' + phone.replace(/\D/g, '').replace(/^0/, '62');

export const mapsLink = (lat: number, lng: number): string =>
  `https://www.google.com/maps?q=${lat},${lng}`;

/** Mengambil pesan error dari respons backend ({ "message": "..." }). */
export const errorMessage = (e: unknown): string => {
  const err = e as { status?: number; error?: { message?: string } };
  if (err?.status === 0) return 'Server tidak merespons. Pastikan backend berjalan';
  return err?.error?.message ?? 'Terjadi kesalahan';
};
