"use client";

import { useRef, useState } from "react";

const API = "http://localhost:8000";

export default function Ringkas() {
  const [teks, setTeks] = useState("");
  const [hasil, setHasil] = useState(null); // { poin: [...], kategori }
  const [memuat, setMemuat] = useState(false);
  const [galat, setGalat] = useState("");
  const pembatal = useRef(null);

  async function ringkas() {
    setGalat("");
    setHasil(null);
    setMemuat(true);
    pembatal.current = new AbortController();
    try {
      const res = await fetch(`${API}/ringkas`, {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ teks }),
        signal: pembatal.current.signal,
      });
      if (res.status === 422) {
        setGalat("Teks terlalu pendek (minimal 50 karakter) atau terlalu panjang.");
        return;
      }
      if (res.status === 502) {
        setGalat("Layanan AI gagal memberi ringkasan. Coba lagi sebentar lagi.");
        return;
      }
      if (!res.ok) throw new Error(`status ${res.status}`);
      setHasil(await res.json());
    } catch (err) {
      if (err.name === "AbortError") {
        setGalat("Permintaan dibatalkan.");
      } else {
        // Termasuk saat server FastAPI mati di tengah menunggu.
        setGalat("Tidak bisa menghubungi server. Pastikan API berjalan, lalu coba lagi.");
      }
    } finally {
      setMemuat(false);
    }
  }

  return (
    <main>
      <h1>Ringkas pengumuman</h1>
      <textarea
        value={teks}
        onChange={(e) => setTeks(e.target.value)}
        rows={8}
        cols={70}
        placeholder="Tempel teks pengumuman (minimal 50 karakter)"
      />
      <div>
        <button onClick={ringkas} disabled={memuat}>
          {memuat ? "Meringkas..." : "Ringkas"}
        </button>
        {memuat && (
          <>
            <span> Sedang memuat, perkiraan beberapa detik... </span>
            <button onClick={() => pembatal.current?.abort()}>Batalkan</button>
          </>
        )}
      </div>
      {galat && <p role="alert">{galat}</p>}
      {hasil && (
        <section>
          <p><span>Dibuat AI</span> — periksa dan edit sebelum dipakai.</p>
          <label>
            Kategori
            <input
              value={hasil.kategori}
              onChange={(e) => setHasil({ ...hasil, kategori: e.target.value })}
            />
          </label>
          {hasil.poin.map((poin, i) => (
            <div key={i}>
              <textarea
                value={poin}
                rows={2}
                cols={70}
                onChange={(e) => {
                  const baru = [...hasil.poin];
                  baru[i] = e.target.value;
                  setHasil({ ...hasil, poin: baru });
                }}
              />
            </div>
          ))}
        </section>
      )}
    </main>
  );
}
