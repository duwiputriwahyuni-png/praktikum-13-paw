# Praktikum 13 PAW — AI pada Aplikasi Web

IF25-22014 Pengembangan Aplikasi Web · Teknik Informatika, Institut Teknologi Sumatera

- Nama: Duwi Putri Wahyuni
- NIM: 124140049 (A = 9, B = 4)
- Tema UTS: Portofolio proyek (referensi: https://github.com/duwiputrii/uts-paw)
- Fitur AI: saran kategori proyek dan ringkas pengumuman

## Menjalankan

```bash
cp .env.example .env   # LLM_MODE=tiruan untuk tanpa model/kunci
pip install -r requirements.txt
fastapi dev main.py
```

Dokumentasi API: http://localhost:8000/docs
Kunci API hanya di `.env`, tidak pernah di-commit.
