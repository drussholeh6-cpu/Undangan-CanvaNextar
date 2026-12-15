// Membuat emails/index.html: tampilan email seperti yang dilihat penerima (data contoh).
// Jalankan: npm run email:preview
import { writeFileSync } from 'node:fs';
import { buildHtml } from '../api/_email.js';

const html = buildHtml({
  nama: 'Aisyah Revina Putri',
  link: 'https://www.canva.com/brand/join?token=CONTOH-TOKEN&referrer=team-invite',
  siteUrl: '../public',
  email: 'htq.uin.maliki.malang@gmail.com',
});
writeFileSync(new URL('../emails/index.html', import.meta.url), html);
console.log('emails/index.html dibuat');
