import { useRef, useState } from 'react';
import { bacaPeserta, unduhTemplate } from '../lib/excel.js';

export default function ImportPanel({ onImport }) {
  const input = useRef(null);
  const [pesan, setPesan] = useState('');

  async function pilih(e) {
    const file = e.target.files?.[0];
    e.target.value = '';
    if (!file) return;
    if (!/\.(xlsx|xls)$/i.test(file.name)) {
      return setPesan('Gunakan file Excel .xlsx atau .xls.');
    }
    let hasil;
    try {
      hasil = bacaPeserta(await file.arrayBuffer());
    } catch {
      return setPesan('File Excel tidak dapat dibaca. Pastikan file valid dan tidak rusak.');
    }
    const { data, salah, kembar } = hasil;
    if (!data.length) {
      return setPesan('Tidak ada baris valid. Pastikan kolom Nama dan Email terisi sesuai template.');
    }
    const baru = onImport(data);
    const info = [`${baru} peserta baru ditambahkan`];
    if (data.length - baru) info.push(`${data.length - baru} email sudah ada (dilewati)`);
    if (kembar) info.push(`${kembar} email kembar di file`);
    if (salah.length) info.push(`${salah.length} baris email tidak valid (baris ${salah.slice(0, 8).join(', ')}${salah.length > 8 ? ', ...' : ''})`);
    setPesan(info.join(' · ') + '.');
  }

  return (
    <section className="glass">
      <h2>Import Daftar Peserta</h2>
      <p className="d">Isi template dengan dua kolom: <b>Nama</b> dan <b>Email</b>, lalu import. Email yang sudah ada tidak digandakan.</p>
      <div className="btns" style={{ marginTop: 0 }}>
        <button type="button" className="alt" onClick={unduhTemplate}>Unduh Template (.xlsx)</button>
        <button type="button" onClick={() => input.current?.click()}>Import File Excel</button>
        <input ref={input} type="file" accept=".xlsx,.xls,application/vnd.ms-excel,application/vnd.openxmlformats-officedocument.spreadsheetml.sheet" hidden onChange={pilih} />
      </div>
      {pesan && <p className="hint" role="status" aria-live="polite">{pesan}</p>}
    </section>
  );
}
