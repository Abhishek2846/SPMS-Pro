import React, { useState, useEffect } from 'react';
import {
  RiCodeSSlashLine,
  RiPlayLine,
  RiLoader4Line,
  RiTableLine,
  RiFileList3Line,
  RiDatabaseLine,
  RiArrowRightLine
} from 'react-icons/ri';

const TASKS_METADATA = [
  { id: 1, title: 'Total Registered Students', desc: 'Display the total number of students registered in the system.' },
  { id: 2, title: 'Faculty Members Guiding Projects', desc: 'Display the total number of faculty members guiding projects.' },
  { id: 3, title: 'Total Available Projects', desc: 'Display the total number of projects available in the system.' },
  { id: 4, title: 'Tasks by Status Category', desc: 'Show how many tasks belong to each status category (Completed, Pending, etc).' },
  { id: 5, title: 'Priority-Wise Task Count', desc: 'Show task counts grouped by priority levels (Critical, Moderate, Low).' },
  { id: 6, title: 'Projects per Faculty Member', desc: 'Show how many projects are assigned to each faculty member.' },
  { id: 7, title: 'Tasks per Student', desc: 'Show how many tasks have been assigned to each student.' },
  { id: 8, title: 'Top 10 Students (Highest Score)', desc: 'Display the top 10 students having the highest average earned score.' },
  { id: 9, title: 'Bottom 10 Students (Lowest Score)', desc: 'Display the bottom 10 students based on average earned score.' },
  { id: 10, title: 'Overdue Incomplete Tasks', desc: 'Display all tasks whose due date has passed but are not completed.' },
  { id: 11, title: 'Follow-Ups (Next 7 Days)', desc: 'Display tasks having follow-up dates within the next 7 days.' },
  { id: 12, title: 'Students by Grade', desc: 'Show how many students have obtained each grade (A, B, C).' },
  { id: 13, title: 'Month-Wise Completed Tasks (Name)', desc: 'Show month-wise completed task count with month names.' },
  { id: 14, title: 'Active Users by Role', desc: 'Display role-wise active user counts.' },
  { id: 15, title: 'Users by Assigned Role', desc: 'Display each role with users assigned to it.' },
  { id: 16, title: 'Roles with > 10 Users', desc: 'List roles having more than 10 users.' },
  { id: 17, title: 'Role Statistics', desc: 'Display role statistics including total, active, and inactive users.' },
  { id: 18, title: 'Due Soon (Next 7 Days)', desc: 'Show tasks due within the next 7 days with days remaining.' },
  { id: 19, title: 'Project Task Statistics', desc: 'Display each project with total tasks, completed, pending, and avg progress.' },
  { id: 20, title: 'Project Scores & Percentages', desc: 'Display project-wise total assigned score, earned score, and score percentage.' },
  { id: 21, title: 'Top 10 Projects by Avg Score', desc: 'Display top 10 projects based on average earned score.' },
  { id: 22, title: 'Faculty Guiding Performance', desc: 'Show project count, task count, and average progress for each faculty.' },
  { id: 23, title: 'Student Task Performance', desc: 'Display task completion statistics and average score for each student.' },
  { id: 24, title: 'Overdue Incomplete Projects', desc: 'Display projects whose expected completion date has passed but are still incomplete.' },
  { id: 25, title: 'Month-Wise Completed Tasks (Int)', desc: 'Show month-wise completed task count with month numbers.' },
  { id: 26, title: 'Faculty Progress Rankings', desc: 'Rank faculties based on average project progress.' },
  { id: 27, title: 'Task Statuses per Project', desc: 'Display task statistics (total, completed, pending, overdue) for every project.' }
];

