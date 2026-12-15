const LABEL = { belum: 'Belum dikirim', mengirim: 'Mengirim...', terkirim: 'Terkirim', gagal: 'Gagal' };

export default function DaftarPeserta({ peserta, sibuk, progres, onKirim, onSemua, onBerhenti, onHapus, onHapusSemua }) {
  const terkirim = peserta.filter((p) => p.status === 'terkirim').length;
  const sisa = peserta.length - terkirim;

  return (
    <section className="glass">
      <h2>Daftar Penerima</h2>
      <p className="d">
        {peserta.length
          ? `${peserta.length} peserta · ${terkirim} terkirim · ${sisa} belum`
          : 'Belum ada peserta. Import file Excel dulu.'}
      </p>

      {peserta.length > 0 && (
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
      )}

      <div className="daftar">
        {peserta.map((p) => {
          const kerja = p.status === 'mengirim';
          return (
            <div className="item" key={p.email}>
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
                <button className="alt hapus" disabled={sibuk || kerja} onClick={() => onHapus(p)} aria-label={`Hapus ${p.nama || p.email}`}>×</button>
              </div>
            </div>
          );
        })}
      </div>
    </section>
  );
}
