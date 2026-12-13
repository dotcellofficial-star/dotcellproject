<p align="center"><img src="static/logo.webp" width="180" alt="DOTCELL"></p>

# dotcell · TikTok Downloader

Unduh video TikTok **tanpa watermark** — langsung dari browser, tanpa server, tanpa instal.
Bisa di-hosting gratis di **GitHub Pages** atau **InfinityFree**.

<img src="docs/screenshot-laptop.png" width="560" alt="Tampilan laptop"> <img src="docs/screenshot-hp.png" width="200" alt="Tampilan HP">

## Fitur
- Tempel **1 link → 1 video**, tempel **banyak link → semua muncul berjejer**
  (dipisah enter / spasi / koma, boleh campur teks lain; link dobel dibuang otomatis).
- Tiap video punya pilihan sendiri: **Super HD** (kualitas asli) · **Biasa** · **MP3** · **Cover**,
  dan postingan foto: **Semua foto** sekaligus.
- **Unduh semua** di atas daftar video, dengan satu pilihan kualitas untuk semua.
- Bisa dipasang sebagai aplikasi di HP (Chrome → ⋮ → *Instal aplikasi*), lalu muncul di menu
  **Bagikan** TikTok.

## Hosting

### GitHub Pages
1. Buat repo **Public**, upload semua file di folder ini (pastikan `index.html` ada di folder paling atas).
2. **Settings → Pages** → Source: *Deploy from a branch* → Branch `main`, folder `/ (root)` → **Save**.
3. Situs aktif di `https://USERNAME.github.io/NAMA-REPO/` setelah 1–2 menit.

### InfinityFree
1. Buat akun & website di InfinityFree, buka **File Manager** (atau FTP).
2. Masuk ke folder **`htdocs`**, hapus file bawaan (`index2.html` dll.).
3. Upload semua file: `index.html`, `manifest.json`, `sw.js`, folder `static/`.
4. Aktifkan **SSL gratis** di panel InfinityFree supaya bisa dipasang sebagai aplikasi di HP.

## Tampilan
Menyesuaikan otomatis: **HP** (1 kolom, tombol besar, tanpa zoom otomatis di iPhone),
**tablet**, dan **laptop/PC** (daftar video 2 kolom).

## Cara kerja
Halaman ini memanggil API publik gratis [tikwm.com](https://www.tikwm.com) langsung dari browser
untuk mengambil link video tanpa watermark. Tidak ada server sendiri, jadi cukup hosting statis.

## Catatan
- Layanan gratis tikwm membatasi ±1 permintaan/detik, jadi banyak link diproses bergantian (±1 detik per link).
- Kalau tombol Unduh tidak langsung menyimpan file (server video menolak), tekan **Buka ↗**,
  lalu ⋮ → **Download** (atau tekan lama videonya → *Download video*).
- Saat mengunduh banyak file, Chrome bisa bertanya "izinkan mengunduh banyak file?" → **Izinkan**.
- Kalau tikwm sedang gangguan, situs ini ikut tidak bisa membaca video sampai tikwm normal lagi.
- Gunakan untuk konten sendiri atau dengan izin pembuatnya.

## Isi folder
| File | Fungsi |
|---|---|
| `index.html` | Seluruh aplikasi (tampilan + logika) |
| `manifest.json`, `sw.js` | Supaya bisa dipasang sebagai aplikasi di HP |
| `static/` | Logo DOTCELL, ikon aplikasi (HP & browser), gambar pratinjau saat link dibagikan |
| `.nojekyll` | Untuk GitHub Pages |
