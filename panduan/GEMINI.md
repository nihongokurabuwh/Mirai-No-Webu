# Mirai No Webu - Konteks & Panduan Proyek

## 1. Konteks Proyek
Website portal belajar dan budaya Jepang **"Mirai No Webu" (Nihongo Kurabu)** berbasis HTML, CSS, dan JavaScript statis.

## 2. Aturan Struktur HTML & CSS
- Pertahankan tema gelap (*dark theme*), layout *bento-grid* / kartu identitas, serta estetika editorial yang bersih tanpa menambahkan dekorasi emoji atau badge berlebihan.
- Jangan mengubah atau merusak struktur teks bahasa Jepang (Kanji, Kana, maupun Romaji) saat merapikan kode.
- Pastikan setiap perubahan CSS tetap responsif (desktop & mobile) serta menjaga konsistensi variabel CSS yang sudah ada.

## 3. Alur Kerja Git
- Sebelum mengubah banyak file, selalu periksa status branch aktif (`git status`).
- Jangan pernah menjalankan `git push --force` atau menghapus riwayat commit tanpa izin eksplisit.
- Saat diminta membuat pesan commit, gunakan format Conventional Commits yang ringkas (contoh: `feat:`, `fix:`, `style:`, `refactor:`).

## 4. Verifikasi Visual
- Jika diminta mengecek tampilan halaman, gunakan MCP Playwright untuk membuka `index.html` atau server lokal dan periksa error console.
