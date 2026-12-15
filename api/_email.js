// Template email undangan Team Canva. Gaya mengikuti website: biru langit, navy, emas pucat.
// Email memakai tabel + CSS inline karena Gmail/Outlook tidak mendukung CSS modern dan web font.

export const esc = (s) =>
  String(s ?? '').replace(/[&<>"']/g, (c) => ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;' }[c]));

export const SUBJECT = 'Undangan Bergabung Team Canva NEXTAR VII';

const NAVY = '#2f4864';
const SKY = '#6b8bb3';
const GOLD = '#f4ebc9';
const INK = '#1f2f45';
const SERIF = "'Playfair Display',Georgia,'Times New Roman',serif";
const SANS = "Poppins,'Segoe UI',Helvetica,Arial,sans-serif";

export function buildHtml({ nama, link, siteUrl, email }) {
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
<title>${esc(SUBJECT)}</title>
</head>
<body style="margin:0;padding:0;background:${SKY};">
<div style="display:none;max-height:0;overflow:hidden;opacity:0;">Klik tombol di dalam email untuk bergabung ke Team Canva NEXTAR VII.</div>
<table role="presentation" width="100%" cellspacing="0" cellpadding="0" border="0" style="background:${SKY};background-image:linear-gradient(135deg,#6b8bb3,#7b9bc3 50%,#8fabd0);">
<tr><td align="center" style="padding:28px 12px;">

  <table role="presentation" width="600" cellspacing="0" cellpadding="0" border="0" style="width:100%;max-width:600px;">
    <!-- Header -->
    <tr><td align="center" style="padding:0 0 18px;">
      <table role="presentation" cellspacing="0" cellpadding="0" border="0"><tr>
        <td style="background:#eef6fe;border:1px solid #0e3a6b;border-radius:999px;padding:6px 18px 6px 8px;">
          ${logo('logo-htq.png', 'HTQ')} ${logo('logo-nextar.png', 'NEXTAR')}
          <span style="display:inline-block;vertical-align:middle;padding-left:8px;font:600 11px/1.3 ${SANS};color:#0b3a6b;letter-spacing:.2px;">HAI’AH TAHFIZH AL-QUR’AN<br><span style="font-weight:400;font-size:9.5px;">UIN MAULANA MALIK IBRAHIM MALANG</span></span>
        </td>
      </tr></table>
      <div style="font:900 52px/1.05 ${SERIF};color:#e8effb;margin:18px 0 0;text-shadow:3px 3px 0 rgba(49,76,115,.55);">NEXTAR VII</div>
      <div style="display:inline-block;margin-top:12px;padding:8px 4px;border-top:3px solid ${GOLD};border-bottom:3px solid ${GOLD};font:700 14px/1.2 ${SERIF};letter-spacing:.28em;text-transform:uppercase;color:#f1f5fc;">Workshop Editing</div>
    </td></tr>

    <!-- Kartu utama -->
    <tr><td style="background:#ffffff;border-radius:20px;padding:30px 28px;color:${INK};font:400 15px/1.7 ${SANS};">
      <div style="font:700 22px/1.3 ${SERIF};color:${NAVY};margin:0 0 12px;">Halo, ${sapa}!</div>
      <p style="margin:0 0 14px;">Terima kasih sudah ikut serta dalam <strong>NEXTAR VII</strong>. Kamu diundang bergabung ke <strong>Team Canva</strong> kami untuk berkolaborasi dan melanjutkan praktik editing dari workshop.</p>

      <table role="presentation" width="100%" cellspacing="0" cellpadding="0" border="0" style="margin:22px 0;"><tr><td align="center">
        <!--[if mso]><v:roundrect xmlns:v="urn:schemas-microsoft-com:vml" href="${esc(link)}" style="height:50px;v-text-anchor:middle;width:260px;" arcsize="24%" stroke="f" fillcolor="${NAVY}"><w:anchorlock/><center style="color:#ffffff;font-family:Arial;font-size:16px;font-weight:bold;">Gabung Team Canva</center></v:roundrect><![endif]-->
        <!--[if !mso]><!-- --><a href="${esc(link)}" target="_blank" style="display:inline-block;background:${NAVY};color:#ffffff;text-decoration:none;font:600 16px/1 ${SANS};padding:16px 34px;border-radius:12px;border:2px solid ${NAVY};">Gabung Team Canva</a><!--<![endif]-->
      </td></tr></table>

      <table role="presentation" width="100%" cellspacing="0" cellpadding="0" border="0" style="background:#f6f9fd;border:1px solid #d4e0ee;border-radius:12px;"><tr><td style="padding:14px 18px;font:400 13px/1.7 ${SANS};color:#5a6b82;">
        <strong style="color:${NAVY};">Sebelum bergabung</strong><br>
        1. Masuk ke Canva dengan akun yang kamu pakai (atau buat akun gratis).<br>
        2. Klik tombol di atas, lalu pilih <em>Join team</em>.<br>
        3. Link ini khusus untuk peserta, mohon tidak disebarkan.
      </td></tr></table>

      <p style="margin:20px 0 6px;font-size:13px;color:#5a6b82;">Tombol tidak berfungsi? Salin dan tempel link berikut ke browser:</p>
      <p style="margin:0;font-size:12px;word-break:break-all;"><a href="${esc(link)}" style="color:${NAVY};">${esc(link)}</a></p>
    </td></tr>

    <!-- Footer -->
    <tr><td align="center" style="padding:22px 8px 0;font:400 12px/1.7 ${SANS};color:#eef3fb;">
      <span style="display:inline-block;background:${NAVY};color:${GOLD};padding:4px 16px;border-radius:99px;font-weight:600;">Hai’ah Tahfizh Al-Qur’an UIN Malang</span><br>
      <span style="display:inline-block;margin-top:10px;">Ada kendala? Balas email ini atau hubungi <a href="mailto:${esc(email)}" style="color:#ffffff;">${esc(email)}</a><br>
      <a href="https://instagram.com/htquinmaliki" style="color:#ffffff;">@htquinmaliki</a> &nbsp;·&nbsp; <a href="https://instagram.com/ruangtumbuh_htq" style="color:#ffffff;">@ruangtumbuh_htq</a></span>
    </td></tr>
  </table>

</td></tr>
</table>
</body>
</html>`;
}

export function buildText({ nama, link, email }) {
  return `Halo, ${nama || 'Sobat NEXTAR'}!

Terima kasih sudah ikut serta dalam NEXTAR VII. Kamu diundang bergabung ke Team Canva kami.

Gabung di sini: ${link}

Masuk ke Canva dengan akunmu, lalu pilih "Join team". Link ini khusus peserta, mohon tidak disebarkan.

Ada kendala? Hubungi ${email}
Hai'ah Tahfizh Al-Qur'an UIN Malang`;
}
