# FUTSAL.ID — Frontend

> **\[EN\]** Client-side web application for FUTSAL.ID built with React, Vite, and Tailwind CSS featuring a Dark Neobrutalism interface for court reservations, open match (*mabar*) management, sparring matchmaking, live pitchside scoreboards, and public player leaderboards.
>
> **\[ID\]** Aplikasi web sisi klien untuk FUTSAL.ID yang dibangun menggunakan React, Vite, dan Tailwind CSS dengan antarmuka Dark Neobrutalism untuk reservasi lapangan, manajemen *open mabar*, *sparring matchmaking*, papan skor langsung di pinggir lapangan, serta *leaderboard* pemain publik.

## Language / Bahasa

* [English Version](#english)

* [Versi Bahasa Indonesia](#bahasa-indonesia)

## English

### Key Views & Modules

* **Court Booking & Schedule Grid:** Interactive venue schedule selector with real-time slot lock countdowns and booking checkout.

* **Open Mabar Room (Zero-Login):** Shareable public match room with live participant list, automatic per-player fee split calculation, and balanced team generator.

* **Sparring Hub:** Matchmaking board to post, browse, and accept sparring challenges filtered by skill tier and schedule.

* **Live Pitchside Scoreboard:** Mobile-friendly match timer and pitchside action logger (goals, assists, saves, and Man of the Match voting).

* **Leaderboards & Player Profiles:** Public seasonal rankings for top scorers, playmakers, and goalkeepers alongside individual match history.

### Directory Structure

```
frontend/
├── public/              # Static assets & favicons
├── src/
│   ├── assets/          # Local images, icons, and fonts
│   ├── components/      # Reusable UI primitives & layout components
│   ├── pages/           # Route-level views (Booking, Mabar, Sparring, Live, Leaderboard)
│   ├── services/        # Axios/Fetch API client & endpoint wrappers
│   ├── hooks/           # Custom React hooks
│   ├── utils/           # Formatting, cost-split calculators, & helper functions
│   ├── App.jsx          # Main router & layout shell
│   └── main.jsx         # Application entry point
├── .env.example         # Environment variable template
├── index.html
├── package.json
├── tailwind.config.js
└── vite.config.js

```

### Tech Stack

* **Framework:** React (Vite)

* **Styling:** Tailwind CSS (Custom Dark Neobrutalism tokens: high-contrast borders, hard offset shadows, dark slate surfaces)

* **Routing & HTTP:** React Router, Axios / Fetch API

### Local Development Setup

#### 1. Prerequisites

* Node.js `>= 18.x`

* npm `>= 9.x`

* Running instance of the FUTSAL.ID Laravel Backend (`http://localhost:8000`)

#### 2. Installation

```
cd frontend
npm install

```

#### 3. Environment Configuration

Create a `.env` file in the `frontend/` directory (or copy from `.env.example` if available):

```
VITE_API_URL=http://localhost:8000/api

```

#### 4. Run Development Server

```
npm run dev

```

The application will be available at `http://localhost:5173`.

#### 5. Production Build

```
npm run build
npm run preview

```

## Bahasa Indonesia

### Modul & Halaman Utama

* **Grid Jadwal & Reservasi Lapangan:** Pemilih jadwal GOR interaktif lengkap dengan hitung mundur penguncian slot (*slot lock*) dan alur pembayaran pemesanan.

* **Ruang Open Mabar (Tanpa Login):** Halaman pertandingan publik yang dapat dibagikan via tautan, berisi daftar peserta langsung, kalkulasi otomatis patungan biaya per pemain, dan pengacak tim seimbang.

* **Sparring Hub:** Papan pencarian lawan tanding untuk membuat, mencari, dan menerima tantangan *sparring* berdasarkan tingkat permainan dan jadwal.

* **Live Pitchside Scoreboard:** Pengatur waktu pertandingan dan pencatat statistik langsung yang ramah layar ponsel di pinggir lapangan (gol, *assist*, penyelamatan kiper, dan pemilihan *Man of the Match*).

* **Leaderboard & Profil Pemain:** Peringkat musiman publik untuk top skor, *playmaker*, dan kiper terbaik beserta riwayat statistik individu.

### Struktur Direktori

```
frontend/
├── public/              # Aset statis & favicon
├── src/
│   ├── assets/          # Gambar lokal, ikon, dan font
│   ├── components/      # Komponen UI reusable & komponen tata letak
│   ├── pages/           # Halaman utama (Booking, Mabar, Sparring, Live, Leaderboard)
│   ├── services/        # Klien API (Axios/Fetch) & pemanggil endpoint backend
│   ├── hooks/           # Custom React hooks
│   ├── utils/           # Pemformatan data, kalkulator patungan, & fungsi bantu
│   ├── App.jsx          # Konfigurasi rute utama & kerangka halaman
│   └── main.jsx         # Titik masuk utama aplikasi
├── .env.example         # Template variabel lingkungan
├── index.html
├── package.json
├── tailwind.config.js
└── vite.config.js

```

### Teknologi yang Digunakan

* **Framework:** React (Vite)

* **Styling:** Tailwind CSS (Desain Dark Neobrutalism: garis tepi kontras tinggi, bayangan tegas, dan palet warna gelap)

* **Routing & HTTP:** React Router, Axios / Fetch API

### Cara Menjalankan di Lokal

#### 1. Prasyarat

* Node.js `>= 18.x`

* npm `>= 9.x`

* Backend Laravel FUTSAL.ID sudah berjalan (`http://localhost:8000`)

#### 2. Instalasi Dependensi

```
cd frontend
npm install
```

#### 3. Konfigurasi Environment

Buat file `.env` di dalam folder `frontend/` (atau salin dari `.env.example` jika tersedia):

```
VITE_API_URL=http://localhost:8000/api
```

#### 4. Jalankan Server Development

```
npm run dev
```

Aplikasi dapat diakses melalui `http://localhost:5173`.

#### 5. Build Produksi

```
npm run build
npm run preview
```

## Author

Developed by **Daffa Abrar** ([@ZEY00-ai](https://github.com/ZEY00-ai))