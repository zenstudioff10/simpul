# Simpul

Website kecil untuk sales mencatat orang-orang yang mereka kenal.

Saya membuat ini karena kontak di HP cuma berisi nama dan nomor. Kalau ada klien yang tanya "kamu kenal orang yang suka jalan-jalan nggak?", susah mengingatnya. Di Simpul, setiap orang bisa diberi tag seperti liburan, properti, atau golf, ditambah catatan tentang mereka, lalu dicari lagi saat dibutuhkan.

Live: https://zenstudioff10.github.io/simpul/

## Fitur

- Tambah kontak dengan nama, pekerjaan, kota, nomor HP, dan foto
- Beri satu atau beberapa tag untuk setiap kontak
- Atur status: prospek, tertarik, atau klien
- Simpan siapa yang mengenalkan kamu ke orang itu
- Tulis jurnal untuk setiap kontak, lengkap dengan tanggal
- Tampilkan orang yang sudah lebih dari 30 hari tidak disapa
- Cari berdasarkan nama, tag, atau catatan
- Ekspor dan impor data dalam bentuk file JSON

## Cara kerja

Hanya pakai HTML, CSS, dan JavaScript. Tanpa framework, tidak perlu install apa pun. Data disimpan di browser dengan localStorage, jadi tidak perlu login dan tidak ada data yang dikirim ke server. Karena itu, data di satu browser tidak akan muncul di browser lain. Pakai tombol Ekspor untuk membuat cadangan.

## File

```
index.html      halaman depan
script.js       script halaman depan
app.html        aplikasi
app.js          script aplikasi
style.css       style untuk kedua halaman
simpulLogo.png  logo
```

## Menjalankan

Cukup buka `index.html` di browser. Atau jalankan server lokal di folder ini:

```bash
python3 -m http.server 5520
```

lalu buka http://localhost:5520

## Kredit

Foto dari Unsplash. Foto bumi dari NASA (Apollo 17).
