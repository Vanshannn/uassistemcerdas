import React from 'react';
import { Sparkles, Settings } from 'lucide-react';

const Header = ({ onSettingsClick }) => {
  return (
    <header className="header">
      <div className="header-content">
        <div className="logo">
          <Sparkles className="logo-icon" />
          <div>
            <h1>Smart Daily Motivation</h1>
            <p>Aplikasi Pemberi Motivasi Harian</p>
          </div>
        </div>
        <button 
          className="settings-btn"
          onClick={onSettingsClick}
          aria-label="Settings"
        >
          <Settings size={20} />
        </button>
      </div>
    </header>
  );
};

export default Header;

