import { Link } from 'react-router-dom';
import {
  RiShieldUserLine,
  RiAlertLine,
  RiShieldKeyholeLine,
  RiAddLine,
  RiSettingsLine,
  RiHistoryLine
} from 'react-icons/ri';
import { useApp } from '../context/AppContext';

export default function RoleListPage() {
  const { roles, auditLogs, users, isLoadingApi, apiError } = useApp();

  const adminUsersCount = users.filter(u => u.role === 'Admin').length;
  const totalPermissionsCount = roles.reduce((sum, r) => sum + (r.permissions || 0), 0);

  return (
    <div className="roles-page animate-fade-in">
      {}
      <div className="page-header">
        <div className="page-header-left">
          <div className="page-breadcrumb">
            <Link to="/dashboard">Dashboard</Link>
            <span className="page-breadcrumb-separator">/</span>
            <span className="page-breadcrumb-current">Roles</span>
          </div>
          <h1 className="page-title">Role Management</h1>
          <p className="page-subtitle">Manage system roles, permissions, and user access levels.</p>
        </div>
        <div className="page-header-actions" style={{ gap: '12px', alignItems: 'center' }}>
          <span className="text-label-mono" style={{
            fontSize: '11px',
            padding: '4px 10px',
            borderRadius: '12px',
            background: apiError ? 'rgba(248,113,113,0.1)' : 'rgba(74,222,128,0.1)',
            color: apiError ? 'var(--neon-red)' : 'var(--neon-green)',
            border: apiError ? '1px solid rgba(248,113,113,0.3)' : '1px solid rgba(74,222,128,0.3)'
          }}>
            <span className="status-badge-dot" style={{ backgroundColor: apiError ? 'var(--neon-red)' : 'var(--neon-green)', width: '6px', height: '6px', display: 'inline-block', marginRight: '6px' }}></span>
            {isLoadingApi ? 'Connecting API...' : apiError ? 'API Offline' : 'API Connected (SPMRole)'}
          </span>
          <Link to="/roles/new" className="btn-gradient">
            <RiAddLine /> Create Custom Role
          </Link>
        </div>
      </div>

      {}
      <div className="roles-hero glass-card animate-fade-in" style={{ padding: 'var(--space-6)', marginBottom: 'var(--space-6)', position: 'relative', overflow: 'hidden' }}>
        <div className="roles-hero-accent"></div>
        <div style={{ position: 'relative', zIndex: 1, display: 'flex', justifyContent: 'space-between', alignItems: 'flex-start' }}>
          <div>
            <span className="text-label-mono" style={{ color: 'var(--neon-violet)', background: 'rgba(var(--neon-violet-rgb), 0.1)', padding: '4px 10px', borderRadius: '4px', border: '1px solid var(--border-glow-violet)' }}>
              ADMINISTRATOR ROLE
            </span>
            <h2 className="text-display-md" style={{ marginTop: 'var(--space-3)', fontSize: '32px' }}>Administrator</h2>
            <p className="text-body-md text-secondary" style={{ maxWidth: '600px', marginTop: 'var(--space-2)' }}>
              Superuser role with full system access. Can manage users, create projects, assign roles, and configure system settings.
            </p>
            <div style={{ display: 'flex', gap: '24px', marginTop: 'var(--space-4)' }}>
              <div>
                <span className="text-label-sm" style={{ color: 'var(--text-tertiary)' }}>Assigned Users</span>
                <div style={{ fontSize: '20px', fontWeight: 700, color: 'var(--text-primary)', marginTop: '2px' }}>{adminUsersCount} Users</div>
              </div>
              <div>
                <span className="text-label-sm" style={{ color: 'var(--text-tertiary)' }}>Access Level</span>
                <div style={{ fontSize: '20px', fontWeight: 700, color: 'var(--neon-violet)', marginTop: '2px' }}>Level 5 (Full)</div>
              </div>
            </div>
          </div>
          <div style={{ display: 'flex', gap: '12px' }}>
            <button className="btn-ghost btn-sm" style={{ display: 'flex', gap: '6px', alignItems: 'center' }}>
              <RiShieldKeyholeLine /> Manage Access
            </button>
            <Link to="/roles/1/edit" className="btn-gradient btn-sm">
              <RiSettingsLine /> Edit Role
            </Link>
          </div>
        </div>
      </div>

      {}
      <div className="grid grid-cols-2" style={{ marginBottom: 'var(--space-6)' }}>
        <div className="stat-card">
          <div className="stat-card-header">
            <div className="stat-card-icon stat-card-icon--violet">
              <RiShieldUserLine />
            </div>
            <span className="stat-card-trend stat-card-trend--up">Active</span>
          </div>
          <div className="stat-card-value">{totalPermissionsCount}</div>
          <div className="stat-card-label">Total Permissions</div>
          <div className="stat-card-filament">
            <div className="stat-card-filament-fill stat-card-filament-fill--violet" style={{ width: '82%' }}></div>
          </div>
        </div>

        <div className="stat-card">
          <div className="stat-card-header">
            <div className="stat-card-icon stat-card-icon--orange">
              <RiAlertLine />
            </div>
            <span className="stat-card-trend stat-card-trend--up" style={{ backgroundColor: 'rgba(74, 222, 128, 0.1)', color: 'var(--neon-green)' }}>
              Clear
            </span>
          </div>
          <div className="stat-card-value">00</div>
          <div className="stat-card-label">Role Conflicts</div>
          <div className="stat-card-filament">
            <div className="stat-card-filament-fill stat-card-filament-fill--blue" style={{ width: '0%' }}></div>
          </div>
        </div>
      </div>

      {}
      <h3 className="text-headline-sm" style={{ marginBottom: 'var(--space-4)' }}>Available Roles</h3>
      <div className="grid grid-cols-4" style={{ marginBottom: 'var(--space-8)' }}>
        {roles.map((r) => (
          <div key={r.id} className="role-card glass-card">
            <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'flex-start', marginBottom: 'var(--space-4)' }}>
              <span className={`status-badge status-badge--${r.color === 'violet' ? 'completed' : r.color === 'blue' ? 'in-progress' : 'active'}`}>
                Level 0{r.level}
              </span>
              <span className="text-label-mono" style={{ fontSize: '10px', color: 'var(--text-tertiary)' }}>
                {r.permissions} Perms
              </span>
            </div>
            <h4 className="text-headline-sm" style={{ fontSize: '18px', color: 'var(--text-primary)' }}>{r.name}</h4>
            <p className="text-body-sm text-secondary" style={{ marginTop: '8px', minHeight: '60px' }}>{r.description}</p>

            <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginTop: 'var(--space-4)', paddingTop: 'var(--space-3)', borderTop: '1px solid var(--border-subtle)' }}>
              <span className="text-label-sm" style={{ color: 'var(--text-tertiary)' }}>{users.filter(u => u.role === r.name).length} assigned users</span>
              <Link to={`/roles/${r.id}/edit`} className="text-label-mono" style={{ color: 'var(--neon-violet)', fontSize: '11px' }}>
                Manage →
              </Link>
            </div>
          </div>
        ))}

        {}
        <Link to="/roles/new" className="role-card-create glass-card">
          <RiAddLine style={{ fontSize: '32px', color: 'var(--text-muted)' }} />
          <span className="text-label-mono" style={{ color: 'var(--text-secondary)' }}>Create Custom Role</span>
        </Link>
      </div>

      {}
      <div className="data-table-wrapper">
        <div style={{ padding: 'var(--space-5) var(--space-6)', borderBottom: '1px solid var(--border-subtle)', display: 'flex', alignItems: 'center', gap: '12px' }}>
          <RiHistoryLine style={{ color: 'var(--neon-violet)', fontSize: '20px' }} />
          <h3 className="text-headline-sm">Activity & Audit Log</h3>
        </div>
        <table className="data-table">
          <thead>
            <tr>
              <th>Timestamp</th>
              <th>Actor</th>
              <th>Event Type</th>
              <th>Affected Role</th>
              <th>Status</th>
            </tr>
          </thead>
          <tbody>
            {auditLogs.length === 0 ? (
              <tr>
                <td colSpan="5" style={{ textAlign: 'center', padding: 'var(--space-6)', color: 'var(--text-muted)' }}>
                  No audit events logged yet.
                </td>
              </tr>
            ) : (
              auditLogs.map((log) => (
                <tr key={log.id}>
                  <td className="text-label-mono" style={{ fontSize: '11px' }}>{log.timestamp}</td>
                  <td style={{ fontWeight: 600 }}>{log.actor}</td>
                  <td className="text-label-mono" style={{ fontSize: '11px', color: 'var(--neon-blue)' }}>{log.event}</td>
                  <td>{log.target}</td>
                  <td>
                    <span className="status-badge status-badge--active">
                      <span className="status-badge-dot"></span>
                      {log.status}
                    </span>
                  </td>
                </tr>
              ))
            )}
          </tbody>
        </table>
      </div>
    </div>
  );
}
