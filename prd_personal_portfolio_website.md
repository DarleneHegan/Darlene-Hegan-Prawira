# Product Requirements Document (PRD): Personal Portfolio Website

## 1. Ringkasan Produk & Tujuan (Product Overview)

- **Nama Proyek:** Personal Portfolio Website — Darlene Hegan Prawira
- **Tujuan Utama:** Menampilkan profil profesional mahasiswa tingkat akhir _Computer Science_ (Binus University, IPK 3.70/4.00) dengan fokus utama pada bidang **Data Analysis** dan **IT Business / System Analysis**, sekaligus memperlihatkan kemampuan _Front-End_ dasar serta eksplorasi di bidang _UI/UX_ dan _AI/ML_.
- **Target Pengguna:** Rekruter (_HR/Talent Acquisition_) dan _Hiring Manager_ untuk posisi magang (_Internship_) maupun _Entry-Level / Fresh Graduate_.
- **Tech Stack Wajib:**
  - **HTML5:** Struktur semantik (`<header>`, `<nav>`, `<main>`, `<section>`, `<article>`, `<footer>`).
  - **CSS3:** _Custom properties_ (`:root` CSS variables), Flexbox, CSS Grid, desain responsif (_mobile-first_), dan transisi halus tanpa _library_ eksternal.
  - **Vanilla JavaScript (ES6+):** Animasi teks berganti (_rotating/typing text_), _smooth scroll_, _active navbar indicator_, menu _hamburger_ untuk tampilan _mobile_, serta logika filter kategori multi-tag dan rendering dinamis halaman detail proyek.

---

## 2. Arsitektur Halaman (Site Structure)

Website menggunakan arsitektur **Hybrid Multi-Page** yang terdiri dari 3 berkas HTML utama yang saling terhubung:

1. **`index.html` (Landing Page Utama):** Halaman beranda ringkas yang menampilkan ringkasan profil, pengalaman kerja korporat, 3 proyek unggulan (_headline projects_), keahlian teknis, prestasi, dan kontak.
2. **`projects.html` (All Projects Archive):** Halaman khusus yang menampilkan seluruh daftar proyek selama kuliah, magang, lomba, dan _bootcamp_ lengkap dengan tombol filter kategori interaktif.
3. **`project-detail.html` (Case Study Detail Page):** Halaman templat dinamis (membaca parameter URL seperti `project-detail.html?id=telco-churn`) untuk membedah studi kasus proyek secara mendalam (_Masalah $\rightarrow$ Proses $\rightarrow$ Artefak $\rightarrow$ Dampak_).

### Struktur Folder Proyek

```text
portfolio-website/
├── index.html
├── projects.html
├── project-detail.html
├── css/
│   └── style.css
├── js/
│   ├── projects-data.js
│   └── main.js

```

---

## 3. Spesifikasi Fitur & Bagian pada `index.html`

Urutan komponen dari atas ke bawah wajib mengikuti struktur berikut:

### 1. Sticky Navbar

- **Tampilan:** Posisi `sticky` di atas layar dengan latar belakang semi-transparan (`backdrop-filter: blur(10px)`).
- **Elemen Kiri:** Logo teks/monogram (`Darlene.`).
- **Elemen Kanan:** Menu navigasi (`About`, `Experience`, `Projects`, `Achievements`) + tombol CTA (`Contact Me`).
- **Interaksi JS:** Klik menu menggulir layar secara halus (_smooth scroll_) ke ID bagian terkait, menandai menu aktif saat halaman digulir (_scroll spy_), dan berubah menjadi _hamburger menu_ pada layar `< 768px`.

### 2. Hero Section

- **Teks Statis:** _"Hi, I'm Darlene Hegan Prawira — Computer Science Final-Year Student &"_
- **Animasi Headline (JS Rotating/Typing Text):** Berganti otomatis setiap ~2.5 detik dengan efek ketik atau _fade-slide_:
  1. `Data Analyst`
  2. `IT Business & System Analyst`
  3. `Aspiring AI & Software Builder`
- **Sub-headline:** 2 kalimat ringkas tentang menjembatani analisis data, kebutuhan bisnis, dan pengembangan sistem.
- **CTA Buttons:** Tombol primer `View Featured Work` (gulir ke `#projects`), tombol sekunder `Download CV` (tautan file PDF), serta ikon sosial media (**LinkedIn**, **GitHub**, **Email**).

