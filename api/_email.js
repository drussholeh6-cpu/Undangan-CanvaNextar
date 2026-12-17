// Template email undangan Team Canva. Gaya mengikuti website: biru langit, navy, emas pucat.
// Email memakai tabel + CSS inline karena Gmail/Outlook tidak mendukung CSS modern dan web font.

export const esc = (s) =>
  String(s ?? '').replace(/[&<>"']/g, (c) => ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;' }[c]));

export const SUBJECT = 'Undangan Ulang — Gabung Team Canva Pro NEXTAR VII';

const NAVY = '#2f4864';
const SKY = '#6b8bb3';
const GOLD = '#f4ebc9';
const INK = '#1f2f45';
const SERIF = "'Playfair Display',Georgia,'Times New Roman',serif";
const SANS = "Poppins,'Segoe UI',Helvetica,Arial,sans-serif";

export function buildHtml({ nama, link, siteUrl }) {
  const site = String(siteUrl || '').replace(/\/$/, '');
  const sapa = nama ? esc(nama) : 'Sobat NEXTAR';
  const logo = (f, alt) =>
    site
      ? `<img src="${esc(site)}/${f}" alt="${alt}" width="40" height="40" style="display:inline-block;width:40px;height:40px;border-radius:20px;border:0;vertical-align:middle;">`
      : '';
  return `<!DOCTYPE html>
<html lang="id">
<head>
<meta charset="UTF-8">
<meta name="viewport" content="width=device-width, initial-scale=1">
<meta name="color-scheme" content="light">
<meta name="supported-color-schemes" content="light">
<title>${esc(SUBJECT)}</title>
<style>
  .canva-button { cursor: pointer; transition: transform .2s ease, box-shadow .2s ease, filter .2s ease !important; }
  .canva-button:hover { transform: translateY(-2px); filter: brightness(1.08) !important; box-shadow: 0 12px 24px rgba(125,42,232,.38) !important; }
  .canva-button:active { transform: translateY(0) scale(.98); }
</style>
</head>
<body style="margin:0;padding:0;background:${SKY};">
<div style="display:none;max-height:0;overflow:hidden;opacity:0;">Mohon maaf, silakan bergabung kembali ke Team Canva Pro NEXTAR VII.</div>
<table role="presentation" width="100%" cellspacing="0" cellpadding="0" border="0" style="background:${SKY};background-image:linear-gradient(135deg,#6b8bb3,#7b9bc3 50%,#8fabd0);">
<tr><td align="center" style="padding:28px 12px;">

  <table role="presentation" width="600" cellspacing="0" cellpadding="0" border="0" style="width:100%;max-width:600px;">
    <!-- Header -->
    <tr><td align="center" style="padding:0 0 18px;">
      <table role="presentation" cellspacing="0" cellpadding="0" border="0"><tr>
        <td style="background:#eef6fe;border:1px solid #0e3a6b;border-radius:999px;padding:6px 18px 6px 8px;">
          ${logo('logo-htq.png', 'HTQ')} ${logo('logo-nextar.png', 'NEXTAR')}
          <span style="display:inline-block;vertical-align:middle;padding-left:8px;font-family:Arial,'Segoe UI',Helvetica,sans-serif;font-size:11px;line-height:14px;font-weight:bold;color:#0b3a6b;letter-spacing:.2px;"><strong>HAI'AH TAHFIZH AL-QUR'AN</strong><br><span style="font-family:Arial,'Segoe UI',Helvetica,sans-serif;font-size:9.5px;line-height:12px;font-weight:normal;">UIN MAULANA MALIK IBRAHIM MALANG</span></span>
        </td>
      </tr></table>
      <div style="font:900 52px/1.05 ${SERIF};color:#e8effb;margin:18px 0 0;text-shadow:3px 3px 0 rgba(49,76,115,.55);">NEXTAR VII</div>
      <div style="display:inline-block;margin-top:12px;padding:8px 4px;border-top:3px solid ${GOLD};border-bottom:3px solid ${GOLD};font:700 14px/1.2 ${SERIF};letter-spacing:.18em;text-transform:uppercase;color:#f1f5fc;">Workshop Editing</div>
      <div style="max-width:540px;margin:12px auto 0;font:500 13px/1.5 ${SANS};color:#f1f5fc;text-align:center;">Dakwah Digital: Mengemas Pesan Dakwah Kreatif di Era Digital</div>
    </td></tr>

    <!-- Kartu utama -->
    <tr><td style="background:#ffffff;border-radius:20px;padding:30px 28px;color:${INK};font:400 15px/1.7 ${SANS};">
      <div style="font:700 22px/1.3 ${SERIF};color:${NAVY};margin:0 0 12px;">Halo, ${sapa}!</div>
      <p style="margin:0 0 14px;"><strong>Assalamu’alaikum, ${sapa}.</strong></p>
      <p style="margin:0 0 14px;">Mohon maaf atas ketidaknyamanan sebelumnya. Silakan <strong>bergabung kembali</strong> ke <strong>Team Canva Pro NEXTAR VII</strong> melalui tombol di bawah ini agar kita dapat berkolaborasi dan melanjutkan praktik <em>digital dakwah</em>.</p>

      <table role="presentation" width="100%" cellspacing="0" cellpadding="0" border="0" style="margin:22px 0;"><tr><td align="center">
        <table role="presentation" width="260" cellspacing="0" cellpadding="0" border="0" style="width:260px;max-width:100%;"><tr>
          <td align="center" bgcolor="#4f6bd8" style="background:#4f6bd8;border-radius:12px;">
            <a class="canva-button" href="${esc(link)}" target="_blank" style="display:block;color:#ffffff;text-decoration:none;font-family:Arial,'Segoe UI',Helvetica,sans-serif;font-size:16px;line-height:20px;font-weight:bold;padding:16px 20px;border-radius:12px;">Gabung Team Canva Pro</a>
          </td>
        </tr></table>
      </td></tr></table>

      <table role="presentation" width="100%" cellspacing="0" cellpadding="0" border="0" style="background:#f6f9fd;border:1px solid #d4e0ee;border-radius:12px;"><tr><td style="padding:14px 18px;font:400 13px/1.7 ${SANS};color:#5a6b82;">
        <strong style="color:${NAVY};">Sebelum bergabung</strong><br>
        1. Masuk ke Canva menggunakan akun email yang terdaftar.<br>
        2. Klik tombol di atas, lalu pilih <em>Join team</em> untuk bergabung.<br>
        3. Mohon maaf jika sebelumnya undangan ini kurang tepat.
      </td></tr></table>
    </td></tr>

    <!-- Footer -->
    <tr><td align="center" style="padding:22px 8px 0;font:400 12px/1.7 ${SANS};color:#eef3fb;">
      <span style="display:inline-block;background:${NAVY};color:${GOLD};padding:4px 16px;border-radius:99px;font-weight:600;">Hai’ah Tahfizh Al-Qur’an UIN Malang</span><br>
      <span style="display:inline-block;margin-top:10px;">Ada kendala? Hubungi panitia.<br>
      <a href="https://instagram.com/htquinmaliki" style="color:#ffffff;">@htquinmaliki</a> &nbsp;·&nbsp; <a href="https://instagram.com/ruangtumbuh_htq" style="color:#ffffff;">@ruangtumbuh_htq</a></span>
    </td></tr>
  </table>

</td></tr>
</table>
</body>
</html>`;
}

export function buildText({ nama, link }) {
  return `Assalamu'alaikum, ${nama || 'Sobat NEXTAR'}!

Mohon maaf atas ketidaknyamanan sebelumnya. Silakan bergabung kembali ke Team Canva Pro NEXTAR VII agar kita dapat berkolaborasi dan melanjutkan praktik digital dakwah.

Gabung di sini: ${link}

Masuk ke Canva menggunakan akun email yang terdaftar, lalu pilih "Join team".
Mohon maaf jika sebelumnya undangan ini kurang tepat.

Ada kendala? Hubungi panitia.
Hai'ah Tahfizh Al-Qur'an UIN Malang`;
}
