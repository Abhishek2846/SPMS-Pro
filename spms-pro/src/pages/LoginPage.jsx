import { useState } from 'react';
import { useNavigate, Link } from 'react-router-dom';
import {
  RiMailLine,
  RiLockLine,
  RiEyeLine,
  RiEyeOffLine,
  RiFingerprintLine,
  RiShieldCheckLine,
  RiVerifiedBadgeLine,
  RiLoader4Line
} from 'react-icons/ri';

import { useApp } from '../context/AppContext';

export default function LoginPage() {
  const { login } = useApp();
  const navigate = useNavigate();

  const [role, setRole] = useState('Admin');
  const [email, setEmail] = useState('madhuresh@spm.com');
  const [password, setPassword] = useState('AdminPassword123');
  const [showPassword, setShowPassword] = useState(false);
  const [error, setError] = useState('');
  const [isLoading, setIsLoading] = useState(false);

  const handleRoleSelect = (selectedRole) => {
    setRole(selectedRole);
    setError('');

    if (selectedRole === 'Admin') {
      setEmail('madhuresh@spm.com');
      setPassword('AdminPassword123');
    } else if (selectedRole === 'Faculty') {
      setEmail('dr.shah@spm.com');
      setPassword('FacultyPassword123');
    } else {
      setEmail('abhishek@spm.com');
      setPassword('StudentPassword123');
    }
  };

  const handleSignIn = async (e) => {
    e.preventDefault();
    try {
      setError('');
      setIsLoading(true);
      await login(email, password);
      navigate('/dashboard');
    } catch (err) {
      setError(err.message);
    } finally {
      setIsLoading(false);
    }
  };

  return (
    <div className="login-page">
      {}
      <div className="login-atmosphere">
        <div className="login-orb login-orb--blue"></div>
        <div className="login-orb login-orb--violet"></div>
        <div className="login-ring login-ring--1"></div>
        <div className="login-ring login-ring--2"></div>
      </div>

      {}
      <div className="login-card glass-card animate-fade-in" style={{ maxWidth: '520px' }}>
        <div className="login-brand">
          <div className="login-brand-logo">SPMS Pro</div>
          <span className="login-brand-subtitle text-label-mono">Student Project Management Portal</span>
        </div>

        {}
        <div className="role-selector" style={{ marginBottom: 'var(--space-4)' }}>
          {['Admin', 'Faculty', 'Student'].map((r) => (
            <button
              key={r}
              type="button"
              className={`role-pill ${role === r ? `active ${r.toLowerCase()}` : ''}`}
              onClick={() => handleRoleSelect(r)}
            >
              {r}
            </button>
          ))}
        </div>

        {}
        <form onSubmit={handleSignIn} className="form-group" style={{ gap: 'var(--space-4)' }}>
          <div className="form-group">
            <label className="form-label">Email Address</label>
            <div className="form-input-wrapper">
              <RiMailLine className="form-input-icon" />
              <input
                type="email"
                required
                className="form-input"
                placeholder="your.email@spm.com"
                value={email}
                onChange={(e) => setEmail(e.target.value)}
                disabled={isLoading}
              />
            </div>
          </div>

          <div className="form-group">
            <label className="form-label">Password</label>
            <div className="form-input-wrapper">
              <RiLockLine className="form-input-icon" />
              <input
                type={showPassword ? 'text' : 'password'}
                required
                className="form-input"
                placeholder="••••••••"
                value={password}
                onChange={(e) => setPassword(e.target.value)}
                disabled={isLoading}
              />
              <button
                type="button"
                className="form-input-action"
                onClick={() => setShowPassword(!showPassword)}
              >
                {showPassword ? <RiEyeOffLine /> : <RiEyeLine />}
              </button>
            </div>
          </div>

          {error && (
            <div className="form-error-text" style={{ padding: '8px 12px', background: 'rgba(248, 113, 113, 0.1)', border: '1px solid rgba(248, 113, 113, 0.2)', borderRadius: 'var(--radius-md)', textAlign: 'center', fontSize: '12px' }}>
              {error}
            </div>
          )}

          <button type="submit" className="btn-gradient btn-lg" style={{ width: '100%', marginTop: 'var(--space-2)', display: 'flex', alignItems: 'center', justifyContent: 'center', gap: '8px' }} disabled={isLoading}>
            {isLoading && <RiLoader4Line style={{ animation: 'spin 1s linear infinite' }} />}
            {isLoading ? 'Signing In...' : `Sign In as ${role}`}
          </button>
        </form>

        <div className="login-divider">
          <span className="text-label-sm">Safe & Secure Login</span>
        </div>

        {}
        <div className="login-trust-icons">
          <div className="login-trust-item">
            <RiFingerprintLine className="login-trust-icon" />
            <span className="text-label-sm" style={{ color: 'var(--text-secondary)', textTransform: 'none' }}>Bio-Key</span>
          </div>
          <div className="login-trust-item">
            <RiShieldCheckLine className="login-trust-icon" />
            <span className="text-label-sm" style={{ color: 'var(--text-secondary)', textTransform: 'none' }}>MFA active</span>
          </div>
          <div className="login-trust-item">
            <RiVerifiedBadgeLine className="login-trust-icon" />
            <span className="text-label-sm" style={{ color: 'var(--text-secondary)', textTransform: 'none' }}>Verified ID</span>
          </div>
        </div>

        {}
        <div className="login-footer">
          <div style={{ display: 'flex', alignItems: 'center', gap: '6px', justifyContent: 'center' }}>
            <span className="status-badge-dot status-badge-dot--pulse" style={{ backgroundColor: 'var(--neon-green)', width: '6px', height: '6px' }}></span>
            <span className="text-label-sm" style={{ color: 'var(--text-secondary)', letterSpacing: '0.02em', textTransform: 'none' }}>
              JWT Authentication Active
            </span>
          </div>
          <div style={{ display: 'flex', gap: '8px', justifyContent: 'center', marginTop: 'var(--space-2)' }}>
            <Link to="/login" className="text-label-sm" style={{ color: 'var(--text-tertiary)', textTransform: 'none' }}>Privacy Policy</Link>
            <span style={{ color: 'var(--text-muted)' }}>•</span>
            <Link to="/login" className="text-label-sm" style={{ color: 'var(--text-tertiary)', textTransform: 'none' }}>System Status</Link>
          </div>
        </div>
      </div>
    </div>
  );
}
