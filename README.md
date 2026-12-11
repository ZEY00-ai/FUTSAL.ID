# FUTSAL.ID

> **\[EN\]** An all-in-one futsal ecosystem web platform featuring real-time court reservations, zero-login open match (*mabar*) cost-splitting, sparring matchmaking, live pitchside scoreboards, and seasonal player leaderboards.
>
> **\[ID\]** Platform web ekosistem futsal terpadu yang mencakup reservasi lapangan *real-time*, pembagian biaya *mabar* tanpa login, *sparring matchmaking*, papan skor langsung di pinggir lapangan, serta *leaderboard* musiman pemain.

## Language / Bahasa

* [English Version](#english)

* [Versi Bahasa Indonesia](#bahasa-indonesia)

## English

### Core Features

* **Live Court Reservation:** Multi-venue booking schedule with real-time slot locking (Redis) to prevent double bookings.

* **Zero-Login Open Mabar:** Shareable match links for open sessions with automatic per-player cost-splitting and balanced team shuffle.

* **Sparring Matchmaking:** Find and challenge opponent teams based on skill tier, location, and preferred kick-off time.

* **Live Pitchside Scoreboard:** Real-time match timer and live stat logging (goals, assists, saves, and Man of the Match).

* **Seasonal Leaderboards & Public Stats:** Track top scorers, playmakers, and goalkeepers across seasons—accessible via public player profiles.

### Repository Structure

```
FUTSAL.ID/
├── backend/       # Laravel REST API, business logic, & Redis concurrency lock
├── frontend/      # React + Tailwind CSS (Dark Neobrutalism UI)
├── .gitignore     # Root ignore rules for monorepo
└── README.md

```

### Tech Stack

* **Frontend:** React (JavaScript), Tailwind CSS, Vite

* **Backend:** Laravel (PHP), Service-Repository Pattern

* **Database & Caching:** MySQL / PostgreSQL, Redis (slot locking & live scoreboard state)

### Local Setup (Manual)

#### 1. Clone Repository

```
git clone https://github.com/ZEY00-ai/FUTSAL.ID.git
cd FUTSAL.ID

```

#### 2. Backend Setup (Laravel)

```
cd backend
composer install
cp .env.example .env
php artisan key:generate

```

Configure your database and Redis credentials inside `backend/.env`, then run migrations:

```
php artisan migrate --seed
php artisan serve

```

*Backend runs on `http://localhost:8000`.*

#### 3. Frontend Setup (React)

Open a new terminal window:

```
cd frontend
npm install
cp .env.example .env
npm run dev

```

*Frontend runs on `http://localhost:5173`.*

## Bahasa Indonesia

### Fitur Utama

* **Reservasi Lapangan Real-Time:** Jadwal pemesanan multi-GOR dengan penguncian slot sementara (*Redis slot locking*) untuk mencegah bentrok jadwal (*double booking*).

* **Open Mabar Tanpa Login:** Tautan *mabar* yang mudah dibagikan lengkap dengan kalkulasi patungan biaya otomatis per pemain dan pengacakan tim yang seimbang.

* **Sparring Matchmaking:** Cari dan tantang tim lawan berdasarkan tingkat permainan, lokasi GOR, dan jam bermain.

* **Live Pitchside Scoreboard:** Pencatatan skor dan statistik pertandingan secara langsung di pinggir lapangan (gol, *assist*, penyelamatan kiper, hingga *Man of the Match*).

* **Leaderboard Musiman & Statistik Publik:** Pemeringkatan top skor, *playmaker*, dan kiper terbaik setiap musim yang dapat diakses publik tanpa perlu akun.

### Struktur Repository

```
FUTSAL.ID/
├── backend/       # Laravel REST API, logika bisnis, & Redis slot locking
├── frontend/      # React + Tailwind CSS (Antarmuka Dark Neobrutalism)
├── .gitignore     # Aturan pengecualian file monorepo
└── README.md

```

### Teknologi yang Digunakan

* **Frontend:** React (JavaScript), Tailwind CSS, Vite

* **Backend:** Laravel (PHP), Arsitektur Service-Repository

* **Database & Cache:** MySQL / PostgreSQL, Redis (*slot locking* & *state* papan skor langsung)

### Cara Menjalankan di Lokal (Manual)

#### 1. Clone Repository

```
git clone https://github.com/ZEY00-ai/FUTSAL.ID.git
cd FUTSAL.ID
```

#### 2. Setup Backend (Laravel)

```
cd backend
composer install
cp .env.example .env
php artisan key:generate
```

Sesuaikan konfigurasi database dan Redis pada file `backend/.env`, lalu jalankan migrasi:

```
php artisan migrate --seed
php artisan serve
```

*Backend berjalan di `http://localhost:8000`.*

#### 3. Setup Frontend (React)

Buka terminal baru:

```
cd frontend
npm install
cp .env.example .env
npm run dev
```

*Frontend berjalan di `http://localhost:5173`.*

## Author

Developed by **Daffa Abrar** ([@ZEY00-ai](https://github.com/ZEY00-ai))