### 3. About & Core Capabilities

- **Paragraf Singkat:** Latar belakang mahasiswa tingkat akhir Computer Science Binus University (IPK 3.70) dengan ketertarikan pada pengolahan data bisnis, perancangan alur sistem, dan pengembangan antarmuka web.
- **3 Kartu Kapabilitas Utama (Grid 3 Kolom):**
  1. **Data & Business Intelligence:** Pembersihan data, analisis tren, dan _dashboard_ interaktif (SQL, Excel, Power BI, Looker Studio).
  2. **Product & System Analysis:** Penggalian kebutuhan (_requirements gathering_), penyusunan PRD, dan perbaikan proses bisnis.
  3. **UI/UX & Web Prototyping:** Perancangan _user flow_, _wireframe_, dan pembuatan antarmuka web responsif.

### 4. Work Experience

- **Layout:** _Timeline_ vertikal bersih.
- **Entri Utama:** **PT Bank CIMB Niaga Tbk** — _Operations, Technology, Analytics, & AI Management Office Intern_ (`May 2026 – Nov 2026`).
- **Poin Pencapaian:**
  - Melakukan studi etnografi dan _time-motion_ pada **50+ aktivitas operasional** di 5 unit IT Infrastructure & Operations (menemukan rata-rata tingkat produktivitas **110,9%** dan 3 unit _overwork_ >110%).
  - Menjadi penghubung analitis (_liaison_) antara tim Operations dan IT untuk merumuskan kebutuhan bisnis, tata kelola operasional, serta merancang solusi _dashboard_ dan aplikasi internal.

### 5. Featured Projects (3 Headline Projects)

Menampilkan **3 kartu studi kasus utama** dalam _grid_ 3 kolom (berisi _thumbnail_, lencana kategori, judul, 2 kalimat ringkasan dampak, _tech stack tags_, dan tombol `Read Case Study`):

1. **Telco Customer Churn & Retention Analysis** _(Tag: `Data Analysis`)_ — Analisis 7.043 akun pelanggan (_churn rate_ 26,54%) menggunakan SQL, Excel, dan Power BI (DAX).
2. **Ops and Productivity Management Tools** _(Tag: `System & Web`)_ — Pengembangan aplikasi web internal berbasis _Agile_ mulai dari penyusunan PRD, logika kalkulasi FTE, _multi-tier approval_, hingga pengujian QA manual (Python Flask, SQLAlchemy).
3. **SENTINEL — Network Monitoring & Compliance Proposal** _(Tag: `Business Plan`, `UI/UX`)_ — Rancangan solusi _Event-Driven Monitoring_ dan _UI prototype_ yang memproyeksikan penghematan **~600 jam kerja manual/bulan**.

- **Tombol Bawah Bagian:** Tombol menonjol `Explore All Projects & Archive →` yang mengarah ke `projects.html`.

### 6. Tech Stack & Tools

Dikelompokkan dalam 3 kategori rapi dengan lencana (_pill badges_):

- **Data & BI:** Microsoft Excel (XLOOKUP, Pivot, Power Query), Power BI (DAX), Looker Studio, SQL (BigQuery, MySQL, PostgreSQL).
- **System, Product & UI/UX:** PRD/BRD Documentation, Business Process Modeling, Figma, Manual QA & UAT.
- **Development & AI Foundations:** Python (Pandas, NumPy, Flask), HTML5, CSS3, JavaScript, PHP (CodeIgniter 3), Git.

### 7. Achievements & Certifications

- **Kompetisi & Penghargaan:**
  - Group Winner — Digital Leadership Academy, SheCodes Society Batch 3 (2026)
  - Best Execution Confidence — Youth Microfound National Business Plan Competition (2026)
  - Top 30 Finalist — Ericsson Hackathon (2025)
  - Semifinalist — Samsung Solve for Tomorrow (2025)
- **Kepemimpinan & Sertifikasi:** Core Team Event GDG on Campus Binus (14 acara, 250+ peserta/sesi), Education Content Lead Data Science Club (12 modul Python), HackerRank SQL (Basic), serta sertifikasi Dicoding (IDCamp) Data Analysis & Machine Learning.

