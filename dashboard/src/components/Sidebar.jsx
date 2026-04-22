import React from 'react';
import { Link, useLocation } from 'react-router-dom';
import './Sidebar.css';

const Sidebar = () => {
  const location = useLocation();

  const navItems = [
    { path: '/', label: 'Dashboard', icon: '📊' },
    { path: '/alerts', label: 'Alerts', icon: '🚨' },
    { path: '/timeline', label: 'Attack Timeline', icon: '⏱️' },
    { path: '/threat-intel', label: 'Threat Intelligence', icon: '🧠' },
    { path: '/deception', label: 'Deception', icon: '🎭' },
    { path: '/metrics', label: 'Metrics', icon: '📈' },
    { path: '/about', label: 'About', icon: 'ℹ️' },
  ];

  return (
    <div className="sidebar">
      <div className="sidebar-header">
        <h2>ADP</h2>
        <p>Autonomous Deception Platform</p>
      </div>
      <nav className="sidebar-nav">
        {navItems.map((item) => (
          <Link
            key={item.path}
            to={item.path}
            className={`nav-item ${location.pathname === item.path ? 'active' : ''}`}
          >
            <span className="nav-icon">{item.icon}</span>
            <span className="nav-label">{item.label}</span>
          </Link>
        ))}
      </nav>
    </div>
  );
};

export default Sidebar;