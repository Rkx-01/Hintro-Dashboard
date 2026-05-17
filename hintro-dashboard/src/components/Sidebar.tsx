import React from 'react';
import { LayoutDashboard, PhoneCall, Database, Terminal, Settings, Info, MessageSquare, History } from 'lucide-react';
import './Sidebar.css';

interface NavItemProps {
  icon: React.ReactNode;
  label: string;
  isActive?: boolean;
  hasInfoIcon?: boolean;
  onClick?: () => void;
  tooltip?: string;
}

const NavItem: React.FC<NavItemProps> = ({ icon, label, isActive, hasInfoIcon, onClick, tooltip }) => (
  <div className={`nav-item ${isActive ? 'active' : ''}`} onClick={onClick}>
    <span className="nav-icon">{icon}</span>
    <span className="nav-label">{label}</span>
    {hasInfoIcon && (
      <div className="info-wrapper">
        <Info size={14} className="info-icon" />
        {tooltip && <div className="info-tooltip">{tooltip}</div>}
      </div>
    )}
  </div>
);

export const Sidebar: React.FC<{ onFeedbackClick: () => void; isOpen?: boolean }> = ({ onFeedbackClick, isOpen }) => {
  return (
    <div className={`sidebar ${isOpen ? 'open' : ''}`} onClick={(e) => e.stopPropagation()}>
      <div className="sidebar-top">
        <div className="logo">Hintro</div>

        <nav className="nav-group">
          <NavItem icon={<LayoutDashboard size={20} />} label="Dashboard" isActive />
          <NavItem
            icon={<PhoneCall size={20} />}
            label="Call Insights"
            hasInfoIcon
            tooltip="Analyze your call performance."
          />
          <NavItem
            icon={<Database size={20} />}
            label="Knowledge Base"
            hasInfoIcon
            tooltip="Centralize your company knowledge."
          />
          <NavItem
            icon={<Terminal size={20} />}
            label="Prompts"
            hasInfoIcon
            tooltip="Manage AI prompt templates."
          />
          <NavItem
            icon={<Settings size={20} />}
            label="Boxy Controls"
            hasInfoIcon
            tooltip="Configure automation settings."
          />
        </nav>
      </div>

      <div className="sidebar-bottom">
        <div className="divider"></div>
        <nav className="nav-group">
          <NavItem icon={<History size={20} />} label="Feedback History" />
          <NavItem
            icon={<MessageSquare size={20} />}
            label="Feedback"
            onClick={onFeedbackClick}
          />
        </nav>

        <div className="usage-section">
          <div className="usage-info">
            <span className="usage-label">Usage</span>
            <span className="usage-value">0 of 1000 hours used</span>
          </div>
          <div className="usage-bar">
            <div className="usage-progress" style={{ width: '0%' }}></div>
          </div>
        </div>

        <button className="upgrade-btn">
          Upgrade
        </button>

        <div className="download-app">
          <span className="download-text">Download Desktop App</span>
        </div>
      </div>
    </div>
  );
};
