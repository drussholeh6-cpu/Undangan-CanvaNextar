import { linkCanvaValid } from '../lib/kirim.js';

export default function PengaturanPanel({ link, setLink, kode, setKode }) {
  const salah = link.trim() && !linkCanvaValid(link.trim());
  return (
    <section className="glass">
      <h2>Pengaturan Kirim</h2>
      <p className="d">Satu tautan undangan Team Canva dipakai untuk semua penerima.</p>
      <div className="form-kolom">
        <label>
          <span>Link Team Canva</span>
          <input
            type="url"
            value={link}
            onChange={(e) => setLink(e.target.value)}
            placeholder="https://www.canva.com/brand/join?token=..."
            autoComplete="off"
            spellCheck={false}
          />
        </label>
        {salah && <p className="hint kirim-error">Link harus diawali https:// dan berasal dari canva.com atau canva.link.</p>}
        <label>
          <span>Kode admin</span>
          <input
            type="password"
            value={kode}
            onChange={(e) => setKode(e.target.value)}
            placeholder="Kode dari pengaturan server"
            autoComplete="off"
          />
        </label>
      </div>
    </section>
  );
}
