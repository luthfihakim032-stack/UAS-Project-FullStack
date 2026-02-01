# Web3 Full-Stack Transaction Dashboard

Halo! Tolong dibaca ya gaisss.. Ini adalah aplikasi web sederhana yang menghubungkan dunia web tradisional (Full-stack) dengan teknologi Blockchain. Aplikasi ini memungkinkan pengguna untuk melihat saldo dompet kripto mereka dan daftar transaksi sekaligus. oke dibawah ini cara-caranya ya gaisss..

## Teknologi yang Digunakan
- **Frontend**: React.js & Ethers.js (untuk koneksi ke dompet MetaMask).
- **Backend**: Node.js & Express.js (untuk menyediakan API transaksi dummy).
- **Blockchain**: Ethereum Sepolia Testnet.
- **Styling**: CSS Modern (Flexbox & Grid) agar tampilan responsif di HP maupun Laptop.

---

## Cara Menjalankan Proyek

### 1. Persiapan Awal
Pastikan teman-teman sudah menginstal:
* [Node.js](https://nodejs.org/)
* Browser Extension [MetaMask](https://metamask.io/)

### 2. Jalankan Backend
Buka terminal baru, masuk ke folder backend, lalu jalankan perintah:
```bash
cd backend
npm install
node server.js

### 3. Jalankan frontend
Pastikan terminalnya berbeda dengan backend
cd frontend
npm install
npm start

Setelah berhasil semuanya maka tapilan web otomatis terbuka di  http://localhost:3000