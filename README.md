# Smart Daily Motivation

**Aplikasi Pemberi Motivasi Harian Berbasis Text-to-Speech dan Sistem Cerdas**

## 📋 Deskripsi

Smart Daily Motivation adalah aplikasi web modern yang memberikan motivasi harian kepada pengguna melalui quotes inspiratif dengan fitur Text-to-Speech (TTS) yang cerdas. Aplikasi ini dirancang untuk membantu pengguna mendapatkan motivasi harian dengan cara yang interaktif dan personal.

## ✨ Fitur Utama

### 1. **Text-to-Speech (TTS)**
- Konversi teks quote menjadi suara
- Dukungan multiple bahasa (prioritas Bahasa Indonesia)
- Kontrol kecepatan, pitch, dan volume suara
- Pilihan berbagai suara (voices) yang tersedia

### 2. **Sistem Kategori Cerdas**
- 6 kategori motivasi: Kesuksesan, Motivasi, Pekerjaan, Kehidupan, Kesehatan, dan Belajar
- Filter quote berdasarkan kategori
- Random quote generator

### 3. **Personalization**
- User preferences yang tersimpan
- Kategori favorit
- Pengaturan suara personal
- Auto-play option

### 4. **History & Tracking**
- Riwayat quote yang pernah didengarkan
- Timestamp untuk setiap quote
- Kemudahan akses quote sebelumnya

### 5. **Modern UI/UX**
- Desain modern dan responsif
- Dark theme yang nyaman untuk mata
- Animasi dan transisi yang smooth
- Mobile-friendly

## 🚀 Teknologi yang Digunakan

- **React 18** - Framework UI modern
- **Vite** - Build tool yang cepat
- **Web Speech API** - Text-to-Speech functionality
- **LocalStorage** - Penyimpanan data lokal
- **Lucide React** - Icon library
- **CSS3** - Styling modern dengan animations

## 📦 Instalasi

### Prerequisites
- Node.js (v16 atau lebih baru)
- npm atau yarn

### Langkah Instalasi

1. **Clone atau download repository ini**

2. **Install dependencies**
```bash
npm install
```

3. **Jalankan aplikasi**
```bash
npm run dev
```

4. **Buka browser**
```
http://localhost:3000
```

## 🎯 Cara Menggunakan

### Mendengarkan Quote
1. Pilih kategori quote yang diinginkan (atau "Semua" untuk random)
2. Klik tombol **Play** untuk mendengarkan quote
3. Gunakan tombol **Pause** untuk menjeda
4. Gunakan tombol **Stop** untuk menghentikan

### Mengatur Pengaturan
1. Klik ikon **Settings** di header
2. Atur volume, kecepatan, dan pitch suara
3. Pilih suara (voice) yang diinginkan
4. Aktifkan auto-play jika ingin quote langsung diputar
5. Pilih kategori favorit
6. Klik **Simpan**

### Melihat Riwayat
1. Klik tombol **Riwayat**
2. Lihat semua quote yang pernah didengarkan
3. Klik quote untuk memilihnya kembali
4. Hapus riwayat jika diperlukan

### Berbagi Quote
1. Klik ikon **Share** pada quote card
2. Quote akan dibagikan melalui Web Share API atau disalin ke clipboard

## 📱 Browser Compatibility

Aplikasi ini menggunakan Web Speech API yang didukung oleh:
- Chrome/Edge (recommended)
- Safari
- Firefox (limited support)

**Catatan**: Untuk pengalaman terbaik, gunakan Chrome atau Edge browser.

## 🎨 Fitur Sistem Cerdas

1. **Smart Voice Selection**: Otomatis memilih suara Bahasa Indonesia jika tersedia
2. **Personalized Recommendations**: Berdasarkan kategori favorit user
3. **Context Awareness**: Menyimpan preferensi dan history untuk pengalaman yang lebih baik
4. **Adaptive UI**: Interface yang responsif dan adaptif

## 📄 Struktur Project

```
projekuascerdas/
├── src/
│   ├── components/       # Komponen React
│   │   ├── Header.jsx
│   │   ├── QuoteCard.jsx
│   │   ├── Controls.jsx
│   │   ├── CategorySelector.jsx
│   │   ├── Settings.jsx
│   │   └── History.jsx
│   ├── data/
│   │   └── quotes.js    # Database quotes
│   ├── utils/
│   │   ├── speech.js    # Text-to-Speech service
│   │   └── storage.js   # LocalStorage utilities
│   ├── App.jsx          # Main component
│   ├── App.css          # Styles
│   ├── main.jsx         # Entry point
│   └── index.css        # Global styles
├── index.html
├── package.json
├── vite.config.js
└── README.md
```

## 🔧 Build untuk Production

```bash
npm run build
```

File hasil build akan berada di folder `dist/`.

## 📝 Lisensi

Project ini dibuat untuk keperluan UAS Sistem Cerdas.

## 👨‍💻 Developer

Dibuat dengan ❤️ untuk tugas UAS Sistem Cerdas

---

**Selamat menggunakan Smart Daily Motivation!** 🎉

