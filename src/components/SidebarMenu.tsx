import React from "react";

interface SidebarMenuProps {
  isOpen: boolean;
  onClose: () => void;
  onNavigate?: (page: string) => void;
}

export const SidebarMenu: React.FC<SidebarMenuProps> = ({ 
  isOpen, 
  onClose,
  onNavigate 
}) => {
  const menuItems = [
    { icon: "👥", label: "Employee's", action: "employees" },
    { icon: "📄", label: "(SPV) Merchant", action: null },
    { icon: "💰", label: "(SPV) Reimburse", action: null },
    { icon: "💵", label: "(BOSS) Reimburse History", action: null },
    { icon: "🏢", label: "(SPV) Racer", action: null },
    { icon: "ℹ️", label: "About", action: null },
    { icon: "🔗", label: "Share", action: null },
    { icon: "📱", label: "App Gallery", action: null },
  ];

  const handleItemClick = (action: string | null) => {
    if (action && onNavigate) {
      onNavigate(action);
    }
    onClose();
  };

  return (
    <>
      {isOpen && (
        <div className="sidebar-menu-backdrop" onClick={onClose} />
      )}
      <aside className={`sidebar-menu ${isOpen ? "open" : ""}`}>
        <div className="sidebar-menu-header">
          <h2 className="sidebar-menu-title">TOP SERVICE</h2>
          <button className="sidebar-menu-close" onClick={onClose}>
            ✕
          </button>
        </div>
        <nav className="sidebar-menu-nav">
          {menuItems.map((item, index) => (
            <button
              key={index}
              className="sidebar-menu-item"
              onClick={() => handleItemClick(item.action)}
            >
              <span className="sidebar-menu-icon">{item.icon}</span>
              <span className="sidebar-menu-label">{item.label}</span>
            </button>
          ))}
        </nav>
      </aside>
    </>
  );
};

