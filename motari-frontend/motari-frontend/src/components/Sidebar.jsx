import React, { useContext } from 'react';
import { NavLink } from 'react-router-dom';
import { AuthContext } from '../context/AuthContext';

const links = {
  PASSENGER: [
    { to: '/dashboard', icon: '📊', label: 'Dashboard' },
    { to: '/rides', icon: '🏍️', label: 'Book a Ride' },
    { to: '/wallet', icon: '💰', label: 'Wallet' },
    { to: '/profile', icon: '👤', label: 'My Profile' },
  ],
  MOTARI: [
    { to: '/dashboard', icon: '📊', label: 'Dashboard' },
    { to: '/rides', icon: '🏍️', label: 'My Rides' },
    { to: '/maintenance', icon: '🛠️', label: 'Maintenance' },
    { to: '/wallet', icon: '💰', label: 'Earnings' },
    { to: '/ai', icon: '🤖', label: 'AI Assistant' },
    { to: '/profile', icon: '👤', label: 'My Profile' },
  ],
  LEADER: [
    { to: '/dashboard', icon: '📊', label: 'Dashboard' },
    { to: '/group', icon: '👥', label: 'My Group' },
    { to: '/meetings', icon: '📅', label: 'Meetings' },
    { to: '/analytics', icon: '📈', label: 'Analytics' },
    { to: '/profile', icon: '👤', label: 'My Profile' },
  ],
  ADMIN: [
    { to: '/dashboard', icon: '📊', label: 'Dashboard' },
    { to: '/admin/manage', icon: '⚙️', label: 'Manage System' },
    { to: '/rides', icon: '🏍️', label: 'All Rides' },
    { to: '/group', icon: '👥', label: 'Groups' },
    { to: '/analytics', icon: '📈', label: 'Analytics' },
    { to: '/meetings', icon: '📅', label: 'Meetings' },
    { to: '/profile', icon: '👤', label: 'My Profile' },
  ],
};

const Sidebar = () => {
  const { user } = useContext(AuthContext);
  const role = user?.role || 'PASSENGER';
  const navLinks = links[role] || links.PASSENGER;

  return (
    <div className="sidebar">
      <div className="sidebar-logo">
        <h2>MMS 🇷🇼</h2>
        <p>Moto Management System</p>
      </div>
      <nav>
        {navLinks.map(link => (
          <NavLink
            key={link.to}
            to={link.to}
            className={({ isActive }) => isActive ? 'nav-link active' : 'nav-link'}
          >
            <span>{link.icon}</span> {link.label}
          </NavLink>
        ))}
      </nav>
      <div className="sidebar-footer">v1.0 · MMS Rwanda</div>
    </div>
  );
};

export default Sidebar;
