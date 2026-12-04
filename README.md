# Portofolio Reifan Ardissa

Portofolio pribadi statis untuk Reifan Ardissa Rachmanto. Situs mempertahankan palet gelap
dengan aksen hijau limau dan layout layar penuh.

## Menjalankan secara lokal

Jalankan VS Code Live Server dari folder proyek, lalu buka:

- Situs: `http://127.0.0.1:5500/`
- Admin: `http://127.0.0.1:5500/admin.html`

Port Live Server dapat berbeda jika `5500` sedang digunakan. Gunakan alamat yang ditampilkan
oleh VS Code.

## Login demo admin

Login demo sudah disiapkan untuk pengembangan lokal. Kredensial berada di
`assets/js/admin-demo-config.js`, file tersebut diabaikan Git dan tidak ikut commit.

Mode ini **bukan autentikasi sungguhan**: browser dapat membaca konfigurasi, sehingga jangan
gunakan untuk melindungi situs publik dan jangan deploy file kredensial. Admin menyimpan perubahan
ke `localStorage`; konten hanya berubah di browser ini dan tidak otomatis terlihat oleh pengunjung
lain. Jika file konfigurasi tidak ada (misalnya setelah clone baru), login demo tidak aktif.

Untuk login aman dan konten bersama bagi semua pengunjung, integrasikan autentikasi serta
penyimpanan backend setelah proyek siap dipublikasikan.

## Mengelola konten

Setelah login di halaman admin, Anda dapat mengubah profil, gambar, pengalaman, proyek, dan email.
Gambar dikompres di browser sebelum disimpan. Gunakan Ekspor/Impor Cadangan untuk menyimpan atau
memindahkan data secara manual.

## Struktur proyek

- `index.html` — halaman portofolio publik.
- `admin.html` — login demo dan editor admin.
- `assets/css/` — stylesheet portofolio dan admin.
- `assets/js/` — konten bawaan, konfigurasi demo lokal, dan logika halaman.
