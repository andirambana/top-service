import { useEffect, useState } from "react";

const API_URL = import.meta.env.VITE_API_URL as string;

interface OnDuty {
  id: string;
  nama: string;
  tipe: string;
}

export default function AbsensiPage() {
  const [nama, setNama] = useState("");
  const [idKaryawan, setIdKaryawan] = useState("");
  const [tipe, setTipe] = useState<"IN" | "OUT">("IN");
  const [ketAbsen, setKetAbsen] = useState("");

  const [nominal, setNominal] = useState("");
  const [ketJual, setKetJual] = useState("");

  const [onDuty, setOnDuty] = useState<OnDuty[]>([]);
  const [msg, setMsg] = useState("");

  const submitAbsen = async () => {
    setMsg("");
    if (!nama || !idKaryawan) {
      setMsg("Nama dan ID wajib diisi");
      return;
    }

    const params = new URLSearchParams({
      action: "absen",
      nama,
      id: idKaryawan,
      tipe,
      keterangan: ketAbsen,
    });

    const res = await fetch(API_URL, {
      method: "POST",
      body: params,
    });

    const json = await res.json();
    setMsg(
      json.message ||
        (json.success ? "Berhasil simpan absensi" : "Gagal simpan absensi")
    );
  };

  const submitPenjualan = async () => {
    setMsg("");
    if (!nama || !idKaryawan || !nominal) {
      setMsg("Nama, ID dan nominal wajib diisi");
      return;
    }

    const params = new URLSearchParams({
      action: "jual",
      nama,
      id: idKaryawan,
      nominal,
      keterangan: ketJual,
    });

    const res = await fetch(API_URL, {
      method: "POST",
      body: params,
    });

    const json = await res.json();
    setMsg(
      json.message ||
        (json.success ? "Berhasil simpan penjualan" : "Gagal simpan penjualan")
    );
  };

  const loadOnDuty = async () => {
    const res = await fetch(`${API_URL}?action=onDuty`);
    const json = await res.json();
    if (json.success) {
      setOnDuty(json.data || []);
    }
  };

  useEffect(() => {
    loadOnDuty();
    const id = setInterval(loadOnDuty, 30000);
    return () => clearInterval(id);
  }, []);

  return (
    <div
      style={{ maxWidth: 600, margin: "16px auto", fontFamily: "sans-serif" }}
    >
      <h2>Absensi & Penjualan</h2>

      <div
        style={{
          border: "1px solid #ddd",
          padding: 12,
          borderRadius: 8,
          marginBottom: 16,
        }}
      >
        <h3>Data Karyawan</h3>
        <label>Nama</label>
        <input value={nama} onChange={(e) => setNama(e.target.value)} />
        <label>ID Karyawan</label>
        <input
          value={idKaryawan}
          onChange={(e) => setIdKaryawan(e.target.value)}
        />
      </div>

      <div
        style={{
          border: "1px solid #ddd",
          padding: 12,
          borderRadius: 8,
          marginBottom: 16,
        }}
      >
        <h3>Absensi</h3>
        <label>Jenis</label>
        <select
          value={tipe}
          onChange={(e) => setTipe(e.target.value as "IN" | "OUT")}
        >
          <option value="IN">IN (Masuk)</option>
          <option value="OUT">OUT (Pulang)</option>
        </select>
        <label>Keterangan</label>
        <input value={ketAbsen} onChange={(e) => setKetAbsen(e.target.value)} />
        <button onClick={submitAbsen}>Simpan Absensi</button>
      </div>

      <div
        style={{
          border: "1px solid #ddd",
          padding: 12,
          borderRadius: 8,
          marginBottom: 16,
        }}
      >
        <h3>Penjualan</h3>
        <label>Nominal</label>
        <input value={nominal} onChange={(e) => setNominal(e.target.value)} />
        <label>Keterangan</label>
        <input value={ketJual} onChange={(e) => setKetJual(e.target.value)} />
        <button onClick={submitPenjualan}>Simpan Penjualan</button>
      </div>

      <div style={{ border: "1px solid #ddd", padding: 12, borderRadius: 8 }}>
        <h3>Sedang Bertugas (On Duty Hari Ini)</h3>
        {onDuty.length === 0 && <div>Belum ada yang on duty</div>}
        <ul>
          {onDuty.map((o) => (
            <li key={o.id}>
              {o.nama} ({o.id}) - {o.tipe}
            </li>
          ))}
        </ul>
      </div>

      {msg && <p style={{ marginTop: 8 }}>{msg}</p>}
    </div>
  );
}
