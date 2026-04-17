import React, { useState, useEffect } from 'react';
import { useParams, useNavigate } from 'react-router-dom';
import api from '../api';
import { useAuth } from '../context/AuthContext';
import { Building, MapPin, DollarSign, Clock, ArrowLeft, CheckCircle, Loader2, X, Phone, BookOpen, Briefcase, FileText } from 'lucide-react';

const JobDetail = () => {
  const { id } = useParams();
  const navigate = useNavigate();
  const { currentUser } = useAuth();
  const [job, setJob] = useState(null);
  const [loading, setLoading] = useState(true);
  const [applying, setApplying] = useState(false);
  const [hasApplied, setHasApplied] = useState(false);
  const [error, setError] = useState('');
  const [showApplyModal, setShowApplyModal] = useState(false);
  const [applyForm, setApplyForm] = useState({
    phone: '', education: '', experience: '', skills: '', coverLetter: ''
  });
  const [resumeFile, setResumeFile] = useState(null);
  
  useEffect(() => {
    const fetchJob = async () => {
      try {
        const res = await api.get(`/jobs/${id}`);
        setJob(res.data);
      } catch (err) {
        setError('Job not found or an error occurred.');
      } finally {
        setLoading(false);
      }
    };
    fetchJob();
  }, [id]);

  const handleApplyClick = () => {
    if (!currentUser) { navigate('/login'); return; }
    if (currentUser.role !== 'student') { alert('Only students can apply for jobs.'); return; }
    setShowApplyModal(true);
  };

  const handleApplySubmit = async (e) => {
    e.preventDefault();
    setApplying(true);
    try {
      const data = new FormData();
      data.append('jobId', job._id);
      data.append('name', currentUser.name);
      data.append('email', currentUser.email);
      data.append('phone', applyForm.phone);
      data.append('education', applyForm.education);
      data.append('experience', applyForm.experience);
      data.append('coverLetter', applyForm.coverLetter);
      // Parse comma-separated skills into JSON array
      const skillsArr = applyForm.skills.split(',').map(s => s.trim()).filter(Boolean);
      data.append('skills', JSON.stringify(skillsArr));
      if (resumeFile) data.append('resume', resumeFile);

      await api.post('/applications', data, {
        headers: { 'Content-Type': 'multipart/form-data' }
      });
      setHasApplied(true);
      setShowApplyModal(false);
    } catch (err) {
      console.error('Apply error:', err);
      alert(err.response?.data?.message || 'Failed to apply.');
    } finally {
      setApplying(false);
    }
  };

  if (loading) {
    return (
      <div className="flex justify-center items-center py-40">
        <Loader2 className="w-12 h-12 text-primary-600 animate-spin" />
      </div>
    );
  }

  if (error || !job) {
    return (
      <div className="flex flex-col items-center justify-center py-20 text-center">
        <h2 className="text-3xl font-bold text-dark mb-4">Job Not Found</h2>
        <p className="text-gray-500 mb-6">{error || 'The job you are looking for does not exist or has been removed.'}</p>
        <button onClick={() => navigate('/')} className="btn-secondary">
          Go Back Home
        </button>
      </div>
    );
  }

  const companyName = job.recruiter?.companyName || 'Unknown Company';
  const rawLogo = job.recruiter?.companyLogo;
  const companyLogo = rawLogo 
    ? `http://localhost:5000/uploads/${rawLogo}` 
    : `https://ui-avatars.com/api/?name=${companyName.charAt(0)}&background=3b82f6&color=fff`;

  return (
    <div className="max-w-4xl mx-auto w-full pb-16">
      <button 
        onClick={() => navigate(-1)} 
        className="flex items-center gap-2 text-gray-500 hover:text-dark font-medium mb-8 transition"
      >
        <ArrowLeft size={20} /> Back to Search
      </button>

      <div className="glass p-8 md:p-10 rounded-3xl shadow-xl relative overflow-hidden">
        <div className="absolute top-0 right-0 w-64 h-64 bg-primary-100 rounded-full blur-3xl opacity-50 -translate-y-1/2 translate-x-1/2 -z-10" />

        <div className="flex flex-col md:flex-row gap-6 justify-between items-start mb-10">
          <div className="flex items-center gap-5">
            <img 
              src={companyLogo} 
              alt={companyName} 
              className="w-20 h-20 rounded-2xl shadow-md object-cover bg-white"
            />
            <div>
              <h1 className="text-3xl md:text-4xl font-bold text-dark mb-2 tracking-tight">{job.title}</h1>
              <div className="flex flex-wrap items-center text-gray-600 font-medium gap-4">
                <span className="flex items-center gap-1.5"><Building size={18} className="text-primary-500" /> {companyName}</span>
                <span className="flex items-center gap-1.5"><MapPin size={18} className="text-primary-500" /> {job.location}</span>
              </div>
            </div>
          </div>
          
          <div className="w-full md:w-auto">
             {hasApplied ? (
                <div className="bg-green-50 text-green-700 px-6 py-4 rounded-xl font-bold flex items-center justify-center gap-2 border border-green-200">
                  <CheckCircle size={20} /> Successfully Applied
                </div>
             ) : (
                <button 
                  onClick={handleApplyClick} 
                  className="btn-primary w-full md:w-auto px-10 py-4 text-lg shadow-primary-500/30 shadow-lg"
                >
                  Apply Now
                </button>
             )}
          </div>
        </div>

        <div className="grid grid-cols-2 md:grid-cols-3 gap-6 mb-10">
          <div className="bg-white/50 border border-gray-100 rounded-2xl p-4">
            <p className="text-gray-500 text-sm font-medium mb-1">Job Type</p>
            <p className="text-dark font-bold flex items-center gap-2"><Clock size={16} className="text-primary-500"/> {job.jobType}</p>
          </div>
          <div className="bg-white/50 border border-gray-100 rounded-2xl p-4">
            <p className="text-gray-500 text-sm font-medium mb-1">Salary Range (CTC)</p>
            <p className="text-dark font-bold flex items-center gap-2"><DollarSign size={16} className="text-primary-500"/> {job.ctc}</p>
          </div>
          <div className="bg-white/50 border border-gray-100 rounded-2xl p-4">
            <p className="text-gray-500 text-sm font-medium mb-1">Date Posted</p>
            <p className="text-dark font-bold">{new Date(job.createdAt).toLocaleDateString()}</p>
          </div>
        </div>

        {job.skills && job.skills.length > 0 && (
          <div className="mb-10">
            <h3 className="text-2xl font-bold text-dark mb-4">Required Skills</h3>
            <div className="flex flex-wrap gap-2">
              {job.skills.map(tag => (
                <span key={tag} className="bg-primary-50 text-primary-700 font-semibold px-4 py-2 rounded-xl text-sm border border-primary-100/50">
                  {tag}
                </span>
              ))}
            </div>
          </div>
        )}

        <div>
           <h3 className="text-2xl font-bold text-dark mb-4">Role</h3>
           <p className="text-lg text-gray-700 mb-6 font-medium">{job.role}</p>

          <h3 className="text-2xl font-bold text-dark mb-4">Job Description</h3>
          <div className="prose prose-gray max-w-none text-gray-600 leading-relaxed">
            <p className="whitespace-pre-line">{job.description}</p>
          </div>
          
          {job.requirements && job.requirements.length > 0 && (
             <div className="mt-8">
                <h4 className="text-lg font-bold text-dark mb-2">Requirements:</h4>
                <ul className="list-disc pl-5 space-y-2 text-gray-600">
                  {job.requirements.map((req, i) => <li key={i}>{req}</li>)}
                </ul>
             </div>
          )}
        </div>
      </div>

      {/* Apply Modal */}
      {showApplyModal && (
        <div className="fixed inset-0 z-50 flex items-center justify-center bg-dark/40 backdrop-blur-sm p-4" onClick={() => setShowApplyModal(false)}>
          <div className="bg-white p-8 rounded-3xl max-w-lg w-full shadow-2xl max-h-[90vh] overflow-y-auto" onClick={e => e.stopPropagation()}>
            <div className="flex justify-between items-start mb-6">
              <div>
                <h3 className="text-2xl font-bold text-dark">Apply for this Role</h3>
                <p className="text-gray-500 text-sm mt-1">{job.title} at {job.recruiter?.companyName || 'the company'}</p>
              </div>
              <button onClick={() => setShowApplyModal(false)} className="text-gray-400 hover:text-dark transition p-1"><X size={22} /></button>
            </div>
            <form onSubmit={handleApplySubmit} className="space-y-4">
              <div className="relative">
                <Phone className="absolute left-4 top-1/2 -translate-y-1/2 text-gray-400" size={18} />
                <input
                  type="text"
                  placeholder="Phone number *"
                  className="input-field pl-11"
                  required
                  value={applyForm.phone}
                  onChange={e => setApplyForm({...applyForm, phone: e.target.value})}
                />
              </div>
              <div className="relative">
                <BookOpen className="absolute left-4 top-3.5 text-gray-400" size={18} />
                <textarea
                  placeholder="Education (e.g. B.Tech CSE, MIT 2025)"
                  rows={2}
                  className="input-field pl-11 py-3"
                  value={applyForm.education}
                  onChange={e => setApplyForm({...applyForm, education: e.target.value})}
                />
              </div>
              <div className="relative">
                <Briefcase className="absolute left-4 top-3.5 text-gray-400" size={18} />
                <textarea
                  placeholder="Work experience (e.g. 1yr intern at XYZ)"
                  rows={2}
                  className="input-field pl-11 py-3"
                  value={applyForm.experience}
                  onChange={e => setApplyForm({...applyForm, experience: e.target.value})}
                />
              </div>
              <input
                type="text"
                placeholder="Skills (comma-separated, e.g. React, Node.js)"
                className="input-field"
                value={applyForm.skills}
                onChange={e => setApplyForm({...applyForm, skills: e.target.value})}
              />
              <div className="relative">
                <FileText className="absolute left-4 top-3.5 text-gray-400" size={18} />
                <textarea
                  placeholder="Cover letter (optional)"
                  rows={3}
                  className="input-field pl-11 py-3"
                  value={applyForm.coverLetter}
                  onChange={e => setApplyForm({...applyForm, coverLetter: e.target.value})}
                />
              </div>
              <div>
                <label className="block text-sm font-semibold text-gray-700 mb-1.5">Resume (PDF/DOC, optional)</label>
                <input
                  type="file"
                  accept=".pdf,.doc,.docx"
                  onChange={e => setResumeFile(e.target.files?.[0] || null)}
                  className="w-full text-sm text-gray-500 file:mr-4 file:py-2 file:px-4 file:rounded-xl file:border-0 file:text-sm file:font-semibold file:bg-primary-50 file:text-primary-700 hover:file:bg-primary-100 transition"
                />
              </div>
              <div className="flex gap-3 pt-2">
                <button type="button" onClick={() => setShowApplyModal(false)} className="btn-secondary flex-1 py-3">Cancel</button>
                <button type="submit" disabled={applying} className="btn-primary flex-1 py-3 disabled:bg-primary-400">
                  {applying ? 'Submitting...' : 'Submit Application'}
                </button>
              </div>
            </form>
          </div>
        </div>
      )}
    </div>
  );
};

export default JobDetail;