export default function LinqTasksPage() {
  const [selectedTask, setSelectedTask] = useState(TASKS_METADATA[0]);
  const [data, setData] = useState(null);
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState(null);

  const fetchTaskData = async (task) => {
    setLoading(true);
    setError(null);
    setData(null);
    try {
      const res = await fetch(`http://localhost:5132/api/Dashboard/task${task.id}`);
      if (!res.ok) {
        throw new Error(`Failed to fetch data for Task ${task.id}`);
      }
      const json = await res.json();
      setData(json);
    } catch (err) {
      setError(err.message);
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    fetchTaskData(selectedTask);
  }, [selectedTask]);

  const renderDataView = () => {
    if (loading) {
      return (
        <div className="flex flex-col items-center justify-center p-12 text-muted">
          <RiLoader4Line className="animate-spin text-4xl mb-4 text-primary" />
          <span>Executing LINQ Query on SQL Database...</span>
        </div>
      );
    }

    if (error) {
      return (
        <div className="card border-danger-subtle p-8 bg-danger-subtle text-danger-emphasis rounded-lg">
          <h4 className="headline-sm mb-2">Query Execution Error</h4>
          <p className="body-md">{error}</p>
        </div>
      );
    }

    if (!data) return null;

    if (typeof data === 'object' && !Array.isArray(data)) {

      const keys = Object.keys(data);
      return (
        <div className="grid grid-cols-2 gap-4">
          {keys.map(key => (
            <div key={key} className="card p-6 bg-glass-card rounded-lg flex flex-col justify-between">
              <span className="label-mono text-muted text-xs uppercase tracking-wider">{key.replace(/([A-Z])/g, ' $1')}</span>
              <span className="headline-lg text-primary mt-2 font-bold">{data[key]}</span>
            </div>
          ))}
        </div>
      );
    }

    if (Array.isArray(data)) {
      if (data.length === 0) {
        return (
          <div className="card p-8 text-center text-muted">
            <RiFileList3Line className="text-4xl mx-auto mb-2 text-muted" />
            <p className="body-md">No records found matching the query parameters.</p>
          </div>
        );
      }

      const headers = Object.keys(data[0]);
      return (
        <div className="overflow-x-auto rounded-lg border border-glass-border">
          <table className="w-full text-left border-collapse bg-glass-card">
            <thead>
              <tr className="bg-glass-card-header border-b border-glass-border">
                {headers.map(h => (
                  <th key={h} className="p-4 text-xs font-semibold label-mono uppercase text-muted tracking-wider">
                    {h.replace(/([A-Z])/g, ' $1')}
                  </th>
                ))}
              </tr>
            </thead>
            <tbody>
              {data.map((row, idx) => (
                <tr key={idx} className="border-b border-glass-border hover:bg-glass-card-hover transition-colors">
                  {headers.map(h => {
                    const val = row[h];
                    let displayVal = val;
                    if (val === true) displayVal = <span className="badge bg-success-subtle text-success">Active</span>;
                    if (val === false) displayVal = <span className="badge bg-danger-subtle text-danger">Inactive</span>;
                    if (typeof val === 'number' && h.toLowerCase().includes('progress')) displayVal = `${val}%`;
                    return (
                      <td key={h} className="p-4 text-sm text-foreground">
                        {displayVal}
                      </td>
                    );
                  })}
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      );
    }

    return <pre className="card p-6 bg-glass-card text-foreground font-mono text-xs overflow-auto">{JSON.stringify(data, null, 2)}</pre>;
  };

  return (
    <div className="page-container p-6">
      {}
      <header className="page-header mb-8 flex flex-col md:flex-row md:items-center md:justify-between gap-4">
        <div>
          <span className="label-mono text-primary text-xs uppercase tracking-widest flex items-center gap-2">
            <RiCodeSSlashLine /> LINQ Practical Task Suite
          </span>
          <h1 className="headline-lg font-bold text-gradient mt-1">LINQ Database Sandbox</h1>
          <p className="body-md text-muted mt-1">Execute, test, and audit all 27 custom database queries live from SQL Server.</p>
        </div>
        <button
          onClick={() => fetchTaskData(selectedTask)}
          className="btn btn-gradient flex items-center gap-2 self-start md:self-auto"
        >
          <RiPlayLine /> Run Query
        </button>
      </header>

      {}
      <div className="grid grid-cols-1 lg:grid-cols-12 gap-8">

        {}
        <div className="lg:col-span-5 flex flex-col gap-4 max-h-[70vh] overflow-y-auto pr-2 custom-scrollbar">
          <div className="card p-4 bg-glass-card-header border border-glass-border rounded-lg mb-2">
            <h3 className="text-sm font-semibold label-mono uppercase text-muted flex items-center gap-2">
              <RiDatabaseLine /> Task Registry ({TASKS_METADATA.length})
            </h3>
          </div>
          {TASKS_METADATA.map((task) => {
            const isSelected = selectedTask.id === task.id;
            return (
              <button
                key={task.id}
                onClick={() => setSelectedTask(task)}
                className={`card p-4 text-left transition-all border rounded-lg ${
                  isSelected
                    ? 'border-primary bg-primary-subtle/10 shadow-lg glow-primary'
                    : 'border-glass-border bg-glass-card hover:bg-glass-card-hover'
                }`}
              >
                <div className="flex items-start justify-between gap-2">
                  <div>
                    <span className="text-xs font-semibold label-mono text-primary">TASK {task.id}</span>
                    <h4 className="text-sm font-bold text-foreground mt-1">{task.title}</h4>
                    <p className="text-xs text-muted mt-1 line-clamp-2">{task.desc}</p>
                  </div>
                  <RiArrowRightLine className={`text-muted mt-1 ${isSelected ? 'text-primary' : ''}`} />
                </div>
              </button>
            );
          })}
        </div>

        {}
        <div className="lg:col-span-7 flex flex-col gap-6">
          <div className="card p-6 bg-glass-card border border-glass-border rounded-lg">
            <span className="text-xs label-mono text-muted uppercase tracking-wider">Currently Selected Query</span>
            <h2 className="headline-md font-bold text-foreground mt-1">Task {selectedTask.id}: {selectedTask.title}</h2>
            <p className="body-md text-muted mt-2">{selectedTask.desc}</p>
          </div>

          <div className="card p-6 bg-glass-card border border-glass-border rounded-lg min-h-[400px] flex flex-col">
            <div className="flex items-center justify-between border-b border-glass-border pb-4 mb-6">
              <span className="text-xs font-semibold label-mono uppercase text-muted flex items-center gap-2">
                <RiTableLine /> Query Live Output
              </span>
              <span className="badge bg-glass-card-header text-xs label-mono text-muted">
                GET /api/Dashboard/task{selectedTask.id}
              </span>
            </div>

            <div className="flex-1 flex flex-col justify-center">
              {renderDataView()}
            </div>
          </div>
        </div>

      </div>
    </div>
  );
}
