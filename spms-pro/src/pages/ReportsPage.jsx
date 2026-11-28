import { useState } from 'react';
import { Link } from 'react-router-dom';
import {
  RiCalendarLine,
  RiDownloadLine,
  RiStarFill,
  RiAlertLine,
  RiFileExcelLine,
  RiFileTextLine,
  RiPieChartLine,
  RiHistoryLine
} from 'react-icons/ri';

import { useApp } from '../context/AppContext';

export default function ReportsPage() {
  const { projects = [], tasks = [], users = [] } = useApp();
  const [activeTab, setActiveTab] = useState('progress');
  const [exportFormat, setExportFormat] = useState('pdf');

  const handleExport = (format) => {
    alert(`Exporting telemetry report in ${format.toUpperCase()} format...`);
  };

  const completedTasksCount = tasks.filter(t => t.status === 'Completed').length;
  const totalTasksCount = tasks.length;
  const taskFulfillmentRate = totalTasksCount ? Math.round((completedTasksCount / totalTasksCount) * 100) : 0;

  const averageProjectProgress = projects.length
    ? Math.round(projects.reduce((sum, p) => sum + p.progress, 0) / projects.length)
    : 0;

  return (
    <div className="reports-page animate-fade-in">
      {}
      <div className="page-header">
        <div className="page-header-left">
          <div className="page-breadcrumb">
            <Link to="/dashboard">Dashboard</Link>
            <span className="page-breadcrumb-separator">/</span>
            <span className="page-breadcrumb-current">Reports</span>
          </div>
          <h1 className="page-title">Reports & Analytics</h1>
          <p className="page-subtitle">View project submission trends, supervisor ratings, department stats, and export reports.</p>
        </div>
        <div className="page-header-actions">
          <button className="btn-ghost">
            <RiCalendarLine /> Last 30 Days
          </button>
          <button onClick={() => handleExport('pdf')} className="btn-gradient">
            <RiDownloadLine /> Export PDF Report
          </button>
        </div>
      </div>

      {}
      <div className="grid grid-cols-3" style={{ marginBottom: 'var(--space-6)' }}>
        <div className="stat-card">
          <span className="stat-card-label" style={{ fontSize: '11px' }}>Completed Tasks</span>
          <div className="stat-card-value">{completedTasksCount} / {totalTasksCount}</div>
          <div style={{ display: 'flex', alignItems: 'center', justifyContent: 'space-between', fontSize: '12px', color: 'var(--text-secondary)' }}>
            <span>Completion Rate: {taskFulfillmentRate}%</span>
            <span className="stat-card-trend stat-card-trend--up">Active</span>
          </div>
          <div className="progress-bar">
            <div className="progress-bar-fill progress-bar-fill--green" style={{ width: `${taskFulfillmentRate}%` }}></div>
          </div>
        </div>

        <div className="stat-card">
          <span className="stat-card-label" style={{ fontSize: '11px' }}>Average Project Progress</span>
          <div className="stat-card-value">{averageProjectProgress}%</div>
          <div style={{ display: 'flex', alignItems: 'center', justifyContent: 'space-between', fontSize: '12px', color: 'var(--text-secondary)' }}>
            <span>Target: 90.0%</span>
            <span style={{ color: 'var(--neon-blue)', fontWeight: 500 }}>{averageProjectProgress >= 75 ? 'Optimal' : 'Slowing'}</span>
          </div>
          <div className="progress-bar">
            <div className="progress-bar-fill progress-bar-fill--blue" style={{ width: `${averageProjectProgress}%` }}></div>
          </div>
        </div>

        <div className="stat-card">
          <span className="stat-card-label" style={{ fontSize: '11px' }}>Supervisor Rating</span>
          <div className="stat-card-value">4.9 / 5.0</div>
          <div style={{ display: 'flex', alignItems: 'center', justifyContent: 'space-between', fontSize: '12px', color: 'var(--text-secondary)' }}>
            <span>98 Reviews Submitted</span>
            <div style={{ display: 'flex', gap: '2px', color: '#eab308' }}>
              <RiStarFill /><RiStarFill /><RiStarFill /><RiStarFill /><RiStarFill />
            </div>
          </div>
        </div>
      </div>

      {}
      <div className="reports-tabs" style={{ marginBottom: 'var(--space-6)' }}>
        <button
          className={`reports-tab ${activeTab === 'progress' ? 'active' : ''}`}
          onClick={() => setActiveTab('progress')}
        >
          Project Progress
        </button>
        <button
          className={`reports-tab ${activeTab === 'velocity' ? 'active' : ''}`}
          onClick={() => setActiveTab('velocity')}
        >
          Team Velocity
        </button>
        <button
          className={`reports-tab ${activeTab === 'risk' ? 'active' : ''}`}
          onClick={() => setActiveTab('risk')}
        >
          Risk Assessment
        </button>
      </div>

      {}
      <div className="grid grid-cols-12" style={{ marginBottom: 'var(--space-6)' }}>
        {}
        <div className="col-span-8 glass-card" style={{ padding: 'var(--space-6)' }}>
          {activeTab === 'progress' && (
            <>
              <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginBottom: 'var(--space-5)' }}>
                <div>
                  <h3 className="text-headline-sm" style={{ fontSize: '18px' }}>Task Submission Rates</h3>
                  <span className="text-label-sm" style={{ color: 'var(--text-tertiary)' }}>Compare weekly task submissions over time</span>
                </div>
                <div style={{ display: 'flex', gap: '16px', alignItems: 'center' }}>
                  <div style={{ display: 'flex', alignItems: 'center', gap: '6px', fontSize: '12px', color: 'var(--text-secondary)' }}>
                    <span className="status-badge-dot" style={{ backgroundColor: 'var(--neon-blue)', width: '8px', height: '8px' }}></span> This Week
                  </div>
                  <div style={{ display: 'flex', alignItems: 'center', gap: '6px', fontSize: '12px', color: 'var(--text-secondary)' }}>
                    <span className="status-badge-dot" style={{ backgroundColor: 'var(--neon-violet)', width: '8px', height: '8px' }}></span> Last Week
                  </div>
                </div>
              </div>

              <div style={{ position: 'relative', width: '100%', height: '240px' }}>
                {}
                <svg viewBox="0 0 700 240" style={{ width: '100%', height: '100%' }}>
                  {}
                  <line x1="50" y1="30" x2="650" y2="30" stroke="var(--border-subtle)" strokeWidth="1" />
                  <line x1="50" y1="80" x2="650" y2="80" stroke="var(--border-subtle)" strokeWidth="1" />
                  <line x1="50" y1="130" x2="650" y2="130" stroke="var(--border-subtle)" strokeWidth="1" />
                  <line x1="50" y1="180" x2="650" y2="180" stroke="var(--border-subtle)" strokeWidth="1" />

                  {}
                  <path
                    d="M 50 180 Q 150 120 250 150 T 450 110 T 650 80"
                    fill="none"
                    stroke="var(--neon-violet)"
                    strokeWidth="2"
                    strokeDasharray="4,4"
                  />

                  {}
                  <path
                    d="M 50 140 Q 150 70 250 170 T 450 60 T 650 30"
                    fill="none"
                    stroke="var(--neon-blue)"
                    strokeWidth="3.5"
                    className="reports-chart-svg"
                  />

                  {}
                  <text x="50" y="215" fill="var(--text-tertiary)" fontFamily="var(--font-mono)" fontSize="10" textAnchor="middle">MON</text>
                  <text x="150" y="215" fill="var(--text-tertiary)" fontFamily="var(--font-mono)" fontSize="10" textAnchor="middle">TUE</text>
                  <text x="250" y="215" fill="var(--text-tertiary)" fontFamily="var(--font-mono)" fontSize="10" textAnchor="middle">WED</text>
                  <text x="350" y="215" fill="var(--text-tertiary)" fontFamily="var(--font-mono)" fontSize="10" textAnchor="middle">THU</text>
                  <text x="450" y="215" fill="var(--text-tertiary)" fontFamily="var(--font-mono)" fontSize="10" textAnchor="middle">FRI</text>
                  <text x="550" y="215" fill="var(--text-tertiary)" fontFamily="var(--font-mono)" fontSize="10" textAnchor="middle">SAT</text>
                  <text x="650" y="215" fill="var(--text-tertiary)" fontFamily="var(--font-mono)" fontSize="10" textAnchor="middle">SUN</text>
                </svg>
              </div>
            </>
          )}

          {activeTab === 'velocity' && (
            <>
              <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginBottom: 'var(--space-5)' }}>
                <div>
                  <h3 className="text-headline-sm" style={{ fontSize: '18px' }}>Task Resolution Rates</h3>
                  <span className="text-label-sm" style={{ color: 'var(--text-tertiary)' }}>Percentage of weekly tasks completed by teams</span>
                </div>
              </div>

              <div style={{ display: 'flex', flexDirection: 'column', gap: '16px', height: '240px', justifyContent: 'center' }}>
                {[
                  { team: 'Computer Science Team', rate: 84, color: 'blue' },
                  { team: 'Software Engineering Team', rate: 92, color: 'green' },
                  { team: 'Data Science Team', rate: 68, color: 'violet' },
                  { team: 'Web Development Team', rate: 75, color: 'orange' }
                ].map((item, idx) => (
                  <div key={idx} className="form-group" style={{ margin: 0 }}>
                    <div style={{ display: 'flex', justifyContent: 'space-between', fontSize: '12px', marginBottom: '4px' }}>
                      <span style={{ fontWeight: 500 }}>{item.team}</span>
                      <span className="text-label-mono">{item.rate}% resolved</span>
                    </div>
                    <div className="progress-bar" style={{ height: '8px' }}>
                      <div
                        className={`progress-bar-fill progress-bar-fill--${item.color}`}
                        style={{ width: `${item.rate}%` }}
                      ></div>
                    </div>
                  </div>
                ))}
              </div>
            </>
          )}

          {activeTab === 'risk' && (
            <>
              <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginBottom: 'var(--space-5)' }}>
                <div>
                  <h3 className="text-headline-sm" style={{ fontSize: '18px' }}>Project Risks & Flags</h3>
                  <span className="text-label-sm" style={{ color: 'var(--text-tertiary)' }}>Overview of delayed tasks and upcoming deadlines</span>
                </div>
              </div>

              <div style={{ display: 'flex', flexDirection: 'column', gap: '12px', height: '240px', justifyContent: 'center' }}>
                <div className="file-item" style={{ border: '1px solid rgba(239, 68, 68, 0.2)', background: 'rgba(239, 68, 68, 0.05)', padding: '12px 16px' }}>
                  <span className="status-badge status-badge--at-risk" style={{ flexShrink: 0, padding: '2px 8px' }}>HIGH RISK</span>
                  <div style={{ marginLeft: '12px', flex: 1 }}>
                    <div style={{ fontWeight: 600, fontSize: '13px' }}>Final Year Capstone — Smart Campus App</div>
                    <p style={{ fontSize: '11px', color: 'var(--text-secondary)', marginTop: '2px' }}>3 critical tasks pending review. Deadline approaching in 10 days.</p>
                  </div>
                </div>

                <div className="file-item" style={{ border: '1px solid rgba(245, 158, 11, 0.2)', background: 'rgba(245, 158, 11, 0.05)', padding: '12px 16px' }}>
                  <span className="status-badge status-badge--in-progress" style={{ flexShrink: 0, padding: '2px 8px', color: 'var(--neon-orange)', borderColor: 'var(--neon-orange)' }}>MEDIUM LAG</span>
                  <div style={{ marginLeft: '12px', flex: 1 }}>
                    <div style={{ fontWeight: 600, fontSize: '13px' }}>Emily Watson (Researcher)</div>
                    <p style={{ fontSize: '11px', color: 'var(--text-secondary)', marginTop: '2px' }}>File upload pending for over 48 hours.</p>
                  </div>
                </div>

                <div className="file-item" style={{ border: '1px solid rgba(16, 185, 129, 0.2)', background: 'rgba(16, 185, 129, 0.05)', padding: '12px 16px' }}>
                  <span className="status-badge status-badge--completed" style={{ flexShrink: 0, padding: '2px 8px' }}>STABLE</span>
                  <div style={{ marginLeft: '12px', flex: 1 }}>
                    <div style={{ fontWeight: 600, fontSize: '13px' }}>System Roles & Security</div>
                    <p style={{ fontSize: '11px', color: 'var(--text-secondary)', marginTop: '2px' }}>All role assignments and permissions are up to date.</p>
                  </div>
                </div>
              </div>
            </>
          )}
        </div>

        {}
        <div className="col-span-4 glass-card" style={{ padding: 'var(--space-6)', display: 'flex', flexDirection: 'column', alignItems: 'center' }}>
          <h3 className="text-headline-sm" style={{ fontSize: '18px', width: '100%', marginBottom: 'var(--space-5)', textAlign: 'left' }}>Department Ratio</h3>

          <div style={{ position: 'relative', width: '160px', height: '160px', margin: '0 auto var(--space-4)' }}>
            {}
            <svg width="160" height="160" viewBox="0 0 42 42">
              <circle cx="21" cy="21" r="15.91549430918954" fill="transparent" stroke="var(--surface-container-highest)" strokeWidth="4"></circle>
              {}
              <circle cx="21" cy="21" r="15.91549430918954" fill="transparent" stroke="var(--neon-blue)" strokeWidth="4" strokeDasharray="45 55" strokeDashoffset="25"></circle>
              {}
              <circle cx="21" cy="21" r="15.91549430918954" fill="transparent" stroke="var(--neon-violet)" strokeWidth="4" strokeDasharray="30 70" strokeDashoffset="80"></circle>
              {}
              <circle cx="21" cy="21" r="15.91549430918954" fill="transparent" stroke="var(--neon-orange)" strokeWidth="4" strokeDasharray="25 75" strokeDashoffset="50"></circle>
            </svg>
            <div className="reports-donut-center">
              <div style={{ fontSize: '24px', fontWeight: 700 }}>4</div>
              <span className="text-label-sm" style={{ color: 'var(--text-tertiary)', fontSize: '8px' }}>Total Depts</span>
            </div>
          </div>

          <div style={{ display: 'flex', flexDirection: 'column', gap: '8px', width: '100%', padding: '0 var(--space-3)' }}>
            <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', fontSize: '12px' }}>
              <span style={{ display: 'flex', alignItems: 'center', gap: '6px', color: 'var(--text-secondary)' }}>
                <span className="status-badge-dot" style={{ backgroundColor: 'var(--neon-blue)', width: '6px', height: '6px' }}></span> Computer Science
              </span>
              <span className="text-label-mono" style={{ fontWeight: 600 }}>45%</span>
            </div>
            <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', fontSize: '12px' }}>
              <span style={{ display: 'flex', alignItems: 'center', gap: '6px', color: 'var(--text-secondary)' }}>
                <span className="status-badge-dot" style={{ backgroundColor: 'var(--neon-violet)', width: '6px', height: '6px' }}></span> Engineering
              </span>
              <span className="text-label-mono" style={{ fontWeight: 600 }}>30%</span>
            </div>
            <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', fontSize: '12px' }}>
              <span style={{ display: 'flex', alignItems: 'center', gap: '6px', color: 'var(--text-secondary)' }}>
                <span className="status-badge-dot" style={{ backgroundColor: 'var(--neon-orange)', width: '6px', height: '6px' }}></span> Data Science
              </span>
              <span className="text-label-mono" style={{ fontWeight: 600 }}>25%</span>
            </div>
          </div>
        </div>
      </div>

      {}
      <div className="grid grid-cols-12" style={{ marginBottom: 'var(--space-6)' }}>
        {}
        <div className="col-span-8 data-table-wrapper">
          <div style={{ padding: 'var(--space-5) var(--space-6)', borderBottom: '1px solid var(--border-subtle)' }}>
            <h3 className="text-headline-sm">Supervisor Performance</h3>
          </div>
          <table className="data-table">
            <thead>
              <tr>
                <th>Supervisor</th>
                <th>Projects</th>
                <th>Response Time</th>
                <th>Rating</th>
                <th>Status</th>
              </tr>
            </thead>
            <tbody>
              {users.filter(u => u.role === 'Faculty').length === 0 ? (
                <tr>
                  <td colSpan="5" style={{ textAlign: 'center', padding: 'var(--space-6)', color: 'var(--text-muted)' }}>
                    No supervisors registered yet.
                  </td>
                </tr>
              ) : (
                users.filter(u => u.role === 'Faculty').map((s) => {
                  const supProjects = projects.filter(p => p.supervisor === s.name).length;
                  return (
                    <tr key={s.id}>
                      <td>
                        <div style={{ display: 'flex', alignItems: 'center', gap: '10px' }}>
                          <div className="avatar-stack-item" style={{ margin: 0 }}>{s.initials}</div>
                          <span style={{ fontWeight: 600 }}>{s.name}</span>
                        </div>
                      </td>
                      <td>{supProjects} Projects</td>
                      <td className="text-label-mono" style={{ fontSize: '11px' }}>1.5hrs</td>
                      <td>
                        <div style={{ display: 'flex', alignItems: 'center', gap: '4px', color: '#eab308' }}>
                          <RiStarFill style={{ fontSize: '12px' }} />
                          <span className="text-label-mono" style={{ color: 'var(--on-surface)', fontSize: '12px', fontWeight: 600 }}>5.0</span>
                        </div>
                      </td>
                      <td>
                        <span className="status-badge status-badge--active">
                          <span className="status-badge-dot"></span>
                          Active
                        </span>
                      </td>
                    </tr>
                  );
                })
              )}
            </tbody>
          </table>
        </div>

        {}
        <div className="col-span-4" style={{ display: 'flex', flexDirection: 'column', gap: 'var(--space-6)' }}>
          {}
          <div className="glass-card" style={{ padding: 'var(--space-6)' }}>
            <div style={{ display: 'flex', gap: '12px', alignItems: 'flex-start' }}>
              <div className="stat-card-icon stat-card-icon--blue" style={{ flexShrink: 0 }}>
                <RiAlertLine />
              </div>
              <div>
                <h4 style={{ fontWeight: 600, color: 'var(--text-primary)', fontSize: '14px' }}>Smart Insight</h4>
                <p className="text-body-sm text-secondary" style={{ marginTop: '4px', fontSize: '13px', lineHeight: 1.5 }}>
                  The Software Engineering department shows a 14% efficiency boost. Consider assisting Web Development to meet project deadlines.
                </p>
              </div>
            </div>
          </div>

          {}
          <div className="glass-card" style={{ padding: 'var(--space-6)', flexGrow: 1, display: 'flex', flexDirection: 'column' }}>
            <span className="text-label-sm" style={{ color: 'var(--text-tertiary)', display: 'block', marginBottom: '8px' }}>Supervisor Feedback</span>
            <blockquote style={{ fontSize: '13px', color: 'var(--text-secondary)', fontStyle: 'italic', lineHeight: 1.5, flexGrow: 1 }}>
              "The task tracking system and visual progress bars have made project reviews much faster and more transparent."
            </blockquote>
            <cite style={{ fontSize: '11px', fontWeight: 600, color: 'var(--text-primary)', display: 'block', marginTop: 'var(--space-3)', fontStyle: 'normal' }}>
              — Prof. Maria Garcia, Information Systems
            </cite>
          </div>
        </div>
      </div>

      {}
      <div className="glass-card reports-export-section" style={{ padding: 'var(--space-6)' }}>
        <div style={{ display: 'flex', flexDirection: 'column', gap: 'var(--space-4)' }}>
          <div>
            <h3 className="text-headline-sm" style={{ fontSize: '18px' }}>Export Reports</h3>
            <p className="text-body-sm text-secondary" style={{ marginTop: '2px' }}>
              Select dates and format to download project progress reports and supervisor ratings.
            </p>
          </div>

          <div style={{ display: 'grid', gridTemplateColumns: 'repeat(4, 1fr)', gap: '16px', alignItems: 'flex-end', marginTop: 'var(--space-2)' }}>
            <div className="form-group">
              <label className="form-label">From Date</label>
              <input type="date" className="form-input" defaultValue="2024-11-01" />
            </div>

            <div className="form-group">
              <label className="form-label">To Date</label>
              <input type="date" className="form-input" defaultValue="2024-11-15" />
            </div>

            <div className="form-group">
              <label className="form-label">File Format</label>
              <div style={{ display: 'flex', gap: '8px', background: 'var(--surface-container-low)', padding: '4px', borderRadius: '4px', border: '1px solid var(--border-subtle)' }}>
                {['pdf', 'csv', 'xlsx'].map((fmt) => (
                  <button
                    key={fmt}
                    type="button"
                    className={`role-pill ${exportFormat === fmt ? 'active' : ''}`}
                    onClick={() => setExportFormat(fmt)}
                    style={{ padding: '4px 10px', fontSize: '11px', flex: 1 }}
                  >
                    {fmt.toUpperCase()}
                  </button>
                ))}
              </div>
            </div>

            <button onClick={() => handleExport(exportFormat)} className="btn-gradient" style={{ display: 'flex', gap: '8px', alignItems: 'center', justifyContent: 'center' }}>
              {exportFormat === 'pdf' ? <RiFileTextLine /> : exportFormat === 'csv' ? <RiDownloadLine /> : <RiFileExcelLine />}
              <span>Download Report</span>
            </button>
          </div>
        </div>
      </div>
    </div>
  );
}
