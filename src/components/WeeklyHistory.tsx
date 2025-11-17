import React from "react";
import type { WeeklyHistoryItem } from "../types";

interface WeeklyHistoryProps {
  data?: WeeklyHistoryItem[];
  loading?: boolean;
}

export const WeeklyHistory: React.FC<WeeklyHistoryProps> = ({ 
  data = [], 
  loading = false 
}) => {
  const displayData = data;

  return (
    <aside className="weekly-history">
      <div className="weekly-history-header">
        <h3 className="weekly-history-title">Weekly History</h3>
      </div>
      <div className="weekly-history-list">
        {loading ? (
          <div className="weekly-history-empty">Memuat data...</div>
        ) : displayData.length === 0 ? (
          <div className="weekly-history-empty">Belum ada data weekly history.</div>
        ) : (
          displayData.map((item) => (
            <div key={item.id} className="weekly-history-item">
              <div className="weekly-history-avatar">
                {item.icon ? (
                  <span>{item.icon}</span>
                ) : (
                  <span>{item.nama?.charAt(0)?.toUpperCase() || "?"}</span>
                )}
              </div>
              <div className="weekly-history-info">
                <div className="weekly-history-name">{item.nama}</div>
                <div className="weekly-history-hours">
                  has worked for {item.hours} hours in a week.
                </div>
              </div>
            </div>
          ))
        )}
      </div>
    </aside>
  );
};

