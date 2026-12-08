# Analisis Fitur Website UTS — Portofolio Proyek

## Bagian 1 Soal 1: fitur ML vs aturan biasa

Fitur yang cocok untuk machine learning: **saran kategori proyek**.
Saat pengguna mengisi judul dan teknologi proyek baru, model menebak
kategorinya (Produktivitas, Kuliner, Keuangan, E-Commerce, Pendidikan,
Utilitas, Layanan, Portofolio). Tebakan ini tidak bisa ditulis sebagai
aturan tetap karena judul proyek sangat beragam dan kata kuncinya
tumpang tindih, misalnya "aplikasi catatan keuangan" bisa masuk
Produktivitas atau Keuangan.

Fitur yang cukup dengan aturan biasa: **filter kategori dan statistik
kategori**. Keduanya pasti dan sederhana: tampilkan item yang
kategorinya sama dengan pilihan pengguna, lalu hitung jumlah item per
kategori. Hasilnya harus tepat, bukan tebakan, jadi aturan biasa lebih
murah, cepat, dan mudah diuji daripada model.
