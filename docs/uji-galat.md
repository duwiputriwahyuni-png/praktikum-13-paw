# Uji Galat: Server Mati Saat Menunggu

Cara menguji: jalankan API dengan jeda buatan mode tiruan
(`LLM_TIRUAN_JEDA=10 fastapi dev main.py`), buka halaman Ringkas,
klik Ringkas, lalu matikan server FastAPI saat status "Sedang memuat"
masih tampil.

Hasil yang diharapkan dan teramati dari kode halaman: fetch gagal,
masuk ke cabang catch (bukan AbortError), dan pesan galat muncul:
"Tidak bisa menghubungi server. Pastikan API berjalan, lalu coba
lagi." Tombol Ringkas aktif lagi karena keadaan memuat dimatikan di
blok finally, jadi pengguna bisa mencoba ulang tanpa memuat ulang
halaman. Hasil lama tidak ditampilkan seolah-olah baru.
