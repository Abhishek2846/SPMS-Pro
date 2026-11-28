import { useState } from 'react';
import { useParams, Link } from 'react-router-dom';
import {
  RiArrowLeftLine,
  RiCalendarLine,
  RiDownloadLine,
  RiUploadCloud2Line,
  RiFileTextLine,
  RiSendPlane2Line,
  RiStarLine
} from 'react-icons/ri';
import { useApp } from '../context/AppContext';

export default function TaskDetailsPage() {
  const { id } = useParams();
  const { tasks, updateTask, addCommentToTask, currentUser } = useApp();
  const task = tasks.find((t) => t.id === Number(id)) || tasks[0];

  const [comment, setComment] = useState('');
  const [evalScoreInput, setEvalScoreInput] = useState(task.evalScore || '0');
  const [statusInput, setStatusInput] = useState(task.status);

  const handlePostComment = (e) => {
    e.preventDefault();
    if (!comment.trim()) return;

    addCommentToTask(task.id, comment, currentUser?.name);
    setComment('');
  };

  const handleEvaluate = (e) => {
    e.preventDefault();
    try {
      updateTask(task.id, {
        status: statusInput,
        evalScore: Number(evalScoreInput)
      });
      alert('Task evaluation updated and project completion progress re-rolled successfully.');
    } catch (err) {
      alert(err.message);
    }
  };

  return (
    <div className="task-details-page animate-fade-in">
      {}
      <Link to="/tasks" className="btn-ghost btn-sm" style={{ marginBottom: 'var(--space-5)', display: 'inline-flex' }}>
        <RiArrowLeftLine /> Back to Ledger
      </Link>

      {}
      <div className="page-header" style={{ marginBottom: 'var(--space-6)' }}>
        <div className="page-header-left">
          <div className="page-breadcrumb">
            <Link to="/dashboard">Dashboard</Link>
            <span className="page-breadcrumb-separator">/</span>
            <Link to="/tasks">Tasks</Link>
            <span className="page-breadcrumb-separator">/</span>
            <span className="page-breadcrumb-current">TSK-{task.id}</span>
          </div>
          <div style={{ display: 'flex', alignItems: 'center', gap: '16px' }}>
            <h1 className="page-title">{task.title}</h1>
            <span className={`status-badge status-badge--${task.priority.toLowerCase()}`}>
              {task.priority} Priority
            </span>
          </div>
          <span className="text-label-mono" style={{ color: 'var(--text-tertiary)', marginTop: '4px' }}>
            Associated with: {task.projectName}
          </span>
        </div>
      </div>

      <div className="grid grid-cols-12">
        {}
        <div className="col-span-8" style={{ display: 'flex', flexDirection: 'column', gap: 'var(--space-6)' }}>
          {}
          <div className="glass-card" style={{ padding: 'var(--space-6)', display: 'flex', justifyContent: 'space-between', gap: '24px' }}>
            <div style={{ flex: 1 }}>
              <span className="text-label-sm" style={{ color: 'var(--text-tertiary)' }}>Task Overview</span>
              <p className="text-body-md text-secondary" style={{ marginTop: 'var(--space-2)', lineHeight: 1.7 }}>
                {task.description}
              </p>

              <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: '16px', marginTop: 'var(--space-5)' }}>
                <div style={{ display: 'flex', alignItems: 'center', gap: '8px' }}>
                  <RiCalendarLine style={{ color: 'var(--neon-violet)' }} />
                  <div>
                    <div className="text-label-sm" style={{ color: 'var(--text-tertiary)' }}>Due Calendar</div>
                    <span className="text-label-mono" style={{ fontSize: '11px' }}>{task.dueDate}</span>
                  </div>
                </div>

                <div style={{ display: 'flex', alignItems: 'center', gap: '8px' }}>
                  <span className="status-badge-dot status-badge-dot--pulse" style={{ backgroundColor: 'var(--neon-blue)', width: '8px', height: '8px' }}></span>
                  <div>
                    <div className="text-label-sm" style={{ color: 'var(--text-tertiary)' }}>Sync Status</div>
                    <span className="text-label-mono" style={{ fontSize: '11px' }}>Active Syncing</span>
                  </div>
                </div>
              </div>
            </div>

            {}
            {task.evalScore > 0 && (
              <div style={{ textAlign: 'center', display: 'flex', flexDirection: 'column', alignItems: 'center', justifyContent: 'center', flexShrink: 0 }}>
                <div style={{ position: 'relative', width: '90px', height: '90px' }}>
                  <svg width="90" height="90" viewBox="0 0 36 36">
                    <path
                      d="M18 2.0845 a 15.9155 15.9155 0 0 1 0 31.831 a 15.9155 15.9155 0 0 1 0 -31.831"
                      fill="none"
                      stroke="var(--surface-container-highest)"
                      strokeWidth="2.5"
                    />
                    <path
                      d="M18 2.0845 a 15.9155 15.9155 0 0 1 0 31.831 a 15.9155 15.9155 0 0 1 0 -31.831"
                      fill="none"
                      stroke="var(--neon-violet)"
                      strokeWidth="2.5"
                      strokeDasharray={`${task.evalScore}, 100`}
                    />
                  </svg>
                  <div style={{ position: 'absolute', top: '50%', left: '50%', transform: 'translate(-50%, -50%)', fontFamily: 'var(--font-display)', fontSize: '20px', fontWeight: 700 }}>
                    {task.evalScore}
                  </div>
                </div>
                <span className="text-label-sm" style={{ color: 'var(--text-tertiary)', marginTop: '8px' }}>Eval Score</span>
              </div>
            )}
          </div>

          {}
          <div className="glass-card" style={{ padding: 'var(--space-6)' }}>
            <h3 className="text-headline-sm" style={{ marginBottom: 'var(--space-4)' }}>Task Submissions</h3>

            <div style={{ display: 'flex', flexDirection: 'column', gap: '8px', marginBottom: 'var(--space-4)' }}>
              {task.submissions ? (
                task.submissions.map((sub, idx) => (
                  <div key={idx} className="file-item">
                    <RiFileTextLine className="file-item-icon" />
                    <div className="file-item-info">
                      <div className="file-item-name">{sub.name}</div>
                      <span className="file-item-size">{sub.size}</span>
                    </div>
                    <RiDownloadLine className="file-item-remove" style={{ color: 'var(--text-secondary)' }} />
                  </div>
                ))
              ) : (
                <p className="text-body-sm text-secondary">No current submissions recorded.</p>
              )}
            </div>

            <div className="file-upload-zone">
              <RiUploadCloud2Line className="file-upload-icon" />
              <span className="file-upload-text">Upload project artifacts, scripts or PDF documentation</span>
              <span className="file-upload-hint">ZIP, PY, PDF, IPYNB (MAX. 100MB)</span>
            </div>
          </div>

          {}
          <div className="glass-card" style={{ padding: 'var(--space-6)' }}>
            <h3 className="text-headline-sm" style={{ marginBottom: 'var(--space-5)' }}>Supervisor Feedback & Remarks</h3>

            <div className="activity-timeline" style={{ marginBottom: 'var(--space-5)' }}>
              {(task.comments || []).map((rem, idx) => (
                <div key={idx} className="activity-item">
                  <div className="avatar-stack-item" style={{ margin: 0, width: '36px', height: '36px', fontSize: '14px', flexShrink: 0 }}>
                    {rem.author.split(' ').map(n => n[0]).join('')}
                  </div>
                  <div className="activity-details">
                    <p className="activity-text" style={{ fontSize: '14px', lineHeight: 1.5 }}>
                      <strong>{rem.author}: </strong>
                      {rem.text}
                    </p>
                    <div className="activity-meta">
                      <span>{rem.time}</span>
                    </div>
                  </div>
                </div>
              ))}
            </div>

            <form onSubmit={handlePostComment} style={{ display: 'flex', gap: '12px' }}>
              <input
                type="text"
                required
                className="form-input"
                placeholder="Post feedback or clarification..."
                value={comment}
                onChange={(e) => setComment(e.target.value)}
                style={{ flex: 1 }}
              />
              <button type="submit" className="btn-gradient" style={{ padding: 'var(--space-2) var(--space-4)', display: 'flex', alignItems: 'center' }}>
                <RiSendPlane2Line />
              </button>
            </form>
          </div>
        </div>

        {}
        <div className="col-span-4" style={{ display: 'flex', flexDirection: 'column', gap: 'var(--space-6)' }}>
          {}
          {['Admin', 'Faculty'].includes(currentUser?.role) && (
            <div className="glass-card" style={{ padding: 'var(--space-6)', border: '1px solid var(--border-glow-violet)', boxShadow: 'var(--glow-violet)' }}>
              <h3 className="text-headline-sm" style={{ marginBottom: 'var(--space-4)', fontSize: '16px', color: 'var(--neon-violet)' }}>Advisor Evaluation</h3>
              <form onSubmit={handleEvaluate} className="form-group" style={{ gap: 'var(--space-3)' }}>
                <div className="form-group">
                  <label className="form-label">Task Status</label>
                  <select
                    className="form-select"
                    value={statusInput}
                    onChange={(e) => setStatusInput(e.target.value)}
                  >
                    <option value="Pending">Pending Review</option>
                    <option value="In Progress">In Progress</option>
                    <option value="Completed">Mark Completed</option>
                    <option value="Rejected">Rejected / Return</option>
                  </select>
                </div>
                <div className="form-group">
                  <label className="form-label">Evaluation Grade (0-100)</label>
                  <input
                    type="number"
                    min="0"
                    max="100"
                    className="form-input"
                    value={evalScoreInput}
                    onChange={(e) => setEvalScoreInput(e.target.value)}
                  />
                </div>
                <button type="submit" className="btn-gradient" style={{ width: '100%', marginTop: 'var(--space-2)' }}>
                  Submit Evaluation
                </button>
              </form>
            </div>
          )}

          {}
          <div className="glass-card" style={{ padding: 'var(--space-6)' }}>
            <h3 className="text-headline-sm" style={{ marginBottom: 'var(--space-4)', fontSize: '16px' }}>Final Submission</h3>
            <textarea
              className="form-textarea"
              placeholder="State final review notes for grading advisor..."
              style={{ marginBottom: 'var(--space-3)', minHeight: '80px' }}
            />
            <div className="file-upload-zone" style={{ padding: 'var(--space-5) var(--space-2)', marginBottom: 'var(--space-4)' }}>
              <RiUploadCloud2Line className="file-upload-icon" style={{ fontSize: '24px' }} />
              <span className="file-upload-text" style={{ fontSize: '12px' }}>Artifact files upload</span>
            </div>
            <button className="btn-gradient" style={{ width: '100%' }}>Submit for review</button>
          </div>

          {}
          <div className="glass-card" style={{ padding: 'var(--space-6)' }}>
            <h3 className="text-headline-sm" style={{ marginBottom: 'var(--space-4)', fontSize: '16px' }}>Process Vitality</h3>
            <div style={{ display: 'flex', flexDirection: 'column', gap: '14px' }}>
              <div className="form-group">
                <div className="progress-bar-label">
                  <span className="progress-bar-text">Code Coverage</span>
                  <span className="progress-bar-percentage">94%</span>
                </div>
                <div className="progress-bar">
                  <div className="progress-bar-fill progress-bar-fill--green" style={{ width: '94%' }}></div>
                </div>
              </div>

              <div className="form-group">
                <div className="progress-bar-label">
                  <span className="progress-bar-text">Architecture Complexity</span>
                  <span className="progress-bar-percentage">89%</span>
                </div>
                <div className="progress-bar">
                  <div className="progress-bar-fill progress-bar-fill--blue" style={{ width: '89%' }}></div>
                </div>
              </div>
            </div>
          </div>

          {}
          <div className="glass-card" style={{ padding: 'var(--space-6)' }}>
            <h3 className="text-headline-sm" style={{ marginBottom: 'var(--space-4)', fontSize: '16px' }}>Next Operations</h3>
            <div style={{ display: 'flex', flexDirection: 'column', gap: '8px' }}>
              <Link to="/tasks" className="file-item" style={{ fontSize: '13px' }}>
                <RiStarLine style={{ color: 'var(--neon-blue)' }} />
                <span>API Documentation Integration</span>
              </Link>
              <Link to="/tasks" className="file-item" style={{ fontSize: '13px' }}>
                <RiStarLine style={{ color: 'var(--neon-blue)' }} />
                <span>Ethical Review Submission</span>
              </Link>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
