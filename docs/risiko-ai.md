# Dua Risiko Terbesar Fitur AI untuk Portofolio Proyek

## 1. Saran kategori yang salah atau mengarang

Model bisa memilih kategori yang keliru, atau mengarang kategori di
luar daftar, sehingga proyek sulit ditemukan lewat filter.
Pengendalian: kategori dibatasi daftar tetap (Literal) dan divalidasi
Pydantic, keluaran tidak valid dibalas 502, hasil diberi label
"Dibuat AI" dan bisa diedit, dan keyakinan rendah tidak mengisi kolom
secara otomatis — manusia yang memutuskan sebelum disimpan.

## 2. Kunci API bocor dan biaya tak terkendali

Kunci yang tertempel di kode atau tangkapan layar bisa dipakai orang
lain dan menimbulkan biaya. Pengendalian: kunci hanya di .env di sisi
server (tidak pernah di frontend, kode, atau tangkapan layar),
.env tidak di-commit, mode tiruan dipakai saat pengembangan, dan bila
kunci terlanjur bocor segera cabut (revoke), buat kunci baru, lalu
simpan di .env.
