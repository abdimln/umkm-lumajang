import * as L from 'leaflet';

export interface UmkmPinInput {
  nama: string;
  kategori?: string;
  alamat?: string;
  jamBuka?: string;
  foto?: string;
}

export function formatWhatsAppNumber(telepon?: string): string {
  const digits = (telepon || '').replace(/\D/g, '');
  if (!digits) return '';
  if (digits.startsWith('0')) return '62' + digits.slice(1);
  if (digits.startsWith('62')) return digits;
  return '62' + digits;
}

export function getWhatsAppLink(telepon?: string, namaUmkm?: string): string {
  const wa = formatWhatsAppNumber(telepon);
  if (!wa) return '';
  const text = encodeURIComponent(
    `Halo ${namaUmkm ?? 'UMKM Lumajang'}, saya menemukan profil usaha Anda di Web Profil UMKM Lumajang.`
  );
  return `https://wa.me/${wa}?text=${text}`;
}

export function getGoogleMapsRouteLink(lat?: number, lng?: number): string {
  if (lat == null || lng == null || Number.isNaN(lat) || Number.isNaN(lng)) {
    return 'https://www.google.com/maps/search/?api=1&query=Alun-Alun+Lumajang';
  }
  return `https://www.google.com/maps/dir/?api=1&destination=${lat},${lng}`;
}

export function cekStatusJamBuka(jamBuka?: string): { buka: boolean; label: string } {
  if (!jamBuka) return { buka: false, label: 'Jam buka belum diatur' };
  const match = jamBuka.match(/(\d{1,2})[.:](\d{2})\s*-\s*(\d{1,2})[.:](\d{2})/);
  if (!match) return { buka: true, label: jamBuka };

  const now = new Date();
  const sekarangMenit = now.getHours() * 60 + now.getMinutes();
  const mulaiMenit = parseInt(match[1], 10) * 60 + parseInt(match[2], 10);
  let selesaiMenit = parseInt(match[3], 10) * 60 + parseInt(match[4], 10);

  // Jika tutup lewat tengah malam (misal 16.00 - 01.00)
  if (selesaiMenit <= mulaiMenit) {
    selesaiMenit += 24 * 60;
  }

  const isOpen = sekarangMenit >= mulaiMenit && sekarangMenit <= selesaiMenit;
  return {
    buka: isOpen,
    label: isOpen ? `Buka Sekarang (${jamBuka})` : `Tutup · Buka ${match[1].padStart(2, '0')}:${match[2]}`,
  };
}

export function onFotoError(event: Event, fallbackUrl = '/umkm/keripik-pisang-bu-sari.jpg'): void {
  const img = event.target as HTMLImageElement | null;
  if (!img) return;
  const targetSrc = fallbackUrl.startsWith('http')
    ? fallbackUrl
    : window.location.origin + fallbackUrl;
  if (img.src !== targetSrc) {
    img.src = fallbackUrl;
  }
}

export function buatPinKategoriUmkm(namaUmkm: string, kategori = ''): L.DivIcon {
  const teks = `${namaUmkm} ${kategori}`.toLowerCase();

  let emoji = '🏪';
  let warnaBg = '#8C3B00';

  if (teks.includes('kopi') || teks.includes('kedai') || teks.includes('kafe') || teks.includes('cafe')) {
    emoji = '☕';
    warnaBg = '#5C2C06';
  } else if (
    teks.includes('rumah makan') ||
    teks.includes('warung') ||
    teks.includes('depot') ||
    teks.includes('kuliner') ||
    teks.includes('makan') ||
    teks.includes('bakso') ||
    teks.includes('sate') ||
    teks.includes('soto') ||
    teks.includes('pecel') ||
    teks.includes('rawon')
  ) {
    emoji = '🍽️';
    warnaBg = '#C23616';
  } else if (teks.includes('oleh') || teks.includes('pisang') || teks.includes('roti') || teks.includes('pia') || teks.includes('kue')) {
    emoji = '🛍️';
    warnaBg = '#B45309';
  } else if (teks.includes('fashion') || teks.includes('batik') || teks.includes('tenun') || teks.includes('butik') || teks.includes('rajut') || teks.includes('busana')) {
    emoji = '👘';
    warnaBg = '#7E22CE';
  } else if (teks.includes('kerajinan') || teks.includes('kriya') || teks.includes('gerabah') || teks.includes('bambu') || teks.includes('ukiran')) {
    emoji = '🎨';
    warnaBg = '#0F766E';
  } else if (teks.includes('pertanian') || teks.includes('kebun') || teks.includes('tani') || teks.includes('madu') || teks.includes('sayur')) {
    emoji = '🌿';
    warnaBg = '#1E4D2B';
  }

  return L.divIcon({
    className: 'custom-pin-wrap',
    html: `<div class="pin-marker" style="--pin-bg: ${warnaBg};"><span>${emoji}</span></div>`,
    iconSize: [40, 40],
    iconAnchor: [20, 40],
    popupAnchor: [0, -38],
  });
}

export function exportUmkmToCsv(rows: Array<Record<string, unknown>>, filename = 'data-umkm-lumajang.csv'): void {
  if (!rows || rows.length === 0) return;
  const headers = Object.keys(rows[0]);
  const escapeCsv = (val: unknown) => {
    const str = val == null ? '' : String(val);
    return `"${str.replace(/"/g, '""')}"`;
  };
  const csvLines = [
    headers.map(escapeCsv).join(','),
    ...rows.map((r) => headers.map((h) => escapeCsv(r[h])).join(',')),
  ];
  const blob = new Blob(['\uFEFF' + csvLines.join('\n')], { type: 'text/csv;charset=utf-8;' });
  const url = URL.createObjectURL(blob);
  const a = document.createElement('a');
  a.href = url;
  a.download = filename;
  a.click();
  URL.revokeObjectURL(url);
}