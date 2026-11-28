import { useState, useEffect } from 'react';
import { useParams, useNavigate, Link } from 'react-router-dom';
import { RiUserLine } from 'react-icons/ri';
import { useApp } from '../context/AppContext';

export default function UserFormPage() {
  const { users, roles, addUser, updateUser } = useApp();
  const { id } = useParams();
  const navigate = useNavigate();
  const isEditMode = !!id;

  const [name, setName] = useState('');
  const [email, setEmail] = useState('');
  const [phone, setPhone] = useState('');
  const [department, setDepartment] = useState('Computer Science');
  const [roleId, setRoleId] = useState('3');
  const [status, setStatus] = useState('Active');
  const [bio, setBio] = useState('');
  const [mfa, setMfa] = useState(true);
  const [sendWelcome, setSendWelcome] = useState(true);

  useEffect(() => {
    if (isEditMode) {
      const user = users.find((u) => u.id === parseInt(id));
      if (user) {
        setName(user.name || user.fullName || '');
        setEmail(user.email || '');
        setPhone(user.mobileNumber || user.phone || '');
        setDepartment(user.department || 'Computer Science');
        setStatus(user.status || 'Active');
        const mappedRole = roles.find((r) => r.name.toLowerCase().includes((user.role || '').toLowerCase()));
        if (mappedRole) {
          setRoleId(mappedRole.id.toString());
        }
      }
    }
  }, [id, isEditMode, users, roles]);

  const handleSubmit = async (e) => {
    e.preventDefault();
    try {
      const selectedRole = roles.find(r => r.id === Number(roleId))?.name || 'Student';
      const payload = {
        name,
        email,
        phone,
        mobileNumber: phone,
        department,
        role: selectedRole,
        status,
        bio
      };

      if (isEditMode) {
        await updateUser(id, payload);
      } else {
        await addUser(payload);
      }
      navigate('/users');
    } catch (err) {
      alert(err.message);
    }
  };

  return (
    <div className="user-form-page animate-fade-in">
      {}
      <div className="page-header">
        <div className="page-header-left">
          <div className="page-breadcrumb">
            <Link to="/dashboard">Dashboard</Link>
            <span className="page-breadcrumb-separator">/</span>
            <Link to="/users">Users</Link>
            <span className="page-breadcrumb-separator">/</span>
            <span className="page-breadcrumb-current">
              {isEditMode ? `Edit ${name}` : 'Add User'}
            </span>
          </div>
          <h1 className="page-title">{isEditMode ? `Edit User: ${name}` : 'Register New User'}</h1>
          <p className="page-subtitle">Add registration credentials, assign security clearance roles, and configure initial parameters.</p>
        </div>
      </div>

      <form onSubmit={handleSubmit} className="form-container">
        {}
        <div className="form-section">
          <h3 className="form-section-title">
            <RiUserLine className="form-section-title-icon" />
            Personal Information
          </h3>
          <div className="form-grid">
            <div className="form-group">
              <label className="form-label form-label-required">Full Legal Name</label>
              <input
                type="text"
                required
                className="form-input"
                placeholder="e.g., Jane Doe"
                value={name}
                onChange={(e) => setName(e.target.value)}
              />
            </div>

            <div className="form-group">
              <label className="form-label form-label-required">Institutional Email</label>
              <input
                type="email"
                required
                className="form-input"
                placeholder="j.doe@university.edu"
                value={email}
                onChange={(e) => setEmail(e.target.value)}
              />
            </div>

            <div className="form-group">
              <label className="form-label">Phone Contact</label>
              <input
                type="tel"
                className="form-input"
                placeholder="+1 (555) 123-4567"
                value={phone}
                onChange={(e) => setPhone(e.target.value)}
              />
            </div>

            <div className="form-group">
              <label className="form-label">Academic Department</label>
              <select
                className="form-select"
                value={department}
                onChange={(e) => setDepartment(e.target.value)}
              >
                <option value="Computer Science">Computer Science</option>
                <option value="Software Engineering">Software Engineering</option>
                <option value="Data Science">Data Science</option>
                <option value="AI & Machine Learning">AI & Machine Learning</option>
                <option value="Cybersecurity">Cybersecurity</option>
                <option value="Web Development">Web Development</option>
              </select>
            </div>
          </div>
        </div>

        {}
        <div className="form-section">
          <h3 className="form-section-title">
            <RiUserLine className="form-section-title-icon" />
            Account Parameters
          </h3>
          <div className="form-grid">
            <div className="form-group">
              <label className="form-label">Assigned Authorization Role</label>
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
              <label className="form-label">Node Access Status</label>
              <select
                className="form-select"
                value={status}
                onChange={(e) => setStatus(e.target.value)}
              >
                <option value="Active">Active Syncing</option>
                <option value="Inactive">Inactive Node</option>
              </select>
            </div>

            <div className="form-group form-grid-full">
              <label className="form-label">Brief Biography</label>
              <textarea
                className="form-textarea"
                placeholder="Student details, advisor research focus areas, or general remarks..."
                value={bio}
                onChange={(e) => setBio(e.target.value)}
              />
            </div>
          </div>
        </div>

        {}
        <div className="form-section">
          <h3 className="form-section-title">
            <RiUserLine className="form-section-title-icon" />
            Security & Invitations
          </h3>
          <div className="grid grid-cols-2" style={{ gap: '20px' }}>
            <div className="form-group">
              <label className="form-label" style={{ marginBottom: '8px' }}>Force MFA Protocol</label>
              <div
                className={`toggle-switch ${mfa ? 'active' : ''}`}
                onClick={() => setMfa(!mfa)}
              >
                <div className="toggle-switch-track">
                  <div className="toggle-switch-thumb"></div>
                </div>
                <span className="toggle-switch-label">Require Multi-Factor Authentication</span>
              </div>
            </div>

            <div className="form-group">
              <label className="form-label" style={{ marginBottom: '8px' }}>Welcome Invitation</label>
              <div
                className={`toggle-switch ${sendWelcome ? 'active' : ''}`}
                onClick={() => setSendWelcome(!sendWelcome)}
              >
                <div className="toggle-switch-track">
                  <div className="toggle-switch-thumb"></div>
                </div>
                <span className="toggle-switch-label">Send system welcome email keys</span>
              </div>
            </div>
          </div>
        </div>

        {}
        <div className="form-actions">
          <Link to="/users" className="btn-ghost">
            Cancel
          </Link>
          <button type="submit" className="btn-gradient">
            Register User Node
          </button>
        </div>
      </form>
    </div>
  );
}
