import React, { useState, useEffect } from 'react';
import { Link } from 'react-router-dom';
import axios from 'axios';
import { useAuth } from '../context/AuthContext';
import './Dashboard.css';

export default function RecruiterDashboard() {
  const { user } = useAuth();
  const [jobs, setJobs] = useState([]);
  const [loading, setLoading] = useState(true);

  const fetchJobs = () => {
    axios.get('/api/jobs/my')
      .then(({ data }) => { setJobs(data); setLoading(false); })
      .catch(() => setLoading(false));
  };

  useEffect(() => { fetchJobs(); }, []);

  const toggleActive = async (job) => {
    try {
      await axios.put(`/api/jobs/${job._id}`, { isActive: !job.isActive });
      fetchJobs();
    } catch (err) { console.error(err); }
  };

  const deleteJob = async (id) => {
    if (!window.confirm('Delete this job posting?')) return;
    try {
      await axios.delete(`/api/jobs/${id}`);
      setJobs(jobs.filter(j => j._id !== id));
    } catch (err) { console.error(err); }
  };

  return (
    <div className="page">
      <div className="dash-header">
        <div>
          <p className="section-tag">Recruiter Portal</p>
          <h2 className="section-title">{user?.companyName || 'Dashboard'}</h2>
          <p className="section-sub">Manage your job postings and applicants</p>
        </div>
        <Link to="/recruiter/post-job" className="btn btn-primary">+ Post New Job</Link>
      </div>

      <div className="dash-stats">
        <div className="stat-card"><div className="stat-num">{jobs.length}</div><div className="stat-label">Total Postings</div></div>
        <div className="stat-card"><div className="stat-num" style={{color:'#00C9A7'}}>{jobs.filter(j=>j.isActive).length}</div><div className="stat-label">Active Jobs</div></div>
        <div className="stat-card"><div className="stat-num" style={{color:'#F5A623'}}>{jobs.reduce((s,j)=>s+(j.applicationsCount||0),0)}</div><div className="stat-label">Total Applicants</div></div>
        <div className="stat-card"><div className="stat-num" style={{color:'#FF6B6B'}}>{jobs.filter(j=>!j.isActive).length}</div><div className="stat-label">Inactive</div></div>
      </div>

      <h3 className="dash-section-title">Your Job Postings</h3>

      {loading ? (
        <div className="loading-screen" style={{minHeight:'30vh'}}><div className="spinner"/></div>
      ) : jobs.length === 0 ? (
        <div className="empty-state">
          <div className="empty-icon">📝</div>
          <h3>No job postings yet</h3>
          <p>Create your first job posting to start hiring</p>
          <Link to="/recruiter/post-job" className="btn btn-primary" style={{marginTop:'1.5rem'}}>Post a Job</Link>
        </div>
      ) : (
        <div className="recruiter-jobs-list">
          {jobs.map(job => (
            <div key={job._id} className="card recruiter-job-card">
              <div className="rjc-left">
                <div style={{display:'flex',alignItems:'center',gap:'0.8rem',marginBottom:'0.5rem',flexWrap:'wrap'}}>
                  <h4 className="rjc-title">{job.title}</h4>
                  <span className={`badge ${job.isActive ? 'badge-green' : 'badge-muted'}`}>
                    {job.isActive ? '● Active' : '○ Inactive'}
                  </span>
                </div>
                <p className="rjc-meta">
                  <span>📋 {job.role}</span>
                  <span>📍 {job.location}</span>
                  <span>💰 {job.ctc}</span>
                </p>
                {job.skills?.length > 0 && (
                  <div className="tags" style={{marginTop:'0.5rem'}}>
                    {job.skills.slice(0,5).map(s => <span key={s} className="tag">{s}</span>)}
                  </div>
                )}
              </div>
              <div className="rjc-right">
                <div className="applicants-count">
                  <span className="app-num">{job.applicationsCount}</span>
                  <span className="app-lbl">Applicants</span>
                </div>
                <div style={{display:'flex',gap:'0.5rem',flexWrap:'wrap',justifyContent:'flex-end'}}>
                  <Link to={`/recruiter/jobs/${job._id}/applicants`} className="btn btn-primary btn-sm">View Applicants</Link>
                  <button className="btn btn-outline btn-sm" onClick={() => toggleActive(job)}>
                    {job.isActive ? 'Deactivate' : 'Activate'}
                  </button>
                  <button className="btn btn-danger btn-sm" onClick={() => deleteJob(job._id)}>Delete</button>
                </div>
              </div>
            </div>
          ))}
        </div>
      )}
    </div>
  );
}