### 8. Contact Me & Footer

- Ajakan kolaborasi/rekrutmen singkat + kartu kontak langsung (Email `darlene.prawira@gmail.com` dengan tombol _Copy Email_ sekali klik, tautan LinkedIn, dan GitHub).
- Footer sederhana dengan hak cipta dan navigasi cepat kembali ke atas (_Back to Top_).

---

## 4. Spesifikasi Halaman Arsip (`projects.html`) & Studi Kasus (`project-detail.html`)

### A. Logika Filter Kategori di `projects.html`

- **Tombol Filter:** `ALL` (aktif secara _default_), `Data Analysis`, `System & Web`, `UI/UX`, `Business Plan`, `AI/ML`.
- **Aturan Data & Multi-Tag (`js/projects-data.js`):**
  - Semua data proyek disimpan dalam satu berkas Array of Objects JavaScript (`projects-data.js`) agar mudah ditambah atau diedit tanpa menyentuh kode HTML.
  - Setiap objek proyek memiliki properti `categories: ["..."]` (mendukung lebih dari satu kategori). Saat tombol kategori diklik, JavaScript menyaring kartu yang memiliki kategori tersebut dan menampilkan animasi transisi halus serta penghitung jumlah proyek yang tampil.
- **Daftar 11 Proyek Awal di `projects-data.js`:**
  1. _Telco Customer Churn & Retention Analysis_ (`["Data Analysis"]`)
  2. _Ops and Productivity Management Tools_ (`["System & Web"]`)
  3. _SENTINEL — Network Monitoring Solution Proposal_ (`["Business Plan", "UI/UX"]`)
  4. _Kimia Farma Business Performance Analysis_ (`["Data Analysis"]`)
  5. _OTAA Dynamic FTE Monitoring Dashboard_ (`["Data Analysis"]`)
  6. _SLIM Internal Web Application — Document Import Module_ (`["System & Web"]`)
  7. _Youth Microfound National Business Plan_ (`["Business Plan"]` — Badge: _Best Execution Confidence_)
  8. _SheCodes Society Batch 3 Project_ (`["Business Plan", "UI/UX"]` — Badge: _Group Winner_)
  9. _Ericsson Hackathon Solution Prototype_ (`["UI/UX", "Business Plan"]` — Badge: _Top 30 Finalist_)
  10. _Samsung Solve for Tomorrow Concept_ (`["Business Plan"]` — Badge: _Semifinalist_)
  11. _IDCamp Machine Learning Capstone Project_ (`["AI/ML"]`)

### B. Struktur Halaman `project-detail.html`

- Membaca parameter `?id=...` dari URL dan merender konten dari `projects-data.js` secara dinamis.
- **Struktur Konten:** Tombol `← Back to Projects`, Judul Proyek, Lencana Kategori & Prestasi, Ringkasan Peran & _Tech Stack_, Area Visual/Mockup Gambar, serta 4 blok studi kasus:
  1. **Business Problem**
  2. **Approach & My Role**
  3. **Key Artifacts / Solution**
  4. **Impact & Results**
- **Aturan Keamanan Data (NDA Guardrail):** Untuk seluruh proyek dari CIMB Niaga (_Ops Tools_, _SENTINEL_, _FTE Dashboard_, _SLIM_), dilarang mencantumkan logo perusahaan, nama sistem/vendor keamanan internal bank, maupun angka jam kerja internal yang belum dibulatkan.

---

## 5. Panduan Desain Visual (Design System)

- **Tema Warna:** _Clean Modern Light Theme_ dengan nuansa profesional:
  - Latar utama: `#F8FAFC`
  - Latar kartu: `#FFFFFF`
  - Teks utama: `#0F172A`
  - Teks sekunder: `#475569`
  - Warna aksen utama: _Deep Royal Blue_ `#2563EB`
- **Tipografi:** Google Fonts `Plus Jakarta Sans` atau `Inter`.
- **Micro-Interactions:** Efek _hover_ mengangkat kartu proyek sedikit ke atas (`translateY(-4px)`), bayangan halus (_soft box-shadow_), dan transisi halus pada tombol filter.

