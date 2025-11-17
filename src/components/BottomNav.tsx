import React from "react";
import type { ModalType } from "../types";

interface BottomNavProps {
  activeModal: ModalType;
  onSelect: (modal: ModalType) => void;
}

export const BottomNav: React.FC<BottomNavProps> = ({
  activeModal,
  onSelect,
}) => {
  return (
    <nav className="bottom-nav">
      <button 
        className={`bottom-nav-item ${activeModal === null ? "active" : ""}`} 
        onClick={() => onSelect(null)}
      >
        <div className="icon">🛡️</div>
        <div className="label">Duty List</div>
      </button>
      <button 
        className={`bottom-nav-item ${activeModal === "absensi" ? "active" : ""}`} 
        onClick={() => onSelect("absensi")}
      >
        <div className="icon">⏰</div>
        <div className="label">Clock In</div>
      </button>
      <button 
        className={`bottom-nav-item ${activeModal === "karyawan" ? "active" : ""}`} 
        onClick={() => onSelect("karyawan")}
      >
        <div className="icon">📅</div>
        <div className="label">Modification</div>
      </button>
    </nav>
  );
};
