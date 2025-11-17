import React from "react";
import type { OnDuty } from "../types";

interface OnDutyListProps {
  todayLabel: string;
  loading: boolean;
  data: OnDuty[];
  onMenuClick?: (employee: OnDuty) => void;
}

export const OnDutyList: React.FC<OnDutyListProps> = ({
  todayLabel,
  loading,
  data,
  onMenuClick,
}) => {
  const formatTime = (timeStr?: string) => {
    if (timeStr) {
      // Jika ada waktu dari API, format sesuai kebutuhan
      return timeStr;
    }
    // Fallback: gunakan waktu saat ini (untuk demo)
    const now = new Date();
    return now.toLocaleTimeString("en-GB", { hour: "2-digit", minute: "2-digit" });
  };

  return (
    <div className="onduty-section">
      <div className="onduty-section-header">
        <h2 className="onduty-section-title">On Duty</h2>
        <div className="onduty-header-date">{todayLabel}</div>
      </div>

      {loading ? (
        <div className="onduty-empty">Memuat data on duty...</div>
      ) : data.length === 0 ? (
        <div className="onduty-empty">Belum ada yang on duty hari ini.</div>
      ) : (
        <div className="onduty-list-wrapper">
          {data.map((o) => (
            <div key={o.id} className="onduty-card">
              <div className="onduty-avatar">
                <span>{o.nama?.charAt(0)?.toUpperCase() || "?"}</span>
              </div>
              <div className="onduty-info">
                <div className="onduty-name">{o.nama}</div>
                <div className="onduty-meta">
                  <span className="onduty-time">In: {formatTime((o as any).waktu || (o as any).time)}</span>
                </div>
              </div>
              <button 
                className="onduty-menu-btn"
                onClick={() => onMenuClick?.(o)}
              >
                ⋮
              </button>
            </div>
          ))}
        </div>
      )}
    </div>
  );
};
