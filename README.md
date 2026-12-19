# LAGA ROWZY

## Isi proyek
- `index.html` — website publik
- `admin.html` — dashboard admin
- `style.css` — seluruh styling responsif
- `script.js` — pencarian, kalkulator, dan render data publik
- `admin.js` — login dan pengelolaan data admin
- `supabase.js` — konfigurasi koneksi Supabase
- `schema.sql` — tabel dan RLS

## Menjalankan
Buka folder melalui local server (misalnya VS Code Live Server), atau deploy seluruh file ke hosting statis.

## Mengaktifkan database
1. Buat project di Supabase.
2. Buka SQL Editor, jalankan isi `schema.sql`.
3. Buka `supabase.js`, isi `SUPABASE_URL` dan `SUPABASE_ANON_KEY` dari Project Settings > API.
4. Buat user admin melalui Supabase Authentication. Jangan menaruh password di source code.
5. Buat Storage bucket bernama `history`. Atur policy upload/delete untuk authenticated admin dan read untuk public.
6. Deploy ulang website.

Catatan keamanan: contoh policy SQL memberi akses tulis kepada semua user yang berhasil login. Untuk produksi, batasi akses berdasarkan role/daftar UUID admin melalui tabel role atau policy khusus. Jangan pernah menaruh service_role key di frontend.

Dashboard ini menyediakan tambah dan hapus data dasar. Edit data dan upload file langsung dari dashboard belum diimplementasikan; foto history dapat ditampilkan dari URL publik Storage yang dimasukkan pada field foto.
