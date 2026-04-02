import { NavLink, useLocation } from 'react-router-dom';
import { HiOutlineViewGrid, HiOutlineFolder, HiOutlineLightningBolt } from 'react-icons/hi';

export default function Sidebar() {
  const location = useLocation();

  const links = [
    { to: '/', icon: <HiOutlineViewGrid />, label: 'Dashboard' },
    { to: '/projects', icon: <HiOutlineFolder />, label: 'Projects' },
  ];

  return (
    <aside className="sidebar">
      <div className="sidebar-logo">
        <div className="sidebar-logo-icon">
          <HiOutlineLightningBolt />
        </div>
        <div>
          <div className="sidebar-logo-text">TaskFlow</div>
          <div className="sidebar-logo-sub">Project Manager</div>
        </div>
      </div>

      <nav className="sidebar-nav">
        {links.map((link) => (
          <NavLink
            key={link.to}
            to={link.to}
            end={link.to === '/'}
            className={({ isActive }) => `sidebar-link ${isActive ? 'active' : ''}`}
          >
            <span className="sidebar-link-icon">{link.icon}</span>
            {link.label}
          </NavLink>
        ))}
      </nav>

      <div className="sidebar-footer">
        Mini Project Management System
      </div>
    </aside>
  );
}
