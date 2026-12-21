# Tourisment Promotion Template

[English](README.md) · **Bahasa Indonesia**

Buat video promosi wisata dengan 43 adegan dalam 30 detik. Contoh Sumatera Utara menghubungkan lengkung atap, tepi piring, gong, matahari, dan bulan. Potongan terasa menyambung karena bentuk lengkungnya menempati posisi yang serupa di layar.

![Matahari terbenam, lalu bulan terbit di atas danau](references/dusk.gif)

Pilih [tutorial Muse dan Grok Bot](#tutorial-muse-dan-grok-bot) untuk membuat gambar atau klip lewat peramban. Untuk mencoba contoh lengkap, ikuti langkah instalasi di bawah. Setelah dependensi terpasang, contoh bisa dirender secara luring tanpa kunci API.

## Pasang di Codex

Siapkan Node.js 22 atau lebih baru, Chrome atau Chromium, FFmpeg, serta FFprobe. Jalankan perintah berikut di terminal. Jika menggunakan Windows, buka PowerShell.

```sh
git clone https://github.com/ahmadaryanto/tourisment-promotion-template.git ~/.codex/skills/tourisment-promotion-template
cd ~/.codex/skills/tourisment-promotion-template
npm ci --ignore-scripts
```

Jika sudah terpasang, langsung masuk ke folder skill dengan perintah `cd` di atas. Buka ulang Codex agar skill terbaca, lalu coba permintaan berikut.

> Gunakan $tourisment-promotion-template untuk membuat video wisata Sumatera Barat berdurasi 30 detik. Sambungkan lengkung atap rumah gadang dengan tepi mangkuk. Animasikan uap makanan. Tutup dengan matahari terbenam, lalu bulan terbit. Pertahankan musik saya.

## Coba video Sumatera Utara

Jalankan dari folder utama repositori. Urutannya adalah memeriksa daftar adegan, membuat lembar pratinjau, merender cuplikan senja hingga bulan terbit, lalu menghasilkan film 4K lengkap. Gunakan nama keluaran baru setiap kali merender ulang.

```sh
node scripts/render.cjs check
node scripts/render.cjs sheet assets/sumatra out/board.jpg
node scripts/render.cjs video assets/sumatra out/preview.mp4 781 855
node scripts/render.cjs video assets/sumatra out/film.mp4
```

## Tutorial Muse dan Grok Bot

Mulai dari satu adegan Mie Gomak. Simpan gambar yang paling cocok sebelum membuat animasi. Anda bisa mengikuti bagian ini tanpa Codex.

### Meta Muse

1. Buka [Muse](https://muse.ai/). Kirim perintah **Foto Mie Gomak** di bawah. Jika sudah punya foto sendiri, lampirkan fotonya dan minta Muse mempertahankan komposisinya.
2. Simpan gambar pilihan Anda. Lampirkan kembali gambar tersebut sebagai bingkai awal dan kirim perintah **Animasi uap**. Pilih fitur pembuatan video dari gambar jika tersedia. Lihat [panduan gambar dan video dari Meta](https://dev.meta.ai/resources/blog/build-with-muse-image-2-and-muse-video-2).
3. Periksa apakah piring tetap diam saat uap naik. Unduh klip jika hasilnya sesuai. Bila akun Anda belum mendukung video, gunakan cara PNG di bawah.

### Grok Bot dan Grok Imagine

1. Buka [Grok](https://grok.com/). Di Grok Bot, minta satu gambar mendatar dengan perintah **Foto Mie Gomak**. Jika bot hanya membalas dengan teks, salin perintah yang sama ke [Grok Imagine](https://grok.com/imagine).
2. Simpan gambar pilihan Anda. Di Imagine, lampirkan gambar itu sebagai bingkai awal, lalu minta video dengan perintah **Animasi uap**. Unduh hasilnya. Baca [penjelasan xAI tentang video dari gambar](https://x.ai/news/grok-imagine-api).
3. Jika muncul garpu, kamera bergerak, atau bentuk mi berubah, ulangi dari gambar awal yang disimpan. Ketersediaan fitur dan batas penggunaan bergantung pada [akun dan paket](https://x.ai/pricing).

### Contoh perintah siap pakai

**Foto Mie Gomak**

> Buat satu foto sinematik mendatar 16:9. Sajikan Mie Gomak di piring bunga dangkal di sebuah warkop Sumatera Utara. Mi tebal berwarna jingga dengan taburan bawang goreng, cahaya hangat dari samping, dan daun jendela hijau kebiruan. Letakkan lengkung piring di tengah bagian bawah. Sisakan sepertiga bagian atas gelap dan kosong untuk judul. Tanpa orang, garpu, uap, tulisan, atau logo.

**Animasi uap**

> Gunakan gambar terlampir sebagai bingkai pertama. Kamera diam. Dua sulur uap tipis naik dari mi panas, melengkung perlahan ke kiri, lalu menghilang. Pertahankan posisi piring, mi, bayangan, dan latar. Tanpa alat makan, tulisan, pergantian adegan, atau musik.

**Senja dan bulan terbit**

Buat dua klip terpisah. Untuk klip pertama, lampirkan [gambar senja](assets/sumatra/img/39.png). Untuk klip kedua, gunakan [gambar danau](assets/sumatra/img/37.png). Minta versi gambar danau tanpa bulan dan pantulannya lebih dahulu agar tidak muncul dua bulan.

> Senja. Kamera diam. Matahari jingga turun perlahan hingga seluruhnya tenggelam di balik cakrawala laut. Pantulannya memudar. Akhiri dengan langit ungu dan semburat jingga tipis di cakrawala. Tanpa tulisan.

> Bulan terbit. Satu bulan purnama kecil muncul dari balik punggung bukit di tengah, lalu naik ke langit biru nila. Pantulan bulan perlahan terlihat di danau. Pulau tetap diam. Sisakan ruang kosong di seperempat bagian atas. Tanpa bulan kedua, tulisan, atau gerakan kamera.

### Masukkan hasil ke video

**Jika hasilnya PNG**, jalankan perintah berikut setelah instalasi. Perintah ini menyalin proyek dan membuat cuplikan Mie Gomak untuk pembanding. Ekspor gambar baru dalam format PNG mendatar 16:9. Ganti hanya berkas salinan di `projects/medan/img/gomakact.png`. Ulangi perintah terakhir dengan nama baru, misalnya `out/mi-baru.mp4`. Uap dan judul akan ditambahkan otomatis. Hapus dua angka terakhir dari perintah jika ingin merender seluruh film.

```sh
node -e "require('fs').cpSync('assets/sumatra','projects/medan',{recursive:true,force:false,errorOnExist:true})"
node scripts/render.cjs check projects/medan
node scripts/render.cjs video projects/medan out/noodles.mp4 601 642
```

**Jika hasilnya MP4**, buka film yang sudah dirender di editor video dengan pengaturan 30 fps. Renderer bawaan hanya membaca gambar PNG. Kunci audio film, matikan suara klip baru, lalu letakkan klip di jalur video di atas film sesuai tabel. Tambahkan kembali judul dua baris di atas klip. Sesuaikan kecepatan hingga gerakan selesai tepat sebelum adegan berikutnya. Sejajarkan lengkungan antarklip dan hindari efek uap atau bulan ganda.

| Adegan | Bingkai awal | Bingkai terakhir yang tampil | Durasi |
|---|---:|---:|---:|
| MIE GOMAK | 601 | 641 | 41 bingkai |
| SENJA | 781 | 821 | 41 bingkai |
| INILAH | 822 | 854 | 33 bingkai |

Penomoran dimulai dari nol. Jika durasi berubah, gunakan nilai `a` hingga `b - 1` di `shots.json`. Putar video dengan suara, lalu periksa setiap pergantian adegan bingkai demi bingkai. Contoh lengkap berdurasi 900 bingkai.

## Penyesuaian dan sumber

Lihat [pengaturan proyek dan suara](references/rendering.md), [katalog gerakan](references/motion.md), dan [alur kerja Codex](SKILL.md) dalam bahasa Inggris. Saat mengganti gambar, sesuaikan posisi efek seperti titik jatuh kopi, garis air, dan lampu kendaraan. Adegan humor Medan bersifat opsional. Versi publik memakai mesin render mandiri dengan tipografi dan komposisi tersendiri. Gambar AI merupakan ilustrasi. Periksa ketepatan detail daerah sebelum menerbitkan video.

![Urutan 43 adegan Sumatera Utara](references/storyboard.jpg)
