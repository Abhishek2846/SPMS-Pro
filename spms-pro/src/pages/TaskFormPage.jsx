import { useState, useEffect } from 'react';
import { useParams, useNavigate, Link } from 'react-router-dom';
import { RiTaskLine, RiUploadCloud2Line, RiCloseLine } from 'react-icons/ri';
import { useApp } from '../context/AppContext';

export default function TaskFormPage() {
  const { tasks, projects, users, addTask, updateTask } = useApp();
  const { id } = useParams();
  const navigate = useNavigate();
  const isEditMode = !!id;

  const [title, setTitle] = useState('');
  const [projectId, setProjectId] = useState('1');
  const [priority, setPriority] = useState('High');
  const [status, setStatus] = useState('In Progress');
  const [dueDate, setDueDate] = useState('2024-11-20');
  const [duration, setDuration] = useState('15');
  const [description, setDescription] = useState('');

  const [assignedTeam, setAssignedTeam] = useState([
    { name: 'James Chen', initials: 'JC' }
  ]);

  useEffect(() => {
    if (isEditMode) {
      const task = tasks.find((t) => t.id === parseInt(id));
      if (task) {
        setTitle(task.title);
        setProjectId(task.projectId.toString());
        setPriority(task.priority);
        setStatus(task.status);
        setDueDate(task.dueDate);
        setDescription(task.description);
        setAssignedTeam(task.assignees);
      }
    }
  }, [id, isEditMode]);

  const handleRemoveAssignee = (idx) => {
    setAssignedTeam((prev) => prev.filter((_, i) => i !== idx));
  };

  const handleAddAssignee = () => {
    const student = users.find(u => u.role === 'Student' && !assignedTeam.some(t => t.name === u.name));
    if (student) {
      setAssignedTeam(prev => [...prev, { name: student.name, initials: student.initials }]);
    } else {
      alert('All mock students are already assigned.');
    }
  };

  const handleSubmit = (e) => {
    e.preventDefault();
    try {
      const payload = {
        title,
        projectId: Number(projectId),
        priority,
        status,
        dueDate,
        description,
        assignees: assignedTeam,
      };

      if (isEditMode) {
        updateTask(id, payload);
      } else {
        addTask(payload);
      }
      navigate('/tasks');
    } catch (err) {
      alert(err.message);
    }
  };

  return (
    <div className="task-form-page animate-fade-in">
      {}
      <div className="page-header">
        <div className="page-header-left">
          <div className="page-breadcrumb">
            <Link to="/dashboard">Dashboard</Link>
            <span className="page-breadcrumb-separator">/</span>
            <Link to="/tasks">Tasks</Link>
            <span className="page-breadcrumb-separator">/</span>
            <span className="page-breadcrumb-current">
              {isEditMode ? `Edit Task` : 'New Task'}
            </span>
          </div>
          <h1 className="page-title">{isEditMode ? 'Modify Task Allocation' : 'Assign New Task Item'}</h1>
          <p className="page-subtitle">Configure task deadlines, write technical parameters, allocate student developers, and upload assets.</p>
        </div>
      </div>

      <form onSubmit={handleSubmit} className="form-container">
        {}
        <div className="form-section">
          <h3 className="form-section-title">
            <RiTaskLine className="form-section-title-icon" />
            Task Parameters
          </h3>

          <div className="form-grid">
            <div className="form-group">
              <label className="form-label form-label-required">Task Title</label>
              <input
                type="text"
                required
                className="form-input"
                placeholder="e.g., Database Schema Design & Migration"
                value={title}
                onChange={(e) => setTitle(e.target.value)}
              />
            </div>

            <div className="form-group">
              <label className="form-label">Associated Academic Initiative</label>
              <select
                className="form-select"
                value={projectId}
                onChange={(e) => setProjectId(e.target.value)}
              >
                {projects.map((p) => (
                  <option key={p.id} value={p.id}>{p.name}</option>
                ))}
              </select>
            </div>

            <div className="form-group">
              <label className="form-label">Priority Clearance</label>
              <select
                className="form-select"
                value={priority}
                onChange={(e) => setPriority(e.target.value)}
              >
                <option value="Low">Low Priority</option>
                <option value="Medium">Medium Priority</option>
                <option value="High">High Priority</option>
                <option value="Critical">Critical Priority Alert</option>
              </select>
            </div>

            <div className="form-group">
              <label className="form-label">Current Sync Status</label>
              <select
                className="form-select"
                value={status}
                onChange={(e) => setStatus(e.target.value)}
              >
                <option value="Pending">Pending Sync</option>
                <option value="In Progress">In Progress</option>
                <option value="Completed">Completed Task</option>
              </select>
            </div>
          </div>
        </div>

        {}
        <div className="form-section">
          <h3 className="form-section-title">
            <RiTaskLine className="form-section-title-icon" />
            Schedule & Duration
          </h3>
          <div className="form-grid">
            <div className="form-group">
              <label className="form-label form-label-required">Due Date</label>
              <input
                type="date"
                required
                className="form-input"
                value={dueDate}
                onChange={(e) => setDueDate(e.target.value)}
              />
            </div>

            <div className="form-group">
              <label className="form-label">Estimated Days (Duration)</label>
              <input
                type="number"
                className="form-input"
                placeholder="10"
                value={duration}
                onChange={(e) => setDuration(e.target.value)}
              />
            </div>
          </div>
        </div>

        {}
        <div className="form-section">
          <h3 className="form-section-title">
            <RiTaskLine className="form-section-title-icon" />
            Allocated Developers
          </h3>

          <div style={{ display: 'flex', flexWrap: 'wrap', gap: '8px', marginBottom: 'var(--space-4)' }}>
            {assignedTeam.map((assign, idx) => (
              <div
                key={idx}
                style={{ display: 'flex', alignItems: 'center', gap: '6px', background: 'rgba(var(--neon-blue-rgb), 0.15)', border: '1px solid var(--border-glow-blue)', padding: '6px 12px', borderRadius: 'var(--radius-md)' }}
              >
                <div className="avatar-stack-item" style={{ margin: 0, width: '20px', height: '20px', fontSize: '8px' }}>
                  {assign.initials}
                </div>
                <span style={{ fontSize: '13px', fontWeight: 500 }}>{assign.name}</span>
                <button type="button" onClick={() => handleRemoveAssignee(idx)} style={{ color: 'var(--neon-red)', fontSize: '16px', display: 'flex', padding: '2px' }}>
                  <RiCloseLine />
                </button>
              </div>
            ))}
          </div>

          <button type="button" onClick={handleAddAssignee} className="btn-ghost btn-sm">
            + Allocate Assignee
          </button>
        </div>

        {}
        <div className="form-section">
          <h3 className="form-section-title">
            <RiTaskLine className="form-section-title-icon" />
            Task Requirements
          </h3>
          <div className="form-group">
            <label className="form-label">Task Details</label>
            <textarea
              className="form-textarea"
              placeholder="State coding parameters, schemas requirements, dependencies..."
              value={description}
              onChange={(e) => setDescription(e.target.value)}
            />
          </div>
        </div>

        {}
        <div className="form-section">
          <h3 className="form-section-title">
            <RiTaskLine className="form-section-title-icon" />
            Attachments & Script Files
          </h3>
          <div className="file-upload-zone">
            <RiUploadCloud2Line className="file-upload-icon" />
            <span className="file-upload-text">Upload task schemas, datasets or references</span>
            <span className="file-upload-hint">PDF, PY, ZIP (MAX. 50MB)</span>
          </div>
        </div>

        {}
        <div className="form-actions">
          <Link to="/tasks" className="btn-ghost">
            Cancel
          </Link>
          <button type="button" className="btn-ghost">
            Save as Draft
          </button>
          <button type="submit" className="btn-gradient">
            {isEditMode ? 'Save Allocation' : 'Establish Task'}
          </button>
        </div>
      </form>
    </div>
  );
}
