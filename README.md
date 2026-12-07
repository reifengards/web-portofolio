# Portofolio Reifan Ardissa

Portofolio pribadi statis untuk Reifan Ardissa Rachmanto. Situs mempertahankan palet gelap
dengan aksen hijau limau dan layout layar penuh.

## Menjalankan secara lokal

Jalankan VS Code Live Server dari folder proyek, lalu buka:

- Situs: `http://127.0.0.1:5500/`
- Admin: `http://127.0.0.1:5500/admin.html`

Port Live Server dapat berbeda jika `5500` sedang digunakan. Gunakan alamat yang ditampilkan
oleh VS Code.

## Supabase

Situs menggunakan Supabase Auth untuk login admin, tabel `portfolio_content` untuk konten, dan
bucket `portfolio-images` untuk gambar.

1. Jalankan `supabase/schema.sql` di SQL Editor Supabase.
2. Buat akun di **Authentication → Users**, lalu daftarkan UUID akun tersebut di
   `public.portfolio_admins`.
3. Jalankan `supabase/storage.sql` di SQL Editor untuk membuat bucket gambar dan kebijakannya.
4. Isi `url` dan `publishableKey` pada `assets/js/supabase-config.js`.

Publishable key memang digunakan di browser. Jangan pernah memasukkan Secret key/service-role key
atau password database ke file frontend. Akses tulis dibatasi oleh Row Level Security dan daftar
admin di database.

## Mengelola konten

Setelah login di halaman admin, Anda dapat mengubah profil, gambar, pengalaman, layanan, proyek,
kontak, dan tautan sosial. Gambar dikompres di browser lalu disimpan di Supabase Storage. Gunakan
Ekspor/Impor Cadangan untuk menyimpan atau memindahkan data secara manual.

## Struktur proyek

- `index.html` — halaman portofolio publik.
- `admin.html` — login Supabase dan editor admin.
- `assets/css/` — stylesheet portofolio dan admin.
- `assets/js/` — konten bawaan, konfigurasi Supabase, dan logika halaman.
- `supabase/` — SQL untuk tabel, kebijakan akses, dan penyimpanan gambar.
