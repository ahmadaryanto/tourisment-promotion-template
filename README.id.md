# Tourisment Promotion Template

[English](README.md) · **Bahasa Indonesia**

Buat video promosi wisata dengan 43 adegan dalam 60 detik. Contoh Sumatera Utara menghubungkan lengkung atap, tepi piring, gong, matahari, dan bulan. Potongan terasa menyambung karena bentuk lengkungnya menempati posisi yang serupa di layar.

[Efek suara ElevenLabs opsional](#efek-suara-elevenlabs-opsional)

**Durasi baca otomatis.** Setiap adegan tampil minimal 1,1 detik. Teks panjang mendapat waktu tambahan dan adegan berikutnya bergeser otomatis. Jalankan `node scripts/render.cjs check` untuk melihat waktu terbaru. Gunakan `minFrames` pada adegan untuk menambah waktu. Tambahkan `--fixed` ke perintah render dan ElevenLabs hanya jika durasi asli wajib dipertahankan. [Cara kerja](references/rendering.md#automatic-reading-time).

![Matahari terbenam, lalu bulan terbit di atas danau](references/dusk.gif)

## Buat video tanpa Codex

**Perintah singkat jika percakapan bisa membuka GitHub**

```text
Ikuti panduan di https://github.com/ahmadaryanto/tourisment-promotion-template/blob/main/README.id.md#buat-video-tanpa-codex lalu tanyakan destinasi saya. Gunakan fitur media yang tersedia untuk membuat dan melampirkan video wisata tanpa Codex atau terminal. Perpanjang durasi agar kedua baris judul setiap adegan sempat dibaca.
```

**Perintah lengkap yang bisa dipakai tanpa akses GitHub**

Buka [Muse](https://muse.ai/) atau [Grok](https://grok.com/), salin seluruh teks dalam kotak di bawah, lalu kirim di percakapan baru. Tautan GitHub sudah ada di dalamnya. Saat ditanya, cukup jawab dengan nama tujuan, misalnya **Labuan Bajo, Indonesia**. Anda tidak perlu memasang aplikasi tambahan atau mengubah teksnya.

```text
Buatkan saya video promosi wisata orisinal. Gunakan rencana 30 detik di bawah sebagai titik awal. Tampilkan tiap adegan minimal 1,1 detik dan beri waktu lebih untuk teks panjang. Perpanjang video dan sesuaikan waktu efek suara bila perlu. Jika saya belum menyebutkan destinasi, tanyakan satu hal saja, “Kota atau daerah mana yang ingin Anda tampilkan?” Tunggu jawaban saya, lalu mulai buat videonya.

Gunakan proyek GitHub ini sebagai acuan visual:
https://github.com/ahmadaryanto/tourisment-promotion-template

Jika bisa membuka tautannya, lihat references/storyboard.jpg dan references/dusk.gif untuk memahami komposisi dan gerakannya. Jika tidak bisa, ikuti arahan di bawah. Gunakan fitur pembuatan gambar dan video yang tersedia di percakapan ini. Jangan minta saya memasang Codex, mengunduh repositori, atau menjalankan perintah di terminal.

Ikuti preferensi yang saya berikan. Jika tidak ada, gunakan format mendatar 16:9, 1080p, 30 fps. Pilih tempat, kuliner, dan tradisi yang benar-benar khas daerah tujuan. Buat adegan baru. Jaga kamera tetap stabil. Saat berganti adegan, sejajarkan bentuk lengkung seperti atap, tepi mangkuk, dan matahari.

0–5 detik: Buka dengan panorama destinasi saat fajar. Perlihatkan perubahan cahaya.
5–12 detik: Tampilkan dua tempat khas daerah tersebut dengan gerakan alami.
12–19 detik: Sorot dari dekat makanan khas dan kerajinan atau alat musik setempat. Gerakkan detail kecil seperti uap yang mengepul atau senar yang bergetar.
19–25 detik: Perlihatkan perjalanan melintasi bentang alam. Biarkan perahu, kendaraan, atau awan bergerak melintasi layar.
25–30 detik: Tampilkan matahari terbenam, lalu satu bulan terbit dari balik cakrawala. Munculkan pantulannya perlahan. Tahan nama destinasi selama dua detik terakhir.

Tambahkan judul singkat yang mudah dibaca dalam bahasa Indonesia atau bahasa pilihan saya. Gunakan musik orisinal atau berizin dan selaraskan suara lokal dengan gerakan yang terlihat. Jika saya memberikan musik, gunakan musik itu. Saat menyerahkan hasil, beri tahu saya adegan mana yang berupa ilustrasi AI.

Jika bisa, buat dan lampirkan video MP4 yang sudah selesai. Jika belum bisa menyatukannya, berikan klip atau gambar yang bisa dibuat, lengkap dengan nomor urut dan waktu penyuntingan. Jika hanya bisa membalas dengan teks, berikan satu perintah pembuatan gambar dan satu perintah animasi siap salin untuk setiap adegan, beserta judul dan petunjuk suara. Jelaskan hasil yang benar-benar sudah dibuat.
```

Kemampuan menghasilkan MP4 bergantung pada fitur yang tersedia di percakapan Anda. Jika mendapat gambar atau klip terpisah, ikuti [tutorial Muse dan Grok Bot](#tutorial-muse-dan-grok-bot).

## Pasang di Codex

Siapkan Node.js 22 atau lebih baru, Chrome atau Chromium, FFmpeg, serta FFprobe. Jalankan perintah berikut di terminal. Jika menggunakan Windows, buka PowerShell.

```sh
git clone https://github.com/ahmadaryanto/tourisment-promotion-template.git ~/.codex/skills/tourisment-promotion-template
cd ~/.codex/skills/tourisment-promotion-template
npm ci --ignore-scripts
```

Jika sudah terpasang, langsung masuk ke folder skill dengan perintah `cd` di atas. Buka ulang Codex agar skill terbaca, lalu coba permintaan berikut.

> Gunakan $tourisment-promotion-template untuk membuat video wisata Sumatera Barat dengan durasi otomatis sesuai panjang teks. Sambungkan lengkung atap rumah gadang dengan tepi mangkuk. Animasikan uap makanan. Tutup dengan matahari terbenam, lalu bulan terbit. Pertahankan musik saya.

## Coba video Sumatera Utara

Jalankan dari folder utama repositori. Urutannya adalah memeriksa daftar adegan, membuat lembar pratinjau, merender cuplikan senja hingga bulan terbit, lalu menghasilkan film 4K lengkap. Gunakan nama keluaran baru setiap kali merender ulang.

```sh
node scripts/render.cjs check
node scripts/render.cjs sheet assets/sumatra out/board.jpg
node scripts/render.cjs video assets/sumatra out/preview.mp4 1681 1755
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
node scripts/render.cjs video projects/medan out/noodles.mp4 1501 1542
```

**Jika hasilnya MP4**, buka film yang sudah dirender di editor video dengan pengaturan 30 fps. Renderer bawaan hanya membaca gambar PNG. Kunci audio film, matikan suara klip baru, lalu letakkan klip di jalur video di atas film sesuai tabel. Tambahkan kembali judul dua baris di atas klip. Sesuaikan kecepatan hingga gerakan selesai tepat sebelum adegan berikutnya. Sejajarkan lengkungan antarklip dan hindari efek uap atau bulan ganda.

| Adegan | Bingkai awal | Bingkai terakhir yang tampil | Durasi |
|---|---:|---:|---:|
| MIE GOMAK | 1501 | 1541 | 41 bingkai |
| SENJA | 1681 | 1721 | 41 bingkai |
| INILAH | 1722 | 1754 | 33 bingkai |

Penomoran dimulai dari nol. Jika durasi berubah, gunakan nilai start hingga stop dikurangi satu dari hasil perintah check. Putar video dengan suara, lalu periksa setiap pergantian adegan bingkai demi bingkai. Contoh lengkap berdurasi 1.800 bingkai.

## Penyesuaian dan sumber

Lihat [pengaturan proyek dan suara](references/rendering.md), [katalog gerakan](references/motion.md), dan [alur kerja Codex](SKILL.md) dalam bahasa Inggris. Saat mengganti gambar, sesuaikan posisi efek seperti titik jatuh kopi, garis air, dan lampu kendaraan. Adegan humor Medan bersifat opsional. Versi publik memakai mesin render mandiri dengan tipografi dan komposisi tersendiri. Gambar AI merupakan ilustrasi. Periksa ketepatan detail daerah sebelum menerbitkan video.

![Urutan 43 adegan Sumatera Utara](references/storyboard.jpg)

## Efek suara ElevenLabs opsional

Contoh video sudah dilengkapi musik dan efek suara. Lewati bagian ini jika ingin mempertahankan audio asli. Untuk meminta versi alternatif kepada Muse atau Grok Bot, tambahkan kalimat berikut ke perintah Anda.

> Pertahankan video dan musik asli. Buat versi terpisah dengan efek suara ElevenLabs. Tunjukkan daftar efek dan tunggu persetujuan saya sebelum menggunakan kredit. Jika tidak bisa mengakses ElevenLabs, berikan deskripsi suara, waktu mulai, dan durasi setiap efek agar saya bisa membuatnya sendiri.

### Tanpa Codex atau kunci API

1. Buka [ElevenLabs Sound Effects](https://elevenlabs.io/sound-effects). Buat satu efek setiap kali, lalu simpan hasil pilihan Anda. Waktu berikut mengacu pada film Sumatera Utara versi lengkap.
2. Di editor video, kunci jalur musik asli. Tempatkan efek di jalur audio terpisah. Selaraskan bunyi pertama dengan gerakan di layar. Kecilkan efek lama yang bertumpuk dan potong bagian hening di awal klip jika perlu.
3. Redupkan suara menjelang akhir adegan, periksa perpindahan ke adegan berikutnya, lalu ekspor dengan nama baru. Efek buatan AI merupakan ilustrasi suara, bukan rekaman langsung di lokasi.

| ID adegan | Mulai | Durasi | Deskripsi suara |
|---|---:|---:|---|
| 35 · Warkop | 46,90 dtk | 1,37 dtk | Kopi hitam dituang ke gelas dari dekat, terdengar gelembung dan denting lembut, tanpa musik. |
| 38 · Sipiso-Piso | 53,20 dtk | 1,47 dtk | Air terjun deras menghantam bebatuan, gemuruh rendah dan percikan halus, tanpa suara orang. |
| 41 · Inilah | 57,40 dtk | 1,10 dtk | Riak danau yang tenang dan suara jangkrik dari kejauhan, tanpa musik. |

### Pilihan lewat terminal

Jalankan dari folder utama repositori. Perintah pertama menampilkan rencana efek secara luring. Untuk perintah kedua, simpan hasil unduhan sebagai `out/falls.mp3` dan gunakan film lengkap `out/film.mp4` dari contoh. Skrip menambahkan satu efek dengan volume yang dikecilkan, membatasi durasinya sesuai adegan, lalu menyalin gambar ke berkas baru. Efek lama tetap terdengar. Untuk menggantinya, gunakan [jalur audio terpisah](references/rendering.md#sound).

```sh
node scripts/elevenlabs.cjs plan assets/sumatra 38
node scripts/elevenlabs.cjs mix assets/sumatra 38 out/falls.mp3 out/film.mp4 out/film-elevenlabs.mp4
```

Jika ingin membuat MP3 lewat [API ElevenLabs](https://elevenlabs.io/docs/api-reference/text-to-sound-effects/convert), jalankan perintah berikut **sebelum mencampur audio** sebagai alternatif unduhan manual. Perintah ini menggunakan kredit untuk satu permintaan. Atur `ELEVENLABS_API_KEY` sebagai variabel lingkungan pribadi. Jangan kirim kunci ke percakapan atau simpan di GitHub. Gunakan `SFX_PROMPT` untuk mengganti deskripsi suara. Hanya deskripsi dan pengaturan pembuatan suara yang dikirim ke ElevenLabs. Pilih nama berkas baru setiap kali mencoba.

```sh
node scripts/elevenlabs.cjs generate assets/sumatra 38 out/falls.mp3 --spend-credits
```
