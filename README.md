# Frontend Assessment - Filter Wilayah Indonesia

Proyek ini adalah tugas seleksi (Technical Assessment) untuk posisi Frontend Developer. Aplikasi ini mengimplementasikan fitur filter wilayah bertingkat menggunakan data dummy JSON.

## 🚀 Fitur Utama
- **Cascading Filter:** Dropdown Kota/Kabupaten akan aktif setelah Provinsi dipilih, dan Kecamatan akan aktif setelah Kota dipilih.
- **URL State Persistence:** Pilihan filter disimpan di dalam URL Query Parameters. Data tidak akan hilang meskipun halaman di-refresh.
- **Breadcrumb Dinamis:** Navigasi penunjuk jalan yang berubah sesuai dengan wilayah yang dipilih.
- **Reset Filter:** Tombol untuk menghapus semua pilihan dan mengembalikan URL ke kondisi awal.
- **Responsive Design:** Tampilan modern menggunakan Tailwind CSS.

## 🛠️ Teknologi yang Digunakan
- **React 19**
- **TypeScript**
- **React Router v7** (Data Loader & Search Params)
- **Tailwind CSS v4** (Modern CSS engine)
- **Vite** (Build tool)

## 📦 Cara Menjalankan Project
1. Clone repositori ini.
2. Jalankan `npm install` untuk menginstall dependencies.
3. Jalankan `npm run dev` untuk memulai server lokal.
4. Buka `http://localhost:5173` di browser Anda.

---
*Dikerjakan oleh: Delin Herliana Pasha*