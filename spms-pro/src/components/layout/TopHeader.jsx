import { useState, useRef, useEffect } from 'react';
import { useNavigate, Link } from 'react-router-dom';
import { RiSearchLine, RiNotification3Line, RiHistoryLine, RiCheckDoubleLine, RiCloseLine, RiLogoutBoxRLine, RiUserLine } from 'react-icons/ri';
import { useApp } from '../../context/AppContext';

export default function TopHeader() {
  const { currentUser, logout } = useApp();
  const navigate = useNavigate();
  const [showNotifications, setShowNotifications] = useState(false);
  const [showUserMenu, setShowUserMenu] = useState(false);
  const [notifications, setNotifications] = useState([
    { id: 1, text: 'James Chen updated the Database Schema on Smart Campus App.', time: '2 min ago', read: false },
    { id: 2, text: 'Dr. Mitchell approved the milestones list for Capstone.', time: '15 min ago', read: false },
    { id: 3, text: 'Security Warning: Unrecognized key sync from node 102.', time: '1 hr ago', read: false },
    { id: 4, text: 'Raj Patel completed the UI Component Library task.', time: '2 hrs ago', read: true }
  ]);

  const dropdownRef = useRef(null);
  const userMenuRef = useRef(null);

  useEffect(() => {
    function handleClickOutside(event) {
      if (dropdownRef.current && !dropdownRef.current.contains(event.target)) {
        setShowNotifications(false);
      }
      if (userMenuRef.current && !userMenuRef.current.contains(event.target)) {
        setShowUserMenu(false);
      }
    }
    document.addEventListener('mousedown', handleClickOutside);
    return () => document.removeEventListener('mousedown', handleClickOutside);
  }, []);

  const unreadCount = notifications.filter(n => !n.read).length;

  const markAllAsRead = () => {
    setNotifications(prev => prev.map(n => ({ ...n, read: true })));
  };

  const removeNotification = (id, e) => {
    e.stopPropagation();
    setNotifications(prev => prev.filter(n => n.id !== id));
  };

  const toggleRead = (id) => {
    setNotifications(prev => prev.map(n => n.id === id ? { ...n, read: !n.read } : n));
  };

  const handleLogout = () => {
    logout();
    navigate('/');
  };

  if (!currentUser) return null;

  return (
    <header className="top-header">
      <div className="header-left">
        <div className="header-search">
          <RiSearchLine className="header-search-icon" />
          <input
            type="text"
            className="header-search-input"
            placeholder="Search projects, tasks, users..."
          />
        </div>
      </div>

      <div className="header-right" style={{ position: 'relative' }}>
        {}
        <button
          className="header-icon-btn"
          title="Notifications"
          onClick={() => setShowNotifications(!showNotifications)}
        >
          <RiNotification3Line />
          {unreadCount > 0 && <span className="header-notification-dot"></span>}
        </button>

        {}
        {showNotifications && (
          <div
            ref={dropdownRef}
            className="glass-card animate-fade-in"
            style={{
              position: 'absolute',
              top: '48px',
              right: '90px',
              width: '320px',
              maxHeight: '400px',
              overflowY: 'auto',
              border: '1px solid var(--border-strong)',
              boxShadow: 'var(--glow-violet)',
              zIndex: 999,
              padding: 'var(--space-4)'
            }}
          >
            <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginBottom: 'var(--space-3)', paddingBottom: 'var(--space-2)', borderBottom: '1px solid var(--border-subtle)' }}>
              <span className="text-label-mono" style={{ fontSize: '11px' }}>Notifications</span>
              {unreadCount > 0 && (
                <button
                  onClick={markAllAsRead}
                  style={{ display: 'flex', alignItems: 'center', gap: '4px', fontSize: '10px', color: 'var(--neon-blue)', fontFamily: 'var(--font-mono)', textTransform: 'uppercase' }}
                >
                  <RiCheckDoubleLine /> Read All
                </button>
              )}
            </div>

            {notifications.length > 0 ? (
              <div style={{ display: 'flex', flexDirection: 'column', gap: '8px' }}>
                {notifications.map((n) => (
                  <div
                    key={n.id}
                    onClick={() => toggleRead(n.id)}
                    style={{
                      padding: '8px 10px',
                      borderRadius: 'var(--radius-md)',
                      background: n.read ? 'rgba(255, 255, 255, 0.01)' : 'rgba(var(--neon-violet-rgb), 0.05)',
                      border: '1px solid',
                      borderColor: n.read ? 'transparent' : 'var(--border-glow-violet)',
                      cursor: 'pointer',
                      display: 'flex',
                      alignItems: 'flex-start',
                      gap: '8px',
                      transition: 'all var(--transition-fast)'
                    }}
                  >
                    {!n.read && (
                      <span className="status-badge-dot" style={{ backgroundColor: 'var(--neon-violet)', width: '6px', height: '6px', marginTop: '6px', flexShrink: 0 }}></span>
                    )}
                    <div style={{ flex: 1 }}>
                      <p style={{ fontSize: '12px', color: 'var(--on-surface)', lineHeight: 1.4 }}>{n.text}</p>
                      <span className="text-label-mono" style={{ fontSize: '9px', color: 'var(--text-tertiary)', marginTop: '4px', display: 'block' }}>{n.time}</span>
                    </div>
                    <button
                      onClick={(e) => removeNotification(n.id, e)}
                      style={{ color: 'var(--text-muted)', fontSize: '14px', alignSelf: 'center', cursor: 'pointer', display: 'flex', padding: '2px' }}
                    >
                      <RiCloseLine />
                    </button>
                  </div>
                ))}
              </div>
            ) : (
              <div style={{ textAlign: 'center', padding: 'var(--space-6) 0', color: 'var(--text-muted)', fontSize: '13px' }}>
                No active notifications
              </div>
            )}
          </div>
        )}

        <button className="header-icon-btn" title="History" onClick={() => alert('No recent timeline logs recorded.')}>
          <RiHistoryLine />
        </button>

        <div ref={userMenuRef} style={{ position: 'relative' }}>
          <div
            className="header-user"
            onClick={() => setShowUserMenu(!showUserMenu)}
            style={{ cursor: 'pointer', padding: '4px 8px', borderRadius: 'var(--radius-md)', transition: 'background var(--transition-fast)' }}
          >
            <div className="header-user-avatar">
              {currentUser.initials}
            </div>
            <div className="header-user-info">
              <span className="header-user-name">{currentUser.name}</span>
              <span className="header-user-title">{currentUser.title}</span>
            </div>
          </div>

          {showUserMenu && (
            <div
              className="glass-card animate-fade-in"
              style={{
                position: 'absolute',
                top: '48px',
                right: 0,
                width: '180px',
                border: '1px solid var(--border-strong)',
                boxShadow: 'var(--glow-violet)',
                zIndex: 999,
                padding: 'var(--space-2)'
              }}
            >
              <div style={{ display: 'flex', flexDirection: 'column', gap: '4px' }}>
                <Link
                  to="/profile"
                  onClick={() => setShowUserMenu(false)}
                  style={{
                    display: 'flex',
                    alignItems: 'center',
                    gap: '8px',
                    padding: '8px 12px',
                    borderRadius: 'var(--radius-md)',
                    fontSize: '13px',
                    color: 'var(--on-surface)',
                    transition: 'all var(--transition-fast)'
                  }}
                  className="user-menu-item"
                >
                  <RiUserLine /> Profile Settings
                </Link>
                <button
                  onClick={handleLogout}
                  style={{
                    display: 'flex',
                    alignItems: 'center',
                    gap: '8px',
                    padding: '8px 12px',
                    borderRadius: 'var(--radius-md)',
                    fontSize: '13px',
                    color: 'var(--neon-red)',
                    textAlign: 'left',
                    width: '100%',
                    cursor: 'pointer',
                    transition: 'all var(--transition-fast)'
                  }}
                  className="user-menu-item"
                >
                  <RiLogoutBoxRLine /> Sign Out
                </button>
              </div>
            </div>
          )}
        </div>
      </div>
    </header>
  );
}
