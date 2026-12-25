# Jelajah Kampung Pancasila

Coba dulu: ekstrak ZIP, buka `index.html`. Game jalan tanpa backend.
Ganti logo: timpa `assets/logo.svg`.

## 1. GitHub Pages
Buat repository **Public** kosong. Di folder hasil ekstrak (yang ada `index.html`):

    git init
    git add .
    git commit -m "Upload pertama"
    git branch -M main
    git remote add origin https://github.com/USERNAME/NAMA-REPO.git
    git push -u origin main

Password memakai Personal Access Token (scope `repo`).
Lalu Settings → Pages → Deploy from a branch → `main` / `(root)`.

## 2. Google Sheets + Apps Script
1. Buat Google Sheets → Ekstensi → Apps Script, tempel `Code.gs`.
2. Ganti `URL_DATA` dengan alamat situs Anda + `/js/data.js`.
3. Jalankan `setupDatabase`, izinkan akses.
4. Deploy → Aplikasi web → Jalankan sebagai **Saya**, akses **Siapa saja**. Salin URL `/exec`.

## 3. Sambungkan
Isi `GAS_URL` di `js/config.js`, lalu `git add .`, `git commit -m "isi URL"`, `git push`.

Edit misi di sheet `Misi` (kolom `Aktif` = FALSE untuk menyembunyikan).

## Memperbarui dari versi sebelumnya
1. Salin isi ZIP ke folder repo, lalu `git add .`, `git commit -m "misi kelas 1-2"`, `git push`.
2. Jika backend sudah dipasang: ganti `Code.gs` (isi lagi `URL_DATA`), hapus sheet `Misi`, jalankan `setupDatabase`, lalu Deploy → Kelola deployment → Edit → Versi baru.
3. Jika `GAS_URL` sudah diisi, pertahankan `js/config.js` lama.
