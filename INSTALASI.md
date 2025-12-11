# 📦 Panduan Instalasi Lengkap
## Smart Daily Motivation

---

## 🎯 Quick Start

### Untuk Pengguna Cepat (3 Langkah)

1. **Install Node.js** (jika belum ada)
   - Download: https://nodejs.org/
   - Install versi LTS

2. **Install Dependencies**
   ```bash
   npm install
   ```

3. **Jalankan Aplikasi**
   ```bash
   npm run dev
   ```

4. **Buka Browser**
   - Otomatis terbuka di `http://localhost:3000`
   - Atau buka manual

---

## 📋 Instalasi Detail

### Step 1: Persiapan

**Persyaratan:**
- ✅ Node.js v16+ (recommended: v18+)
- ✅ npm atau yarn
- ✅ Browser modern (Chrome/Edge recommended)
- ✅ Koneksi internet (untuk instalasi)

**Cek Versi:**
```bash
node --version
npm --version
```

### Step 2: Download Project

**Opsi A:**
- Download file ZIP
- Extract ke folder

**Opsi B:**
- Clone repository (jika menggunakan Git)
```bash
git clone [repository-url]
cd projekuascerdas
```

### Step 3: Install Dependencies

**Buka Terminal/Command Prompt:**
- Windows: Klik kanan folder → "Open in Terminal"
- Mac/Linux: Buka Terminal → `cd [folder-path]`

**Install:**
```bash
npm install
```

**Tunggu hingga selesai** (1-3 menit)

**Output yang diharapkan:**
```
added 123 packages, and audited 124 packages in 45s
```

### Step 4: Jalankan Development Server

```bash
npm run dev
```

**Output yang diharapkan:**
```
  VITE v5.0.8  ready in 500 ms

  ➜  Local:   http://localhost:3000/
  ➜  Network: use --host to expose
```

### Step 5: Akses Aplikasi

- Browser akan otomatis terbuka
- Atau buka manual: `http://localhost:3000`

---

## 🚀 Build untuk Production

### Build Aplikasi

```bash
npm run build
```

**Output:**
- Folder `dist/` berisi file production-ready
- File siap untuk di-deploy

### Preview Build

```bash
npm run preview
```

---

## 🔧 Troubleshooting Instalasi

### Problem: "npm: command not found"

**Solusi:**
- Install Node.js dari https://nodejs.org/
- Restart terminal setelah instalasi
- Verifikasi: `npm --version`

### Problem: "EACCES permission error"

**Solusi Windows:**
- Jalankan Command Prompt sebagai Administrator

**Solusi Mac/Linux:**
```bash
sudo npm install
```

### Problem: "Port 3000 already in use"

**Solusi:**
- Tutup aplikasi lain yang menggunakan port 3000
- Atau ubah port di `vite.config.js`:
```js
server: {
  port: 3001  // Ubah ke port lain
}
```

### Problem: Dependencies tidak terinstall

**Solusi:**
```bash
# Hapus node_modules dan package-lock.json
rm -rf node_modules package-lock.json

# Install ulang
npm install
```

### Problem: Aplikasi tidak terbuka

**Solusi:**
- Buka manual: `http://localhost:3000`
- Periksa firewall/antivirus
- Coba browser lain

---

## ✅ Verifikasi Instalasi

**Checklist:**
- [ ] Node.js terinstall (`node --version`)
- [ ] npm terinstall (`npm --version`)
- [ ] Dependencies terinstall (`node_modules/` ada)
- [ ] Server berjalan (`npm run dev` sukses)
- [ ] Browser bisa akses aplikasi
- [ ] Text-to-Speech bekerja (klik Play)

---

## 📝 Catatan

1. **Port Default:** 3000
2. **Hot Reload:** Otomatis refresh saat edit file
3. **Offline:** Aplikasi bekerja offline setelah load pertama
4. **Browser:** Chrome/Edge recommended untuk TTS

---

## 🎉 Selesai!

Jika semua checklist terpenuhi, aplikasi siap digunakan!

Lihat **MANUAL_BOOK.md** untuk panduan penggunaan lengkap.

---

*Panduan Instalasi v1.0*

