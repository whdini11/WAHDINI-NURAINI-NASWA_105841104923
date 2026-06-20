# Docker Load Balancer Simulation 🚀

Proyek ini adalah simulasi penerapan **Load Balancer** menggunakan **Docker**, **Nginx**, dan **Node.js**. Proyek ini dibuat untuk mendemonstrasikan bagaimana load balancer mendistribusikan *traffic* atau *request* (beban) ke beberapa server (container) yang berbeda menggunakan algoritma penjadwalan tertentu.

## 📌 Algoritma Load Balancing

Proyek ini mendemonstrasikan 2 algoritma utama:
1. **Round Robin**: Nginx akan membagikan *request* secara merata dan bergiliran ke setiap server (Server 1 -> Server 2 -> Server 3 -> Server 1 -> dst).
2. **Least Connections**: Nginx akan mengirimkan *request* baru kepada server yang saat ini memiliki koneksi / antrean paling sedikit (server yang paling tidak sibuk).

## 🏗️ Arsitektur Sistem

- **3 Backend Server**: Dibangun dengan Node.js/Express. Berfungsi sebagai server aplikasi yang menerima request, memiliki ID unik, dan memiliki fitur simulasi *delay* untuk menguji beban server.
- **1 Load Balancer**: Menggunakan **Nginx**. Bertugas sebagai *reverse proxy* dan *load balancer* utama yang meneruskan *request* dari *client* ke 3 backend server.
- **Frontend Web UI**: Antarmuka web interaktif sederhana yang merender visualisasi masuknya *request* ke server secara langsung (real-time).

---

## 📸 Screenshots

*(Silakan buat folder bernama `screenshots` di proyek ini, masukkan gambar *screenshot* Anda ke dalamnya dengan nama sesuai dengan teks di bawah ini, atau ubah path gambarnya sesuai kebutuhan Anda)*

### 1. Tampilan Web UI
![Web UI Load Balancer Simulator](screenshots/web-ui.png)
*(Tambahkan gambar screenshot tampilan web `http://localhost:8888` di sini)*

### 2. Tampilan Terminal Saat Load Balancing (Round Robin & Least Conn)
![Terminal Load Balancing Log](screenshots/terminal-log.png)
*(Tambahkan gambar screenshot tampilan command prompt (CMD) saat log dari container bermunculan)*

---

## ⚙️ Persyaratan (Prerequisites)

Sebelum menjalankan proyek ini, pastikan Anda telah menginstal aplikasi berikut di komputer/laptop Anda:
- **[Docker Desktop](https://www.docker.com/products/docker-desktop)** (Pastikan dalam kondisi menyala / running)

---

## 🚀 Cara Menjalankan Proyek (How to Run)

1. Buka **Command Prompt (CMD)** atau **Terminal** di laptop Anda.
2. Pindah ke direktori folder proyek ini menggunakan perintah `cd`:
   ```bash
   cd path/ke/folder/proyek
   ```
3. Jalankan perintah Docker Compose berikut untuk melakukan *build* image dan menyalakan semua container:
   ```bash
   docker-compose up --build
   ```
4. Tunggu beberapa saat hingga proses pembuatan image selesai dan muncul log di terminal yang menandakan bahwa `Server-1`, `Server-2`, dan `Server-3` sudah berjalan.
5. Buka Web Browser (Chrome/Edge/Firefox) dan akses URL berikut:
   👉 **http://localhost:8888**

---

## 🧪 Cara Melakukan Pengujian (Testing)

Melalui antarmuka Web UI yang terbuka, Anda dapat melakukan 2 skenario pengujian:

### Skenario 1: Round Robin
1. Klik tombol **"Kirim 12 Request (Round Robin)"**.
2. Perhatikan bagian bawah (Kartu Server 1, 2, dan 3).
3. Anda akan melihat *request* masuk secara bergiliran dan adil (pola 1-2-3-1-2-3).

### Skenario 2: Least Connections
1. Klik tombol **"1. Kirim Request Berat (Delay 5 detik)"**. Request ini dirancang untuk membuat satu server menjadi sibuk agak lama.
2. Langsung dengan cepat klik tombol **"2. Kirim 10 Request Ringan (Least Conn)"**.
3. Nginx akan mendeteksi server mana yang sedang tertahan memproses request berat tadi, lalu Nginx akan dengan pintar membagikan sisa *request* ringan hanya ke **2 server lain yang sedang menganggur**.

---

## 🛑 Cara Mematikan Server

Jika Anda sudah selesai dan ingin mematikan semua *container*, Anda dapat menekan tombol `Ctrl + C` secara bersamaan pada jendela CMD tempat *container* sedang berjalan.

Atau, Anda bisa membuka jendela CMD baru di folder proyek ini dan menjalankan perintah:
```bash
docker-compose down
```

---
*Dibuat untuk keperluan Tugas Kuliah.*
