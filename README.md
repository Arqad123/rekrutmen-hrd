# PT Nusantara Logistik

Portal HRD untuk mengelola berkas pelamar di **Nextcloud**.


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
