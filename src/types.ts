export interface OnDuty {
  id: string;
  nama: string;
  tipe: string;
}

export interface WeeklyHistoryItem {
  id: string;
  nama: string;
  hours: number;
  icon?: string;
}

export interface Employee {
  timestamp: string;
  id: string;
  nama: string;
  jabatan: string;
  divisi: string;
}

export type ModalType = "absensi" | "absensiOut" | "penjualan" | "karyawan" | null;
export type PageType = "dutyList" | "employees" | null;
