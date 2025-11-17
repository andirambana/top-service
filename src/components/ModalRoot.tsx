import React from "react";
import type { ModalType, Employee } from "../types";

interface ModalRootProps {
  activeModal: ModalType;
  closeModal: () => void;
  msg: string;

  // shared identity
  nama: string;
  idKaryawan: string;
  setNama: (v: string) => void;
  setIdKaryawan: (v: string) => void;
  employees?: Employee[];

  // absensi
  tipe: "IN" | "OUT";
  ketAbsen: string;
  setTipe: (v: "IN" | "OUT") => void;
  setKetAbsen: (v: string) => void;
  onSubmitAbsen: (e: React.FormEvent<HTMLFormElement>) => void;
  onSubmitAbsenOut?: (e: React.FormEvent<HTMLFormElement>) => void;
  submittingAbsen?: boolean;
  submittingAbsenOut?: boolean;

  // penjualan
  nominal: string;
  ketJual: string;
  setNominal: (v: string) => void;
  setKetJual: (v: string) => void;
  onSubmitPenjualan: (e: React.FormEvent<HTMLFormElement>) => void;

  // karyawan
  newNama: string;
  newId: string;
  newJabatan: string;
  newDivisi: string;
  setNewNama: (v: string) => void;
  setNewId: (v: string) => void;
  setNewJabatan: (v: string) => void;
  setNewDivisi: (v: string) => void;
  onSubmitKaryawan: (e: React.FormEvent<HTMLFormElement>) => void;
}

export const ModalRoot: React.FC<ModalRootProps> = (props) => {
  const { activeModal, closeModal, msg } = props;
  if (!activeModal) return null;

  return (
    <div className="modal-backdrop">
      <div className="modal">
        <div className="modal-header">
          <h2>
            {activeModal === "absensi" && "Absensi Karyawan"}
            {activeModal === "absensiOut" && "Absensi Karyawan"}
            {activeModal === "penjualan" && "Input Penjualan"}
            {activeModal === "karyawan" && "Tambah Karyawan"}
          </h2>
          <button className="icon-btn" onClick={closeModal}>
            ✕
          </button>
        </div>

        {activeModal === "absensi" && (
          <form className="modal-form" onSubmit={props.onSubmitAbsen}>
            <div className="field">
              <label>Nama</label>
              <select
                value={props.nama}
                onChange={(e) => {
                  const selectedEmployee = props.employees?.find(
                    (emp) => emp.nama === e.target.value
                  );
                  if (selectedEmployee) {
                    props.setNama(selectedEmployee.nama);
                    props.setIdKaryawan(selectedEmployee.id);
                  } else {
                    props.setNama(e.target.value);
                  }
                }}
              >
                <option value="">Pilih Karyawan</option>
                {props.employees?.map((employee) => (
                  <option key={`${employee.id}-${employee.timestamp}`} value={employee.nama}>
                    {employee.nama}
                  </option>
                ))}
              </select>
            </div>
            <div className="field">
              <label>ID Karyawan</label>
              <input
                value={props.idKaryawan}
                onChange={(e) => props.setIdKaryawan(e.target.value)}
                placeholder="ID / NIK"
                readOnly
              />
            </div>
            <div className="field">
              <label>Jenis</label>
              <input
                type="text"
                value="IN (Masuk)"
                readOnly
                style={{ background: "#1f2937", color: "#9ca3af", cursor: "not-allowed" }}
              />
            </div>
            <div className="field">
              <label>Keterangan</label>
              <input
                value={props.ketAbsen}
                onChange={(e) => props.setKetAbsen(e.target.value)}
                placeholder="Telat, lembur, dinas luar, dll (opsional)"
              />
            </div>
            <button 
              type="submit" 
              className="btn-primary full"
              disabled={props.submittingAbsen}
            >
              {props.submittingAbsen ? "Menyimpan..." : "Simpan Absensi"}
            </button>
          </form>
        )}

        {activeModal === "absensiOut" && (
          <form className="modal-form" onSubmit={props.onSubmitAbsenOut}>
            <div className="field">
              <label>Nama</label>
              <input
                type="text"
                value={props.nama}
                readOnly
                style={{ background: "#1f2937", color: "#9ca3af", cursor: "not-allowed" }}
              />
            </div>
            <div className="field">
              <label>ID Karyawan</label>
              <input
                value={props.idKaryawan}
                placeholder="ID / NIK"
                readOnly
              />
            </div>
            <div className="field">
              <label>Jenis</label>
              <input
                type="text"
                value="OUT (Pulang)"
                readOnly
                style={{ background: "#1f2937", color: "#9ca3af", cursor: "not-allowed" }}
              />
            </div>
            <div className="field">
              <label>Keterangan</label>
              <input
                value={props.ketAbsen}
                onChange={(e) => props.setKetAbsen(e.target.value)}
                placeholder="Telat, lembur, dinas luar, dll (opsional)"
              />
            </div>
            <button 
              type="submit" 
              className="btn-primary full"
              disabled={props.submittingAbsenOut}
            >
              {props.submittingAbsenOut ? "Menyimpan..." : "Simpan Absensi"}
            </button>
          </form>
        )}

        {activeModal === "penjualan" && (
          <form className="modal-form" onSubmit={props.onSubmitPenjualan}>
            <div className="field">
              <label>Nama</label>
              <input
                value={props.nama}
                onChange={(e) => props.setNama(e.target.value)}
                placeholder="Nama karyawan"
              />
            </div>
            <div className="field">
              <label>ID Karyawan</label>
              <input
                value={props.idKaryawan}
                onChange={(e) => props.setIdKaryawan(e.target.value)}
                placeholder="ID / NIK"
              />
            </div>
            <div className="field">
              <label>Nominal Penjualan</label>
              <input
                value={props.nominal}
                onChange={(e) => props.setNominal(e.target.value)}
                placeholder="Contoh: 2500000"
              />
            </div>
            <div className="field">
              <label>Keterangan</label>
              <input
                value={props.ketJual}
                onChange={(e) => props.setKetJual(e.target.value)}
                placeholder="Deskripsi singkat penjualan"
              />
            </div>
            <button type="submit" className="btn-primary full">
              Simpan Penjualan
            </button>
          </form>
        )}

        {activeModal === "karyawan" && (
          <form className="modal-form" onSubmit={props.onSubmitKaryawan}>
            <div className="field">
              <label>Nama</label>
              <input
                value={props.newNama}
                onChange={(e) => props.setNewNama(e.target.value)}
                placeholder="Nama karyawan"
              />
            </div>
            <div className="field">
              <label>ID Karyawan</label>
              <input
                value={props.newId}
                onChange={(e) => props.setNewId(e.target.value)}
                placeholder="ID / NIK"
              />
            </div>
            <div className="field">
              <label>Jabatan</label>
              <input
                value={props.newJabatan}
                onChange={(e) => props.setNewJabatan(e.target.value)}
                placeholder="Jabatan (opsional)"
              />
            </div>
            <div className="field">
              <label>Divisi</label>
              <input
                value={props.newDivisi}
                onChange={(e) => props.setNewDivisi(e.target.value)}
                placeholder="Divisi (opsional)"
              />
            </div>
            <button type="submit" className="btn-primary full">
              Simpan Karyawan
            </button>
          </form>
        )}

        {msg && <p className="message">{msg}</p>}
      </div>
    </div>
  );
};