---

## 6. Master Prompt Siap Pakai untuk Vibe Coding

Salin teks di bawah ini dan tempelkan ke AI _coding assistant_ untuk menghasilkan struktur folder dan seluruh kode awalnya:

```text
Buatkan website portofolio personal lengkap menggunakan pure HTML5, CSS3, dan Vanilla JavaScript (tanpa framework atau library eksternal) berdasarkan spesifikasi berikut:

1. Struktur File:
   - index.html (Landing page utama)
   - projects.html (Halaman arsip semua proyek dengan filter kategori)
   - project-detail.html (Halaman detail studi kasus dinamis berbasis URL query parameter ?id=)
   - css/style.css (Styling modern, responsif, menggunakan CSS variables, Flexbox & Grid)
   - js/projects-data.js (Database array of objects berisi data proyek)
   - js/main.js (Logika navbar sticky & mobile hamburger, smooth scroll, animasi rotating/typing text di hero section, filter multi-tag di projects.html, copy email, dan rendering dinamis di project-detail.html)

2. Detail Konten & Bagian di index.html (urut dari atas ke bawah):
   - Sticky Navbar: Logo "Darlene.", link (About, Experience, Projects, Achievements), tombol "Contact Me".
   - Hero Section: Teks pembuka "Hi, I'm Darlene Hegan Prawira — Computer Science Final-Year Student &" diikuti animasi teks berganti otomatis antara "Data Analyst", "IT Business & System Analyst", dan "Aspiring AI & Software Builder". Sertakan ringkasan 2 kalimat, tombol "View Featured Work", tombol "Download CV", serta link LinkedIn dan GitHub.
   - About & Core Capabilities: Ringkasan profil mahasiswa tingkat akhir Computer Science Binus University (IPK 3.70/4.00) + 3 kartu kapabilitas utama (Data & Business Intelligence, Product & System Analysis, UI/UX & Web Prototyping).
   - Work Experience: PT Bank CIMB Niaga Tbk — Operations, Technology, Analytics, & AI Management Office Intern (May 2026 – Nov 2026) dengan 2 bullet pencapaian utama (studi etnografi & time-motion 50+ aktivitas operasional dengan rata-rata produktivitas 110.9%, serta peran penghubung analitis antara Operations & IT).
   - Featured Projects (3 Headline Projects): Menampilkan 3 kartu proyek unggulan (Telco Customer Churn & Retention Analysis, Ops and Productivity Management Tools, dan SENTINEL — Network Monitoring & Compliance Proposal) dengan tombol "Read Case Study" yang mengarah ke project-detail.html?id=... serta tombol besar di bawahnya "Explore All Projects & Archive →" menuju projects.html.
   - Tech Stack & Tools: Dikelompokkan menjadi 3 kategori (Data & BI, System/Product & UI/UX, Development & AI Foundations).
   - Achievements & Certifications: Daftar penghargaan (SheCodes Society Batch 3 Group Winner, Youth Microfound Best Execution Confidence, Ericsson Hackathon Top 30 Finalist, Samsung Solve for Tomorrow Semifinalist), organisasi (GDG on Campus, Data Science Club), dan sertifikasi (HackerRank SQL, Dicoding IDCamp).
   - Contact Me & Footer: Email darlene.prawira@gmail.com dengan fitur tombol "Copy Email", link LinkedIn & GitHub, dan footer.

3. Detail Fitur di projects.html:
   - Tombol filter kategori interaktif: ALL, Data Analysis, System & Web, UI/UX, Business Plan, AI/ML.
   - Mendukung multi-tag (satu proyek bisa memiliki lebih dari satu kategori).
   - Tampilkan seluruh 11 proyek awal di js/projects-data.js (termasuk Kimia Farma, OTAA Dynamic FTE Dashboard, SLIM Document Import, proyek lomba, dan IDCamp AI/ML capstone) lengkap dengan placeholder studi kasus (Problem, Approach, Artifacts, Impact) untuk project-detail.html.

Pastikan kode rapi, modular, bebas error, responsif di desktop maupun mobile, dan menggunakan desain Light Theme yang bersih dan profesional dengan font Plus Jakarta Sans / Inter.
```
