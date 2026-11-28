import { useState } from 'react';
import { Link } from 'react-router-dom';
import {
  RiFolderLine,
  RiTeamLine,
  RiTimeLine,
  RiDatabaseLine,
  RiAddLine,
  RiArrowRightUpLine,
  RiFileUploadLine,
  RiUserAddLine,
  RiCheckboxCircleLine,
  RiChat3Line,
  RiCalendarLine,
  RiCloseLine
} from 'react-icons/ri';
import { useApp } from '../context/AppContext';

export default function DashboardPage() {
  const { projects, users, tasks, currentUser, accessLogs, dashboardSummary, updateTask, addCommentToTask } = useApp();
  const [chartView, setChartView] = useState('weekly');

  const weeklyData = dashboardSummary?.weeklyData || [
    { label: 'Mon', current: 0, previous: 0 },
    { label: 'Tue', current: 0, previous: 0 },
    { label: 'Wed', current: 0, previous: 0 },
    { label: 'Thu', current: 0, previous: 0 },
    { label: 'Fri', current: 0, previous: 0 },
    { label: 'Sat', current: 0, previous: 0 },
    { label: 'Sun', current: 0, previous: 0 },
  ];
  const monthlyData = dashboardSummary?.monthlyData || [
    { label: 'Jan', current: 0, previous: 0 },
    { label: 'Feb', current: 0, previous: 0 },
    { label: 'Mar', current: 0, previous: 0 },
    { label: 'Apr', current: 0, previous: 0 },
    { label: 'May', current: 0, previous: 0 },
    { label: 'Jun', current: 0, previous: 0 },
    { label: 'Jul', current: 0, previous: 0 },
  ];
  const activeChartData = chartView === 'weekly' ? weeklyData : monthlyData;

  const studentTasks = tasks.filter(t =>
    t.assignees.some(a => a.name.toLowerCase() === currentUser?.name.toLowerCase())
  );

  const gradedTasks = studentTasks.filter(t => t.evalScore !== undefined && t.evalScore !== null);
  const avgScore = gradedTasks.length
    ? Math.round(gradedTasks.reduce((sum, t) => sum + t.evalScore, 0) / gradedTasks.length)
    : null;

  const lastGradedTask = gradedTasks.length > 0 ? gradedTasks[gradedTasks.length - 1] : null;

  let lastRemark = null;
  studentTasks.forEach(t => {
    if (t.comments && t.comments.length > 0) {
      const supervisorComments = t.comments.filter(c => c.author.includes('Dr.') || c.author.includes('Prof.'));
      if (supervisorComments.length > 0) {
        const latestComment = supervisorComments[supervisorComments.length - 1];
        if (!lastRemark || new Date(t.dueDate) > new Date(lastRemark.dueDate)) {
          lastRemark = {
            taskTitle: t.title,
            author: latestComment.author,
            text: latestComment.text,
            time: latestComment.time,
            dueDate: t.dueDate
          };
        }
      }
    }
  });

  const [evaluatingTask, setEvaluatingTask] = useState(null);
  const [evalScore, setEvalScore] = useState(85);
  const [evalStatus, setEvalStatus] = useState('Completed');
  const [evalRemark, setEvalRemark] = useState('');

  const pendingSubmissions = tasks.filter(t =>
    t.submissions &&
    t.submissions.length > 0 &&
    t.status !== 'Completed' &&
    (currentUser?.role === 'Admin' || projects.find(p => p.id === t.projectId)?.supervisor === currentUser?.name)
  );

  const handleSaveEvaluation = (e) => {
    e.preventDefault();
    if (!evaluatingTask) return;
    try {
      updateTask(evaluatingTask.id, {
        ...evaluatingTask,
        status: evalStatus,
        evalScore: Number(evalScore),
        progress: evalStatus === 'Completed' ? 100 : evaluatingTask.progress
      });

      if (evalRemark.trim()) {
        addCommentToTask(evaluatingTask.id, {
          author: currentUser.name,
          text: evalRemark
        });
      }

      alert('Evaluation submitted successfully. Project progress recalibrated.');
      setEvaluatingTask(null);
      setEvalRemark('');
    } catch (err) {
      alert(err.message);
    }
  };

  const userProjects = projects.filter(p => {
    if (currentUser?.role === 'Student') {
      return p.team.some(m => m.name === currentUser.name);
    }
    if (currentUser?.role === 'Faculty') {
      return p.supervisor === currentUser.name;
    }
    return true;
  });

  const activeProjects = userProjects.slice(0, 3);

  const totalProjectsCount = userProjects.length;

  const collaboratorsList = new Set();
  userProjects.forEach(p => {
    p.team.forEach(m => collaboratorsList.add(m.name));
    collaboratorsList.add(p.supervisor);
  });
  const collaboratorsCount = collaboratorsList.size || 0;

  const avgProgress = userProjects.length
    ? Math.round(userProjects.reduce((sum, p) => sum + p.progress, 0) / userProjects.length)
    : 0;

  let nextDeadlineValue = 'None';
  let nextDeadlineTrend = 'No upcoming';
  if (userProjects.length > 0) {
    const sorted = [...userProjects]
      .filter(p => p.timeline?.deadline || p.deadline)
      .sort((a, b) => new Date(a.timeline?.deadline || a.deadline) - new Date(b.timeline?.deadline || b.deadline));
    if (sorted[0]) {
      nextDeadlineValue = sorted[0].timeline?.deadline || sorted[0].deadline || 'None';
      nextDeadlineTrend = sorted[0].code || 'Active';
    }
  }

  const stats = {
    activeProjects: { value: totalProjectsCount, trend: 'Synced', direction: 'up' },
    collaborators: { value: collaboratorsCount, trend: 'Active', direction: 'up' },
    avgCompletion: { value: `${avgProgress}%`, trend: 'Avg. Progress', direction: 'up' },
    nextDeadline: { value: nextDeadlineValue, trend: nextDeadlineTrend, direction: 'up' }
  };

  const getActivityIcon = (iconName) => {
    switch (iconName) {
      case 'file': return <RiFileUploadLine />;
      case 'person': return <RiUserAddLine />;
      case 'check': return <RiCheckboxCircleLine />;
      case 'chat': return <RiChat3Line />;
      default: return <RiFolderLine />;
    }
  };

  const getStatIcon = (label) => {
    switch (label) {
      case 'Active Projects': return <RiFolderLine />;
      case 'Collaborators': return <RiTeamLine />;
      case 'Avg. Completion': return <RiTimeLine />;
      case 'Next Deadline': return <RiCalendarLine />;
      default: return <RiFolderLine />;
    }
  };

  return (
    <div className="dashboard-page animate-fade-in">
      {}
      <div className="page-header">
        <div className="page-header-left">
          <div className="page-breadcrumb">
            <span className="page-breadcrumb-current">Dashboard</span>
          </div>
          <h1 className="page-title">Dashboard Overview</h1>
          <p className="page-subtitle">Welcome back, {currentUser?.name || 'Alex Rivera'}. Here is an overview of your active projects, tasks, and team activities.</p>
        </div>
      </div>

      {}
      <div className="grid grid-cols-4" style={{ marginBottom: 'var(--space-6)' }}>
        {Object.entries(stats).map(([key, stat], idx) => {
          const labels = {
            activeProjects: 'Active Projects',
            collaborators: 'Team Members',
            avgCompletion: 'Avg. Progress',
            nextDeadline: 'Next Deadline'
          };
          const colors = ['blue', 'violet', 'green', 'orange'];
          const label = labels[key];

          return (
            <div key={key} className="stat-card">
              <div className="stat-card-header">
                <div className={`stat-card-icon stat-card-icon--${colors[idx]}`}>
                  {getStatIcon(label)}
                </div>
                <span className={`stat-card-trend stat-card-trend--${stat.direction}`}>
                  {stat.trend}
                </span>
              </div>
              <div className="stat-card-value">{stat.value}</div>
              <div className="stat-card-label">{label}</div>
              <div className="stat-card-filament">
                <div
                  className={`stat-card-filament-fill stat-card-filament-fill--${colors[idx]}`}
                  style={{ width: (stat.value ?? '').toString().includes('%') ? stat.value : '75%' }}
                ></div>
              </div>
            </div>
          );
        })}
      </div>

      {}
      <div className="grid grid-cols-12" style={{ marginBottom: 'var(--space-6)' }}>
        {}
        <div className="col-span-8 glass-card" style={{ padding: 'var(--space-6)' }}>
          <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginBottom: 'var(--space-6)' }}>
            <div>
              <h3 className="text-headline-sm" style={{ marginBottom: '4px' }}>Task Submissions</h3>
              <span className="text-label-sm" style={{ color: 'var(--text-tertiary)' }}>
                {chartView === 'weekly' ? 'Weekly Submission Rates' : 'Monthly Submission Rates'}
              </span>
            </div>
            <div className="dashboard-chart-toggle">
              <button
                type="button"
                className={`role-pill ${chartView === 'weekly' ? 'active' : ''}`}
                onClick={() => setChartView('weekly')}
                style={{ padding: '4px 12px', fontSize: '11px' }}
              >
                Weekly
              </button>
              <button
                type="button"
                className={`role-pill ${chartView === 'monthly' ? 'active' : ''}`}
                onClick={() => setChartView('monthly')}
                style={{ padding: '4px 12px', fontSize: '11px' }}
              >
                Monthly
              </button>
            </div>
          </div>

          <div className="dashboard-chart">
            <div className="dashboard-chart-bars">
              {(() => {
                const maxVal = Math.max(1, ...activeChartData.flatMap(item => [item.current || 0, item.previous || 0]));
                return activeChartData.map((d, idx) => (
                  <div key={idx} className="dashboard-chart-bar-group">
                    <div className="dashboard-chart-bar-pair">
                      <div
                        className="dashboard-bar dashboard-bar--blue"
                        style={{ height: `${Math.max(d.current > 0 ? 6 : 0, Math.round((d.current / maxVal) * 160))}px` }}
                        title={`Completed: ${d.current}`}
                      ></div>
                      <div
                        className="dashboard-bar dashboard-bar--violet"
                        style={{ height: `${Math.max(d.previous > 0 ? 6 : 0, Math.round((d.previous / maxVal) * 160))}px` }}
                        title={`Assigned: ${d.previous}`}
                      ></div>
                    </div>
                    <span className="text-label-mono" style={{ fontSize: '10px', marginTop: 'var(--space-2)' }}>{d.label}</span>
                  </div>
                ));
              })()}
            </div>
          </div>
        </div>

        {currentUser?.role === 'Student' ? (
          <div className="col-span-4 glass-card" style={{ padding: 'var(--space-6)', display: 'flex', flexDirection: 'column', gap: 'var(--space-5)' }}>
            <div>
              <h3 className="text-headline-sm" style={{ marginBottom: '4px' }}>Grades & Evaluation</h3>
              <span className="text-label-sm" style={{ color: 'var(--text-tertiary)' }}>Performance metrics & supervisor remarks</span>
            </div>

            {}
            <div style={{ display: 'flex', alignItems: 'center', gap: '20px', padding: '12px 16px', background: 'rgba(255, 255, 255, 0.02)', borderRadius: 'var(--radius-md)', border: '1px solid var(--border-subtle)' }}>
              <div style={{ position: 'relative', width: '64px', height: '64px', flexShrink: 0 }}>
                <svg viewBox="0 0 36 36" style={{ width: '100%', height: '100%', transform: 'rotate(-90deg)' }}>
                  <path
                    d="M18 2.0845 a 15.9155 15.9155 0 0 1 0 31.831 a 15.9155 15.9155 0 0 1 0 -31.831"
                    fill="none"
                    stroke="rgba(255, 255, 255, 0.05)"
                    strokeWidth="3"
                  />
                  <path
                    d="M18 2.0845 a 15.9155 15.9155 0 0 1 0 31.831 a 15.9155 15.9155 0 0 1 0 -31.831"
                    fill="none"
                    stroke="var(--neon-violet)"
                    strokeWidth="3.5"
                    strokeDasharray={`${avgScore || 0}, 100`}
                    strokeLinecap="round"
                    style={{ filter: 'drop-shadow(0 0 4px var(--neon-violet))' }}
                  />
                </svg>
                <div style={{ position: 'absolute', top: '50%', left: '50%', transform: 'translate(-50%, -50%)', fontSize: '13px', fontWeight: 700, fontFamily: 'var(--font-mono)' }}>
                  {avgScore ? `${avgScore}%` : 'N/A'}
                </div>
              </div>
              <div>
                <div style={{ fontWeight: 600, fontSize: '14px' }}>Average Grade</div>
                <p style={{ fontSize: '11px', color: 'var(--text-secondary)', marginTop: '2px', lineHeight: 1.3 }}>
                  Overall score across all graded assignments.
                </p>
              </div>
            </div>

            {}
            {lastGradedTask ? (
              <div style={{ display: 'flex', flexDirection: 'column', gap: '8px' }}>
                <span className="text-label-mono" style={{ fontSize: '10px', color: 'var(--text-tertiary)' }}>RECENTLY GRADED TASK</span>
                <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center' }}>
                  <span style={{ fontSize: '13px', fontWeight: 500, whiteSpace: 'nowrap', overflow: 'hidden', textOverflow: 'ellipsis', maxWidth: '70%' }} title={lastGradedTask.title}>
                    {lastGradedTask.title}
                  </span>
                  <span className="status-badge status-badge--completed" style={{ padding: '2px 8px', fontSize: '11px' }}>
                    {lastGradedTask.evalScore} / 100
                  </span>
                </div>
              </div>
            ) : (
              <div style={{ fontSize: '12px', color: 'var(--text-muted)' }}>No graded submissions yet.</div>
            )}

            {}
            <div style={{ display: 'flex', flexDirection: 'column', gap: '8px', borderTop: '1px solid var(--border-subtle)', paddingTop: 'var(--space-4)', marginTop: 'auto' }}>
              <span className="text-label-mono" style={{ fontSize: '10px', color: 'var(--text-tertiary)' }}>SUPERVISOR FEEDBACK</span>
              {lastRemark ? (
                <div style={{ background: 'rgba(var(--neon-blue-rgb), 0.03)', border: '1px solid rgba(var(--neon-blue-rgb), 0.1)', padding: '10px 12px', borderRadius: 'var(--radius-md)' }}>
                  <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', fontSize: '11px', marginBottom: '4px' }}>
                    <span style={{ fontWeight: 600, color: 'var(--neon-blue)' }}>{lastRemark.author}</span>
                    <span style={{ color: 'var(--text-muted)' }}>{lastRemark.time}</span>
                  </div>
                  <p style={{ fontSize: '12px', color: 'var(--text-secondary)', fontStyle: 'italic', lineHeight: 1.4 }}>
                    "{lastRemark.text}"
                  </p>
                  <span className="text-label-mono" style={{ fontSize: '9px', color: 'var(--text-tertiary)', marginTop: '6px', display: 'block', whiteSpace: 'nowrap', overflow: 'hidden', textOverflow: 'ellipsis' }}>
                    Ref: {lastRemark.taskTitle}
                  </span>
                </div>
              ) : (
                <div style={{ fontSize: '12px', color: 'var(--text-muted)', fontStyle: 'italic' }}>No remarks posted by supervisor.</div>
              )}
            </div>
          </div>
        ) : (
          <div className="col-span-4 glass-card" style={{ padding: 'var(--space-6)', display: 'flex', flexDirection: 'column' }}>
            <h3 className="text-headline-sm" style={{ marginBottom: 'var(--space-4)' }}>Recent Activity</h3>

            <div className="activity-timeline">
              {accessLogs.length === 0 ? (
                <div style={{ color: 'var(--text-muted)', fontSize: '13px', padding: 'var(--space-4) 0' }}>
                  No recent activity recorded yet.
                </div>
              ) : (
                accessLogs.slice(0, 4).map((act) => (
                  <div key={act.id} className="activity-item">
                    <div className="activity-icon">
                      {getActivityIcon(act.icon)}
                    </div>
                    <div className="activity-details">
                      <p className="activity-text">{act.text}</p>
                      <div className="activity-meta">
                        <span style={{ color: 'var(--text-secondary)' }}>{act.user}</span>
                        <span>•</span>
                        <span>{act.time}</span>
                      </div>
                    </div>
                  </div>
                ))
              )}
            </div>

            <Link to="/reports" className="btn-ghost btn-sm" style={{ marginTop: 'auto', width: '100%' }}>
              View Activity Logs <RiArrowRightUpLine />
            </Link>
          </div>
        )}
      </div>

      {}
      {(currentUser?.role === 'Faculty' || currentUser?.role === 'Admin') && pendingSubmissions.length > 0 && (
        <div className="data-table-wrapper" style={{ marginBottom: 'var(--space-6)' }}>
          <div style={{ padding: 'var(--space-5) var(--space-6)', borderBottom: '1px solid var(--border-subtle)' }}>
            <h3 className="text-headline-sm" style={{ color: 'var(--neon-blue)' }}>Pending Student Submissions</h3>
            <p className="text-body-sm text-secondary" style={{ marginTop: '2px' }}>Student task submissions awaiting supervisor score and evaluations.</p>
          </div>
          <table className="data-table">
            <thead>
              <tr>
                <th>Task Name</th>
                <th>Submitted Files</th>
                <th>Assigned To</th>
                <th>Due Date</th>
                <th>Status</th>
                <th style={{ textAlign: 'right' }}>Actions</th>
              </tr>
            </thead>
            <tbody>
              {pendingSubmissions.map((t) => (
                <tr key={t.id}>
                  <td>
                    <div style={{ fontWeight: 600 }}>{t.title}</div>
                    <span className="text-label-mono" style={{ fontSize: '10px', color: 'var(--text-tertiary)' }}>
                      Proj: {projects.find(p => p.id === t.projectId)?.code}
                    </span>
                  </td>
                  <td>
                    <div style={{ display: 'flex', flexDirection: 'column', gap: '4px' }}>
                      {t.submissions.map((sub, sIdx) => (
                        <span key={sIdx} style={{ fontSize: '12px', display: 'flex', alignItems: 'center', gap: '4px' }}>
                          📄 {sub.name} <span style={{ color: 'var(--text-muted)', fontSize: '10px' }}>({sub.size})</span>
                        </span>
                      ))}
                    </div>
                  </td>
                  <td>
                    <div className="avatar-stack">
                      {t.assignees.map((a, aIdx) => (
                        <div key={aIdx} className="avatar-stack-item" title={a.name}>
                          {a.initials}
                        </div>
                      ))}
                    </div>
                  </td>
                  <td className="text-label-mono" style={{ fontSize: '12px' }}>{t.dueDate}</td>
                  <td>
                    <span className={`status-badge ${t.status === 'Rejected' ? 'status-badge--at-risk' : 'status-badge--in-progress'}`}>
                      {t.status}
                    </span>
                  </td>
                  <td style={{ textAlign: 'right' }}>
                    <button
                      type="button"
                      className="btn-gradient btn-sm"
                      onClick={() => {
                        setEvaluatingTask(t);
                        setEvalScore(t.evalScore || 85);
                        setEvalStatus('Completed');
                      }}
                    >
                      Grade Submission
                    </button>
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      )}

      {}
      <div className="data-table-wrapper">
        <div style={{ padding: 'var(--space-5) var(--space-6)', borderBottom: '1px solid var(--border-subtle)', display: 'flex', justifyContent: 'space-between', alignItems: 'center' }}>
          <h3 className="text-headline-sm">Active Projects</h3>
          <Link to="/projects" className="btn-ghost btn-sm">View All Projects</Link>
        </div>
        <table className="data-table">
          <thead>
            <tr>
              <th>Initiative</th>
              <th>Department</th>
              <th>Progress</th>
              <th>Deadline</th>
              <th>Status</th>
            </tr>
          </thead>
          <tbody>
            {activeProjects.length === 0 ? (
              <tr>
                <td colSpan="5" style={{ textAlign: 'center', padding: 'var(--space-6)', color: 'var(--text-muted)' }}>
                  No active projects found. Click the '+' button to create a new project.
                </td>
              </tr>
            ) : (
              activeProjects.map((p) => (
                <tr key={p.id} style={{ cursor: 'pointer' }}>
                  <td>
                    <Link to={`/projects/${p.id}`} style={{ display: 'block' }}>
                      <div style={{ fontWeight: 600, color: 'var(--text-primary)' }}>{p.name}</div>
                      <div className="text-label-sm" style={{ color: 'var(--text-tertiary)', marginTop: '2px' }}>{p.code}</div>
                    </Link>
                  </td>
                  <td>{p.department || p.supervisor || 'Computer Science'}</td>
                  <td style={{ width: '25%' }}>
                    <div style={{ display: 'flex', alignItems: 'center', gap: '12px' }}>
                      <div className="progress-bar" style={{ flex: 1 }}>
                        <div
                          className="progress-bar-fill progress-bar-fill--blue"
                          style={{ width: `${p.progress}%` }}
                        ></div>
                      </div>
                      <span className="text-label-mono">{p.progress}%</span>
                    </div>
                  </td>
                  <td className="text-label-mono" style={{ fontSize: '11px' }}>{p.timeline?.deadline || p.deadline || '—'}</td>
                  <td>
                    <span className={`status-badge status-badge--${p.status.toLowerCase().replace(' ', '-')}`}>
                      <span className="status-badge-dot"></span>
                      {p.status}
                    </span>
                  </td>
                </tr>
              ))
            )}
          </tbody>
        </table>
      </div>

      {}
      <Link to="/projects/new" className="fab" title="Create New Project">
        <RiAddLine />
      </Link>

      {}
      {evaluatingTask && (
        <div style={{ position: 'fixed', top: 0, left: 0, width: '100%', height: '100%', backgroundColor: 'rgba(0,0,0,0.7)', display: 'flex', justifyContent: 'center', alignItems: 'center', zIndex: 9999 }}>
          <div className="glass-card animate-fade-in" style={{ width: '480px', padding: 'var(--space-6)', display: 'flex', flexDirection: 'column', gap: 'var(--space-4)', border: '1px solid var(--border-strong)', boxShadow: 'var(--glow-violet)' }}>
            <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center' }}>
              <h3 className="text-headline-sm" style={{ fontSize: '18px' }}>Evaluate Student Submission</h3>
              <button
                type="button"
                onClick={() => setEvaluatingTask(null)}
                style={{ color: 'var(--text-muted)', background: 'none', border: 'none', cursor: 'pointer', fontSize: '18px' }}
              >
                <RiCloseLine />
              </button>
            </div>

            <p className="text-body-sm text-secondary">
              Reviewing submission for task <strong>{evaluatingTask.title}</strong> under project code <code>{projects.find(p => p.id === evaluatingTask.projectId)?.code}</code>.
            </p>

            <form onSubmit={handleSaveEvaluation} className="form-group" style={{ gap: 'var(--space-4)' }}>
              <div className="form-group">
                <label className="form-label form-label-required">Evaluation Score (0 - 100)</label>
                <input
                  type="number"
                  min="0"
                  max="100"
                  required
                  className="form-input"
                  value={evalScore}
                  onChange={(e) => setEvalScore(e.target.value)}
                />
              </div>

              <div className="form-group">
                <label className="form-label form-label-required">Update Task Status</label>
                <select
                  className="form-select"
                  value={evalStatus}
                  onChange={(e) => setEvalStatus(e.target.value)}
                >
                  <option value="Completed">Completed (100% Progress)</option>
                  <option value="In Progress">In Progress (Retain current progress)</option>
                  <option value="Rejected">Rejected (0% Progress)</option>
                </select>
              </div>

              <div className="form-group">
                <label className="form-label form-label-required">Advisor Remarks / Feedback</label>
                <textarea
                  required
                  className="form-textarea"
                  placeholder="Provide qualitative feedback about the codebase, research node logs, or CAPSTONE report details..."
                  value={evalRemark}
                  onChange={(e) => setEvalRemark(e.target.value)}
                  style={{ minHeight: '80px' }}
                />
              </div>

              <div style={{ display: 'flex', justifyContent: 'flex-end', gap: '12px', marginTop: 'var(--space-2)' }}>
                <button type="button" className="btn-ghost" onClick={() => setEvaluatingTask(null)}>Cancel</button>
                <button type="submit" className="btn-gradient">Submit Evaluation</button>
              </div>
            </form>
          </div>
        </div>
      )}
    </div>
  );
}
