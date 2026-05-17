import React, { useState } from 'react';
import { Play, ChevronDown, LogOut, Menu } from 'lucide-react';
import './Topbar.css';

interface TopbarProps {
  onLogoutClick: () => void;
  initials: string;
  onMenuClick?: () => void;
}

export const Topbar: React.FC<TopbarProps> = ({ onLogoutClick, initials, onMenuClick }) => {
  const [isDropdownOpen, setIsDropdownOpen] = useState(false);

  return (
    <header className="topbar">
      <div className="topbar-left">
        <button className="menu-btn" onClick={onMenuClick}>
          <Menu size={24} />
        </button>
        <h1 className="topbar-title">Dashboard</h1>
      </div>

      <div className="topbar-right">
        <button className="tutorial-btn">
          <Play size={16} fill="currentColor" />
          Watch Tutorial
        </button>

        <div
          className="user-profile"
          onClick={() => setIsDropdownOpen(!isDropdownOpen)}
        >
          <div className="avatar">{initials}</div>
          <ChevronDown size={16} color="var(--color-text-secondary)" />

          {isDropdownOpen && (
            <div className="logout-dropdown">
              <div
                className="logout-item"
                onClick={(e) => {
                  e.stopPropagation();
                  onLogoutClick();
                  setIsDropdownOpen(false);
                }}
              >
                <LogOut size={16} />
                Log out
              </div>
            </div>
          )}
        </div>
      </div>
    </header>
  );
};
