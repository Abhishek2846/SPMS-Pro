import { Link, useNavigate } from 'react-router-dom';
import {
  RiFilterLine,
  RiDownloadLine,
  RiAddLine,
  RiCalendarLine
} from 'react-icons/ri';
import { useApp } from '../context/AppContext';

export default function ProjectListPage() {
  const navigate = useNavigate();
  const { projects, currentUser, isLoadingApi, apiError } = useApp();

  const visibleProjects = projects.filter(p => {
    if (currentUser?.role === 'Student') {
      return p.team.some(m => m.name === currentUser.name);
    }
    if (currentUser?.role === 'Faculty') {
      return p.supervisor === currentUser.name;
    }
    return true;
  });

  const totalCount = visibleProjects.length;
  const completedMilestones = visibleProjects.reduce((sum, p) => sum + (p.milestones?.completed || 0), 0);
  const totalBudget = visibleProjects.reduce((sum, p) => {
    const numeric = parseFloat((p.budget || '').replace(/[^0-9.]/g, '')) || 0;
    return sum + numeric;
  }, 0);
  const avgProg = totalCount ? Math.round(visibleProjects.reduce((sum, p) => sum + (p.progress || 0), 0) / totalCount) : 0;

  return (
    <div className="projects-page animate-fade-in">
      {}
      <div className="page-header">
        <div className="page-header-left">
          <div className="page-breadcrumb">
            <Link to="/dashboard">Dashboard</Link>
            <span className="page-breadcrumb-separator">/</span>
            <span className="page-breadcrumb-current">Projects</span>
          </div>
          <h1 className="page-title">Projects Portfolio</h1>
          <p className="page-subtitle">Track and manage all academic initiatives, milestones, and deliverables.</p>
        </div>
        <div className="page-header-actions">
          <button className="btn-ghost">
            <RiFilterLine /> Filter
          </button>
          <button className="btn-ghost">
            <RiDownloadLine /> Export
          </button>
          <Link to="/projects/new" className="btn-gradient">
            <RiAddLine /> New Project
          </Link>
        </div>
      </div>

      {}
      <div className="grid grid-cols-3" style={{ gap: '24px' }}>
        {visibleProjects.map((p) => (
          <div
            key={p.id}
            className="project-card glass-card animate-fade-in"
            onClick={() => navigate(`/projects/${p.id}`)}
            style={{ cursor: 'pointer', display: 'flex', flexDirection: 'column', height: '100%' }}
          >
            <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'flex-start', marginBottom: 'var(--space-4)' }}>
              <span className="text-label-mono" style={{ color: 'var(--text-tertiary)' }}>{p.code}</span>
              <span className={`status-badge status-badge--${p.status.toLowerCase().replace(' ', '-')}`}>
                <span className="status-badge-dot"></span>
                {p.status}
              </span>
            </div>

            <h3 className="text-headline-sm" style={{ fontSize: '18px', color: 'var(--text-primary)' }}>{p.name}</h3>
            <p className="project-card-description text-body-sm text-secondary" style={{ marginTop: '8px', flexGrow: 1 }}>
              {p.description}
            </p>

            <div style={{ margin: 'var(--space-5) 0 var(--space-4)' }}>
              <div className="progress-bar-label">
                <span className="progress-bar-text" style={{ fontSize: '11px' }}>Project Progress</span>
                <span className="progress-bar-percentage">{p.progress}%</span>
              </div>
              <div className="progress-bar">
                <div
                  className={`progress-bar-fill progress-bar-fill--${p.status === 'On Track' ? 'green' : p.status === 'At Risk' ? 'orange' : 'blue'}`}
                  style={{ width: `${p.progress}%` }}
                ></div>
              </div>
            </div>

            <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', paddingTop: 'var(--space-3)', borderTop: '1px solid var(--border-subtle)' }}>
              {}
              <div className="avatar-stack">
                {p.team.map((member, idx) => (
                  <div key={idx} className="avatar-stack-item" title={member.name}>
                    {member.initials}
                  </div>
                ))}
              </div>

              <div style={{ display: 'flex', alignItems: 'center', gap: '6px', color: 'var(--text-tertiary)', fontSize: '12px' }}>
                <RiCalendarLine />
                <span className="text-label-mono" style={{ fontSize: '10px' }}>{p.deadline}</span>
              </div>
            </div>
          </div>
        ))}

        {}
        <Link to="/projects/new" className="project-create-card glass-card">
          <RiAddLine style={{ fontSize: '36px', color: 'var(--text-muted)' }} />
          <span className="text-label-mono" style={{ color: 'var(--text-secondary)' }}>Create New Project</span>
        </Link>
      </div>

      {}
      <div className="project-stats-footer glass-panel-static animate-fade-in-up">
        <div className="project-stats-footer-inner">
          <div className="project-stat-footer-item">
            <span className="text-label-sm" style={{ color: 'var(--text-tertiary)' }}>Total Projects</span>
            <span className="text-headline-sm" style={{ color: 'var(--text-primary)', fontSize: '18px', marginTop: '2px' }}>{totalCount} Projects</span>
          </div>
          <div className="project-stat-footer-item">
            <span className="text-label-sm" style={{ color: 'var(--text-tertiary)' }}>Milestones</span>
            <span className="text-headline-sm" style={{ color: 'var(--text-primary)', fontSize: '18px', marginTop: '2px' }}>{completedMilestones} Completed</span>
          </div>
          <div className="project-stat-footer-item">
            <span className="text-label-sm" style={{ color: 'var(--text-tertiary)' }}>Total Budget</span>
            <span className="text-headline-sm" style={{ color: 'var(--neon-blue)', fontSize: '18px', marginTop: '2px' }}>${totalBudget.toLocaleString()}</span>
          </div>
          <div className="project-stat-footer-item" style={{ flexGrow: 1, maxWidth: '280px' }}>
            <div className="progress-bar-label" style={{ marginBottom: '4px' }}>
              <span className="text-label-sm" style={{ color: 'var(--text-tertiary)' }}>Overall Completion</span>
              <span className="progress-bar-percentage" style={{ fontSize: '11px' }}>{avgProg}%</span>
            </div>
            <div className="progress-bar">
              <div className="progress-bar-fill progress-bar-fill--violet" style={{ width: `${avgProg}%` }}></div>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
