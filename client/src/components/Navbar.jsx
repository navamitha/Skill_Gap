import React, { useState } from 'react';
import { Link, useLocation } from 'react-router-dom';
import { useAuth } from '../context/AuthContext';

const navItems = [
  { to: '/dashboard',       label: 'Dashboard',       icon: '📊' },
  { to: '/profile',         label: 'Profile',          icon: '👤' },
  { to: '/skills',          label: 'My Skills',        icon: '🛠️' },
  { to: '/analysis',        label: 'Gap Analysis',     icon: '🔍' },
  { to: '/recommendations', label: 'Learn',            icon: '📚' },
  { to: '/assessment',      label: 'Assessment',       icon: '✏️' },
];

const Navbar = () => {
  const { user, logout } = useAuth();
  const { pathname } = useLocation();
  const [menuOpen, setMenuOpen] = useState(false);

  if (!user) return null;

  return (
    <nav className="navbar">
      <Link to="/dashboard" className="navbar-brand">
        ⚡ SkillGap
      </Link>

      <div className="navbar-links">
        {navItems.map((item) => (
          <Link
            key={item.to}
            to={item.to}
            className={`nav-link ${pathname === item.to ? 'active' : ''}`}
            title={item.label}
          >
            {item.icon} <span>{item.label}</span>
          </Link>
        ))}
        <button className="nav-logout" onClick={logout} title="Logout">
          🚪 <span>Logout</span>
        </button>
      </div>
    </nav>
  );
};

export default Navbar;
