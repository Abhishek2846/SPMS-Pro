import { useParams, Link } from 'react-router-dom';
import {
  RiArrowLeftLine,
  RiCalendarLine,
  RiDownloadLine,
  RiUploadCloud2Line,
  RiAddLine,
  RiEditLine,
  RiFileTextLine
} from 'react-icons/ri';
import { useApp } from '../context/AppContext';

export default function ProjectDetailsPage() {
  const { id } = useParams();
  const { projects, tasks } = useApp();
  const project = projects.find((p) => p.id === Number(id)) || projects[0];

  const projectTasks = tasks.filter((t) => t.projectId === project.id);

  return (
    <div className="project-details-page animate-fade-in">
      {}
      <Link to="/projects" className="btn-ghost btn-sm" style={{ marginBottom: 'var(--space-5)', display: 'inline-flex' }}>
        <RiArrowLeftLine /> Back to Portfolio
      </Link>

      {}
      <div className="page-header" style={{ marginBottom: 'var(--space-6)' }}>
        <div className="page-header-left">
          <div className="page-breadcrumb">
            <Link to="/dashboard">Dashboard</Link>
            <span className="page-breadcrumb-separator">/</span>
            <Link to="/projects">Projects</Link>
            <span className="page-breadcrumb-separator">/</span>
            <span className="page-breadcrumb-current">{project.code}</span>
          </div>
          <div style={{ display: 'flex', alignItems: 'center', gap: '16px' }}>
            <h1 className="page-title">{project.name}</h1>
            <span className={`status-badge status-badge--${project.status.toLowerCase().replace(' ', '-')}`}>
              <span className="status-badge-dot"></span>
              {project.status}
            </span>
          </div>
        </div>
        <div className="page-header-actions">
          <Link to={`/projects/${project.id}/edit`} className="btn-ghost">
            <RiEditLine /> Edit Details
          </Link>
        </div>
      </div>

      <div className="grid grid-cols-12">
        {}
        <div className="col-span-8" style={{ display: 'flex', flexDirection: 'column', gap: 'var(--space-6)' }}>
          {}
          <div className="glass-card" style={{ padding: 'var(--space-6)' }}>
            <h3 className="text-headline-sm" style={{ marginBottom: 'var(--space-3)' }}>Project Overview</h3>
            <p className="text-body-md text-secondary" style={{ lineHeight: 1.7 }}>{project.description}</p>

            <div style={{ display: 'grid', gridTemplateColumns: 'repeat(3, 1fr)', gap: '16px', marginTop: 'var(--space-6)', paddingTop: 'var(--space-5)', borderTop: '1px solid var(--border-subtle)' }}>
              <div>
                <span className="text-label-sm" style={{ color: 'var(--text-tertiary)' }}>Timeline Calendar</span>
                <div className="text-body-md" style={{ fontWeight: 600, display: 'flex', alignItems: 'center', gap: '6px', marginTop: '4px' }}>
                  <RiCalendarLine style={{ color: 'var(--neon-violet)' }} />
                  <span className="text-label-mono" style={{ fontSize: '12px' }}>{project.startDate} — {project.deadline}</span>
                </div>
              </div>

              <div>
                <span className="text-label-sm" style={{ color: 'var(--text-tertiary)' }}>Approved Budget</span>
                <div className="text-body-md" style={{ fontWeight: 600, marginTop: '4px', color: 'var(--neon-blue)' }}>
                  {project.budget}
                </div>
              </div>

              <div>
                <span className="text-label-sm" style={{ color: 'var(--text-tertiary)' }}>Efficiency Rating</span>
                <div className="text-body-md" style={{ fontWeight: 600, marginTop: '4px' }}>
                  {project.efficiency}% Optimal
                </div>
              </div>
            </div>
          </div>

          {}
          <div className="glass-card" style={{ padding: 'var(--space-6)' }}>
            <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginBottom: 'var(--space-5)' }}>
              <h3 className="text-headline-sm">Task Breakdown</h3>
              <Link to="/tasks/new" className="btn-gradient btn-sm">
                <RiAddLine /> New Task
              </Link>
            </div>

            {projectTasks.length > 0 ? (
              <div style={{ display: 'flex', flexDirection: 'column', gap: '12px' }}>
                {projectTasks.map((t) => (
                  <Link
                    to={`/tasks/${t.id}`}
                    key={t.id}
                    className="file-item"
                    style={{ padding: '14px 16px', display: 'flex', alignItems: 'center', justifyContent: 'space-between', cursor: 'pointer' }}
                  >
                    <div style={{ flex: 1 }}>
                      <div style={{ fontWeight: 600, color: 'var(--text-primary)' }}>{t.title}</div>
                      <div style={{ display: 'flex', gap: '12px', alignItems: 'center', marginTop: '6px' }}>
                        <span className={`status-badge status-badge--${t.priority.toLowerCase()}`} style={{ padding: '1px 6px', fontSize: '9px' }}>
                          {t.priority}
                        </span>
                        <span className="text-label-mono" style={{ fontSize: '10px', color: 'var(--text-tertiary)' }}>
                          Due: {t.dueDate}
                        </span>
                      </div>
                    </div>

                    <div style={{ width: '150px', display: 'flex', alignItems: 'center', gap: '12px', marginLeft: '24px' }}>
                      <div className="progress-bar" style={{ flex: 1 }}>
                        <div className="progress-bar-fill progress-bar-fill--violet" style={{ width: `${t.progress}%` }}></div>
                      </div>
                      <span className="text-label-mono" style={{ fontSize: '11px' }}>{t.progress}%</span>
                    </div>

                    <div className="avatar-stack" style={{ marginLeft: '24px' }}>
                      {t.assignees.map((assign, idx) => (
                        <div key={idx} className="avatar-stack-item" title={assign.name}>
                          {assign.initials}
                        </div>
                      ))}
                    </div>
                  </Link>
                ))}
              </div>
            ) : (
              <div className="empty-state" style={{ padding: 'var(--space-8)' }}>
                <span className="empty-state-title">No Tasks Assigned</span>
                <span className="empty-state-text">Begin by adding task timelines and allocating developers.</span>
              </div>
            )}
          </div>
        </div>

        {}
        <div className="col-span-4" style={{ display: 'flex', flexDirection: 'column', gap: 'var(--space-6)' }}>
          {}
          <div className="glass-card" style={{ padding: 'var(--space-6)' }}>
            <h3 className="text-headline-sm" style={{ marginBottom: 'var(--space-4)', fontSize: '16px' }}>
              Team Members ({project.team.length} Active)
            </h3>
            <div style={{ display: 'flex', flexDirection: 'column', gap: '12px', marginBottom: 'var(--space-4)' }}>
              {project.team.map((member, idx) => (
                <div key={idx} style={{ display: 'flex', alignItems: 'center', gap: '10px' }}>
                  <div className="avatar-stack-item" style={{ margin: 0 }}>{member.initials}</div>
                  <div>
                    <div style={{ fontWeight: 600, fontSize: '14px' }}>{member.name}</div>
                    <span style={{ fontSize: '11px', color: 'var(--text-tertiary)' }}>Student Developer</span>
                  </div>
                </div>
              ))}
              <div style={{ display: 'flex', alignItems: 'center', gap: '10px' }}>
                <div className="avatar-stack-item" style={{ margin: 0, background: 'rgba(255,255,255,0.03)', border: '1px solid var(--border-subtle)', color: 'var(--text-tertiary)' }}>SM</div>
                <div>
                  <div style={{ fontWeight: 600, fontSize: '14px' }}>{project.supervisor}</div>
                  <span style={{ fontSize: '11px', color: 'var(--neon-violet)', fontWeight: 500 }}>Faculty Supervisor</span>
                </div>
              </div>
            </div>
            <button className="btn-ghost btn-sm" style={{ width: '100%' }}>Invite New Member</button>
          </div>

          {}
          <div className="glass-card" style={{ padding: 'var(--space-6)' }}>
            <h3 className="text-headline-sm" style={{ marginBottom: 'var(--space-4)', fontSize: '16px' }}>Project Assets</h3>

            <div style={{ display: 'flex', flexDirection: 'column', gap: '8px', marginBottom: 'var(--space-4)' }}>
              <div className="file-item">
                <RiFileTextLine className="file-item-icon" />
                <div className="file-item-info">
                  <div className="file-item-name">Project_Proposal_Draft.pdf</div>
                  <span className="file-item-size">14.2 MB</span>
                </div>
                <RiDownloadLine className="file-item-remove" style={{ color: 'var(--text-secondary)' }} />
              </div>

              <div className="file-item">
                <RiFileTextLine className="file-item-icon" />
                <div className="file-item-info">
                  <div className="file-item-name">Architecture_Diagrams.png</div>
                  <span className="file-item-size">2.8 MB</span>
                </div>
                <RiDownloadLine className="file-item-remove" style={{ color: 'var(--text-secondary)' }} />
              </div>
            </div>

            <div className="file-upload-zone">
              <RiUploadCloud2Line className="file-upload-icon" />
              <span className="file-upload-text">Upload support materials</span>
              <span className="file-upload-hint">PDF, ZIP, PNG (MAX. 50MB)</span>
            </div>
          </div>
        </div>
      </div>

      {}
      <Link to="/tasks/new" className="fab" title="Assign New Task">
        <RiAddLine />
      </Link>
    </div>
  );
}
