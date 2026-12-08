from fastapi.testclient import TestClient

from main import app

client = TestClient(app)


def test_saran_kategori_keuangan():
    r = client.post("/saran-kategori", json={
        "judul": "Dashboard Pencatat Keuangan Mahasiswa",
        "teknologi": "Vue.js, Chart.js, Laravel",
    })
    assert r.status_code == 200
    data = r.json()
    assert data["kategori"] == "Keuangan"
    assert 0 <= data["keyakinan"] <= 1


def test_saran_kategori_keyakinan_rendah():
    r = client.post("/saran-kategori", json={
        "judul": "Proyek Xyz", "teknologi": "Sesuatu",
    })
    assert r.status_code == 200
    assert r.json()["keyakinan"] < 0.6
