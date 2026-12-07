# PT Nusantara Logistik

Portal HRD untuk mengelola berkas pelamar di **Nextcloud**.


## Login
Akun awal: **admin / admin123** (bisa membuka Panel Admin) dan **user / user123**.
Data pengguna dan log aktivitas disimpan di `DATA_DIR/db.json`. Panel Admin menampilkan aktivitas secara langsung (real-time).

## Kebutuhan
- Node.js 20 atau lebih baru
- Nextcloud dengan folder **CV-Pelamar** dan **Hasil-Wawancara**

## Konfigurasi
Semua pengaturan ada di file `.env`.

## Menjalankan tanpa Docker
```
npm install
npm start
```
Aplikasi berjalan di port **5003**. Endpoint cek kesehatan: `/health`.

## Tugas
Repository ini **belum memiliki Dockerfile** dan **konfigurasinya belum benar**.
Perbaiki konfigurasi, tulis Dockerfile, lalu jalankan aplikasi sebagai container.
