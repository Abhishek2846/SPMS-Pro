import { NavLink, Link, useLocation } from 'react-router-dom';
import {
  RiDashboardLine,
  RiFolderLine,
  RiTaskLine,
  RiTeamLine,
  RiBarChartLine,
  RiSettings3Line,
  RiQuestionLine,
  RiAddLine,
  RiShieldUserLine,
  RiUserSettingsLine,
  RiGroupLine
} from 'react-icons/ri';
import { useApp } from '../../context/AppContext';

const mainNav = [
  { path: '/dashboard', label: 'Dashboard', icon: RiDashboardLine, roles: ['Admin', 'Faculty', 'Student'] },
  { path: '/projects', label: 'Projects', icon: RiFolderLine, roles: ['Admin', 'Faculty', 'Student'] },
  { path: '/tasks', label: 'Tasks', icon: RiTaskLine, roles: ['Admin', 'Faculty', 'Student'] },
  { path: '/users', label: 'Team', icon: RiTeamLine, roles: ['Admin'] },
  { path: '/reports', label: 'Analytics', icon: RiBarChartLine, roles: ['Admin', 'Faculty'] },
];

const settingsNav = [
  { path: '/profile', label: 'Profile', icon: RiUserSettingsLine, roles: ['Admin', 'Faculty', 'Student'] },
  { path: '/roles', label: 'Roles', icon: RiShieldUserLine, roles: ['Admin'] },
  { path: '/role-users', label: 'Role Assignments', icon: RiGroupLine, roles: ['Admin'] },
];

export default function Sidebar({ onOpenSupport }) {
  const location = useLocation();
  const { currentUser } = useApp();

  if (!currentUser) return null;

  const visibleMainNav = mainNav.filter(item => item.roles.includes(currentUser.role));
  const visibleSettingsNav = settingsNav.filter(item => item.roles.includes(currentUser.role));
  const canCreateProjects = ['Admin', 'Faculty'].includes(currentUser.role);

  return (
    <aside className="sidebar">
      {}
      <Link to="/dashboard" className="sidebar-brand">
        <div className="sidebar-brand-icon">
          <RiFolderLine />
        </div>
        <div className="sidebar-brand-text">
          <span className="sidebar-brand-name">SPMS Pro</span>
          <span className="sidebar-brand-subtitle">Project Tracker</span>
        </div>
      </Link>

      {}
      <nav className="sidebar-nav">
        <span className="sidebar-section-label">Main Menu</span>
        <div className="sidebar-nav-group">
          {visibleMainNav.map((item) => (
            <NavLink
              key={item.path}
              to={item.path}
              className={({ isActive }) =>
                `sidebar-link ${isActive ? 'active' : ''}`
              }
            >
              <item.icon className="sidebar-link-icon" />
              <span>{item.label}</span>
            </NavLink>
          ))}
        </div>

        {visibleSettingsNav.length > 0 && (
          <>
            <div className="sidebar-divider" />
            <span className="sidebar-section-label">Settings & Admin</span>
            <div className="sidebar-nav-group">
              {visibleSettingsNav.map((item) => (
                <NavLink
                  key={item.path}
                  to={item.path}
                  className={({ isActive }) =>
                    `sidebar-link ${isActive ? 'active' : ''}`
                  }
                >
                  <item.icon className="sidebar-link-icon" />
                  <span>{item.label}</span>
                </NavLink>
              ))}
            </div>
          </>
        )}

        <div className="sidebar-divider" />

        {}
        <div className="sidebar-nav-group">
          <NavLink
            to="/profile"
            className="sidebar-link"
          >
            <RiSettings3Line className="sidebar-link-icon" />
            <span>Settings</span>
          </NavLink>
          <button
            type="button"
            onClick={onOpenSupport}
            className="sidebar-link"
            style={{ width: '100%', textAlign: 'left', background: 'none', border: 'none' }}
          >
            <RiQuestionLine className="sidebar-link-icon" />
            <span>Support</span>
          </button>
        </div>
      </nav>

      {}
      <div className="sidebar-footer">
        {canCreateProjects && (
          <Link to="/projects/new" className="sidebar-new-project-btn">
            <RiAddLine />
            <span>New Project</span>
          </Link>
        )}

        <div className="sidebar-user">
          <div className="sidebar-user-avatar">
            {currentUser.initials}
          </div>
          <div className="sidebar-user-info">
            <span className="sidebar-user-name">{currentUser.name}</span>
            <span className="sidebar-user-role">{currentUser.role}</span>
          </div>
        </div>
      </div>
    </aside>
  );
}
