import { Link } from 'react-router-dom';
import {
  RiGroupLine,
  RiRadioButtonLine,
  RiShieldUserLine,
  RiAddLine,
  RiEditLine,
  RiDeleteBinLine
} from 'react-icons/ri';
import { useApp } from '../context/AppContext';

export default function RoleUserListPage() {
  const { roleUserAssignments, removeRoleAssignment, isLoadingApi, apiError } = useApp();

  const handleRevoke = async (id) => {
    const assignment = roleUserAssignments.find(a => a.id === Number(id));
    if (window.confirm(`Are you sure you want to revoke role "${assignment?.roleName}" from "${assignment?.userName}"?`)) {
      await removeRoleAssignment(id);
    }
  };

  const totalAssignmentsCount = roleUserAssignments.length;
  const activeAssignmentsCount = roleUserAssignments.filter(a => a.status === 'Active').length;
  const rolesInUseCount = new Set(roleUserAssignments.map(a => a.roleId)).size;

  return (
    <div className="role-users-page animate-fade-in">
      {}
      <div className="page-header">
        <div className="page-header-left">
          <div className="page-breadcrumb">
            <Link to="/dashboard">Dashboard</Link>
            <span className="page-breadcrumb-separator">/</span>
            <span className="page-breadcrumb-current">Role Assignments</span>
          </div>
          <h1 className="page-title">Role-User Assignments</h1>
          <p className="page-subtitle">Inspect user permission scopes, assign user identities to functional roles, and audit assignments.</p>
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
            {isLoadingApi ? 'Connecting API...' : apiError ? 'API Offline' : 'API Connected (SPMUserRole)'}
          </span>
          <Link to="/role-users/new" className="btn-gradient">
            <RiAddLine /> Assign New Role
          </Link>
        </div>
      </div>

      {}
      <div className="grid grid-cols-3" style={{ marginBottom: 'var(--space-6)' }}>
        <div className="stat-card">
          <div className="stat-card-header">
            <div className="stat-card-icon stat-card-icon--violet">
              <RiGroupLine />
            </div>
            <span className="stat-card-trend stat-card-trend--up">Synced</span>
          </div>
          <div className="stat-card-value">{totalAssignmentsCount < 10 ? `0${totalAssignmentsCount}` : totalAssignmentsCount}</div>
          <div className="stat-card-label">Total Role Assignments</div>
          <div className="stat-card-filament">
            <div className="stat-card-filament-fill stat-card-filament-fill--violet" style={{ width: `${Math.min(totalAssignmentsCount * 15, 100)}%` }}></div>
          </div>
        </div>

        <div className="stat-card">
          <div className="stat-card-header">
            <div className="stat-card-icon stat-card-icon--green">
              <RiRadioButtonLine className="status-badge-dot--pulse" />
            </div>
            <span className="stat-card-trend stat-card-trend--up">Active</span>
          </div>
          <div className="stat-card-value">{activeAssignmentsCount < 10 ? `0${activeAssignmentsCount}` : activeAssignmentsCount}</div>
          <div className="stat-card-label">Active Assignments</div>
          <div className="stat-card-filament">
            <div className="stat-card-filament-fill stat-card-filament-fill--green" style={{ width: `${totalAssignmentsCount ? Math.round((activeAssignmentsCount / totalAssignmentsCount) * 100) : 0}%` }}></div>
          </div>
        </div>

        <div className="stat-card">
          <div className="stat-card-header">
            <div className="stat-card-icon stat-card-icon--blue">
              <RiShieldUserLine />
            </div>
            <span className="stat-card-trend stat-card-trend--up">Mapped</span>
          </div>
          <div className="stat-card-value">{rolesInUseCount < 10 ? `0${rolesInUseCount}` : rolesInUseCount}</div>
          <div className="stat-card-label">Roles Actively in Use</div>
          <div className="stat-card-filament">
            <div className="stat-card-filament-fill stat-card-filament-fill--blue" style={{ width: `${Math.min(rolesInUseCount * 25, 100)}%` }}></div>
          </div>
        </div>
      </div>

      {}
      <div className="data-table-wrapper">
        <div style={{ padding: 'var(--space-5) var(--space-6)', borderBottom: '1px solid var(--border-subtle)' }}>
          <h3 className="text-headline-sm">Active Assignments Matrix</h3>
        </div>
        <table className="data-table">
          <thead>
            <tr>
              <th>User</th>
              <th>Email</th>
              <th>Assigned Role Scope</th>
              <th>Assignment Date</th>
              <th>Status</th>
              <th>Actions</th>
            </tr>
          </thead>
          <tbody>
            {roleUserAssignments.length === 0 ? (
              <tr>
                <td colSpan="6" style={{ textAlign: 'center', padding: 'var(--space-6)', color: 'var(--text-muted)' }}>
                  No role assignments yet. Click "Assign New Role" to create one.
                </td>
              </tr>
            ) : (
              roleUserAssignments.map((assign) => (
                <tr key={assign.id}>
                  <td>
                    <div style={{ display: 'flex', alignItems: 'center', gap: '10px' }}>
                      <div className="avatar-stack-item" style={{ margin: 0 }}>
                        {assign.userName ? assign.userName.split(' ').map((n) => n[0]).join('') : 'U'}
                      </div>
                      <span style={{ fontWeight: 600 }}>{assign.userName}</span>
                    </div>
                  </td>
                  <td className="text-label-mono" style={{ fontSize: '11px', textTransform: 'none' }}>{assign.userEmail}</td>
                  <td>
                    <span className={`status-badge status-badge--${assign.roleName.includes('Admin') ? 'completed' : assign.roleName.includes('Faculty') ? 'in-progress' : assign.roleName.includes('Researcher') ? 'at-risk' : 'pending'}`}>
                      {assign.roleName}
                    </span>
                  </td>
                  <td className="text-label-mono" style={{ fontSize: '11px' }}>{assign.assignedDate}</td>
                  <td>
                    <span className="status-badge status-badge--active">
                      <span className="status-badge-dot"></span>
                      {assign.status}
                    </span>
                  </td>
                  <td>
                    <div style={{ display: 'flex', gap: '8px' }}>
                      <Link to={`/role-users/${assign.id}/edit`} className="btn-icon btn-sm" title="Edit Assignment">
                        <RiEditLine />
                      </Link>
                      <button onClick={() => handleRevoke(assign.id)} className="btn-icon btn-sm" title="Revoke Assignment" style={{ color: 'var(--neon-red)' }}>
                        <RiDeleteBinLine />
                      </button>
                    </div>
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
