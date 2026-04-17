import React, { useState } from 'react';
import { useNavigate, Link } from 'react-router-dom';
import axios from 'axios';
import './PostJob.css';

export default function PostJob() {
  const navigate = useNavigate();
  const [images, setImages] = useState([]);
  const [imagePreviews, setImagePreviews] = useState([]);
  const [skillInput, setSkillInput] = useState('');
  const [reqInput, setReqInput] = useState('');
  const [error, setError] = useState('');
  const [loading, setLoading] = useState(false);
  const [form, setForm] = useState({
    title: '', role: '', description: '', ctc: '',
    location: '', jobType: 'Full-time', deadline: '',
    skills: [], requirements: []
  });

  const handleChange = e => setForm({ ...form, [e.target.name]: e.target.value });

  const addSkill = () => {
    const s = skillInput.trim();
    if (s && !form.skills.includes(s)) {
      setForm({ ...form, skills: [...form.skills, s] });
      setSkillInput('');
    }
  };
  const removeSkill = s => setForm({ ...form, skills: form.skills.filter(x => x !== s) });

  const addReq = () => {
    const r = reqInput.trim();
    if (r) { setForm({ ...form, requirements: [...form.requirements, r] }); setReqInput(''); }
  };
  const removeReq = i => setForm({ ...form, requirements: form.requirements.filter((_, idx) => idx !== i) });

  const handleImages = e => {
    const files = Array.from(e.target.files).slice(0, 5);
    setImages(files);
    setImagePreviews(files.map(f => URL.createObjectURL(f)));
  };

  const handleSubmit = async e => {
    e.preventDefault();
    setError('');
    if (!form.title || !form.role || !form.description || !form.ctc || !form.location) {
      setError('Please fill all required fields.');
      return;
    }
    setLoading(true);
    try {
      const fd = new FormData();
      fd.append('title', form.title);
      fd.append('role', form.role);
      fd.append('description', form.description);
      fd.append('ctc', form.ctc);
      fd.append('location', form.location);
      fd.append('jobType', form.jobType);
      if (form.deadline) fd.append('deadline', form.deadline);
      fd.append('skills', JSON.stringify(form.skills));
      fd.append('requirements', JSON.stringify(form.requirements));
      images.forEach(img => fd.append('images', img));
      await axios.post('/api/jobs', fd);
      navigate('/recruiter/dashboard');
    } catch (err) {
      setError(err.response?.data?.message || 'Failed to post job.');
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="page-sm">
      <Link to="/recruiter/dashboard" className="back-link">← Back to Dashboard</Link>
      <div style={{marginBottom:'2rem'}}>
        <p className="section-tag">Recruiter</p>
        <h2 className="section-title">Post a New Job</h2>
        <p className="section-sub">Fill in the details to attract the right candidates</p>
      </div>

      {error && <div className="alert alert-error">{error}</div>}

      <form onSubmit={handleSubmit} className="post-job-form">
        <div className="post-section card">
          <div className="post-section-title">Basic Details</div>
          <div className="form-grid">
            <div className="form-group">
              <label className="form-label">Job Title *</label>
              <input type="text" name="title" className="form-input" placeholder="e.g. Frontend Developer" value={form.title} onChange={handleChange} required/>
            </div>
            <div className="form-group">
              <label className="form-label">Role / Designation *</label>
              <input type="text" name="role" className="form-input" placeholder="e.g. Software Engineer" value={form.role} onChange={handleChange} required/>
            </div>
          </div>
          <div className="form-grid">
            <div className="form-group">
              <label className="form-label">CTC / Salary *</label>
              <input type="text" name="ctc" className="form-input" placeholder="e.g. 6-8 LPA" value={form.ctc} onChange={handleChange} required/>
            </div>
            <div className="form-group">
              <label className="form-label">Location *</label>
              <input type="text" name="location" className="form-input" placeholder="e.g. Chennai or Remote" value={form.location} onChange={handleChange} required/>
            </div>
          </div>
          <div className="form-grid">
            <div className="form-group">
              <label className="form-label">Job Type</label>
              <select name="jobType" className="form-select" value={form.jobType} onChange={handleChange}>
                <option>Full-time</option>
                <option>Part-time</option>
                <option>Internship</option>
                <option>Contract</option>
              </select>
            </div>
            <div className="form-group">
              <label className="form-label">Application Deadline</label>
              <input type="date" name="deadline" className="form-input" value={form.deadline} onChange={handleChange} min={new Date().toISOString().split('T')[0]}/>
            </div>
          </div>
        </div>

        <div className="post-section card">
          <div className="post-section-title">Job Description *</div>
          <textarea name="description" className="form-textarea" rows={6}
            placeholder="Describe the role, responsibilities, team culture..." value={form.description} onChange={handleChange} required/>
        </div>

        <div className="post-section card">
          <div className="post-section-title">Requirements</div>
          <div className="skill-input-row">
            <input type="text" className="form-input" placeholder="e.g. 2+ years of React experience"
              value={reqInput} onChange={e => setReqInput(e.target.value)}
              onKeyDown={e => { if (e.key === 'Enter') { e.preventDefault(); addReq(); } }}/>
            <button type="button" className="btn btn-outline" onClick={addReq}>Add</button>
          </div>
          {form.requirements.length > 0 && (
            <ul className="req-list">
              {form.requirements.map((r, i) => (
                <li key={i} className="req-item">
                  <span className="req-dot"/>
                  <span style={{flex:1}}>{r}</span>
                  <button type="button" className="req-remove" onClick={() => removeReq(i)}>×</button>
                </li>
              ))}
            </ul>
          )}
        </div>

        <div className="post-section card">
          <div className="post-section-title">Required Skills</div>
          <div className="skill-input-row">
            <input type="text" className="form-input" placeholder="e.g. React, Node.js..."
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
        </div>

        <div className="post-section card">
          <div className="post-section-title">Company / Workplace Images (up to 5)</div>
          <div className="file-upload" onClick={() => document.getElementById('job-images').click()}>
            <input id="job-images" type="file" accept="image/*" multiple onChange={handleImages} style={{display:'none'}}/>
            <div style={{display:'flex',flexDirection:'column',alignItems:'center',gap:'0.4rem',color:'#7A93B0',cursor:'pointer'}}>
              <span style={{fontSize:'2rem'}}>🖼️</span>
              <div><span style={{color:'#00C9A7'}}>Click to upload</span> office or team photos</div>
              <div style={{fontSize:'0.75rem',marginTop:'0.2rem'}}>Up to 5 images</div>
            </div>
          </div>
          {imagePreviews.length > 0 && (
            <div style={{display:'flex',gap:'0.6rem',flexWrap:'wrap',marginTop:'1rem'}}>
              {imagePreviews.map((src, i) => (
                <div key={i} style={{position:'relative'}}>
                  <img src={src} alt="" style={{width:'90px',height:'70px',objectFit:'cover',borderRadius:'8px'}}/>
                  <button type="button" onClick={() => {
                    setImages(images.filter((_, idx) => idx !== i));
                    setImagePreviews(imagePreviews.filter((_, idx) => idx !== i));
                  }} style={{position:'absolute',top:'-6px',right:'-6px',width:'20px',height:'20px',borderRadius:'50%',background:'#FF6B6B',color:'white',border:'none',cursor:'pointer',fontSize:'0.75rem',display:'flex',alignItems:'center',justifyContent:'center',fontWeight:700}}>×</button>
                </div>
              ))}
            </div>
          )}
        </div>

        <button type="submit" className="btn btn-primary" style={{width:'100%',justifyContent:'center',padding:'0.9rem',fontSize:'1rem'}} disabled={loading}>
          {loading ? 'Posting Job...' : '🚀 Publish Job Posting'}
        </button>
      </form>
    </div>
  );
}