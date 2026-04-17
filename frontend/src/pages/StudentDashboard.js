import React, { useState, useEffect } from 'react';
import { Link } from 'react-router-dom';
import axios from 'axios';
import './Dashboard.css';

export default function StudentDashboard() {
  const [applications, setApplications] = useState([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    axios.get('/api/applications/my')
      .then(({ data }) => { setApplications(data); setLoading(false); })
      .catch(() => setLoading(false));
  }, []);

  const statusMeta = {
    pending:     { label: 'Pending Review', cls: 'badge-amber', icon: '⏳' },
    reviewed:    { label: 'Reviewed',       cls: 'badge-muted', icon: '👀' },
    shortlisted: { label: 'Shortlisted',    cls: 'badge-green', icon: '⭐' },
    rejected:    { label: 'Not Selected',   cls: 'badge-coral', icon: '❌' },
  };

  return (
    <div className="page">
      <div className="dash-header">
        <div>
          <p className="section-tag">Student Portal</p>
          <h2 className="section-title">My Applications</h2>
          <p className="section-sub">Track all your job applications</p>
        </div>
        <Link to="/" className="btn btn-primary">Browse Jobs →</Link>
      </div>

      <div className="dash-stats">
        <div className="stat-card"><div className="stat-num">{applications.length}</div><div className="stat-label">Total Applied</div></div>
        <div className="stat-card"><div className="stat-num" style={{color:'#F5A623'}}>{applications.filter(a=>a.status==='pending').length}</div><div className="stat-label">Pending</div></div>
        <div className="stat-card"><div className="stat-num" style={{color:'#22C55E'}}>{applications.filter(a=>a.status==='shortlisted').length}</div><div className="stat-label">Shortlisted</div></div>
        <div className="stat-card"><div className="stat-num" style={{color:'#FF6B6B'}}>{applications.filter(a=>a.status==='rejected').length}</div><div className="stat-label">Not Selected</div></div>
      </div>

      {loading ? (
        <div className="loading-screen" style={{minHeight:'30vh'}}><div className="spinner"/></div>
      ) : applications.length === 0 ? (
        <div className="empty-state">
          <div className="empty-icon">📋</div>
          <h3>No applications yet</h3>
          <p>Start applying to jobs that match your skills</p>
          <Link to="/" className="btn btn-primary" style={{marginTop:'1.5rem'}}>Find Jobs</Link>
        </div>
      ) : (
        <div className="applications-list">
          {applications.map(app => {
            const meta = statusMeta[app.status] || statusMeta.pending;
            return (
              <div key={app._id} className="card application-card">
                <div className="app-card-left">
                  <div className="app-avatar">{(app.job?.title || 'J').charAt(0).toUpperCase()}</div>
                  <div>
                    <h4 className="app-job-title">{app.job?.title || 'Job'}</h4>
                    <p className="app-meta">
                      {app.job?.role && <span>📋 {app.job.role}</span>}
                      {app.job?.location && <span>📍 {app.job.location}</span>}
                      {app.job?.ctc && <span>💰 {app.job.ctc}</span>}
                    </p>
                    <p style={{fontSize:'0.75rem',color:'#4A6580',marginTop:'0.2rem'}}>
                      Applied on {new Date(app.createdAt).toLocaleDateString('en-IN',{day:'numeric',month:'long',year:'numeric'})}
                    </p>
                  </div>
                </div>
                <div className="app-card-right">
                  <span className={`badge ${meta.cls}`}>{meta.icon} {meta.label}</span>
                  <Link to={`/jobs/${app.job?._id}`} className="btn btn-outline btn-sm">View Job</Link>
                </div>
              </div>
            );
          })}
        </div>
      )}
    </div>
  );
}