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

## Bagian 1 Soal 2: jenis tugas, masukan, keluaran fitur ML

- Jenis tugas: klasifikasi teks (satu label dari daftar kategori tetap).
- Masukan: judul proyek dan teknologi, contoh
  "Dashboard Pencatat Keuangan Mahasiswa" + "Vue.js, Chart.js".
- Keluaran: kategori terpilih dari daftar tetap, nilai keyakinan
  0 sampai 1, dan alasan singkat, contoh
  {"kategori": "Keuangan", "keyakinan": 0.92,
   "alasan": "Judul menyebut pencatat keuangan"}.
- Keluaran divalidasi Pydantic (kategori harus dari daftar Literal),
  sehingga aplikasi tidak pernah menerima kategori karangan model.

## Bagian 1 Soal 3: bila keyakinan model rendah

Bila keyakinan di bawah 0,6, aplikasi tidak mengisi kategori secara
otomatis. Yang ditampilkan: label "Dibuat AI — keyakinan rendah",
saran kategori tetap terlihat tetapi kolom kategori dibiarkan untuk
dipilih sendiri oleh pengguna, dan tombol simpan tetap bisa dipakai
setelah pengguna memilih. Manusia yang memutuskan, model hanya
memberi saran, karena kategori yang salah membuat proyek sulit
ditemukan lewat filter.
