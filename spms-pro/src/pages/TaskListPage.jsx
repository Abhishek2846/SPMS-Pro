import { Link, useNavigate } from 'react-router-dom';
import {
  RiTaskLine,
  RiAlertLine,
  RiTimeLine,
  RiTeamLine,
  RiAddLine,
  RiPulseLine
} from 'react-icons/ri';
import { useApp } from '../context/AppContext';

export default function TaskListPage() {
  const navigate = useNavigate();
  const { tasks, projects, users, currentUser, isLoadingApi, apiError } = useApp();

  const visibleTasks = tasks.filter(t => {
    if (currentUser?.role === 'Student') {
      return t.assignees.some(a => a.name === currentUser.name);
    }
    if (currentUser?.role === 'Faculty') {
      const supervisedProjectIds = projects
        .filter(p => p.supervisor === currentUser.name)
        .map(p => p.id);
      return supervisedProjectIds.includes(t.projectId);
    }
    return true;
  });

  const activeCount = visibleTasks.filter(t => t.status !== 'Completed').length;
  const urgentCount = visibleTasks.filter(t => t.priority === 'Critical' || t.priority === 'High').length;
  const totalUsersCount = users.length;

  return (
    <div className="tasks-page animate-fade-in">
      {}
      <div className="page-header">
        <div className="page-header-left">
          <div className="page-breadcrumb">
            <Link to="/dashboard">Dashboard</Link>
            <span className="page-breadcrumb-separator">/</span>
            <span className="page-breadcrumb-current">Tasks</span>
          </div>
          <h1 className="page-title">Tasks & Assignments</h1>
          <p className="page-subtitle">Manage project tasks, track due dates, and monitor team progress.</p>
        </div>
        <div className="page-header-actions">
          <Link to="/tasks/new" className="btn-gradient">
            <RiAddLine /> New Task
          </Link>
        </div>
      </div>

      {}
      <div className="grid grid-cols-4" style={{ marginBottom: 'var(--space-6)' }}>
        <div className="stat-card">
          <div className="stat-card-header">
            <div className="stat-card-icon stat-card-icon--blue">
              <RiTaskLine />
            </div>
            <span className="stat-card-trend stat-card-trend--up">{activeCount} Active</span>
          </div>
          <div className="stat-card-value">{activeCount < 10 ? `0${activeCount}` : activeCount}</div>
          <div className="stat-card-label">Active Tasks</div>
          <div className="stat-card-filament">
            <div className="stat-card-filament-fill stat-card-filament-fill--blue" style={{ width: `${Math.min(activeCount * 20, 100)}%` }}></div>
          </div>
        </div>

        <div className="stat-card">
          <div className="stat-card-header">
            <div className="stat-card-icon stat-card-icon--orange" style={{ color: 'var(--neon-red)', backgroundColor: 'rgba(248, 113, 113, 0.1)' }}>
              <RiAlertLine />
            </div>
            <span className="stat-card-trend stat-card-trend--up" style={{ color: 'var(--neon-red)', backgroundColor: 'rgba(248, 113, 113, 0.1)' }}>
              {urgentCount} Urgent
            </span>
          </div>
          <div className="stat-card-value" style={{ color: 'var(--neon-red)' }}>{urgentCount < 10 ? `0${urgentCount}` : urgentCount}</div>
          <div className="stat-card-label">Urgent Tasks</div>
          <div className="stat-card-filament">
            <div className="stat-card-filament-fill stat-card-filament-fill--violet" style={{ width: `${Math.min(urgentCount * 25, 100)}%`, backgroundColor: 'var(--neon-red)' }}></div>
          </div>
        </div>

        <div className="stat-card">
          <div className="stat-card-header">
            <div className="stat-card-icon stat-card-icon--green">
              <RiTimeLine />
            </div>
            <span className="stat-card-trend stat-card-trend--down">Tracked</span>
          </div>
          <div className="stat-card-value">{visibleTasks.length ? `${Math.round(visibleTasks.reduce((sum, t) => sum + t.progress, 0) / visibleTasks.length)}%` : '0%'}</div>
          <div className="stat-card-label">Avg. Progress Rate</div>
          <div className="stat-card-filament">
            <div className="stat-card-filament-fill stat-card-filament-fill--green" style={{ width: `${visibleTasks.length ? Math.round(visibleTasks.reduce((sum, t) => sum + t.progress, 0) / visibleTasks.length) : 0}%` }}></div>
          </div>
        </div>

        <div className="stat-card">
          <div className="stat-card-header">
            <div className="stat-card-icon stat-card-icon--violet">
              <RiTeamLine />
            </div>
            <span className="stat-card-trend stat-card-trend--up">Active</span>
          </div>
          <div className="stat-card-value">{totalUsersCount < 10 ? `0${totalUsersCount}` : totalUsersCount}</div>
          <div className="stat-card-label">Team Members</div>
          <div className="stat-card-filament">
            <div className="stat-card-filament-fill stat-card-filament-fill--violet" style={{ width: `${Math.min(totalUsersCount * 15, 100)}%` }}></div>
          </div>
        </div>
      </div>

      {}
      <div className="data-table-wrapper" style={{ marginBottom: 'var(--space-6)' }}>
        <div style={{ padding: 'var(--space-5) var(--space-6)', borderBottom: '1px solid var(--border-subtle)' }}>
          <h3 className="text-headline-sm">Task List</h3>
        </div>
        <table className="data-table">
          <thead>
            <tr>
              <th>Task Title</th>
              <th>Status</th>
              <th>Priority</th>
              <th>Due Date</th>
              <th>Assigned To</th>
              <th>Progress</th>
            </tr>
          </thead>
          <tbody>
            {visibleTasks.length === 0 ? (
              <tr>
                <td colSpan="6" style={{ textAlign: 'center', padding: 'var(--space-6)', color: 'var(--text-muted)' }}>
                  No tasks assigned. Click "Add New Task" to create one.
                </td>
              </tr>
            ) : (
              visibleTasks.map((t) => (
                <tr key={t.id} onClick={() => navigate(`/tasks/${t.id}`)} style={{ cursor: 'pointer' }}>
                  <td>
                    <div style={{ fontWeight: 600, color: 'var(--text-primary)' }}>{t.title}</div>
                    <div className="text-label-sm" style={{ color: 'var(--text-tertiary)', marginTop: '2px' }}>{t.projectName}</div>
                  </td>
                  <td>
                    <span className={`status-badge status-badge--${t.status.toLowerCase().replace(' ', '-')}`}>
                      <span className="status-badge-dot"></span>
                      {t.status}
                    </span>
                  </td>
                  <td>
                    <span className={`status-badge status-badge--${t.priority.toLowerCase()}`} style={{ border: 'none' }}>
                      {t.priority}
                    </span>
                  </td>
                  <td className="text-label-mono" style={{ fontSize: '11px' }}>{t.dueDate}</td>
                  <td>
                    {}
                    <div className="avatar-stack">
                      {t.assignees.map((assign, idx) => (
                        <div key={idx} className="avatar-stack-item" title={assign.name}>
                          {assign.initials}
                        </div>
                      ))}
                    </div>
                  </td>
                  <td style={{ width: '20%' }}>
                    <div style={{ display: 'flex', alignItems: 'center', gap: '12px' }}>
                      <div className="progress-bar" style={{ flex: 1 }}>
                        <div
                          className={`progress-bar-fill progress-bar-fill--${t.progress === 100 ? 'green' : t.priority === 'Critical' ? 'orange' : 'violet'}`}
                          style={{ width: `${t.progress}%` }}
                        ></div>
                      </div>
                      <span className="text-label-mono">{t.progress}%</span>
                    </div>
                  </td>
                </tr>
              ))
            )}
          </tbody>
        </table>
        <div className="table-pagination">
          <span className="table-pagination-info">Showing {visibleTasks.length} tasks</span>
          <div className="table-pagination-controls">
            <button className="table-pagination-btn active">1</button>
          </div>
        </div>
      </div>

      {}
      <div className="grid grid-cols-2">
        {}
        <div className="glass-card animate-fade-in" style={{ padding: 'var(--space-6)', display: 'flex', gap: '20px', alignItems: 'center' }}>
          <div className="stat-card-icon stat-card-icon--violet" style={{ width: '60px', height: '60px', borderRadius: 'var(--radius-lg)', fontSize: '28px', flexShrink: 0 }}>
            <RiPulseLine />
          </div>
          <div>
            <h3 className="text-headline-sm" style={{ fontSize: '18px' }}>Focus Timer</h3>
            <p className="text-body-sm text-secondary" style={{ marginTop: '4px', marginBottom: 'var(--space-3)' }}>
              Start a 90-minute focus session to get work done without distraction.
            </p>
            <button className="btn-gradient btn-sm">Start Session</button>
          </div>
        </div>

        {}
        <div className="glass-card animate-fade-in" style={{ padding: 'var(--space-6)', display: 'flex', gap: '20px', alignItems: 'center' }}>
          <div className="stat-card-icon stat-card-icon--blue" style={{ width: '60px', height: '60px', borderRadius: 'var(--radius-lg)', fontSize: '28px', flexShrink: 0 }}>
            <RiAlertLine />
          </div>
          <div>
            <h3 className="text-headline-sm" style={{ fontSize: '18px' }}>Smart Suggestion</h3>
            <p className="text-body-sm text-secondary" style={{ marginTop: '4px' }}>
              Based on your progress, consider prioritizing the <strong>NLP Model Training Pipeline</strong> task. Due in 10 days.
            </p>
          </div>
        </div>
      </div>
    </div>
  );
}
