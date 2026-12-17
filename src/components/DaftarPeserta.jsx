import { useState } from 'react';

const LABEL = { belum: 'Belum dikirim', mengirim: 'Mengirim...', terkirim: 'Terkirim', gagal: 'Gagal' };

export default function DaftarPeserta({ peserta, sibuk, progres, onKirim, onSemua, onBerhenti, onEdit, onHapus, onHapusSemua }) {
  const terkirim = peserta.filter((p) => p.status === 'terkirim').length;
  const sisa = peserta.length - terkirim;
  const [editEmail, setEditEmail] = useState('');
  const [draft, setDraft] = useState({ nama: '', email: '' });
  const [editError, setEditError] = useState('');
  const [cari, setCari] = useState('');

  const kata = cari.trim().toLowerCase();
  const pesertaTampil = kata
    ? peserta.filter((p) => {
        const teks = `${p.nama || ''} ${p.email || ''} ${LABEL[p.status] || ''}`.toLowerCase();
        return teks.includes(kata);
      })
    : peserta;

  function mulaiEdit(p) {
    setEditEmail(p.email);
    setDraft({ nama: p.nama || '', email: p.email });
    setEditError('');
  }

  function batalEdit() {
    setEditEmail('');
    setDraft({ nama: '', email: '' });
    setEditError('');
  }

  function simpanEdit(p) {
    const nama = draft.nama.trim().slice(0, 80);
    const email = draft.email.trim().toLowerCase();
    if (!/^[^\s@]{1,64}@[^\s@]{1,255}\.[^\s@]{2,}$/.test(email)) {
      setEditError('Alamat email tidak valid.');
      return;
    }
    if (peserta.some((x) => x.email !== p.email && x.email === email)) {
      setEditError('Email tersebut sudah ada dalam daftar.');
      return;
    }
    onEdit(p, { nama, email });
    batalEdit();
  }

  return (
    <section className="glass">
      <h2>Daftar Penerima</h2>
      <p className="d">
        {peserta.length
          ? `${peserta.length} peserta · ${terkirim} terkirim · ${sisa} belum`
          : 'Belum ada peserta. Import file Excel dulu.'}
      </p>

      {peserta.length > 0 && (
        <>
          <div className="cari-penerima">
            <input
              type="search"
              value={cari}
              onChange={(e) => setCari(e.target.value)}
              placeholder="Cari nama, email, atau status..."
              aria-label="Cari penerima"
            />
          </div>
          {kata && (
            <p className="hint cari-hasil">
              {pesertaTampil.length} dari {peserta.length} penerima ditemukan.
            </p>
          )}
          <div className="btns" style={{ marginTop: 0 }}>
            {sibuk ? (
              <button type="button" onClick={onBerhenti}>Berhenti ({progres})</button>
            ) : (
              <button type="button" disabled={!sisa} onClick={onSemua}>
                Kirim ke Semua{sisa ? ` (${sisa})` : ''}
              </button>
            )}
            <button type="button" className="alt" disabled={sibuk} onClick={onHapusSemua}>Hapus Semua</button>
          </div>
        </>
      )}

      <div className="daftar">
        {pesertaTampil.map((p) => {
          const kerja = p.status === 'mengirim';
          const sedangEdit = editEmail === p.email;
          return (
            <div className="item" key={p.email}>
              {sedangEdit ? (
                <div className="edit-peserta">
                  <div className="edit-inputs">
                    <label>
                      <span>Nama</span>
                      <input value={draft.nama} maxLength={80} onChange={(e) => setDraft({ ...draft, nama: e.target.value })} />
                    </label>
                    <label>
                      <span>Email</span>
                      <input type="email" value={draft.email} maxLength={254} onChange={(e) => setDraft({ ...draft, email: e.target.value })} />
                    </label>
                  </div>
                  <div className="edit-aksi">
                    <button type="button" onClick={() => simpanEdit(p)}>Simpan</button>
                    <button type="button" className="alt" onClick={batalEdit}>Batal</button>
                  </div>
                  {editError && <p className="hint kirim-error edit-error">{editError}</p>}
                </div>
              ) : (
                <>
                  <div className="who">
                    <div className="orang">
                      <strong>{p.nama || '(tanpa nama)'}</strong>
                      <span className="em">{p.email}</span>
                      {p.status === 'gagal' && p.error && <span className="em kirim-error">{p.error}</span>}
                    </div>
                    <span className={`badge ${p.status}`}>{LABEL[p.status]}</span>
                  </div>
                  <div className="aksi">
                    <button disabled={sibuk || kerja || p.status === 'terkirim'} onClick={() => onKirim(p)}>
                      Kirim Email
                    </button>
                    <button
                      className="alt"
                      disabled={sibuk || kerja || (p.status !== 'terkirim' && p.status !== 'gagal')}
                      onClick={() => onKirim(p)}
                    >
                      Kirim Ulang
                    </button>
                    <button className="alt" disabled={sibuk || kerja} onClick={() => mulaiEdit(p)}>Edit</button>
                    <button className="alt hapus" disabled={sibuk || kerja} onClick={() => onHapus(p)} aria-label={`Hapus ${p.nama || p.email}`}>×</button>
                  </div>
                </>
              )}
            </div>
          );
        })}
        {peserta.length > 0 && pesertaTampil.length === 0 && (
          <p className="empty">Penerima tidak ditemukan.</p>
        )}
      </div>
    </section>
  );
}
