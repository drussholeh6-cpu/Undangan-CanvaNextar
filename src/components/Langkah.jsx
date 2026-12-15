const LANGKAH = [
  ['Import Daftar Peserta', 'Unduh template Excel, isi nama dan email peserta, lalu import ke halaman ini.'],
  ['Tempel Link Canva', 'Masukkan kode admin dan satu tautan undangan Team Canva untuk semua penerima.'],
  ['Kirim Undangan', 'Kirim satu per satu, kirim ulang bila perlu, atau kirim ke semua yang belum terkirim.'],
];

export default function Langkah() {
  return (
    <ol className="langkah">
      {LANGKAH.map(([judul, isi], i) => (
        <li key={judul}>
          <b>{i + 1}</b>
          <h3>{judul}</h3>
          <p>{isi}</p>
        </li>
      ))}
    </ol>
  );
}
