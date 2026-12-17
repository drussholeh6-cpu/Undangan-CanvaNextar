// Vercel Serverless Function: POST /api/kirim-email
// Hanya admin (yang tahu ADMIN_PASSWORD) yang boleh mengirim. Kunci Resend tidak pernah sampai ke browser.
import { timingSafeEqual } from 'node:crypto';
import { SUBJECT, buildHtml, buildText } from './_email.js';

const EMAIL_RE = /^[^\s@]{1,64}@[^\s@]{1,255}\.[^\s@]{2,}$/;
const salahLog = new Map(); // ip -> [waktu kode salah]
const JENDELA = 10 * 60 * 1000;
const MAKS_SALAH = 8;

const balas = (res, code, body) => res.status(code).json(body);
const sama = (a, b) => {
  const x = Buffer.from(String(a));
  const y = Buffer.from(String(b));
  return x.length === y.length && timingSafeEqual(x, y);
};

// Hanya tautan https ke canva.com / canva.link, supaya endpoint ini tidak bisa dipakai menyebar link lain
function linkCanva(s) {
  try {
    const u = new URL(s);
    return u.protocol === 'https:' && /(^|\.)canva\.(com|link)$/i.test(u.hostname) && s.length <= 2000 ? u.toString() : null;
  } catch {
    return null;
  }
}

const safeJson = (s) => { try { return JSON.parse(s); } catch { return {}; } };

export default async function handler(req, res) {
  res.setHeader('Cache-Control', 'no-store');
  if (req.method !== 'POST') {
    res.setHeader('Allow', 'POST');
    return balas(res, 405, { ok: false, error: 'Metode tidak diizinkan.' });
  }

  const { RESEND_API_KEY, EMAIL_FROM, ADMIN_PASSWORD, SITE_URL, EMAIL_REPLY_TO, EMAIL_KONTAK } = process.env;
  if (!RESEND_API_KEY || !EMAIL_FROM || !ADMIN_PASSWORD) {
    console.error('Env belum lengkap: RESEND_API_KEY / EMAIL_FROM / ADMIN_PASSWORD');
    return balas(res, 500, { ok: false, error: 'Server belum diatur (RESEND_API_KEY, EMAIL_FROM, ADMIN_PASSWORD).' });
  }

  const ip = String(req.headers['x-forwarded-for'] || '').split(',')[0].trim() || 'unknown';
  const now = Date.now();
  const riwayat = (salahLog.get(ip) || []).filter((t) => now - t < JENDELA);
  if (riwayat.length >= MAKS_SALAH) {
    return balas(res, 429, { ok: false, error: 'Terlalu banyak kode salah. Coba lagi beberapa menit lagi.' });
  }
  if (!sama(req.headers['x-admin-code'] || '', ADMIN_PASSWORD)) {
    riwayat.push(now);
    salahLog.set(ip, riwayat);
    if (salahLog.size > 500) salahLog.clear();
    return balas(res, 401, { ok: false, error: 'Kode admin salah.' });
  }

  const body = typeof req.body === 'string' ? safeJson(req.body) : req.body || {};
  const email = String(body.email || '').trim().toLowerCase();
  const nama = String(body.nama || '').replace(/\s+/g, ' ').trim().slice(0, 80);
  const link = linkCanva(String(body.link || '').trim());
  if (!EMAIL_RE.test(email) || email.length > 254) return balas(res, 400, { ok: false, error: 'Alamat email tidak valid.' });
  if (!link) return balas(res, 400, { ok: false, error: 'Link harus https dari canva.com atau canva.link.' });

  const kontak = EMAIL_KONTAK || 'htq.uin.maliki.malang@gmail.com';
  const data = { nama, link, siteUrl: SITE_URL, email: kontak };

  try {
    const r = await fetch('https://api.resend.com/emails', {
      method: 'POST',
      headers: { Authorization: `Bearer ${RESEND_API_KEY}`, 'Content-Type': 'application/json' },
      body: JSON.stringify({
        from: EMAIL_FROM,
        to: [email],
        reply_to: 'basirahmedia99@gmail.com',
        subject: SUBJECT,
        html: buildHtml(data),
        text: buildText(data),
      }),
    });
    if (!r.ok) {
      const detail = safeJson(await r.text()).message || '';
      console.error('Resend', r.status, detail);
      if (r.status === 429) return balas(res, 429, { ok: false, error: 'Batas kecepatan Resend tercapai.' });
      return balas(res, 502, { ok: false, error: `Resend menolak (${r.status})${detail ? `: ${detail}` : ''}`.slice(0, 200) });
    }
    return balas(res, 200, { ok: true });
  } catch (e) {
    console.error(e);
    return balas(res, 502, { ok: false, error: 'Gagal terhubung ke layanan email. Coba lagi.' });
  }
}
