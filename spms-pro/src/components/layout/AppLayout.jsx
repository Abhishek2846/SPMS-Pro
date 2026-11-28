import { useState } from 'react';
import { Outlet } from 'react-router-dom';
import { RiCloseLine, RiCustomerService2Line, RiBookOpenLine, RiBugLine } from 'react-icons/ri';
import Sidebar from './Sidebar';
import TopHeader from './TopHeader';

export default function AppLayout() {
  const [isSupportOpen, setIsSupportOpen] = useState(false);
  const [supportMessage, setSupportMessage] = useState('');
  const [supportSubmitted, setSupportSubmitted] = useState(false);

  const handleSupportSubmit = (e) => {
    e.preventDefault();
    if (!supportMessage.trim()) return;
    setSupportSubmitted(true);
    setTimeout(() => {
      setSupportSubmitted(false);
      setSupportMessage('');
      setIsSupportOpen(false);
    }, 2000);
  };

  return (
    <div className="app-layout">
      <Sidebar onOpenSupport={() => setIsSupportOpen(true)} />
      <div className="app-main">
        <TopHeader />
        <main className="app-content">
          <Outlet />
        </main>
      </div>

      {}
      {isSupportOpen && (
        <div style={{
          position: 'fixed',
          top: 0,
          left: 0,
          width: '100vw',
          height: '100vh',
          background: 'rgba(2, 6, 23, 0.7)',
          backdropFilter: 'blur(10px)',
          display: 'flex',
          alignItems: 'center',
          justifyContent: 'center',
          zIndex: 9999,
          animation: 'fade-in 0.2s ease'
        }}>
          <div className="glass-card" style={{
            width: '100%',
            maxWidtH: '500px',
            maxWidth: '500px',
            padding: 'var(--space-6)',
            boxShadow: 'var(--glow-violet-strong)',
            border: '1px solid var(--border-strong)',
            position: 'relative'
          }}>
            {}
            <button
              onClick={() => { setIsSupportOpen(false); setSupportSubmitted(false); }}
              style={{
                position: 'absolute',
                top: '16px',
                right: '16px',
                fontSize: '24px',
                color: 'var(--text-secondary)',
                cursor: 'pointer'
              }}
            >
              <RiCloseLine />
            </button>

            <div style={{ display: 'flex', alignItems: 'center', gap: '12px', marginBottom: 'var(--space-4)' }}>
              <div className="stat-card-icon stat-card-icon--violet" style={{ width: '40px', height: '40px' }}>
                <RiCustomerService2Line />
              </div>
              <h3 className="text-headline-sm" style={{ fontSize: '20px' }}>SPMS Pro Support</h3>
            </div>

            {supportSubmitted ? (
              <div style={{ textAlign: 'center', padding: 'var(--space-8) 0' }}>
                <span className="status-badge status-badge--active" style={{ fontSize: '12px', padding: '6px 14px' }}>
                  <span className="status-badge-dot status-badge-dot--pulse"></span>
                  Ticket Queued Successfully
                </span>
                <p className="text-body-sm text-secondary" style={{ marginTop: 'var(--space-4)' }}>
                  Your support session has been logged. An academic administrator will contact you shortly.
                </p>
              </div>
            ) : (
              <>
                <p className="text-body-sm text-secondary" style={{ marginBottom: 'var(--space-5)', lineHeight: 1.5 }}>
                  Need assistance? Submit a system inquiry or browse advisor documentations.
                </p>

                {}
                <div style={{ display: 'flex', flexDirection: 'column', gap: '8px', marginBottom: 'var(--space-5)' }}>
                  <a href="#docs" className="file-item" style={{ fontSize: '13px' }} onClick={() => alert('Opening System Documentation Guides...')}>
                    <RiBookOpenLine style={{ color: 'var(--neon-blue)' }} />
                    <span>View User Documentation Guides</span>
                  </a>
                  <a href="#bug" className="file-item" style={{ fontSize: '13px' }} onClick={() => alert('Launching diagnostic log collector...')}>
                    <RiBugLine style={{ color: 'var(--neon-violet)' }} />
                    <span>Diagnostics log collector</span>
                  </a>
                </div>

                <form onSubmit={handleSupportSubmit} className="form-group">
                  <label className="form-label">Describe your issue</label>
                  <textarea
                    required
                    className="form-textarea"
                    placeholder="Type details of any authentication issues, repository sync failures, or registration updates..."
                    value={supportMessage}
                    onChange={(e) => setSupportMessage(e.target.value)}
                    style={{ minHeight: '100px', marginBottom: 'var(--space-4)' }}
                  />
                  <div style={{ display: 'flex', justifyContent: 'flex-end', gap: '12px' }}>
                    <button type="button" className="btn-ghost btn-sm" onClick={() => setIsSupportOpen(false)}>Cancel</button>
                    <button type="submit" className="btn-gradient btn-sm">Submit Ticket</button>
                  </div>
                </form>
              </>
            )}
          </div>
        </div>
      )}
    </div>
  );
}
