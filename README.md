# LAGA ROWZY — Multi-page website

## Halaman
- `index.html` — Home
- `tier.html` — Tier Player + pencarian/filter database Supabase
- `event.html` — Event
- `fee.html` — Kalkulator fee 10%
- `updates.html` — Pengumuman dari Supabase
- `rules.html` — Rules komunitas
- `contact.html` — Kontak admin dan channel
- `admin.html` — Dashboard admin

Semua halaman memakai navbar dan identitas visual yang sama. Tiap menu membuka file HTML sendiri, bukan scroll ke section di satu halaman.

## Deploy
Upload seluruh isi folder `laga-rowzy-multipage` ke repository GitHub, lalu import repository ke Vercel. Pastikan `assets/`, `style.css`, `script.js`, `supabase.js`, `admin.js`, dan `schema.sql` ikut ter-upload.

## Supabase
Konfigurasi Supabase lama tetap ada di `supabase.js`. Jika database sebelumnya sudah aktif, tidak perlu membuat project baru. Pastikan tier D diizinkan oleh constraint database bila tabel players memakai CHECK constraint.
