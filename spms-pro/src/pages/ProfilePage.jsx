import { useState } from 'react';
import { Link } from 'react-router-dom';
import {
  RiFingerprint2Line,
  RiVerifiedBadgeLine,
  RiAlertLine,
  RiArrowRightUpLine
} from 'react-icons/ri';
import { useApp } from '../context/AppContext';

export default function ProfilePage() {
  const { currentUser, updateUser } = useApp();
  const [name, setName] = useState(currentUser?.name || '');
  const [email, setEmail] = useState(currentUser?.email || '');
  const [bio, setBio] = useState(() => {
    if (currentUser?.role === 'Admin') {
      return 'Senior system administrator overseeing student project registries, coordination parameters, and faculty grading telemetry.';
    } else if (currentUser?.role === 'Faculty') {
      return 'Academic supervisor and project evaluator managing student cohorts, milestone assessments, and grading matrices.';
    } else {
      return 'Student scholar collaborating on academic project portfolios, milestone tracking, and task logs.';
    }
  });
  const [mfa, setMfa] = useState(true);

  const handleUpdate = (e) => {
    e.preventDefault();
    try {
      updateUser(currentUser.id, { name, email });
      alert('Identity parameters updated successfully.');
    } catch (err) {
      alert(err.message);
    }
  };

  return (
    <div className="profile-page animate-fade-in">
      {}
      <div className="page-header">
        <div className="page-header-left">
          <div className="page-breadcrumb">
            <Link to="/dashboard">Dashboard</Link>
            <span className="page-breadcrumb-separator">/</span>
            <span className="page-breadcrumb-current">Profile</span>
          </div>
          <h1 className="page-title">User Profile</h1>
          <p className="page-subtitle">Manage your personal details, biography, and account security settings.</p>
        </div>
        <div className="page-header-actions">
          <button className="btn-ghost">Cancel</button>
          <button onClick={handleUpdate} className="btn-gradient">Save Changes</button>
        </div>
      </div>

      <div className="grid grid-cols-12">
        {}
        <div className="col-span-8" style={{ display: 'flex', flexDirection: 'column', gap: 'var(--space-6)' }}>
          {}
          <div className="form-section">
            <h3 className="form-section-title">
              <RiFingerprint2Line className="form-section-title-icon" />
              Personal Information
            </h3>

            <div className="form-grid">
              <div className="form-group">
                <label className="form-label">Full Name</label>
                <input
                  type="text"
                  className="form-input"
                  value={name}
                  onChange={(e) => setName(e.target.value)}
                />
              </div>

              <div className="form-group">
                <label className="form-label">Email Address</label>
                <input
                  type="email"
                  className="form-input"
                  value={email}
                  onChange={(e) => setEmail(e.target.value)}
                />
              </div>

              <div className="form-group form-grid-full">
                <label className="form-label">About Me / Biography</label>
                <textarea
                  className="form-textarea"
                  value={bio}
                  onChange={(e) => setBio(e.target.value)}
                  placeholder="Enter biography details..."
                />
              </div>
            </div>
          </div>

          {}
          <div className="form-section">
            <h3 className="form-section-title">
              <RiFingerprint2Line className="form-section-title-icon" />
              Account Security
            </h3>

            <div className="grid grid-cols-2">
              <div className="form-group">
                <label className="form-label" style={{ marginBottom: '8px' }}>Two-Factor Authentication</label>
                <div
                  className={`toggle-switch ${mfa ? 'active' : ''}`}
                  onClick={() => setMfa(!mfa)}
                >
                  <div className="toggle-switch-track">
                    <div className="toggle-switch-thumb"></div>
                  </div>
                  <span className="toggle-switch-label">
                    {mfa ? '2FA Enabled' : '2FA Disabled'}
                  </span>
                </div>
              </div>

              <div className="form-group">
                <label className="form-label">Security Key</label>
                <div style={{ display: 'flex', gap: '12px', alignItems: 'center' }}>
                  <span className="text-label-mono" style={{ background: 'var(--surface-container-high)', padding: '6px 12px', borderRadius: '4px', border: '1px solid var(--border-subtle)' }}>
                    SEC-KEY-9824
                  </span>
                  <button className="btn-ghost btn-sm" style={{ padding: '6px 12px' }}>Refresh Key</button>
                </div>
              </div>
            </div>
          </div>
        </div>

        {}
        <div className="col-span-4" style={{ display: 'flex', flexDirection: 'column', gap: 'var(--space-6)' }}>
          {}
          <div className="glass-card" style={{ padding: 'var(--space-6)', textAlign: 'center', display: 'flex', flexDirection: 'column', alignItems: 'center', gap: 'var(--space-4)' }}>
            <span className="text-label-mono" style={{ color: 'var(--text-tertiary)' }}>Profile Picture & Status</span>

            <div className="profile-avatar-ring">
              <div className="profile-avatar">
                {currentUser?.initials || 'AR'}
              </div>
              <div className="profile-verified">
                <RiVerifiedBadgeLine />
              </div>
            </div>

            <div className="profile-node-status text-label-mono">
              Account Active
            </div>

            <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: '12px', width: '100%', marginTop: 'var(--space-2)' }}>
              <div style={{ background: 'var(--surface-container-low)', padding: '10px', borderRadius: 'var(--radius-md)', border: '1px solid var(--border-subtle)' }}>
                <div className="text-label-sm" style={{ color: 'var(--text-tertiary)' }}>Role</div>
                <div style={{ fontSize: '16px', fontWeight: 700, color: 'var(--neon-violet)', marginTop: '4px' }}>
                  {currentUser?.role || 'Student'}
                </div>
              </div>
              <div style={{ background: 'var(--surface-container-low)', padding: '10px', borderRadius: 'var(--radius-md)', border: '1px solid var(--border-subtle)' }}>
                <div className="text-label-sm" style={{ color: 'var(--text-tertiary)' }}>Status</div>
                <div style={{ fontSize: '14px', fontWeight: 600, color: 'var(--neon-blue)', marginTop: '6px' }}>ACTIVE</div>
              </div>
            </div>
          </div>

          {}
          <div className="glass-card" style={{ padding: 'var(--space-6)' }}>
            <h3 className="text-headline-sm" style={{ marginBottom: 'var(--space-4)', fontSize: '16px' }}>Account Health</h3>

            <div style={{ display: 'flex', flexDirection: 'column', gap: '14px' }}>
              <div className="form-group">
                <div className="progress-bar-label">
                  <span className="progress-bar-text">System Uptime</span>
                  <span className="progress-bar-percentage">99.9%</span>
                </div>
                <div className="progress-bar">
                  <div className="progress-bar-fill progress-bar-fill--green" style={{ width: '99.9%' }}></div>
                </div>
              </div>

              <div className="form-group">
                <div className="progress-bar-label">
                  <span className="progress-bar-text">Response Speed</span>
                  <span className="progress-bar-percentage">12ms</span>
                </div>
                <div className="progress-bar">
                  <div className="progress-bar-fill progress-bar-fill--blue" style={{ width: '90%' }}></div>
                </div>
              </div>

              <div className="form-group">
                <div className="progress-bar-label">
                  <span className="progress-bar-text">Data Sync</span>
                  <span className="progress-bar-percentage">Optimal</span>
                </div>
                <div className="progress-bar">
                  <div className="progress-bar-fill progress-bar-fill--violet" style={{ width: '100%' }}></div>
                </div>
              </div>
            </div>
          </div>
        </div>

        {}
        <div className="col-span-12 danger-zone glass-card" style={{ padding: 'var(--space-6)', marginTop: 'var(--space-6)' }}>
          <div style={{ display: 'flex', alignItems: 'center', justifyContent: 'space-between', gap: 'var(--space-6)' }}>
            <div className="danger-zone-icon">
              <RiAlertLine />
            </div>
            <div style={{ flex: 1 }}>
              <h3 className="text-headline-sm" style={{ color: 'var(--neon-red)' }}>Delete Account</h3>
              <p className="text-body-sm" style={{ color: 'var(--text-secondary)' }}>
                Warning: Deleting your account will permanently remove your project data, assignments, and access.
              </p>
            </div>
            <button className="btn-ghost" style={{ borderColor: 'rgba(248, 113, 113, 0.3)', color: 'var(--neon-red)' }}>
              Delete Account
            </button>
          </div>
        </div>
      </div>
    </div>
  );
}
