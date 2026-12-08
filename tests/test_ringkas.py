from fastapi.testclient import TestClient

from main import app

client = TestClient(app)

TEKS_PANJANG = (
    "Pengumuman untuk seluruh mahasiswa Teknik Informatika ITERA: "
    "perkuliahan Pengembangan Aplikasi Web pertemuan berikutnya "
    "dilaksanakan seperti biasa di laboratorium komputer, dan setiap "
    "kelompok diminta membawa laptop serta menyiapkan repositori "
    "proyeknya untuk ditinjau bersama dosen pengampu."
)


def test_teks_terlalu_pendek_422():
    # Teks di bawah 50 karakter ditolak validasi Pydantic sebelum handler.
    r = client.post("/ringkas", json={"teks": "Halo, ini pengumuman singkat."})
    assert r.status_code == 422
    assert r.json()["detail"][0]["loc"] == ["body", "teks"]


def test_ringkas_mode_tiruan_valid():
    r = client.post("/ringkas", json={"teks": TEKS_PANJANG})
    assert r.status_code == 200
    data = r.json()
    assert 1 <= len(data["poin"]) <= 3
    assert data["kategori"] in (
        "pengumuman", "akademik", "kemahasiswaan", "lomba", "lainnya")
