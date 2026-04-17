import React, { useState, useEffect } from 'react';
import { useParams, useNavigate, Link } from 'react-router-dom';
import axios from 'axios';
import { useAuth } from '../context/AuthContext';
import './ApplyJob.css';

export default function ApplyJob() {
  const { id } = useParams();
  const { user } = useAuth();
  const navigate = useNavigate();
  const [job, setJob] = useState(null);
  const [resumeFile, setResumeFile] = useState(null);
  const [success, setSuccess] = useState(false);
  const [error, setError] = useState('');
  const [loading, setLoading] = useState(false);
  const [skillInput, setSkillInput] = useState('');
  const [form, setForm] = useState({
    name: user?.name || '',
    email: user?.email || '',
    phone: '',
    education: '',
    experience: '',
    coverLetter: '',
    skills: []
  });

  useEffect(() => {
    axios.get(`/api/jobs/${id}`)
      .then(({ data }) => setJob(data))
      .catch(err => console.error(err));
  }, [id]);

  const handleChange = e => setForm({ ...form, [e.target.name]: e.target.value });

  const addSkill = () => {
    const s = skillInput.trim();
    if (s && !form.skills.includes(s)) {
      setForm({ ...form, skills: [...form.skills, s] });
      setSkillInput('');
    }
  };

  const removeSkill = s => setForm({ ...form, skills: form.skills.filter(x => x !== s) });

  const handleSubmit = async e => {
    e.preventDefault();
    setError('');
    if (!resumeFile) { setError('Please upload your resume'); return; }
    setLoading(true);
    try {
      const fd = new FormData();
      fd.append('jobId', id);
      fd.append('name', form.name);
      fd.append('email', form.email);
      fd.append('phone', form.phone);
      fd.append('education', form.education);
      fd.append('experience', form.experience);
      fd.append('coverLetter', form.coverLetter);
      fd.append('skills', JSON.stringify(form.skills));
      fd.append('resume', resumeFile);
      await axios.post('/api/applications', fd);
      setSuccess(true);
    } catch (err) {
      setError(err.response?.data?.message || 'Failed to submit application.');
    } finally {
      setLoading(false);
    }
  };

  if (success) return (
    <div className="page-sm">
      <div className="success-screen">
        <div className="success-icon">🎉</div>
        <h2>Application Submitted!</h2>
        <p>Your application for <strong>{job?.title}</strong> has been submitted successfully.</p>
        <div className="success-actions">
          <Link to="/student/dashboard" className="btn btn-primary">View My Applications</Link>
          <Link to="/" className="btn btn-outline">Browse More Jobs</Link>
        </div>
      </div>
    </div>
  );

  return (
    <div className="page-sm">
      <Link to={`/jobs/${id}`} className="back-link">← Back to Job</Link>

      {job && (
        <div className="card" style={{marginBottom:'1.5rem'}}>
          <h2 style={{fontFamily:'Syne,sans-serif',fontWeight:700,fontSize:'1.15rem',marginBottom:'0.3rem'}}>{job.title}</h2>
          <p style={{color:'#7A93B0',fontSize:'0.85rem'}}>{job.recruiter?.companyName} · {job.location} · <span style={{color:'#00C9A7'}}>{job.ctc}</span></p>
        </div>
      )}

      <div className="card" style={{padding:'2rem'}}>
        <h3 style={{fontFamily:'Syne,sans-serif',fontWeight:800,fontSize:'1.3rem',marginBottom:'0.3rem'}}>Your Application</h3>
        <p style={{color:'#7A93B0',fontSize:'0.88rem',marginBottom:'1.8rem'}}>Fill in your details below</p>

        {error && <div className="alert alert-error">{error}</div>}

        <form onSubmit={handleSubmit}>
          <div className="apply-section-title">Personal Information</div>
          <div className="form-grid">
            <div className="form-group">
              <label className="form-label">Full Name *</label>
              <input type="text" name="name" className="form-input" value={form.name} onChange={handleChange} required/>
            </div>
            <div className="form-group">
              <label className="form-label">Email *</label>
              <input type="email" name="email" className="form-input" value={form.email} onChange={handleChange} required/>
            </div>
          </div>
          <div className="form-group">
            <label className="form-label">Phone Number *</label>
            <input type="tel" name="phone" className="form-input" placeholder="+91 9876543210" value={form.phone} onChange={handleChange} required/>
          </div>

          <div className="apply-section-title" style={{marginTop:'1.5rem'}}>Education & Experience</div>
          <div className="form-group">
            <label className="form-label">Education</label>
            <input type="text" name="education" className="form-input" placeholder="e.g. B.Tech CSE, Anna University 2024" value={form.education} onChange={handleChange}/>
          </div>
          <div className="form-group">
            <label className="form-label">Experience</label>
            <textarea name="experience" className="form-textarea" rows={3} placeholder="Describe your experience and projects..." value={form.experience} onChange={handleChange}/>
          </div>

          <div className="apply-section-title" style={{marginTop:'1.5rem'}}>Skills</div>
          <div className="skill-input-row">
            <input type="text" className="form-input" placeholder="Type a skill and press Add"
              value={skillInput} onChange={e => setSkillInput(e.target.value)}
              onKeyDown={e => { if (e.key === 'Enter') { e.preventDefault(); addSkill(); } }}/>
            <button type="button" className="btn btn-outline" onClick={addSkill}>Add</button>
          </div>
          {form.skills.length > 0 && (
            <div className="tags" style={{marginTop:'0.8rem'}}>
              {form.skills.map(s => (
                <span key={s} className="skill-chip">{s}
                  <button type="button" onClick={() => removeSkill(s)}>×</button>
                </span>
              ))}
            </div>
          )}

          <div className="apply-section-title" style={{marginTop:'1.5rem'}}>Cover Letter</div>
          <div className="form-group">
            <textarea name="coverLetter" className="form-textarea" rows={4}
              placeholder="Why are you a good fit for this role?" value={form.coverLetter} onChange={handleChange}/>
          </div>

          <div className="apply-section-title" style={{marginTop:'1.5rem'}}>Resume *</div>
          <div className="file-upload" style={{marginBottom:'1.5rem'}}>
            <label style={{cursor:'pointer', display:'block'}}>
              <input type="file" accept=".pdf,.doc,.docx" style={{display:'none'}} onChange={e => setResumeFile(e.target.files[0])}/>
              {resumeFile ? (
                <div>
                  <div style={{fontSize:'2rem',marginBottom:'0.3rem'}}>📄</div>
                  <div style={{color:'#00C9A7',fontWeight:500}}>{resumeFile.name}</div>
                  <div style={{color:'#7A93B0',fontSize:'0.75rem',marginTop:'0.2rem'}}>{(resumeFile.size/1024/1024).toFixed(2)} MB</div>
                </div>
              ) : (
                <div>
                  <div style={{fontSize:'2rem',marginBottom:'0.3rem'}}>📤</div>
                  <div><span style={{color:'#00C9A7'}}>Click to upload</span> your resume</div>
                  <div style={{color:'#7A93B0',fontSize:'0.75rem',marginTop:'0.3rem'}}>PDF, DOC, DOCX — max 5MB</div>
                </div>
              )}
            </label>
          </div>

          <button type="submit" className="btn btn-primary" style={{width:'100%',justifyContent:'center',padding:'0.9rem'}} disabled={loading}>
            {loading ? 'Submitting...' : 'Submit Application →'}
          </button>
        </form>
      </div>
    </div>
  );
}