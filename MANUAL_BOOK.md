# 📘 Manual Book

## Smart Daily Motivation

### Aplikasi Pemberi Motivasi Harian Berbasis Text-to-Speech dan Sistem Cerdas

---

## 📑 Daftar Isi

1. [Pendahuluan](#pendahuluan)
2. [Instalasi dan Setup](#instalasi-dan-setup)
3. [Panduan Penggunaan](#panduan-penggunaan)
4. [Fitur-Fitur Aplikasi](#fitur-fitur-aplikasi)
5. [Troubleshooting](#troubleshooting)
6. [FAQ](#faq)
7. [Kontak dan Support](#kontak-dan-support)

---

## 1. Pendahuluan

### 1.1 Tentang Aplikasi

**Smart Daily Motivation** adalah aplikasi web berbasis React yang dirancang untuk memberikan motivasi harian kepada pengguna melalui quotes inspiratif dengan teknologi Text-to-Speech (TTS). Aplikasi ini menggabungkan sistem cerdas untuk personalisasi pengalaman pengguna.

### 1.2 Tujuan Aplikasi

- Memberikan motivasi harian yang mudah diakses
- Menggunakan teknologi Text-to-Speech untuk aksesibilitas
- Menyediakan pengalaman yang personal dan interaktif
- Membantu pengguna tetap termotivasi dalam aktivitas sehari-hari

### 1.3 Fitur Utama

- ✅ Text-to-Speech dengan kontrol lengkap
- ✅ 6 Kategori motivasi berbeda
- ✅ Sistem personalisasi pengguna
- ✅ Riwayat quote
- ✅ Interface modern dan responsif

---

## 2. Instalasi dan Setup

### 2.1 Persyaratan Sistem

**Minimum Requirements:**

- Operating System: Windows 10/11, macOS, atau Linux
- Browser: Google Chrome (recommended), Microsoft Edge, atau Safari
- Node.js: Versi 16.0.0 atau lebih baru
- RAM: Minimal 4GB
- Storage: Minimal 500MB space kosong

**Recommended:**

- Browser: Google Chrome versi terbaru
- Node.js: Versi 18.0.0 atau lebih baru
- RAM: 8GB atau lebih
- Koneksi internet untuk instalasi dependencies

### 2.2 Instalasi Node.js

1. Kunjungi https://nodejs.org/
2. Download Node.js LTS version
3. Install dengan mengikuti wizard
4. Verifikasi instalasi dengan membuka terminal/command prompt:
   ```bash
   node --version
   npm --version
   ```

### 2.3 Instalasi Aplikasi

**Langkah 1: Download/Clone Project**

- Download file project atau clone dari repository
- Extract ke folder yang diinginkan

**Langkah 2: Buka Terminal/Command Prompt**

- Buka terminal di folder project
- Windows: Klik kanan folder → "Open in Terminal" atau buka Command Prompt
- Mac/Linux: Buka Terminal dan navigasi ke folder project

**Langkah 3: Install Dependencies**

```bash
npm install
```

Tunggu hingga proses instalasi selesai (biasanya 1-3 menit)

**Langkah 4: Jalankan Aplikasi**

```bash
npm run dev
```

**Langkah 5: Buka Browser**

- Aplikasi akan otomatis terbuka di browser
- Atau buka manual: `http://localhost:3000`

### 2.4 Verifikasi Instalasi

Jika instalasi berhasil, Anda akan melihat:

- Halaman aplikasi Smart Daily Motivation terbuka
- Header dengan logo dan tombol settings
- Quote card dengan quote motivasi
- Tombol kontrol (Play, Stop, dll)
- Kategori selector

---

## 3. Panduan Penggunaan

### 3.1 Tampilan Utama

Aplikasi memiliki beberapa bagian utama:

1. **Header**: Logo, judul aplikasi, dan tombol settings
2. **Quote Card**: Menampilkan quote motivasi saat ini
3. **Controls**: Tombol kontrol untuk TTS (Play, Pause, Stop, New Quote)
4. **Category Selector**: Pilihan kategori quote
5. **Action Buttons**: Tombol untuk akses fitur tambahan
6. **Footer**: Informasi aplikasi

### 3.2 Mendengarkan Quote dengan Text-to-Speech

**Cara 1: Play Otomatis**

1. Pilih kategori quote (atau biarkan "Semua")
2. Quote baru akan muncul
3. Jika auto-play aktif, quote akan langsung diputar

**Cara 2: Play Manual**

1. Pilih kategori atau klik "New Quote" untuk quote random
2. Klik tombol **▶ Play** (ikon play)
3. Quote akan dibacakan dengan suara
4. Gunakan tombol **⏸ Pause** untuk menjeda
5. Gunakan tombol **⏹ Stop** untuk menghentikan

**Kontrol Volume:**

- Gunakan slider volume di bagian controls
- Atau atur di Settings untuk volume default

### 3.3 Memilih Kategori Quote

Aplikasi memiliki 6 kategori:

1. **✨ Semua**: Quote random dari semua kategori
2. **🎯 Kesuksesan**: Quote tentang kesuksesan dan pencapaian
3. **💪 Motivasi**: Quote motivasi umum
4. **💼 Pekerjaan**: Quote tentang pekerjaan dan karir
5. **🌟 Kehidupan**: Quote tentang kehidupan sehari-hari
6. **🏃 Kesehatan**: Quote tentang kesehatan dan kebugaran
7. **📚 Belajar**: Quote tentang pendidikan dan pembelajaran

**Cara memilih:**

- Klik pada kategori yang diinginkan
- Quote akan otomatis berubah sesuai kategori
- Kategori aktif akan ditandai dengan highlight

### 3.4 Menggunakan Settings

**Mengakses Settings:**

1. Klik ikon **⚙ Settings** di pojok kanan header
2. Modal settings akan terbuka

**Pengaturan yang Tersedia:**

**a. Volume**

- Range: 0% - 100%
- Mengatur volume suara TTS
- Default: 100%

**b. Kecepatan (Rate)**

- Range: 0.5x - 2.0x
- Mengatur kecepatan bicara
- Default: 1.0x (normal)

**c. Pitch**

- Range: 0.0 - 2.0
- Mengatur nada suara
- Default: 1.0 (normal)

**d. Pilih Suara (Voice)**

- Dropdown dengan semua suara yang tersedia
- Prioritas: Suara Bahasa Indonesia
- Default: Otomatis (sistem memilih)

**e. Auto-Play**

- Checkbox untuk mengaktifkan auto-play
- Jika aktif, quote baru akan langsung diputar
- Default: Nonaktif

**f. Kategori Favorit**

- Pilih kategori yang sering digunakan
- Akan mempengaruhi rekomendasi (fitur future)

**Menyimpan Settings:**

1. Atur semua pengaturan sesuai keinginan
2. Klik tombol **Simpan**
3. Settings akan tersimpan dan diterapkan

**Membatalkan:**

- Klik **Batal** atau klik di luar modal

### 3.5 Menggunakan History

**Mengakses History:**

1. Klik tombol **📜 Riwayat** di bagian bawah
2. Modal history akan terbuka

**Fitur History:**

- Menampilkan semua quote yang pernah didengarkan
- Menampilkan kategori dan waktu
- Klik quote untuk memilihnya kembali
- Hapus semua riwayat dengan tombol "Hapus Semua"

**Format Waktu:**

- "Baru saja" - kurang dari 1 menit
- "X menit lalu" - beberapa menit yang lalu
- "X jam lalu" - beberapa jam yang lalu
- "X hari lalu" - beberapa hari yang lalu
- Tanggal lengkap - untuk quote lama

### 3.6 Berbagi Quote

**Cara Berbagi:**

1. Klik ikon **📤 Share** pada quote card
2. Jika browser mendukung Web Share API:
   - Dialog share akan muncul
   - Pilih aplikasi untuk berbagi
3. Jika tidak mendukung:
   - Quote akan otomatis disalin ke clipboard
   - Notifikasi akan muncul

---

## 4. Fitur-Fitur Aplikasi

### 4.1 Text-to-Speech (TTS)

**Teknologi:**

- Menggunakan Web Speech API (browser native)
- Tidak memerlukan API key atau koneksi internet (setelah load)
- Mendukung multiple bahasa

**Kontrol:**

- Play/Pause: Mulai atau jeda pembacaan
- Stop: Hentikan pembacaan
- Volume: Kontrol volume suara
- Rate: Kontrol kecepatan bicara
- Pitch: Kontrol nada suara

**Suara yang Tersedia:**

- Tergantung browser dan sistem operasi
- Chrome/Edge: Banyak pilihan suara
- Safari: Terbatas
- Firefox: Support terbatas

### 4.2 Sistem Kategori

**Kategori Tersedia:**

- 6 kategori dengan masing-masing 8+ quotes
- Total 48+ quotes unik
- Random selection untuk variasi

**Sistem Cerdas:**

- Menghindari pengulangan quote yang sama
- Random selection yang seimbang
- Kategori favorit untuk personalisasi

### 4.3 Personalisasi

**User Preferences:**

- Disimpan di LocalStorage browser
- Persisten antar session
- Dapat direset dengan clear browser data

**Data yang Disimpan:**

- Pengaturan TTS (volume, rate, pitch, voice)
- Kategori favorit
- Auto-play preference
- Riwayat quote (maksimal 50)

### 4.4 History System

**Fitur:**

- Menyimpan semua quote yang pernah diputar
- Timestamp untuk setiap entry
- Maksimal 50 entry (FIFO)
- Dapat dihapus manual

**Penggunaan:**

- Akses cepat ke quote sebelumnya
- Tracking aktivitas
- Personal collection

### 4.5 Responsive Design

**Desktop:**

- Layout optimal untuk layar besar
- Grid layout untuk kategori
- Side-by-side controls

**Mobile:**

- Layout adaptif
- Touch-friendly buttons
- Stacked layout
- Optimized untuk layar kecil

---

## 5. Troubleshooting

### 5.1 Masalah Umum

**Problem: Text-to-Speech tidak bekerja**

_Solusi:_

1. Pastikan menggunakan browser yang mendukung (Chrome/Edge recommended)
2. Periksa apakah microphone/speaker tidak di-block
3. Coba refresh halaman
4. Periksa console browser untuk error (F12)
5. Pastikan volume browser tidak mute

**Problem: Suara tidak terdengar**

_Solusi:_

1. Periksa volume sistem dan browser
2. Periksa slider volume di aplikasi
3. Periksa pengaturan volume di Settings
4. Coba suara lain di Settings
5. Restart browser

**Problem: Quote tidak berubah**

_Solusi:_

1. Klik tombol "New Quote" (refresh icon)
2. Pilih kategori lain
3. Refresh halaman
4. Clear cache browser

**Problem: Settings tidak tersimpan**

_Solusi:_

1. Pastikan LocalStorage tidak di-block
2. Periksa apakah browser dalam mode incognito (tidak support)
3. Coba browser lain
4. Clear browser data dan coba lagi

**Problem: History kosong**

_Solusi:_

1. History hanya muncul setelah memutar quote
2. Pastikan LocalStorage aktif
3. Periksa apakah data terhapus

### 5.2 Error Messages

**"Terjadi kesalahan saat memutar suara"**

- Browser tidak mendukung Web Speech API
- Solusi: Gunakan Chrome atau Edge

**"Quote berhasil disalin ke clipboard"**

- Web Share API tidak tersedia
- Quote sudah disalin, bisa paste di aplikasi lain

### 5.3 Browser Compatibility

**Chrome/Edge (Recommended):**

- ✅ Full support
- ✅ Banyak pilihan suara
- ✅ Performance optimal

**Safari:**

- ✅ Support TTS
- ⚠️ Pilihan suara terbatas
- ✅ Performance baik

**Firefox:**

- ⚠️ Support terbatas
- ⚠️ Pilihan suara sedikit
- ⚠️ Mungkin ada masalah

**Opera:**

- ✅ Support (Chromium-based)
- ✅ Mirip Chrome

---

## 6. FAQ (Frequently Asked Questions)

**Q: Apakah aplikasi ini memerlukan internet?**
A: Tidak, setelah pertama kali load, aplikasi bekerja offline. Hanya perlu internet untuk instalasi dependencies.

**Q: Apakah data saya aman?**
A: Ya, semua data disimpan lokal di browser Anda. Tidak ada data yang dikirim ke server.

**Q: Bisakah menambah quote sendiri?**
A: Ya, edit file `src/data/quotes.js` dan tambahkan quote di kategori yang sesuai.

**Q: Apakah bisa digunakan di mobile?**
A: Ya, aplikasi responsive dan bisa digunakan di mobile browser.

**Q: Bagaimana cara reset semua pengaturan?**
A: Hapus data LocalStorage browser atau gunakan fitur "Clear All" di history.

**Q: Apakah ada limit penggunaan?**
A: Tidak ada limit. Gunakan sebanyak yang Anda inginkan.

**Q: Bisakah mengubah tema?**
A: Saat ini hanya tersedia dark theme. Tema dapat diubah dengan edit CSS.

**Q: Apakah suara Bahasa Indonesia tersedia?**
A: Tergantung browser dan OS. Chrome biasanya memiliki suara Bahasa Indonesia.

**Q: Bagaimana cara update aplikasi?**
A: Download versi terbaru dan install ulang, atau pull update jika menggunakan git.

**Q: Apakah bisa di-deploy ke hosting?**
A: Ya, build aplikasi dengan `npm run build` dan deploy folder `dist/` ke hosting static.

---

## 7. Kontak dan Support

### 7.1 Informasi Project

**Nama Project:** Smart Daily Motivation  
**Versi:** 1.0.0  
**Tujuan:** Tugas UAS Sistem Cerdas  
**Teknologi:** React, Vite, Web Speech API

### 7.2 Support

Jika mengalami masalah atau memiliki pertanyaan:

1. **Periksa Manual Book ini** - Banyak masalah sudah dijelaskan di sini
2. **Periksa Troubleshooting** - Solusi untuk masalah umum
3. **Periksa Console Browser** - Tekan F12 untuk melihat error
4. **Cek Browser Compatibility** - Pastikan menggunakan browser yang didukung

### 7.3 Tips Penggunaan Optimal

1. **Gunakan Chrome/Edge** untuk pengalaman terbaik
2. **Aktifkan auto-play** jika ingin quote langsung diputar
3. **Pilih kategori favorit** untuk personalisasi
4. **Simpan quote favorit** dengan screenshot atau share
5. **Gunakan history** untuk mengakses quote sebelumnya
6. **Atur volume dan rate** sesuai preferensi

### 7.4 Pengembangan Lebih Lanjut

Fitur yang bisa ditambahkan di masa depan:

- [ ] Favorit quote (bookmark)
- [ ] Export quote ke PDF
- [ ] Notifikasi harian
- [ ] Statistik penggunaan
- [ ] Custom quote input
- [ ] Multiple language support
- [ ] Theme switcher
- [ ] Quote sharing dengan gambar

---

## 📝 Catatan Penting

1. **Browser Requirement**: Aplikasi ini memerlukan browser modern yang mendukung Web Speech API
2. **LocalStorage**: Data disimpan di browser, pastikan tidak di-clear jika ingin mempertahankan settings
3. **Offline Support**: Aplikasi bekerja offline setelah pertama kali load
4. **Privacy**: Semua data tetap di browser, tidak ada tracking atau analytics

---

## 🎉 Selamat Menggunakan!

Terima kasih telah menggunakan **Smart Daily Motivation**. Semoga aplikasi ini dapat memberikan motivasi harian yang Anda butuhkan!

**Stay Motivated! 💪✨**

---

_Manual Book v1.0 - Smart Daily Motivation_
