import React from "react";

interface TopbarProps {
  onRefresh: () => void;
  onMenuClick: () => void;
}

export const Topbar: React.FC<TopbarProps> = ({ onRefresh, onMenuClick }) => {
  return (
    <header className="topbar">
      <div className="topbar-left">
        <button className="icon-btn hamburger-btn" onClick={onMenuClick}>
          ☰
        </button>
        <div className="topbar-title">
          <span className="topbar-title-text">Duty List</span>
          <span className="topbar-title-icon">🛡️</span>
        </div>
      </div>
      <div className="topbar-right">
        <button className="icon-btn" title="Search">
          🔍
        </button>
        <button className="icon-btn" title="Refresh" onClick={onRefresh}>
          🔄
        </button>
        <button className="icon-btn" title="Profile">
          👤
        </button>
      </div>
    </header>
  );
};
