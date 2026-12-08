import { useRef, useState } from 'react'

// Komponen saran kategori untuk form Tambah proyek website UTS.
// Menampilkan keadaan memuat, tombol Batal, label AI, dan hasil yang
// bisa diedit; keyakinan rendah tidak mengisi kategori otomatis.
const API = 'http://localhost:8000'
const KATEGORI = [
  'Produktivitas', 'Kuliner', 'Keuangan', 'E-Commerce',
  'Pendidikan', 'Utilitas', 'Layanan', 'Portofolio',
]

export default function SaranKategori({ judul, teknologi, kategori, setKategori }) {
  const [saran, setSaran] = useState(null)
  const [memuat, setMemuat] = useState(false)
  const [galat, setGalat] = useState('')
  const pembatal = useRef(null)

  async function mintaSaran() {
    setGalat('')
    setSaran(null)
    setMemuat(true)
    pembatal.current = new AbortController()
    try {
      const res = await fetch(`${API}/saran-kategori`, {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ judul, teknologi }),
        signal: pembatal.current.signal,
      })
      if (res.status === 502) {
        setGalat('Layanan AI gagal memberi saran. Pilih kategori sendiri ya.')
        return
      }
      if (!res.ok) throw new Error(`status ${res.status}`)
      const data = await res.json()
      setSaran(data)
      if (data.keyakinan >= 0.6) setKategori(data.kategori)
    } catch (err) {
      setGalat(err.name === 'AbortError'
        ? 'Permintaan dibatalkan.'
        : 'Tidak bisa menghubungi server. Pilih kategori sendiri ya.')
    } finally {
      setMemuat(false)
    }
  }

  return (
    <div>
      <label>
        Kategori
        <select value={kategori} onChange={(e) => setKategori(e.target.value)}>
          <option value="">Pilih kategori</option>
          {KATEGORI.map((k) => <option key={k} value={k}>{k}</option>)}
        </select>
      </label>
      <button type="button" onClick={mintaSaran} disabled={memuat}>
        {memuat ? 'Meminta saran...' : 'Minta saran AI'}
      </button>
      {memuat && (
        <>
          <span> Sedang memuat, perkiraan beberapa detik... </span>
          <button type="button" onClick={() => pembatal.current?.abort()}>
            Batalkan
          </button>
        </>
      )}
      {galat && <p role="alert">{galat}</p>}
      {saran && (
        <p>
          <span>Dibuat AI</span>
          {saran.keyakinan < 0.6
            ? ` — keyakinan rendah (${saran.keyakinan}), silakan pilih sendiri. `
            : ` — keyakinan ${saran.keyakinan}. `}
          Saran: {saran.kategori}. {saran.alasan} Hasil bisa diedit di
          pilihan kategori di atas sebelum disimpan.
        </p>
      )}
    </div>
  )
}
