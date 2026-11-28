import { Link } from 'react-router-dom';
import {
  RiTeamLine,
  RiRadioButtonLine,
  RiShieldUserLine,
  RiDownloadLine,
  RiAddLine,
  RiEditLine,
  RiDeleteBinLine,
  RiCheckLine,
  RiCloseLine,
  RiHistoryLine
} from 'react-icons/ri';
import { useApp } from '../context/AppContext';

export default function UserListPage() {
  const { users, roles, accessLogs, deleteUser, isLoadingApi, apiError } = useApp();

  const handleDelete = async (id) => {
    const user = users.find(u => u.id === Number(id));
    if (window.confirm(`Are you sure you want to delete user "${user?.name}"?`)) {
      await deleteUser(id);
    }
  };

  const totalUsersCount = users.length;
  const activeUsersCount = users.filter(u => u.status === 'Active').length;
  const totalRolesCount = roles.length;

  return (
    <div className="users-page animate-fade-in">
      {}
      <div className="page-header">
        <div className="page-header-left">
          <div className="page-breadcrumb">
            <Link to="/dashboard">Dashboard</Link>
            <span className="page-breadcrumb-separator">/</span>
            <span className="page-breadcrumb-current">Users</span>
          </div>
          <h1 className="page-title">User Management</h1>
          <p className="page-subtitle">Add new students, faculty advisors, manage user roles, and check activity.</p>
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
            {isLoadingApi ? 'Connecting API...' : apiError ? 'API Offline' : 'API Connected (SPMUser & SPMUserType)'}
          </span>
          <button className="btn-ghost">
            <RiDownloadLine /> Export CSV
          </button>
          <Link to="/users/new" className="btn-gradient">
            <RiAddLine /> Add New User
          </Link>
        </div>
      </div>

      {}
      <div className="grid grid-cols-3" style={{ marginBottom: 'var(--space-6)' }}>
        <div className="stat-card">
          <div className="stat-card-header">
            <div className="stat-card-icon stat-card-icon--blue">
              <RiTeamLine />
            </div>
            <span className="stat-card-trend stat-card-trend--up">Synced</span>
          </div>
          <div className="stat-card-value">{totalUsersCount}</div>
          <div className="stat-card-label">Total Registered Users</div>
          <div className="stat-card-filament">
            <div className="stat-card-filament-fill stat-card-filament-fill--blue" style={{ width: `${Math.min(totalUsersCount * 10, 100)}%` }}></div>
          </div>
        </div>

        <div className="stat-card">
          <div className="stat-card-header">
            <div className="stat-card-icon stat-card-icon--green">
              <RiRadioButtonLine className="status-badge-dot--pulse" />
            </div>
            <span className="stat-card-trend stat-card-trend--up">Active</span>
          </div>
          <div className="stat-card-value">{activeUsersCount}</div>
          <div className="stat-card-label">Active Users Now</div>
          <div className="stat-card-filament">
            <div className="stat-card-filament-fill stat-card-filament-fill--green" style={{ width: `${totalUsersCount ? Math.round((activeUsersCount / totalUsersCount) * 100) : 0}%` }}></div>
          </div>
        </div>

        <div className="stat-card">
          <div className="stat-card-header">
            <div className="stat-card-icon stat-card-icon--violet">
              <RiShieldUserLine />
            </div>
            <span className="stat-card-trend stat-card-trend--up">System</span>
          </div>
          <div className="stat-card-value">{totalRolesCount}</div>
          <div className="stat-card-label">System Roles</div>
          <div className="stat-card-filament">
            <div className="stat-card-filament-fill stat-card-filament-fill--violet" style={{ width: `${Math.min(totalRolesCount * 25, 100)}%` }}></div>
          </div>
        </div>
      </div>

      {}
      <div className="data-table-wrapper" style={{ marginBottom: 'var(--space-6)' }}>
        <div style={{ padding: 'var(--space-5) var(--space-6)', borderBottom: '1px solid var(--border-subtle)' }}>
          <h3 className="text-headline-sm">User List</h3>
        </div>
        <table className="data-table">
          <thead>
            <tr>
              <th>Name</th>
              <th>Email Address</th>
              <th>Mobile Number</th>
              <th>Assigned Role</th>
              <th>Department</th>
              <th>Status</th>
              <th>Actions</th>
            </tr>
          </thead>
          <tbody>
            {users.length === 0 ? (
              <tr>
                <td colSpan="7" style={{ textAlign: 'center', padding: 'var(--space-6)', color: 'var(--text-muted)' }}>
                  No users registered yet. Click "Add New User" to create one.
                </td>
              </tr>
            ) : (
              users.map((u) => (
                <tr key={u.id}>
                  <td>
                    <div style={{ display: 'flex', alignItems: 'center', gap: '10px' }}>
                      <div className="avatar-stack-item" style={{ margin: 0 }}>{u.initials}</div>
                      <span style={{ fontWeight: 600 }}>{u.name}</span>
                    </div>
                  </td>
                  <td className="text-label-mono" style={{ fontSize: '11px', textTransform: 'none' }}>{u.email}</td>
                  <td className="text-label-mono" style={{ fontSize: '11px' }}>{u.mobileNumber || u.phone || 'N/A'}</td>
                  <td>
                    <span className={`status-badge status-badge--${u.role === 'Admin' ? 'completed' : u.role === 'Faculty' ? 'in-progress' : u.role === 'Researcher' ? 'at-risk' : 'pending'}`}>
                      {u.role}
                    </span>
                  </td>
                  <td>{u.department}</td>
                  <td>
                    <span className={`status-badge status-badge--${u.status === 'Active' ? 'active' : 'inactive'}`}>
                      <span className="status-badge-dot"></span>
                      {u.status}
                    </span>
                  </td>
                  <td>
                    <div style={{ display: 'flex', gap: '8px' }}>
                      <Link to={`/users/${u.id}/edit`} className="btn-icon btn-sm" title="Edit User">
                        <RiEditLine />
                      </Link>
                      <button onClick={() => handleDelete(u.id)} className="btn-icon btn-sm" title="Remove User" style={{ color: 'var(--neon-red)' }}>
                        <RiDeleteBinLine />
                      </button>
                    </div>
                  </td>
                </tr>
              ))
            )}
          </tbody>
        </table>
        <div className="table-pagination">
          <span className="table-pagination-info">Showing {users.length} users</span>
          <div className="table-pagination-controls">
            <button className="table-pagination-btn active">1</button>
          </div>
        </div>
      </div>

      {}
      <div className="grid grid-cols-2">
        {}
        <div className="glass-card" style={{ padding: 'var(--space-6)' }}>
          <div style={{ display: 'flex', alignItems: 'center', gap: '8px', marginBottom: 'var(--space-5)' }}>
            <RiHistoryLine style={{ color: 'var(--neon-violet)', fontSize: '20px' }} />
            <h3 className="text-headline-sm">Access Logs</h3>
          </div>
          <div className="activity-timeline">
            {accessLogs.length === 0 ? (
              <div style={{ color: 'var(--text-muted)', fontSize: '13px', padding: 'var(--space-4) 0' }}>
                No access logs recorded yet.
              </div>
            ) : (
              accessLogs.map((log) => (
                <div key={log.id} className="activity-item">
                  <div className="activity-icon" style={{ color: log.type === 'alert' ? 'var(--neon-red)' : 'var(--neon-blue)' }}>
                    <RiRadioButtonLine />
                  </div>
                  <div className="activity-details">
                    <p className="activity-text" style={{ fontSize: '13px' }}>{log.text}</p>
                    <div className="activity-meta">
                      <span>{log.user}</span>
                      <span>•</span>
                      <span>{log.time}</span>
                    </div>
                  </div>
                </div>
              ))
            )}
          </div>
        </div>

        {}
        <div className="glass-card" style={{ padding: 'var(--space-6)' }}>
          <h3 className="text-headline-sm" style={{ marginBottom: 'var(--space-5)' }}>Role Permissions</h3>
          <table className="permission-matrix">
            <thead>
              <tr>
                <th>Resource</th>
                <th>Read</th>
                <th>Write</th>
                <th>Delete</th>
              </tr>
            </thead>
            <tbody>
              <tr>
                <td style={{ fontWeight: 500 }}>Project Files</td>
                <td className="permission-check"><RiCheckLine /></td>
                <td className="permission-check"><RiCheckLine /></td>
                <td className="permission-deny"><RiCloseLine /></td>
              </tr>
              <tr>
                <td style={{ fontWeight: 500 }}>Department Reports</td>
                <td className="permission-check"><RiCheckLine /></td>
                <td className="permission-deny"><RiCloseLine /></td>
                <td className="permission-deny"><RiCloseLine /></td>
              </tr>
              <tr>
                <td style={{ fontWeight: 500 }}>System Settings</td>
                <td className="permission-deny"><RiCloseLine /></td>
                <td className="permission-deny"><RiCloseLine /></td>
                <td className="permission-deny"><RiCloseLine /></td>
              </tr>
            </tbody>
          </table>

          <div style={{ background: 'rgba(var(--neon-blue-rgb), 0.05)', border: '1px solid var(--border-glow-blue)', borderRadius: 'var(--radius-md)', padding: 'var(--space-4)', marginTop: 'var(--space-5)', display: 'flex', gap: '12px', alignItems: 'center' }}>
            <RiShieldUserLine style={{ fontSize: '24px', color: 'var(--neon-blue)', flexShrink: 0 }} />
            <p className="text-body-sm" style={{ fontSize: '12px', color: 'var(--text-secondary)' }}>
              Note: Permissions are automatically enforced based on assigned user roles.
            </p>
          </div>
        </div>
      </div>
    </div>
  );
}
