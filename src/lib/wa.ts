/**
 * Normalisasi format Nomor HP / WhatsApp ke standar tunggal `08xxxxxxxxxx`
 * Menghapus spasi, tanda `+`, `-`, titik, dan mengonversi awalan `62` atau `8` menjadi `08`.
 */
export function normalizeWhatsApp(raw: string): string | null {
  if (!raw) return null;
  let digits = raw.replace(/[^0-9]/g, '');
  if (!digits) return null;

  if (digits.startsWith('62')) {
    digits = '0' + digits.slice(2);
  } else if (digits.startsWith('8')) {
    digits = '0' + digits;
  }

  if (!digits.startsWith('08') || digits.length < 10 || digits.length > 14) {
    return null;
  }
  return digits;
}

export function formatWhatsAppDisplay(normalized: string): string {
  if (!normalized) return '-';
  const clean = normalizeWhatsApp(normalized) || normalized;
  if (clean.startsWith('08') && clean.length >= 10) {
    return `${clean.slice(0, 4)}-${clean.slice(4, 8)}-${clean.slice(8)}`;
  }
  return clean;
}

/**
 * Konversi 08xxxxxxxxxx -> 628xxxxxxxxxx khusus untuk tautan API https://wa.me/
 */
export function toWaMeInternational(raw: string): string {
  const norm = normalizeWhatsApp(raw);
  if (!norm) return '6281234567890';
  return '62' + norm.slice(1);
}

/**
 * Bangun tautan eksternal WhatsApp `https://wa.me/...` yang aman untuk Web & APK WebView.
 */
export function buildWhatsAppLink(targetWa: string, message: string): string {
  const intl = toWaMeInternational(targetWa);
  return `https://wa.me/${intl}?text=${encodeURIComponent(message)}`;
}

/**
 * Buka tautan WhatsApp dengan aman di browser Web maupun WebView Android APK
 * tanpa menggunakan window.alert atau popup yang diblokir iframe.
 */
export function openExternalWhatsApp(url: string): void {
  if (!url.startsWith('https://wa.me/')) return;
  const anchor = document.createElement('a');
  anchor.href = url;
  anchor.target = '_blank';
  anchor.rel = 'noopener noreferrer';
  document.body.appendChild(anchor);
  anchor.click();
  document.body.removeChild(anchor);
}

export function formatIDR(amount: number): string {
  return new Intl.NumberFormat('id-ID', {
    style: 'currency',
    currency: 'IDR',
    maximumFractionDigits: 0,
  }).format(amount);
}

export function formatJakartaDateTime(isoString: string | null | undefined): string {
  if (!isoString) return '-';
  try {
    return (
      new Intl.DateTimeFormat('id-ID', {
        timeZone: 'Asia/Jakarta',
        day: '2-digit',
        month: 'short',
        year: 'numeric',
        hour: '2-digit',
        minute: '2-digit',
      }).format(new Date(isoString)) + ' WIB'
    );
  } catch {
    return isoString;
  }
}
