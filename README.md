# Rizkyyullah — Backend Developer Portfolio

Website portofolio pribadi milik **Muhamad Ali Rizkyyullah Ibnu Asy'ad (Rizkyyullah)** yang berfokus pada pengembangan backend menggunakan **Go** dan **Python**. Proyek ini dirancang dengan pendekatan engineering-driven untuk menampilkan studi kasus arsitektur sistem, stack teknis, riwayat pengalaman, pratinjau resume, serta formulir kontak interaktif.

Live site: [https://rizkyyullah.github.io](https://rizkyyullah.github.io)

---

## Fitur Utama

- **Hash-Based Multi-View Routing**  
  Navigasi antar tampilan secara dinamis tanpa reload halaman menggunakan URL hash:
  - `#home` — Halaman utama (Hero, Selected Case Studies, Engineering Stack, About & Experience, Contact).
  - `#projects` — Arsip proyek dengan pencarian kata kunci serta filter kategori dan teknologi.
  - `#project/<slug>` — Halaman detail studi kasus teknis lengkap (Overview, Problem Statement, Goals & Constraints, Diagram Arsitektur ASCII, Cuplikan Kode, Database Design, Engineering Decisions, Tabel Trade-offs, Strategi Testing, serta Lessons Learned).
- **Dark / Light Mode**  
  Mendukung pergantian tema terang/gelap yang otomatis membaca preferensi sistem (`prefers-color-scheme`) dan menyimpan pilihan pengguna di `localStorage` (`rizkyyullah-theme`).
- **Arsip Proyek & Pencarian Real-Time**  
  Filter proyek berdasarkan kata kunci, kategori, dan teknologi langsung dari data terstruktur di `assets/js/script.js`.
- **Engineering Stack & Experience Timeline**  
  Menampilkan kemampuan teknis yang dikelompokkan berdasarkan domain (_Languages_, _Backend Engineering_, _Database_, _Infrastructure & Tools_) serta lini masa pengalaman secara dinamis.
- **Resume Preview Modal**  
  Modal pratinjau ringkasan CV yang dilengkapi fitur cetak atau simpan sebagai PDF (`window.print()`).
- **Formulir Kontak dengan Validasi & Fallback**  
  Dilengkapi validasi input sisi klien, penghitung karakter (`0 / 1500`), proteksi honeypot (`_gotcha`), jeda pengiriman (_cooldown_ 30 detik), integrasi pengiriman via **Formspree** (dengan fallback ke `mailto:`), tombol salin email cepat, dan notifikasi _toast_.
- **Aksesibilitas & SEO Dasar**  
  Menggunakan HTML semantik, tautan _Skip to main content_, atribut ARIA, metadata Open Graph, dan structured data Schema.org (`Person`).

---

## Tech Stack

- **Markup:** Semantic HTML5 (`index.html`)
- **Styling:** Tailwind CSS v4 (`tailwindcss` & `@tailwindcss/cli` `^4.3.5`) dengan CSS Custom Properties (`src/input.css` → `assets/css/style.css`)
- **Scripting:** Vanilla JavaScript ES6+ (`assets/js/script.js`) tanpa framework frontend tambahan
- **Typography:** Google Fonts (`Inter` & `JetBrains Mono`)
- **Form Backend:** Formspree (dengan fallback FormSubmit / `mailto:`)
- **Hosting:** GitHub Pages

---

## Struktur Direktori

```text
rizkyyullah.github.io/
├── assets/
│   ├── css/
│   │   └── style.css          # Output CSS hasil kompilasi Tailwind CLI
│   ├── documents/             # Direktori aset dokumen (mis. file resume PDF)
│   ├── img/
│   │   └── profile.jpg        # Foto profil pada bagian hero
│   └── js/
│       └── script.js          # Data konten, router, renderer, dan interaksi UI
├── src/
│   └── input.css              # Konfigurasi tema Tailwind CSS v4 & utility components
├── index.html                 # Dokumen HTML utama & struktur view SPA
├── package.json               # Konfigurasi dependensi & skrip build Tailwind
└── package-lock.json
```

---

## Menjalankan Secara Lokal

### Prasyarat

- [Node.js](https://nodejs.org/) & npm (diperlukan jika ingin mengompilasi ulang Tailwind CSS dari `src/input.css`)
- Web server statis lokal (misalnya ekstensi **Live Server** di VS Code, `python3 -m http.server`, atau `npx serve`)

### Langkah Setup

1. **Clone repositori**

   ```bash
   git clone https://github.com/Rizkyyullah/rizkyyullah.github.io.git
   cd rizkyyullah.github.io
   ```

2. **Install dependensi**

   ```bash
   npm install
   ```

3. **Jalankan Tailwind CSS watcher (untuk development)**

   ```bash
   npm run dev
   ```

   Perintah ini menjalankan:

   ```bash
   npx @tailwindcss/cli -i ./src/input.css -o ./assets/css/style.css --watch
   ```

4. **Buka di browser melalui server lokal**
   ```bash
   python3 -m http.server 8000
   ```
   Lalu akses `http://localhost:8000` di browser.

---

## Kustomisasi Konten

- **Data Proyek, Stack, & Pengalaman:**  
  Edit array `PROJECTS_DATA`, `ENGINEERING_STACK`, dan `EXPERIENCE_DATA` di dalam `assets/js/script.js`.
- **Konfigurasi Formulir Kontak:**  
  Sesuaikan objek `CONTACT_CONFIG` (`formspreeId`, `recipientEmail`, `timeoutMs`, `cooldownMs`) di `assets/js/script.js`.
- **Palet Warna & Komponen CSS:**  
  Ubah variabel CSS (`:root` / `.dark`) dan kelas komponen di `src/input.css`, lalu jalankan `npm run dev` untuk memperbarui `assets/css/style.css`.
- **Foto Profil & Resume:**  
  Ganti `assets/img/profile.jpg` untuk foto profil, serta sesuaikan isi modal `#resume-modal` di `index.html` (atau arahkan tombol resume ke file PDF di `assets/documents/`).

---

## Kontak & Tautan

- **Nama:** Muhamad Ali Rizkyyullah Ibnu Asy'ad
- **Email:** [rizkyyullah.dev@gmail.com](mailto:rizkyyullah.dev@gmail.com)
- **GitHub:** [@Rizkyyullah](https://github.com/rizkyyullah)
