import { useState, useEffect } from 'react';
import { useParams, useNavigate, Link } from 'react-router-dom';
import { RiShieldUserLine, RiCheckLine } from 'react-icons/ri';
import { useApp } from '../context/AppContext';

export default function RoleFormPage() {
  const { roles, addRole, updateRole } = useApp();
  const { id } = useParams();
  const navigate = useNavigate();
  const isEditMode = !!id;

  const [name, setName] = useState('');
  const [description, setDescription] = useState('');
  const [clearanceLevel, setClearanceLevel] = useState('1');
  const [maxSeats, setMaxSeats] = useState('100');

  const [permissions, setPermissions] = useState({
    readProjects: true,
    writeProjects: false,
    deleteProjects: false,
    manageUsers: false,
    manageRoles: false,
    viewReports: false,
    exportData: false,
    systemSettings: false,
  });

  useEffect(() => {
    if (isEditMode) {
      const role = roles.find((r) => r.id === parseInt(id));
      if (role) {
        setName(role.name);
        setDescription(role.description);
        setClearanceLevel(role.level.toString());

        if (role.level >= 4) {
          setPermissions({
            readProjects: true,
            writeProjects: true,
            deleteProjects: true,
            manageUsers: true,
            manageRoles: true,
            viewReports: true,
            exportData: true,
            systemSettings: role.level === 5,
          });
        }
      }
    }
  }, [id, isEditMode]);

  const handleTogglePermission = (key) => {
    setPermissions((prev) => ({
      ...prev,
      [key]: !prev[key],
    }));
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    try {
      const payload = {
        name,
        description,
        level: Number(clearanceLevel),
        permissions: Object.values(permissions).filter(Boolean).length * 32,
        color: clearanceLevel >= 4 ? 'violet' : clearanceLevel >= 3 ? 'blue' : 'green'
      };

      if (isEditMode) {
        await updateRole(id, payload);
      } else {
        await addRole(payload);
      }
      navigate('/roles');
    } catch (err) {
      alert(err.message);
    }
  };

  return (
    <div className="role-form-page animate-fade-in">
      {}
      <div className="page-header">
        <div className="page-header-left">
          <div className="page-breadcrumb">
            <Link to="/dashboard">Dashboard</Link>
            <span className="page-breadcrumb-separator">/</span>
            <Link to="/roles">Roles</Link>
            <span className="page-breadcrumb-separator">/</span>
            <span className="page-breadcrumb-current">
              {isEditMode ? `Edit ${name}` : 'New Role'}
            </span>
          </div>
          <h1 className="page-title">{isEditMode ? `Edit Role: ${name}` : 'Create Custom Role'}</h1>
          <p className="page-subtitle">Configure basic parameters, clearance level, and specific authorization checkmarks.</p>
        </div>
      </div>

      <form onSubmit={handleSubmit} className="form-container">
        {}
        <div className="form-section">
          <h3 className="form-section-title">
            <RiShieldUserLine className="form-section-title-icon" />
            Basic Parameters
          </h3>
          <div className="form-grid">
            <div className="form-group">
              <label className="form-label form-label-required">Role Name</label>
              <input
                type="text"
                required
                className="form-input"
                placeholder="e.g., Department Head"
                value={name}
                onChange={(e) => setName(e.target.value)}
              />
            </div>

            <div className="form-group">
              <label className="form-label form-label-required">Display Label</label>
              <input
                type="text"
                required
                className="form-input"
                placeholder="e.g., DEPT_HEAD"
              />
            </div>

            <div className="form-group form-grid-full">
              <label className="form-label">Description</label>
              <textarea
                className="form-textarea"
                placeholder="Brief description of role responsibilities..."
                value={description}
                onChange={(e) => setDescription(e.target.value)}
              />
            </div>
          </div>
        </div>

        {}
        <div className="form-section">
          <h3 className="form-section-title">
            <RiShieldUserLine className="form-section-title-icon" />
            Security & Seat Thresholds
          </h3>
          <div className="form-grid">
            <div className="form-group">
              <label className="form-label">Security Clearance Level</label>
              <select
                className="form-select"
                value={clearanceLevel}
                onChange={(e) => setClearanceLevel(e.target.value)}
              >
                <option value="1">Level 01 (Minimal Student Access)</option>
                <option value="2">Level 02 (Researcher Access)</option>
                <option value="3">Level 03 (Faculty Coordinator)</option>
                <option value="4">Level 04 (Senior Administrator)</option>
                <option value="5">Level 05 (System Administrator - Maximum)</option>
              </select>
            </div>

            <div className="form-group">
              <label className="form-label">Maximum Active Seats</label>
              <input
                type="number"
                className="form-input"
                value={maxSeats}
                onChange={(e) => setMaxSeats(e.target.value)}
              />
            </div>
          </div>
        </div>

        {}
        <div className="form-section">
          <h3 className="form-section-title">
            <RiShieldUserLine className="form-section-title-icon" />
            Permission Matrix Checkmarks
          </h3>
          <div className="grid grid-cols-2" style={{ gap: '20px' }}>
            <div className="checkbox-group">
              <div
                className={`checkbox-item ${permissions.readProjects ? 'checked' : ''}`}
                onClick={() => handleTogglePermission('readProjects')}
              >
                <div className="checkbox-box">
                  <RiCheckLine />
                </div>
                <div>
                  <div className="checkbox-label">Read Academic Projects</div>
                  <span style={{ fontSize: '11px', color: 'var(--text-tertiary)' }}>View and search project portfolios</span>
                </div>
              </div>

              <div
                className={`checkbox-item ${permissions.writeProjects ? 'checked' : ''}`}
                onClick={() => handleTogglePermission('writeProjects')}
              >
                <div className="checkbox-box">
                  <RiCheckLine />
                </div>
                <div>
                  <div className="checkbox-label">Modify Project Assets</div>
                  <span style={{ fontSize: '11px', color: 'var(--text-tertiary)' }}>Create initiatives, change metadata</span>
                </div>
              </div>

              <div
                className={`checkbox-item ${permissions.deleteProjects ? 'checked' : ''}`}
                onClick={() => handleTogglePermission('deleteProjects')}
              >
                <div className="checkbox-box">
                  <RiCheckLine />
                </div>
                <div>
                  <div className="checkbox-label">Decommission Projects</div>
                  <span style={{ fontSize: '11px', color: 'var(--text-tertiary)' }}>Remove project instances from registry</span>
                </div>
              </div>

              <div
                className={`checkbox-item ${permissions.manageUsers ? 'checked' : ''}`}
                onClick={() => handleTogglePermission('manageUsers')}
              >
                <div className="checkbox-box">
                  <RiCheckLine />
                </div>
                <div>
                  <div className="checkbox-label">Manage User Registries</div>
                  <span style={{ fontSize: '11px', color: 'var(--text-tertiary)' }}>Invite, modify, or decommission user nodes</span>
                </div>
              </div>
            </div>

            <div className="checkbox-group">
              <div
                className={`checkbox-item ${permissions.manageRoles ? 'checked' : ''}`}
                onClick={() => handleTogglePermission('manageRoles')}
              >
                <div className="checkbox-box">
                  <RiCheckLine />
                </div>
                <div>
                  <div className="checkbox-label">Configure System Roles</div>
                  <span style={{ fontSize: '11px', color: 'var(--text-tertiary)' }}>Modify system role permission lists</span>
                </div>
              </div>

              <div
                className={`checkbox-item ${permissions.viewReports ? 'checked' : ''}`}
                onClick={() => handleTogglePermission('viewReports')}
              >
                <div className="checkbox-box">
                  <RiCheckLine />
                </div>
                <div>
                  <div className="checkbox-label">Access Reports & Analytics</div>
                  <span style={{ fontSize: '11px', color: 'var(--text-tertiary)' }}>View submission charts and supervisor stats</span>
                </div>
              </div>

              <div
                className={`checkbox-item ${permissions.exportData ? 'checked' : ''}`}
                onClick={() => handleTogglePermission('exportData')}
              >
                <div className="checkbox-box">
                  <RiCheckLine />
                </div>
                <div>
                  <div className="checkbox-label">Data Extraction / Exports</div>
                  <span style={{ fontSize: '11px', color: 'var(--text-tertiary)' }}>Export records to CSV and PDF spreadsheets</span>
                </div>
              </div>

              <div
                className={`checkbox-item ${permissions.systemSettings ? 'checked' : ''}`}
                onClick={() => handleTogglePermission('systemSettings')}
              >
                <div className="checkbox-box">
                  <RiCheckLine />
                </div>
                <div>
                  <div className="checkbox-label">Global Configuration Overrides</div>
                  <span style={{ fontSize: '11px', color: 'var(--text-tertiary)' }}>Override security parameters (Root clearance)</span>
                </div>
              </div>
            </div>
          </div>
        </div>

        {}
        <div className="form-actions">
          <Link to="/roles" className="btn-ghost">
            Cancel
          </Link>
          <button type="button" className="btn-ghost">
            Save as Draft
          </button>
          <button type="submit" className="btn-gradient">
            Submit Role Definition
          </button>
        </div>
      </form>
    </div>
  );
}
