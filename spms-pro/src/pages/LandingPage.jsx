import { Link } from 'react-router-dom';
import {
  RiRocketLine,
  RiBarChartLine,
  RiShieldLine,
  RiTaskLine,
  RiArrowRightLine,
  RiArrowRightUpLine,
  RiCheckDoubleLine,
  RiFolderLine,
  RiTeamLine,
  RiTimeLine
} from 'react-icons/ri';
import { useApp } from '../context/AppContext';

const sampleMilestones = [
  { title: 'Proposal & Literature Review', status: 'Completed', tag: 'Phase 01', done: true },
  { title: 'System Architecture & API Spec', status: 'Completed', tag: 'Phase 02', done: true },
  { title: 'Prototype & Faculty Evaluation', status: 'In Progress', tag: 'Phase 03', done: false },
];

export default function LandingPage() {
  const { projects } = useApp();
  const recentProjects = (projects || []).slice(0, 3);

  return (
    <div className="landing-page">
      {/* Proper Floating Pill Navbar */}
      <header className="landing-header-nav">
        <div className="landing-nav-container">
          <Link to="/" className="landing-nav-brand">
            <div className="landing-nav-logo">
              <RiTaskLine />
            </div>
            <span className="landing-nav-title">SPMS Pro</span>
          </Link>

          <nav className="landing-nav-links" aria-label="Primary">
            <a href="#features">Features</a>
            <a href="#workflow">Workflow</a>
            <a href="#registry">Projects</a>
            <a href="#contact">Contact</a>
          </nav>

          <Link to="/login" className="btn-gradient btn-sm landing-nav-cta">
            Sign In
          </Link>
        </div>
      </header>

      {/* Editorial Split Hero (No 3D / No WebGL) */}
      <section className="landing-hero">
        <div className="landing-hero-pattern" aria-hidden="true" />
        <div className="landing-hero-grid">
          <div className="landing-hero-copy animate-fade-in-up">
            <div className="landing-eyebrow text-label-mono">
              <span className="landing-eyebrow-dot" />
              Academic Workspace · v4.0
            </div>

            <h1 className="landing-headline">
              Thoughtful <span className="gradient-text">Student Project</span> Management.
            </h1>

            <p className="landing-subtitle text-body-lg">
              Organize capstone milestones, coordinate faculty reviews, and keep every student team aligned in one calm, structured workspace.
            </p>

            <div className="landing-actions">
              <Link to="/login" className="btn-gradient btn-lg">
                Open Workspace <RiArrowRightLine />
              </Link>
              <a href="#features" className="btn-ghost btn-lg">
                Explore Features
              </a>
            </div>

            <div className="landing-hero-metrics">
              <div className="landing-hero-metric">
                <span className="landing-hero-metric-val">82.4%</span>
                <span className="landing-hero-metric-lbl text-label-sm">On-Time Delivery</span>
              </div>
              <div className="landing-hero-metric-divider" />
              <div className="landing-hero-metric">
                <span className="landing-hero-metric-val">17 / 24</span>
                <span className="landing-hero-metric-lbl text-label-sm">Milestones Cleared</span>
              </div>
              <div className="landing-hero-metric-divider" />
              <div className="landing-hero-metric">
                <span className="landing-hero-metric-val">3 Roles</span>
                <span className="landing-hero-metric-lbl text-label-sm">Admin · Faculty · Student</span>
              </div>
            </div>
          </div>

          {/* Right: Editorial Workspace Preview Card */}
          <div className="landing-hero-preview animate-fade-in">
            <div className="landing-preview-card">
              <div className="landing-preview-header">
                <div className="landing-preview-badge">
                  <RiFolderLine />
                  <span>CAPSTONE-2026</span>
                </div>
                <span className="status-badge status-badge--active">
                  <span className="status-badge-dot status-badge-dot--pulse" />
                  On Track
                </span>
              </div>

              <div className="landing-preview-title-block">
                <h2 className="landing-preview-title">Smart Campus Energy Grid</h2>
                <p className="landing-preview-meta">
                  <span><RiTeamLine /> 5 Members</span>
                  <span><RiTimeLine /> Due May 18</span>
                </p>
              </div>

              <div className="landing-preview-progress">
                <div className="progress-bar-label">
                  <span className="progress-bar-text">Overall Progress</span>
                  <span className="progress-bar-percentage">78%</span>
                </div>
                <div className="progress-bar">
                  <div className="progress-bar-fill progress-bar-fill--violet" style={{ width: '78%' }} />
                </div>
              </div>

              <div className="landing-preview-milestones">
                <span className="text-label-sm" style={{ color: 'var(--text-tertiary)' }}>Active Milestones</span>
                {sampleMilestones.map((m) => (
                  <div key={m.title} className="landing-milestone-row">
                    <div className={`landing-milestone-check ${m.done ? 'done' : ''}`}>
                      {m.done && <RiCheckDoubleLine />}
                    </div>
                    <div className="landing-milestone-info">
                      <span className="landing-milestone-name">{m.title}</span>
                      <span className="landing-milestone-tag text-label-sm">{m.tag}</span>
                    </div>
                    <span className={`landing-milestone-status ${m.done ? 'done' : ''}`}>{m.status}</span>
                  </div>
                ))}
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* University Strip */}
      <div className="landing-marquee-wrapper">
        <span className="text-label-mono" style={{ color: 'var(--text-tertiary)', fontSize: '10px', display: 'block', textAlign: 'center', marginBottom: '14px' }}>
          Trusted by top universities &amp; colleges
        </span>
        <div className="landing-marquee">
          <div className="landing-marquee-track">
            <span>MASSACHUSETTS INSTITUTE OF TECHNOLOGY</span>
            <span>ETH ZÜRICH</span>
            <span>STANFORD UNIVERSITY</span>
            <span>OXFORD UNIVERSITY</span>
            <span>CARNEGIE MELLON</span>
            <span>HARVARD MEDICAL SCHOOL</span>
            <span>CAMBRIDGE INITIATIVE</span>
            <span>MASSACHUSETTS INSTITUTE OF TECHNOLOGY</span>
            <span>ETH ZÜRICH</span>
            <span>STANFORD UNIVERSITY</span>
            <span>OXFORD UNIVERSITY</span>
            <span>CARNEGIE MELLON</span>
            <span>HARVARD MEDICAL SCHOOL</span>
            <span>CAMBRIDGE INITIATIVE</span>
          </div>
        </div>
      </div>

      {/* Bento Feature Section */}
      <section id="features" className="landing-section">
        <div className="landing-section-header">
          <span className="text-label-mono" style={{ color: 'var(--neon-violet)' }}>Key Capabilities</span>
          <h2 className="landing-section-title">Everything You Need to Guide Student Projects</h2>
          <p className="text-body-md text-secondary">
            Purpose-built tools for students, faculty advisors, and department administrators.
          </p>
        </div>

        <div className="landing-bento-grid">
          <div className="landing-feature-card landing-feature-card--wide">
            <div className="landing-feature-icon landing-feature-icon--violet">
              <RiRocketLine />
            </div>
            <h3 className="landing-feature-heading">Unified Academic Workspace</h3>
            <p className="text-body-sm text-secondary" style={{ lineHeight: 1.6 }}>
              Connect student cohorts, faculty supervisors, and department heads in one shared space — from initial proposal to final defense.
            </p>
            <Link to="/login" className="landing-feature-link text-label-mono">
              Get Started <RiArrowRightUpLine />
            </Link>
          </div>

          <div className="landing-feature-card">
            <div className="landing-feature-icon landing-feature-icon--blue">
              <RiBarChartLine />
            </div>
            <h3 className="landing-feature-heading">Live Analytics</h3>
            <p className="text-body-sm text-secondary" style={{ lineHeight: 1.6 }}>
              Track submission rates, advisor feedback, and milestone completion in real time.
            </p>
            <Link to="/login" className="landing-feature-link text-label-mono">
              Explore Analytics <RiArrowRightUpLine />
            </Link>
          </div>

          <div className="landing-feature-card">
            <div className="landing-feature-icon landing-feature-icon--orange">
              <RiShieldLine />
            </div>
            <h3 className="landing-feature-heading">Role Permissions</h3>
            <p className="text-body-sm text-secondary" style={{ lineHeight: 1.6 }}>
              Fine-grained access control for Admins, Faculty advisors, and Student members.
            </p>
            <Link to="/login" className="landing-feature-link text-label-mono">
              Manage Roles <RiArrowRightUpLine />
            </Link>
          </div>

          <div className="landing-feature-card landing-feature-card--wide">
            <div className="landing-feature-icon landing-feature-icon--green">
              <RiTaskLine />
            </div>
            <h3 className="landing-feature-heading">Structured Task &amp; Milestone Tracking</h3>
            <p className="text-body-sm text-secondary" style={{ lineHeight: 1.6 }}>
              Break complex semester projects into clear deliverables with priorities, due dates, and progress indicators.
            </p>
            <Link to="/login" className="landing-feature-link text-label-mono">
              View Tasks <RiArrowRightUpLine />
            </Link>
          </div>
        </div>
      </section>

      {/* Workflow Strip */}
      <section id="workflow" className="landing-section landing-workflow-section">
        <div className="landing-workflow-card">
          <div className="landing-workflow-step">
            <span className="landing-step-num text-label-mono">01</span>
            <h4>Create &amp; Allocate</h4>
            <p className="text-body-sm text-secondary">Register capstone topics, assign faculty advisors, and form student teams.</p>
          </div>
          <div className="landing-workflow-step">
            <span className="landing-step-num text-label-mono">02</span>
            <h4>Track Deliverables</h4>
            <p className="text-body-sm text-secondary">Log tasks, update statuses, and monitor milestone completion weekly.</p>
          </div>
          <div className="landing-workflow-step">
            <span className="landing-step-num text-label-mono">03</span>
            <h4>Review &amp; Report</h4>
            <p className="text-body-sm text-secondary">Generate cohort reports and evaluate final project outcomes effortlessly.</p>
          </div>
        </div>
      </section>

      {/* Recent Projects Table */}
      <section id="registry" className="landing-section">
        <div className="landing-section-header">
          <div style={{ display: 'flex', alignItems: 'center', gap: '8px' }}>
            <span className="status-badge-dot status-badge-dot--pulse" style={{ backgroundColor: 'var(--neon-violet)', width: '8px', height: '8px' }} />
            <span className="text-label-mono" style={{ color: 'var(--neon-violet)' }}>Active Student Projects</span>
          </div>
          <h2 className="landing-section-title">Recent Projects</h2>
        </div>

        <div className="data-table-wrapper animate-fade-in">
          <table className="data-table">
            <thead>
              <tr>
                <th>Project Name</th>
                <th>Department</th>
                <th>Project Progress</th>
                <th>Status</th>
              </tr>
            </thead>
            <tbody>
              {recentProjects.length === 0 ? (
                <tr>
                  <td colSpan="4" style={{ textAlign: 'center', padding: 'var(--space-6)', color: 'var(--text-muted)' }}>
                    No active student projects to display yet.
                  </td>
                </tr>
              ) : (
                recentProjects.map((p) => (
                  <tr key={p.id}>
                    <td>
                      <div style={{ fontWeight: 600, color: 'var(--text-primary)' }}>{p.name}</div>
                      <div className="text-label-sm" style={{ color: 'var(--text-tertiary)', marginTop: '2px' }}>{p.code}</div>
                    </td>
                    <td>{p.department}</td>
                    <td style={{ width: '30%' }}>
                      <div style={{ display: 'flex', alignItems: 'center', gap: '12px' }}>
                        <div className="progress-bar" style={{ flex: 1 }}>
                          <div
                            className="progress-bar-fill progress-bar-fill--blue"
                            style={{ width: `${p.progress}%` }}
                          />
                        </div>
                        <span className="text-label-mono">{p.progress}%</span>
                      </div>
                    </td>
                    <td>
                      <span className={`status-badge status-badge--${p.status.toLowerCase().replace(' ', '-')}`}>
                        <span className="status-badge-dot" />
                        {p.status}
                      </span>
                    </td>
                  </tr>
                ))
              )}
            </tbody>
          </table>
        </div>
      </section>

      {/* Editorial CTA Section */}
      <section id="contact" className="landing-cta-section">
        <span className="text-label-mono" style={{ color: 'var(--neon-violet)' }}>Get Started Today</span>
        <h2 className="landing-section-title" style={{ maxWidth: '580px' }}>
          Ready to Bring Clarity to Your Student Projects?
        </h2>
        <p className="text-body-md text-secondary" style={{ maxWidth: '540px', margin: '0 auto var(--space-4)' }}>
          Start using SPMS Pro to organize project deadlines, advisor approvals, and team progress.
        </p>
        <div className="landing-actions" style={{ justifyContent: 'center' }}>
          <Link to="/login" className="btn-gradient btn-lg">
            Get Started Now <RiArrowRightLine />
          </Link>
          <Link to="/login" className="btn-ghost btn-lg">
            Contact Support
          </Link>
        </div>
      </section>

      {/* Footer */}
      <footer className="landing-footer">
        <div className="landing-footer-left">
          <span className="text-label-sm" style={{ color: 'var(--text-tertiary)', textTransform: 'none' }}>
            SPMS Pro © 2026. Student Project Management System.
          </span>
        </div>
        <div className="landing-footer-right text-label-mono" style={{ fontSize: '10px' }}>
          <Link to="/login">Privacy Policy</Link>
          <span style={{ color: 'var(--text-muted)' }}>|</span>
          <Link to="/login">Terms of Service</Link>
        </div>
      </footer>
    </div>
  );
}
