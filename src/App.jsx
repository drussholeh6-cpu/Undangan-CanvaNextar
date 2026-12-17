import { useEffect, useRef, useState } from 'react';
import Header from './components/Header.jsx';
import ImportPanel from './components/ImportPanel.jsx';
import PengaturanPanel from './components/PengaturanPanel.jsx';
import DaftarPeserta from './components/DaftarPeserta.jsx';
import Langkah from './components/Langkah.jsx';
import Footer from './components/Footer.jsx';
import { JEDA_ANTAR_EMAIL, kirimSatu, linkCanvaValid, tunggu } from './lib/kirim.js';

const KUNCI = 'nextar.peserta.v1';

function muatTersimpan() {
  try {
    const arr = JSON.parse(localStorage.getItem(KUNCI) || '[]');
    // status "mengirim" tidak mungkin berlanjut setelah halaman dimuat ulang
    return arr.map((p) => (p.status === 'mengirim' ? { ...p, status: 'belum' } : p));
  } catch {
    return [];
  }
}

export default function App() {
  const [peserta, setPeserta] = useState(muatTersimpan);
  const [link, setLink] = useState('');
  const [kode, setKode] = useState(() => {
    try { return sessionStorage.getItem('nextar.kode') || ''; } catch { return ''; }
  });
  const [sibuk, setSibuk] = useState(false);
  const [progres, setProgres] = useState('');
  const [pesan, setPesan] = useState('');
  const berhenti = useRef(false);

  useEffect(() => {
    try { localStorage.setItem(KUNCI, JSON.stringify(peserta)); } catch { /* penyimpanan tidak tersedia */ }
  }, [peserta]);
  useEffect(() => {
    try { sessionStorage.setItem('nextar.kode', kode); } catch { /* abaikan */ }
  }, [kode]);

  const ubah = (email, patch) =>
    setPeserta((l) => l.map((p) => (p.email === email ? { ...p, ...patch } : p)));

  function editPeserta(p, patch) {
    setPeserta((l) => l.map((x) => (
      x.email === p.email
        ? { ...x, ...patch, status: 'belum', waktu: undefined, error: '' }
        : x
    )));
  }

  function onImport(data) {
    const ada = new Set(peserta.map((p) => p.email));
    const tambah = data.filter((d) => !ada.has(d.email)).map((d) => ({ ...d, status: 'belum' }));
    setPeserta([...peserta, ...tambah]);
    return tambah.length;
  }

  function siap() {
    if (!linkCanvaValid(link.trim())) { setPesan('Tempel dulu link Team Canva yang valid (canva.com).'); return false; }
    if (!kode.trim()) { setPesan('Isi kode admin terlebih dahulu.'); return false; }
    setPesan('');
    return true;
  }

  async function kirim(p) {
    ubah(p.email, { status: 'mengirim', error: '' });
    const r = await kirimSatu({ nama: p.nama, email: p.email, link: link.trim(), kode: kode.trim() });
    if (r.ok) ubah(p.email, { status: 'terkirim', waktu: Date.now(), error: '' });
    else ubah(p.email, { status: 'gagal', error: r.error });
    if (r.unauthorized) setPesan('Kode admin salah.');
    return r;
  }

  async function kirimSatuan(p) {
    if (!siap()) return;
    setSibuk(true);
    await kirim(p);
    setSibuk(false);
  }

  async function kirimSemua() {
    if (!siap()) return;
    const target = peserta.filter((p) => p.status !== 'terkirim');
    if (!target.length) return;
    if (!window.confirm(`Kirim undangan Canva ke ${target.length} penerima?`)) return;
    berhenti.current = false;
    setSibuk(true);
    let gagal = 0;
    for (let i = 0; i < target.length; i++) {
      if (berhenti.current) break;
      setProgres(`${i + 1}/${target.length}`);
      const r = await kirim(target[i]);
      if (!r.ok) gagal++;
      if (r.unauthorized) break;
      await tunggu(JEDA_ANTAR_EMAIL);
    }
    setSibuk(false);
    setProgres('');
    setPesan(berhenti.current ? 'Pengiriman dihentikan.' : gagal ? `Selesai. ${gagal} email gagal, klik Kirim Ulang pada barisnya.` : 'Selesai, semua email terkirim.');
  }

  function hapusSemua() {
    if (window.confirm('Hapus seluruh daftar peserta dan status pengirimannya?')) setPeserta([]);
  }

  return (
    <>
      <Header />
      <main>
        <ImportPanel onImport={onImport} />
        <PengaturanPanel link={link} setLink={setLink} kode={kode} setKode={setKode} />
        {pesan && <section className="glass status" role="status">{pesan}</section>}
        <DaftarPeserta
          peserta={peserta}
          sibuk={sibuk}
          progres={progres}
          onKirim={kirimSatuan}
          onSemua={kirimSemua}
          onBerhenti={() => { berhenti.current = true; }}
          onEdit={editPeserta}
          onHapus={(p) => setPeserta((l) => l.filter((x) => x.email !== p.email))}
          onHapusSemua={hapusSemua}
        />
        <Langkah />
      </main>
      <Footer />
    </>
  );
}
