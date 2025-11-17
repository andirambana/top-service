import React, { useEffect, useState } from "react";
import "./App.css";
import type { OnDuty, ModalType, WeeklyHistoryItem, Employee, PageType } from "./types";
import { Topbar } from "./components/Topbar";
import { OnDutyList } from "./components/OnDutyList";
import { BottomNav } from "./components/BottomNav";
import { ModalRoot } from "./components/ModalRoot";
import { SidebarMenu } from "./components/SidebarMenu";
import { WeeklyHistory } from "./components/WeeklyHistory";
import { EmployeeList } from "./components/EmployeeList";

const API_URL = import.meta.env.VITE_API_URL as string;

function formatTodayLabel() {
  const d = new Date();
  const dateStr = d.toLocaleDateString("en-GB");
  const weekdayNames = ["Minggu", "Senin", "Selasa", "Rabu", "Kamis", "Jumat", "Sabtu"];
  const weekday = weekdayNames[d.getDay()];
  return `${dateStr} | ${weekday}`;
}

function App() {
  const [todayLabel] = useState(formatTodayLabel());
  const [onDuty, setOnDuty] = useState<OnDuty[]>([]);
  const [loadingOnDuty, setLoadingOnDuty] = useState(false);
  const [weeklyHistory, setWeeklyHistory] = useState<WeeklyHistoryItem[]>([]);
  const [loadingWeeklyHistory, setLoadingWeeklyHistory] = useState(false);
  const [employees, setEmployees] = useState<Employee[]>([]);
  const [loadingEmployees, setLoadingEmployees] = useState(false);
  const [sidebarOpen, setSidebarOpen] = useState(false);
  const [activePage, setActivePage] = useState<PageType>("dutyList");
  const [submittingAbsen, setSubmittingAbsen] = useState(false);
  const [submittingAbsenOut, setSubmittingAbsenOut] = useState(false);

  const [activeModal, setActiveModal] = useState<ModalType>(null);

  // shared identity
  const [nama, setNama] = useState("");
  const [idKaryawan, setIdKaryawan] = useState("");

  // absensi
  const [tipe, setTipe] = useState<"IN" | "OUT">("IN");
  const [ketAbsen, setKetAbsen] = useState("");

  // penjualan
  const [nominal, setNominal] = useState("");
  const [ketJual, setKetJual] = useState("");

  // karyawan
  const [newNama, setNewNama] = useState("");
  const [newId, setNewId] = useState("");
  const [newJabatan, setNewJabatan] = useState("");
  const [newDivisi, setNewDivisi] = useState("");

  const [msg, setMsg] = useState("");

  const loadOnDuty = async (showLoading = true) => {
    try {
      if (showLoading) {
        setLoadingOnDuty(true);
      }
      const res = await fetch(`${API_URL}?action=onDuty`);
      const json = await res.json();
      if (json.success) {
        setOnDuty(json.data || []);
      }
    } catch (err) {
      console.error(err);
    } finally {
      if (showLoading) {
        setLoadingOnDuty(false);
      }
    }
  };

  const loadWeeklyHistory = async (showLoading = true) => {
    try {
      if (showLoading) {
        setLoadingWeeklyHistory(true);
      }
      const res = await fetch(`${API_URL}?action=weeklySummary`);
      const json = await res.json();
      if (json.success) {
        // Transform data dari API ke format yang diharapkan
        // API mengembalikan: id, nama, dutyCount, totalHours
        const historyData: WeeklyHistoryItem[] = (json.data || []).map((item: any) => ({
          id: item.id || Math.random().toString(),
          nama: item.nama || "",
          hours: Math.round(item.totalHours || 0), // Round totalHours ke integer
          icon: item.icon || undefined,
        }));
        setWeeklyHistory(historyData);
      }
    } catch (err) {
      console.error("Error loading weekly history:", err);
    } finally {
      if (showLoading) {
        setLoadingWeeklyHistory(false);
      }
    }
  };

  const loadEmployees = async (showLoading = true) => {
    try {
      if (showLoading) {
        setLoadingEmployees(true);
      }
      const res = await fetch(`${API_URL}?action=karyawanList`);
      const json = await res.json();
      if (json.success) {
        setEmployees(json.data || []);
      }
    } catch (err) {
      console.error("Error loading employees:", err);
    } finally {
      if (showLoading) {
        setLoadingEmployees(false);
      }
    }
  };

  const handleAbsenSubmit = async (e: React.FormEvent<HTMLFormElement>) => {
    e.preventDefault();
    setMsg("");
    if (!nama || !idKaryawan) {
      setMsg("Nama dan ID wajib diisi");
      return;
    }

    setSubmittingAbsen(true);

    try {
      const params = new URLSearchParams({
        action: "absen",
        nama,
        id: idKaryawan,
        tipe: "IN", // Always IN for clock in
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

      if (json.success) {
        setKetAbsen("");
        setNama("");
        setIdKaryawan("");
        await loadOnDuty();
        // Close modal after successful save
        setTimeout(() => {
          closeModal();
        }, 500);
      }
    } catch (err) {
      console.error("Error submitting absensi:", err);
      setMsg("Terjadi kesalahan saat menyimpan absensi");
    } finally {
      setSubmittingAbsen(false);
    }
  };

  const handleAbsenOutSubmit = async (e: React.FormEvent<HTMLFormElement>) => {
    e.preventDefault();
    setMsg("");
    if (!nama || !idKaryawan) {
      setMsg("Nama dan ID wajib diisi");
      return;
    }

    setSubmittingAbsenOut(true);

    try {
      const params = new URLSearchParams({
        action: "absen",
        nama,
        id: idKaryawan,
        tipe: "OUT", // Always OUT for clock out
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

      if (json.success) {
        setKetAbsen("");
        setNama("");
        setIdKaryawan("");
        await loadOnDuty();
        // Close modal after successful save
        setTimeout(() => {
          closeModal();
        }, 500);
      }
    } catch (err) {
      console.error("Error submitting absensi OUT:", err);
      setMsg("Terjadi kesalahan saat menyimpan absensi");
    } finally {
      setSubmittingAbsenOut(false);
    }
  };

  const handlePenjualanSubmit = async (e: React.FormEvent<HTMLFormElement>) => {
    e.preventDefault();
    setMsg("");
    if (!nama || !idKaryawan || !nominal) {
      setMsg("Nama, ID, dan nominal wajib diisi");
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

    if (json.success) {
      setNominal("");
      setKetJual("");
    }
  };

  const handleTambahKaryawanSubmit = async (
    e: React.FormEvent<HTMLFormElement>
  ) => {
    e.preventDefault();
    setMsg("");

    if (!newNama || !newId) {
      setMsg("Nama dan ID karyawan wajib diisi");
      return;
    }

    const params = new URLSearchParams({
      action: "karyawan",
      id: newId,
      nama: newNama,
      jabatan: newJabatan,
      divisi: newDivisi,
    });

    let res: Response;
    try {
      // 1) Coba kirim request ke Apps Script
      res = await fetch(API_URL, {
        method: "POST",
        body: params,
      });
    } catch (err) {
      console.error("NETWORK ERROR TAMBAH KARYAWAN:", err);
      setMsg("Tidak bisa terhubung ke server (network error).");
      return;
    }

    // 2) Baca response mentah, lalu parse manual
    const raw = await res.text();
    console.log("RAW RESP TAMBAH KARYAWAN:", raw);

    let json: any;
    try {
      json = JSON.parse(raw);
    } catch (err) {
      console.error("GAGAL PARSE JSON TAMBAH KARYAWAN:", err);
      setMsg("Respon server tidak valid, cek Apps Script (lihat console).");
      return;
    }

    // 3) Kalau sampai sini berarti JSON valid
    setMsg(
      json.message ||
        (json.success ? "Data karyawan tersimpan" : "Gagal menyimpan karyawan")
    );

    if (json.success) {
      setNewNama("");
      setNewId("");
      setNewJabatan("");
      setNewDivisi("");
    }
  };

  const openModal = (modal: ModalType) => {
    setMsg("");
    setActiveModal(modal);
    // Set tipe ke IN saat modal absensi dibuka
    if (modal === "absensi") {
      setTipe("IN");
      // Load employees jika belum ada
      if (employees.length === 0) {
        loadEmployees();
      }
    }
  };

  const closeModal = () => {
    setActiveModal(null);
    setMsg("");
    // Reset form fields
    setNama("");
    setIdKaryawan("");
    setKetAbsen("");
    setNominal("");
    setKetJual("");
  };

  useEffect(() => {
    loadOnDuty();
    loadWeeklyHistory();
  }, []);

  useEffect(() => {
    if (activePage === "employees") {
      loadEmployees();
    }
  }, [activePage]);

  useEffect(() => {
    const id = setInterval(() => {
      loadOnDuty(false);
      loadWeeklyHistory(false);
      if (activePage === "employees") {
        loadEmployees(false);
      }
    }, 60000);
    return () => clearInterval(id);
  }, [activePage]);

  return (
    <div className="app-root">
      <Topbar 
        onRefresh={() => {
          loadOnDuty();
          loadWeeklyHistory();
        }} 
        onMenuClick={() => setSidebarOpen(true)} 
      />
      
      <SidebarMenu 
        isOpen={sidebarOpen} 
        onClose={() => setSidebarOpen(false)}
        onNavigate={(page) => {
          if (page === "employees") {
            setActivePage("employees");
            loadEmployees();
          }
        }}
      />

      <div className="app-content">
        {activePage === "dutyList" ? (
          <>
            <div className="app-main">
              <OnDutyList
                todayLabel={todayLabel}
                loading={loadingOnDuty}
                data={onDuty}
                onMenuClick={(employee) => {
                  setNama(employee.nama);
                  setIdKaryawan(employee.id);
                  setTipe("OUT");
                  setKetAbsen("");
                  setActiveModal("absensiOut");
                }}
              />
            </div>
            
            <WeeklyHistory 
              data={weeklyHistory} 
              loading={loadingWeeklyHistory}
            />
          </>
        ) : activePage === "employees" ? (
          <div className="app-main-full">
            <EmployeeList
              data={employees}
              loading={loadingEmployees}
              onBack={() => setActivePage("dutyList")}
            />
          </div>
        ) : null}
      </div>

      <BottomNav activeModal={activeModal} onSelect={openModal} />

      <ModalRoot
        activeModal={activeModal}
        closeModal={closeModal}
        msg={msg}
        nama={nama}
        idKaryawan={idKaryawan}
        setNama={setNama}
        setIdKaryawan={setIdKaryawan}
        employees={employees}
        tipe={tipe}
        ketAbsen={ketAbsen}
        setTipe={setTipe}
        setKetAbsen={setKetAbsen}
        onSubmitAbsen={handleAbsenSubmit}
        onSubmitAbsenOut={handleAbsenOutSubmit}
        submittingAbsen={submittingAbsen}
        submittingAbsenOut={submittingAbsenOut}
        nominal={nominal}
        ketJual={ketJual}
        setNominal={setNominal}
        setKetJual={setKetJual}
        onSubmitPenjualan={handlePenjualanSubmit}
        newNama={newNama}
        newId={newId}
        newJabatan={newJabatan}
        newDivisi={newDivisi}
        setNewNama={setNewNama}
        setNewId={setNewId}
        setNewJabatan={setNewJabatan}
        setNewDivisi={setNewDivisi}
        onSubmitKaryawan={handleTambahKaryawanSubmit}
      />
    </div>
  );
}

export default App;
