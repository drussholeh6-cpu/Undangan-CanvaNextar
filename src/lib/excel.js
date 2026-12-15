import * as XLSX from 'xlsx';

export const EMAIL_RE = /^[^\s@]{1,64}@[^\s@]{1,255}\.[^\s@]{2,}$/;

/** Hasil: { data: [{nama, email}], salah: [no baris], kembar: jumlah } */
export function bacaPeserta(buffer) {
  const workbook = XLSX.read(buffer, { type: 'array' });
  const sheet = workbook.Sheets[workbook.SheetNames[0]];
  if (!sheet) throw new Error('File Excel tidak memiliki sheet.');

  const rows = XLSX.utils.sheet_to_json(sheet, {
    header: 1,
    defval: '',
    raw: false,
  });
  let iNama = 0;
  let iEmail = 1;
  let mulai = 0;
  const head = (rows[0] || []).map((x) => String(x).trim().toLowerCase());
  const n = head.findIndex((h) => /^(nama|name|nama lengkap)$/.test(h));
  const e = head.findIndex((h) => /^(e-?mail|surel|alamat e-?mail)$/.test(h));
  if (n !== -1 || e !== -1) {
    mulai = 1;
    if (n !== -1) iNama = n;
    if (e !== -1) iEmail = e;
    else if (n === 0) iEmail = 1;
  }
  const data = [];
  const salah = [];
  const lihat = new Set();
  let kembar = 0;
  for (let i = mulai; i < rows.length; i++) {
    const nama = String(rows[i][iNama] ?? '').replace(/\s+/g, ' ').trim();
    const email = String(rows[i][iEmail] ?? '').trim().toLowerCase();
    if (!EMAIL_RE.test(email)) { salah.push(i + 1); continue; }
    if (lihat.has(email)) { kembar++; continue; }
    lihat.add(email);
    data.push({ nama: nama.slice(0, 80), email });
  }
  return { data, salah, kembar };
}

export function unduhTemplate() {
  const workbook = XLSX.utils.book_new();
  const sheet = XLSX.utils.aoa_to_sheet([
    ['Nama', 'Email'],
    ['Aisyah Revina Putri', 'aisyah@contoh.com'],
    ['Hasan Fattah', 'hasan@contoh.com'],
  ]);
  XLSX.utils.book_append_sheet(workbook, sheet, 'Peserta');
  const isi = XLSX.write(workbook, { bookType: 'xlsx', type: 'array' });
  const url = URL.createObjectURL(new Blob([isi], {
    type: 'application/vnd.openxmlformats-officedocument.spreadsheetml.sheet',
  }));
  const a = Object.assign(document.createElement('a'), { href: url, download: 'template-peserta.xlsx' });
  document.body.appendChild(a);
  a.click();
  a.remove();
  setTimeout(() => URL.revokeObjectURL(url), 1000);
}
