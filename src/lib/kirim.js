const tunggu = (ms) => new Promise((r) => setTimeout(r, ms));

export function linkCanvaValid(s) {
  try {
    const u = new URL(s);
    const h = u.hostname.toLowerCase();
    return u.protocol === 'https:' && /(^|\.)canva\.(com|link)$/.test(h);
  } catch {
    return false;
  }
}

/** Kirim satu email lewat /api/kirim-email. Mengembalikan { ok, error?, unauthorized? } */
export async function kirimSatu({ nama, email, link, kode }) {
  for (let percobaan = 0; percobaan < 3; percobaan++) {
    try {
      const res = await fetch('/api/kirim-email', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json', 'x-admin-code': kode },
        body: JSON.stringify({ nama, email, link }),
      });
      const json = await res.json().catch(() => ({}));
      if (res.ok && json.ok) return { ok: true };
      if (res.status === 429 && percobaan < 2) { await tunggu(1500); continue; } // batas kecepatan Resend
      return { ok: false, unauthorized: res.status === 401, error: json.error || `Gagal (HTTP ${res.status}).` };
    } catch {
      return { ok: false, error: 'Gagal terhubung ke server. Periksa koneksi.' };
    }
  }
  return { ok: false, error: 'Terlalu banyak permintaan. Coba lagi sebentar.' };
}

export const JEDA_ANTAR_EMAIL = 600; // ms, Resend mengizinkan 2 permintaan/detik
export { tunggu };
