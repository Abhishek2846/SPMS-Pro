import { useState, useEffect } from 'react';
import { useParams, useNavigate, Link } from 'react-router-dom';
import { RiGroupLine, RiCheckLine, RiCloseLine } from 'react-icons/ri';
import { useApp } from '../context/AppContext';

export default function RoleUserFormPage() {
  const { roleUserAssignments, users, roles, assignRoleToUser, updateRoleAssignment } = useApp();
  const { id } = useParams();
  const navigate = useNavigate();
  const isEditMode = !!id;

  const [userId, setUserId] = useState('3');
  const [roleId, setRoleId] = useState('3');
  const [assignedDate, setAssignedDate] = useState('2024-11-15');
  const [notes, setNotes] = useState('');

  useEffect(() => {
    if (isEditMode) {
      const assign = roleUserAssignments.find((a) => a.id === parseInt(id));
      if (assign) {
        setUserId(assign.userId.toString());
        setRoleId(assign.roleId.toString());
        setAssignedDate(assign.assignedDate);
        if (assign.notes) {
          setNotes(assign.notes);
        }
      }
    }
  }, [id, isEditMode, roleUserAssignments]);

  const handleSubmit = async (e) => {
    e.preventDefault();
    try {
      if (isEditMode) {
        await updateRoleAssignment(id, { userId, roleId, notes });
      } else {
        await assignRoleToUser({ userId, roleId, notes });
      }
      navigate('/role-users');
    } catch (err) {
      alert(err.message);
    }
  };

  return (
    <div className="role-user-form-page animate-fade-in">
      {}
      <div className="page-header">
        <div className="page-header-left">
          <div className="page-breadcrumb">
            <Link to="/dashboard">Dashboard</Link>
            <span className="page-breadcrumb-separator">/</span>
            <Link to="/role-users">Role Assignments</Link>
            <span className="page-breadcrumb-separator">/</span>
            <span className="page-breadcrumb-current">
              {isEditMode ? 'Edit Assignment' : 'Assign Role'}
            </span>
          </div>
          <h1 className="page-title">{isEditMode ? 'Modify Assignment Scope' : 'Assign Role to User Node'}</h1>
          <p className="page-subtitle">Establish or override clearance mappings for academic coordinators, student developers, and research nodes.</p>
        </div>
      </div>

      <form onSubmit={handleSubmit} className="form-container">
        {}
        <div className="form-section">
          <h3 className="form-section-title">
            <RiGroupLine className="form-section-title-icon" />
            Assignment Parameters
          </h3>
          <div className="form-grid">
            <div className="form-group">
              <label className="form-label form-label-required">Select User Node</label>
              <select
                className="form-select"
                value={userId}
                onChange={(e) => setUserId(e.target.value)}
              >
                {users.map((u) => (
                  <option key={u.id} value={u.id}>{u.name} ({u.email})</option>
                ))}
              </select>
            </div>

            <div className="form-group">
              <label className="form-label form-label-required">Select Role Scope</label>
              <select
                className="form-select"
                value={roleId}
                onChange={(e) => setRoleId(e.target.value)}
              >
                {roles.map((r) => (
                  <option key={r.id} value={r.id}>{r.name} (LVL 0{r.level})</option>
                ))}
              </select>
            </div>

            <div className="form-group">
              <label className="form-label form-label-required">Assignment Date</label>
              <input
                type="date"
                required
                className="form-input"
                value={assignedDate}
                onChange={(e) => setAssignedDate(e.target.value)}
              />
            </div>

            <div className="form-group">
              <label className="form-label">Expiration Date (Optional)</label>
              <input
                type="date"
                className="form-input"
              />
            </div>
          </div>
        </div>

        {}
        <div className="form-section">
          <h3 className="form-section-title">
            <RiGroupLine className="form-section-title-icon" />
            Justification & Remarks
          </h3>
          <div className="form-group">
            <label className="form-label">Justification Notes</label>
            <textarea
              className="form-textarea"
              placeholder="State reason for assignment changes or supervisor credentials overrides..."
              value={notes}
              onChange={(e) => setNotes(e.target.value)}
            />
          </div>
        </div>

        {}
        <div className="form-section">
          <h3 className="form-section-title">
            <RiGroupLine className="form-section-title-icon" />
            Clearance Preview
          </h3>
          <p className="text-body-sm text-secondary" style={{ marginBottom: 'var(--space-4)' }}>
            This user will inherit the following permission rules upon assignment:
          </p>

          <table className="permission-matrix">
            <thead>
              <tr>
                <th>System Activity Group</th>
                <th>READ</th>
                <th>WRITE</th>
                <th>DELETE</th>
              </tr>
            </thead>
            <tbody>
              <tr>
                <td style={{ fontWeight: 500 }}>Academic Project Assets</td>
                <td className="permission-check"><RiCheckLine /></td>
                <td className="permission-check">{roleId === '3' ? <RiCloseLine style={{ color: 'var(--text-muted)' }} /> : <RiCheckLine />}</td>
                <td className="permission-deny"><RiCloseLine /></td>
              </tr>
              <tr>
                <td style={{ fontWeight: 500 }}>Student Task Submissions</td>
                <td className="permission-check"><RiCheckLine /></td>
                <td className="permission-check"><RiCheckLine /></td>
                <td className="permission-deny"><RiCloseLine /></td>
              </tr>
              <tr>
                <td style={{ fontWeight: 500 }}>System Custom Roles</td>
                <td className="permission-deny"><RiCloseLine /></td>
                <td className="permission-deny"><RiCloseLine /></td>
                <td className="permission-deny"><RiCloseLine /></td>
              </tr>
            </tbody>
          </table>
        </div>

        {}
        <div className="form-actions">
          <Link to="/role-users" className="btn-ghost">
            Cancel
          </Link>
          <button type="submit" className="btn-gradient">
            Establish Assignment
          </button>
        </div>
      </form>
    </div>
  );
}
