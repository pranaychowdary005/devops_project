import React, { useState, useEffect } from 'react';
import { useParams, Link } from 'react-router-dom';
import axios from 'axios';
import './Applicants.css';

const STATUS_OPTIONS = ['pending', 'reviewed', 'shortlisted', 'rejected'];

export default function Applicants() {
  const { jobId } = useParams();
  const [applications, setApplications] = useState([]);
  const [job, setJob] = useState(null);
  const [loading, setLoading] = useState(true);
  const [filter, setFilter] = useState('all');
  const [expanded, setExpanded] = useState(null);

  useEffect(() => {
    Promise.all([
      axios.get(`/api/jobs/${jobId}`),
      axios.get(`/api/applications/job/${jobId}`)
    ]).then(([jobRes, appRes]) => {
      setJob(jobRes.data);
      setApplications(appRes.data);
      setLoading(false);
    }).catch(() => setLoading(false));
  }, [jobId]);

  const updateStatus = async (appId, status) => {
    try {
      await axios.put(`/api/applications/${appId}/status`, { status });
      setApplications(applications.map(a => a._id === appId ? { ...a, status } : a));
    } catch (err) { console.error(err); }
  };

  const statusMeta = {
    pending:     { label: 'Pending',     cls: 'badge-amber', icon: '⏳' },
    reviewed:    { label: 'Reviewed',    cls: 'badge-muted', icon: '👀' },
    shortlisted: { label: 'Shortlisted', cls: 'badge-green', icon: '⭐' },
    rejected:    { label: 'Rejected',    cls: 'badge-coral', icon: '❌' },
  };

  const filtered = filter === 'all' ? applications : applications.filter(a => a.status === filter);

  if (loading) return <div className="loading-screen"><div className="spinner"/></div>;

  return (
    <div className="page">
      <Link to="/recruiter/dashboard" className="back-link">← Back to Dashboard</Link>

      {job && (
        <div style={{display:'flex',justifyContent:'space-between',alignItems:'flex-start',marginBottom:'2rem',gap:'1rem',flexWrap:'wrap'}}>
          <div>
            <p className="section-tag">Recruiter Portal</p>
            <h2 className="section-title">{job.title}</h2>
            <p className="section-sub">{job.role} · {job.location} · {job.ctc}</p>
          </div>
          <div style={{textAlign:'center',background:'#162336',border:'1px solid rgba(245,166,35,0.2)',borderRadius:'14px',padding:'1rem 2rem'}}>
            <div style={{fontFamily:'Syne,sans-serif',fontWeight:800,fontSize:'2.5rem',color:'#F5A623'}}>{applications.length}</div>
            <div style={{fontSize:'0.75rem',color:'#7A93B0'}}>Total Applicants</div>
          </div>
        </div>
      )}

      <div className="filter-tabs">
        {['all', ...STATUS_OPTIONS].map(s => (
          <button key={s} className={`filter-tab ${filter === s ? 'active' : ''}`} onClick={() => setFilter(s)}>
            {s === 'all'
              ? `All (${applications.length})`
              : `${statusMeta[s].icon} ${statusMeta[s].label} (${applications.filter(a => a.status === s).length})`}
          </button>
        ))}
      </div>

      {filtered.length === 0 ? (
        <div className="empty-state">
          <div className="empty-icon">👥</div>
          <h3>No applicants {filter !== 'all' ? `with status "${filter}"` : 'yet'}</h3>
          <p>Check back later or change the filter</p>
        </div>
      ) : (
        <div className="applicants-list">
          {filtered.map(app => {
            const meta = statusMeta[app.status] || statusMeta.pending;
            const isOpen = expanded === app._id;
            return (
              <div key={app._id} className="card applicant-card">
                <div className="applicant-summary" onClick={() => setExpanded(isOpen ? null : app._id)}>
                  <div className="applicant-avatar">{app.name.charAt(0).toUpperCase()}</div>
                  <div className="applicant-basic">
                    <h4 className="applicant-name">{app.name}</h4>
                    <p className="applicant-meta">
                      <span>✉️ {app.email}</span>
                      <span>📞 {app.phone}</span>
                      {app.education && <span>🎓 {app.education}</span>}
                    </p>
                  </div>
                  <div style={{display:'flex',flexDirection:'column',alignItems:'flex-end',gap:'0.3rem',flexShrink:0}}>
                    <span className={`badge ${meta.cls}`}>{meta.icon} {meta.label}</span>
                    <span style={{fontSize:'0.72rem',color:'#4A6580'}}>
                      {new Date(app.createdAt).toLocaleDateString('en-IN',{day:'numeric',month:'short'})}
                    </span>
                  </div>
                  <span style={{color:'#7A93B0',fontSize:'0.7rem',flexShrink:0}}>{isOpen ? '▲' : '▼'}</span>
                </div>

                {isOpen && (
                  <div className="applicant-details">
                    {(app.experience || app.coverLetter) && (
                      <div style={{display:'grid',gridTemplateColumns:'1fr 1fr',gap:'1.2rem',marginBottom:'1rem'}}>
                        {app.experience && (
                          <div>
                            <div className="detail-block-title">Experience</div>
                            <p style={{fontSize:'0.87rem',color:'#A8BDD0',lineHeight:1.6}}>{app.experience}</p>
                          </div>
                        )}
                        {app.coverLetter && (
                          <div>
                            <div className="detail-block-title">Cover Letter</div>
                            <p style={{fontSize:'0.87rem',color:'#A8BDD0',lineHeight:1.6}}>{app.coverLetter}</p>
                          </div>
                        )}
                      </div>
                    )}

                    {app.skills?.length > 0 && (
                      <div style={{marginBottom:'1rem'}}>
                        <div className="detail-block-title">Skills</div>
                        <div className="tags">{app.skills.map(s => <span key={s} className="tag">{s}</span>)}</div>
                      </div>
                    )}

                    <div className="applicant-actions">
                      {app.resume && (
                        <a href={`/uploads/${app.resume}`} target="_blank" rel="noreferrer" className="btn btn-outline btn-sm">
                          📄 View Resume
                        </a>
                      )}
                      <div className="status-update">
                        <span style={{fontSize:'0.78rem',color:'#7A93B0',fontWeight:500}}>Update Status:</span>
                        {STATUS_OPTIONS.map(s => (
                          <button key={s}
                            className={`status-btn ${app.status === s ? 'active-status-' + s : ''}`}
                            onClick={() => updateStatus(app._id, s)}>
                            {statusMeta[s].icon} {statusMeta[s].label}
                          </button>
                        ))}
                      </div>
                    </div>
                  </div>
                )}
              </div>
            );
          })}
        </div>
      )}
    </div>
  );
}