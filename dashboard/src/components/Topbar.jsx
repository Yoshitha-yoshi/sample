import React from 'react';
import './Topbar.css';

const Topbar = () => {
  return (
    <div className="topbar">
      <div className="topbar-left">
        <span className="environment-indicator">Demo Environment</span>
      </div>
      <div className="topbar-center">
        <select className="time-range-selector">
          <option>Last 24 Hours</option>
          <option>Last 7 Days</option>
          <option>Last 30 Days</option>
        </select>
      </div>
      <div className="topbar-right">
        <div className="user-avatar">
          <span>👤</span>
        </div>
      </div>
    </div>
  );
};

export default Topbar;