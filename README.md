# Sistem Pendukung Keputusan (SPK) - Metode MFEP

Aplikasi web Sistem Pendukung Keputusan menggunakan Metode Multifactor Evaluation Process (MFEP) untuk Seleksi Penerimaan Siswa Baru.

## Deskripsi

Aplikasi ini membantu dalam proses seleksi penerimaan siswa baru dengan menggunakan metode MFEP. Sistem memungkinkan pengguna untuk:

1. Menentukan kriteria penilaian beserta bobotnya
2. Memasukkan alternatif (calon siswa)
3. Memberikan nilai untuk setiap alternatif pada setiap kriteria
4. Menghitung dan menampilkan hasil ranking berdasarkan skor MFEP

## Fitur

- ✅ Input kriteria dan bobot yang dapat disesuaikan
- ✅ Input alternatif yang fleksibel
- ✅ Input nilai untuk setiap alternatif pada setiap kriteria
- ✅ Perhitungan otomatis menggunakan rumus MFEP
- ✅ Tampilan hasil ranking yang informatif
- ✅ Detail perhitungan untuk transparansi
- ✅ UI yang modern dan responsif
- ✅ Validasi input yang komprehensif

## Cara Menjalankan di Localhost

### Metode 1: Menggunakan Live Server (Recommended)

1. Install extension "Live Server" di VS Code
2. Klik kanan pada file `index.html`
3. Pilih "Open with Live Server"

### Metode 2: Menggunakan PHP Built-in Server

1. Pastikan PHP sudah terinstall di komputer Anda
2. Buka terminal/command prompt
3. Navigate ke folder project
4. Jalankan perintah:
```bash
php -S localhost:8000
```
5. Buka browser dan akses: `http://localhost:8000`

### Metode 3: Menggunakan XAMPP/WAMP

1. Install XAMPP atau WAMP
2. Copy folder project ke `htdocs` (XAMPP) atau `www` (WAMP)
3. Start Apache server
4. Buka browser dan akses: `http://localhost/spk-mfep`

### Metode 4: Menggunakan Python SimpleHTTPServer

1. Pastikan Python sudah terinstall
2. Buka terminal/command prompt
3. Navigate ke folder project
4. Jalankan perintah:
```bash
python -m http.server 8000
```
5. Buka browser dan akses: `http://localhost:8000`

## Cara Menggunakan

1. **Step 1: Input Kriteria dan Bobot**
   - Masukkan nama kriteria (contoh: Nilai Raport, Nilai Ujian, Prestasi)
   - Masukkan bobot untuk setiap kriteria (dalam persen)
   - Pastikan total bobot = 100%
   - Klik "Tambah Kriteria" jika perlu menambah kriteria
   - Klik "Lanjut ke Step 2" setelah selesai

2. **Step 2: Input Alternatif**
   - Masukkan nama alternatif/calon siswa
   - Klik "Tambah Alternatif" jika perlu menambah alternatif
   - Klik "Lanjut ke Step 3" setelah selesai

3. **Step 3: Input Nilai**
   - Masukkan nilai untuk setiap alternatif pada setiap kriteria
   - Nilai menggunakan skala 0-100
   - Pastikan semua nilai sudah terisi
   - Klik "Hitung & Lihat Hasil" untuk melihat hasil

4. **Step 4: Hasil Perhitungan**
   - Lihat ranking hasil perhitungan MFEP
   - Lihat detail perhitungan untuk setiap alternatif
   - Gunakan "Reset & Mulai Lagi" untuk memulai perhitungan baru

## Rumus MFEP

**Nilai Normalisasi** = Nilai / Nilai Maksimum (100)

**Skor Kriteria** = Bobot Kriteria × Nilai Normalisasi

**Total Skor** = Σ (Skor semua kriteria)

## Struktur Folder

```
spk-mfep/
│
├── index.html              # Halaman utama
├── README.md               # Dokumentasi
│
└── assets/
    ├── css/
    │   └── style.css       # Styling aplikasi
    └── js/
        └── script.js       # Logika aplikasi dan perhitungan MFEP
```

## Teknologi yang Digunakan

- HTML5
- CSS3 (dengan Gradient dan Animations)
- JavaScript (Vanilla JS)
- Responsive Design

## Browser Support

Aplikasi ini dapat dijalankan di semua browser modern:
- Chrome (Recommended)
- Firefox
- Safari
- Edge

## Lisensi

Project ini dibuat untuk tujuan pendidikan dan dapat digunakan bebas.

## Author

Dibuat berdasarkan metode MFEP dari jurnal penelitian:
"Penerapan Metode MFEP Seleksi Penerimaan Siswa Baru Pada MTS Darul Fallah"
Jurnal SAINTIKOM Volume 22, Nomor 2, Agustus 2023

## Catatan

- Semua data diinput dan diproses di client-side (browser)
- Data tidak disimpan secara permanen (akan hilang saat refresh)
- Untuk produksi, disarankan menambahkan backend untuk penyimpanan data

