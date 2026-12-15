import { useState } from 'react';

export default function KirimEmail() {
  const [nama, setNama] = useState('');
  const [email, setEmail] = useState('');
  const [jebak, setJebak] = useState(''); // honeypot, harus tetap kosong
  const [state, setState] = useState({ status: 'idle', pesan: '' });

  async function kirim(e) {
    e.preventDefault();
    setState({ status: 'loading', pesan: 'Mengirim email...' });
    try {
      const res = await fetch('/api/kirim-email', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ nama, email, website: jebak }),
      });
      const json = await res.json().catch(() => ({}));
      if (!res.ok || !json.ok) throw new Error(json.error || `Gagal mengirim (HTTP ${res.status}).`);
      setState({ status: 'ok', pesan: `Link Team Canva sudah dikirim ke ${email}. Cek Inbox atau folder Spam.` });
    } catch (err) {
      setState({
        status: 'error',
        pesan: err instanceof TypeError ? 'Gagal terhubung. Periksa koneksi lalu coba lagi.' : err.message,
      });
    }
  }

  return (
    <section className="glass">
      <h2>Gabung Team Canva</h2>
      <p className="d">Masukkan email aktifmu. Kami kirimkan link undangan untuk bergabung ke Team Canva NEXTAR VII.</p>
      <form className="kirim" onSubmit={kirim}>
        <input
          type="text"
          value={nama}
          onChange={(e) => setNama(e.target.value)}
          placeholder="Nama (opsional)"
          aria-label="Nama"
          autoComplete="name"
          maxLength={80}
        />
        <input
          type="email"
          value={email}
          onChange={(e) => setEmail(e.target.value)}
          placeholder="email@contoh.com"
          aria-label="Alamat email"
          autoComplete="email"
          required
        />
        <input
          className="jebak"
          type="text"
          name="website"
          value={jebak}
          onChange={(e) => setJebak(e.target.value)}
          tabIndex={-1}
          autoComplete="off"
          aria-hidden="true"
        />
        <button type="submit" disabled={state.status === 'loading'}>
          {state.status === 'loading' ? 'Mengirim...' : 'Kirim ke Email'}
        </button>
      </form>
      {state.pesan && (
        <p className={`hint kirim-${state.status}`} role="status" aria-live="polite">{state.pesan}</p>
      )}
    </section>
  );
}
