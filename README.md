# Simpul

Simpul itu website buat sales nyatet kenalan mereka.

Awalnya karena kontak di HP isinya cuma nama sama nomor. Pas ada klien nanya "ada kenalan yang suka jalan-jalan nggak?", yang keinget paling dua tiga orang. Jadi di sini tiap orang bisa dikasih tag (misalnya liburan, properti, golf) dan catatan, terus nanti tinggal dicari.

Bisa dicoba di https://zenstudioff10.github.io/simpul/

## Isinya apa aja

- Data kontak: nama, pekerjaan, kota, nomor HP, foto
- Tag, satu orang boleh punya banyak
- Status prospek / tertarik / klien
- Dikenalin sama siapa
- Jurnal per orang, ada tanggalnya
- Daftar orang yang udah lebih dari 30 hari belum disapa
- Saran siapa yang enaknya disapa hari ini
- Peta rantai kenalan: siapa ngenalin siapa, digambar kayak pohon. Arahin kursor ke satu orang, jalurnya bakal nyala
- Tombol langsung chat WhatsApp atau telepon
- Tombol "Sudah disapa hari ini" biar nggak usah ngetik jurnal
- Pencarian nama, tag sama catatan
- Ekspor dan impor data (JSON)

Pindah halamannya pakai roda di bawah. Bisa diklik, di-scroll, di-swipe, atau pakai tombol panah kiri kanan.

## Catatan

Dibuat pakai HTML, CSS sama JavaScript biasa. Datanya disimpen di localStorage browser, jadi nggak ada login dan nggak ke server mana-mana.

Kekurangannya, data cuma ada di browser yang dipakai. Kalau ganti laptop atau hapus data browser, datanya hilang. Makanya rajin-rajin Ekspor buat backup.

## Cara jalanin

Buka `index.html` langsung di browser juga bisa. Kalau mau pakai server lokal:

```bash
python3 -m http.server 5520
```

terus buka http://localhost:5520

## Struktur file

```
index.html      halaman depan
script.js       script halaman depan
app.html        aplikasinya
app.js          script aplikasi
style.css       style dua halaman
simpulLogo.png  logo
appList.jpg     screenshot aplikasi buat halaman depan
appDetail.jpg   screenshot panel detail
appMobile.jpg   screenshot versi HP
```

Foto orang sama foto gunung dari Unsplash, foto bumi dari NASA (Apollo 17).
