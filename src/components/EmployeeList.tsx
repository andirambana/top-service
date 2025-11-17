import React from "react";

export interface Employee {
  timestamp: string;
  id: string;
  nama: string;
  jabatan: string;
  divisi: string;
}

interface EmployeeListProps {
  data: Employee[];
  loading: boolean;
  onBack: () => void;
}

export const EmployeeList: React.FC<EmployeeListProps> = ({
  data,
  loading,
  onBack,
}) => {
  return (
    <div className="employee-list-page">
      <div className="employee-list-header">
        <button className="back-btn" onClick={onBack}>
          ← Back
        </button>
        <h2 className="employee-list-title">Employee's</h2>
      </div>

      {loading ? (
        <div className="employee-list-empty">Memuat data karyawan...</div>
      ) : data.length === 0 ? (
        <div className="employee-list-empty">Belum ada data karyawan.</div>
      ) : (
        <div className="employee-list-content">
          <div className="employee-list-table">
            <div className="employee-list-table-header">
              <div className="employee-col-id">ID</div>
              <div className="employee-col-nama">Nama</div>
              <div className="employee-col-jabatan">Jabatan</div>
              <div className="employee-col-divisi">Divisi</div>
            </div>
            <div className="employee-list-table-body">
              {data.map((employee, index) => (
                <div key={`${employee.id}-${index}`} className="employee-list-row">
                  <div className="employee-col-id">{employee.id}</div>
                  <div className="employee-col-nama">{employee.nama}</div>
                  <div className="employee-col-jabatan">{employee.jabatan || "-"}</div>
                  <div className="employee-col-divisi">{employee.divisi || "-"}</div>
                </div>
              ))}
            </div>
          </div>
        </div>
      )}
    </div>
  );
};

