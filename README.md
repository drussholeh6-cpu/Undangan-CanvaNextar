# Panel Undangan Team Canva - NEXTAR VII (React + Vite + Resend)

Halaman admin untuk mengirim satu link undangan Team Canva ke banyak peserta lewat email.
Butuh Node.js 22.13 atau lebih baru.

## Cara pakai
1. **Import**: klik *Unduh Template*, isi kolom `Nama` dan `Email`, lalu *Import File Excel*.
2. **Pengaturan**: tempel satu link Team Canva (hanya `canva.com` / `canva.link`) dan isi kode admin.
3. **Kirim**:
   - **Kirim Email**: kirim ke satu peserta. Setelah berhasil, statusnya menjadi *Terkirim*.
   - **Kirim Ulang**: kirim lagi ke peserta yang sudah terkirim atau gagal.
   - **Kirim ke Semua**: kirim ke semua yang belum terkirim (yang gagal ikut dicoba lagi). Bisa dihentikan di tengah jalan.

Daftar dan statusnya tersimpan di browser (localStorage) sehingga aman bila halaman dimuat ulang.
Hapus dengan tombol × per baris atau *Hapus Semua*. Kode admin hanya disimpan selama tab terbuka.

## Siapkan Resend + Vercel
1. https://resend.com > **Domains > Add Domain**, isi DNS (SPF/DKIM) sampai *Verified*.
2. **API Keys > Create** (Sending access).
3. Upload proyek ke GitHub, lalu import di https://vercel.com.
4. Vercel > Settings > Environment Variables: isi `RESEND_API_KEY`, `EMAIL_FROM`, `ADMIN_PASSWORD`, `SITE_URL` (lihat `.env.example`), lalu **Redeploy**.

Uji lokal: `npm install`, lalu `npx vercel dev` (`npm run dev` saja tidak menjalankan `/api`).
Lihat tampilan email: `npm run email:preview`, buka `emails/index.html`.

## Catatan
- Tanpa domain terverifikasi, Resend hanya mengizinkan `onboarding@resend.dev` mengirim ke email pemilik akun Resend.
- Resend membatasi 2 permintaan per detik. Pengiriman massal memberi jeda otomatis, jadi 100 peserta memakan sekitar 1 menit.
- Paket gratis Resend memiliki batas kirim harian. Cek kuota sebelum mengirim ke banyak peserta.
- Siapa pun yang tahu link Canva bisa bergabung, atur masa berlaku/persetujuan anggota di Canva.
