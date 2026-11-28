import { useState, useEffect } from 'react';
import { useParams, useNavigate, Link } from 'react-router-dom';
import { RiFolderLine, RiUploadCloud2Line, RiCloseLine } from 'react-icons/ri';
import { useApp } from '../context/AppContext';

export default function ProjectFormPage() {
  const { projects, users, addProject, updateProject } = useApp();
  const { id } = useParams();
  const navigate = useNavigate();
  const isEditMode = !!id;

  const [name, setName] = useState('');
  const [code, setCode] = useState('');
  const [department, setDepartment] = useState('Computer Science');
  const [supervisor, setSupervisor] = useState('Dr. Sarah Mitchell');
  const [description, setDescription] = useState('');
  const [startDate, setStartDate] = useState('2024-09-01');
  const [deadline, setDeadline] = useState('2025-03-15');
  const [budget, setBudget] = useState('12500');

  const [allocatedTeam, setAllocatedTeam] = useState([
    { name: 'Priya Sharma', initials: 'PS' },
    { name: 'James Chen', initials: 'JC' }
  ]);

  useEffect(() => {
    if (isEditMode) {
      const project = projects.find((p) => p.id === parseInt(id));
      if (project) {
        setName(project.name);
        setCode(project.code);
        setDepartment(project.department);
        setSupervisor(project.supervisor);
        setDescription(project.description);
        setStartDate(project.startDate);
        setDeadline(project.deadline);
        setBudget(project.budget.replace(/[^0-9.]/g, ''));
        setAllocatedTeam(project.team);
      }
    }
  }, [id, isEditMode]);

  const handleRemoveMember = (idx) => {
    setAllocatedTeam((prev) => prev.filter((_, i) => i !== idx));
  };

  const handleAddMember = () => {
    const student = users.find(u => u.role === 'Student' && !allocatedTeam.some(t => t.name === u.name));
    if (student) {
      setAllocatedTeam(prev => [...prev, { name: student.name, initials: student.initials }]);
    } else {
      alert('All mock students are already allocated to the team.');
    }
  };

  const handleSubmit = (e) => {
    e.preventDefault();
    try {
      const payload = {
        name,
        code,
        department,
        supervisor,
        description,
        startDate,
        deadline,
        budget: `$${Number(budget).toLocaleString()}`,
        team: allocatedTeam,
        efficiency: isEditMode ? undefined : 95.0,
        status: isEditMode ? undefined : 'Planning'
      };

      if (isEditMode) {
        updateProject(id, payload);
      } else {
        addProject(payload);
      }
      navigate('/projects');
    } catch (err) {
      alert(err.message);
    }
  };

  return (
    <div className="project-form-page animate-fade-in">
      {}
      <div className="page-header">
        <div className="page-header-left">
          <div className="page-breadcrumb">
            <Link to="/dashboard">Dashboard</Link>
            <span className="page-breadcrumb-separator">/</span>
            <Link to="/projects">Projects</Link>
            <span className="page-breadcrumb-separator">/</span>
            <span className="page-breadcrumb-current">
              {isEditMode ? `Edit ${code}` : 'New Project'}
            </span>
          </div>
          <h1 className="page-title">{isEditMode ? `Modify Initiative: ${code}` : 'Launch New Initiative'}</h1>
          <p className="page-subtitle">Configure basic parameters, allocate team developers, assign supervisors, and register files.</p>
        </div>
      </div>

      <form onSubmit={handleSubmit} className="form-container">
        {}
        <div className="form-section">
          <h3 className="form-section-title">
            <RiFolderLine className="form-section-title-icon" />
            Project Parameters
          </h3>

          <div className="form-grid">
            <div className="form-group">
              <label className="form-label form-label-required">Initiative Name</label>
              <input
                type="text"
                required
                className="form-input"
                placeholder="e.g., Final Year Capstone — Smart Campus App"
                value={name}
                onChange={(e) => setName(e.target.value)}
              />
            </div>

            <div className="form-group">
              <label className="form-label form-label-required">Project Code Identifier</label>
              <input
                type="text"
                required
                className="form-input"
                placeholder="e.g., FYP-2024-SC"
                value={code}
                onChange={(e) => setCode(e.target.value)}
              />
            </div>

            <div className="form-group">
              <label className="form-label">Academic Department</label>
              <select
                className="form-select"
                value={department}
                onChange={(e) => setDepartment(e.target.value)}
              >
                <option value="Computer Science">Computer Science</option>
                <option value="Software Engineering">Software Engineering</option>
                <option value="Data Science">Data Science</option>
                <option value="AI & Machine Learning">AI & Machine Learning</option>
                <option value="Cybersecurity">Cybersecurity</option>
                <option value="Web Development">Web Development</option>
              </select>
            </div>

            <div className="form-group">
              <label className="form-label">Faculty Supervisor</label>
              <select
                className="form-select"
                value={supervisor}
                onChange={(e) => setSupervisor(e.target.value)}
              >
                {users.filter(u => u.role === 'Faculty').map((u) => (
                  <option key={u.id} value={u.name}>{u.name}</option>
                ))}
              </select>
            </div>
          </div>
        </div>

        {}
        <div className="form-section">
          <h3 className="form-section-title">
            <RiFolderLine className="form-section-title-icon" />
            Details & Schedules
          </h3>
          <div className="form-grid">
            <div className="form-group form-grid-full">
              <label className="form-label">Detailed Description</label>
              <textarea
                className="form-textarea"
                placeholder="Enter project goals, requirements, technical parameters..."
                value={description}
                onChange={(e) => setDescription(e.target.value)}
              />
            </div>

            <div className="form-group">
              <label className="form-label form-label-required">Start Date</label>
              <input
                type="date"
                required
                className="form-input"
                value={startDate}
                onChange={(e) => setStartDate(e.target.value)}
              />
            </div>

            <div className="form-group">
              <label className="form-label form-label-required">Deadline</label>
              <input
                type="date"
                required
                className="form-input"
                value={deadline}
                onChange={(e) => setDeadline(e.target.value)}
              />
            </div>

            <div className="form-group">
              <label className="form-label">Approved Budget ($)</label>
              <input
                type="number"
                className="form-input"
                placeholder="10000"
                value={budget}
                onChange={(e) => setBudget(e.target.value)}
              />
            </div>
          </div>
        </div>

        {}
        <div className="form-section">
          <h3 className="form-section-title">
            <RiFolderLine className="form-section-title-icon" />
            Team Member Allocation
          </h3>

          <div style={{ display: 'flex', flexWrap: 'wrap', gap: '8px', marginBottom: 'var(--space-4)' }}>
            {allocatedTeam.map((member, idx) => (
              <div
                key={idx}
                style={{ display: 'flex', alignItems: 'center', gap: '6px', background: 'rgba(var(--neon-violet-rgb), 0.15)', border: '1px solid var(--border-glow-violet)', padding: '6px 12px', borderRadius: 'var(--radius-md)' }}
              >
                <div className="avatar-stack-item" style={{ margin: 0, width: '20px', height: '20px', fontSize: '8px' }}>
                  {member.initials}
                </div>
                <span style={{ fontSize: '13px', fontWeight: 500 }}>{member.name}</span>
                <button type="button" onClick={() => handleRemoveMember(idx)} style={{ color: 'var(--neon-red)', fontSize: '16px', display: 'flex', padding: '2px' }}>
                  <RiCloseLine />
                </button>
              </div>
            ))}
          </div>

          <button type="button" onClick={handleAddMember} className="btn-ghost btn-sm">
            + Allocate Student Developer
          </button>
        </div>

        {}
        <div className="form-section">
          <h3 className="form-section-title">
            <RiFolderLine className="form-section-title-icon" />
            Attachments & Proposal Files
          </h3>
          <div className="file-upload-zone">
            <RiUploadCloud2Line className="file-upload-icon" />
            <span className="file-upload-text">Upload project proposal papers, wireframes, or credentials keys</span>
            <span className="file-upload-hint">PDF, DOCX, ZIP (MAX. 100MB)</span>
          </div>
        </div>

        {}
        <div className="form-actions">
          <Link to="/projects" className="btn-ghost">
            Cancel
          </Link>
          <button type="button" className="btn-ghost">
            Save as Draft
          </button>
          <button type="submit" className="btn-gradient">
            {isEditMode ? 'Save Changes' : 'Establish Initiative'}
          </button>
        </div>
      </form>
    </div>
  );
}
