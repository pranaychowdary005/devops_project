import React, { useState, useEffect } from 'react';
import { useParams, useNavigate } from 'react-router-dom';
import api from '../../api';
import { useAuth } from '../../context/AuthContext';
import { ArrowLeft, User, Mail, Phone, FileText, Loader2, CheckCircle, Clock, XCircle, Star } from 'lucide-react';

const STATUS_OPTIONS = ['pending', 'reviewed', 'shortlisted', 'rejected'];

const STATUS_STYLES = {
  pending:     { bg: 'bg-amber-50',  text: 'text-amber-700',  border: 'border-amber-200',  icon: <Clock size={14} /> },
  reviewed:    { bg: 'bg-blue-50',   text: 'text-blue-700',   border: 'border-blue-200',   icon: <FileText size={14} /> },
  shortlisted: { bg: 'bg-green-50',  text: 'text-green-700',  border: 'border-green-200',  icon: <CheckCircle size={14} /> },
  rejected:    { bg: 'bg-red-50',    text: 'text-red-700',    border: 'border-red-200',    icon: <XCircle size={14} /> },
};

const ApplicantsPage = () => {
  const { jobId } = useParams();
  const navigate = useNavigate();
  const { currentUser } = useAuth();

  const [applicants, setApplicants] = useState([]);
  const [jobTitle, setJobTitle] = useState('');
  const [loading, setLoading] = useState(true);
  const [updatingId, setUpdatingId] = useState(null);
  const [selectedApplicant, setSelectedApplicant] = useState(null);

  useEffect(() => {
    if (!currentUser || currentUser.role !== 'recruiter') {
      navigate('/login');
      return;
    }
    fetchApplicants();
  }, [jobId]);

  const fetchApplicants = async () => {
    try {
      const [appsRes, jobRes] = await Promise.all([
        api.get(`/applications/job/${jobId}`),
        api.get(`/jobs/${jobId}`)
      ]);
      setApplicants(appsRes.data);
      setJobTitle(jobRes.data.title);
    } catch (err) {
      console.error('Error fetching applicants:', err);
    } finally {
      setLoading(false);
    }
  };

  const handleStatusChange = async (appId, newStatus) => {
    setUpdatingId(appId);
    try {
      const res = await api.put(`/applications/${appId}/status`, { status: newStatus });
      setApplicants(prev => prev.map(a => a._id === appId ? { ...a, status: res.data.status } : a));
      if (selectedApplicant?._id === appId) {
        setSelectedApplicant(prev => ({ ...prev, status: res.data.status }));
      }
    } catch (err) {
      console.error('Error updating status:', err);
      alert('Failed to update status.');
    } finally {
      setUpdatingId(null);
    }
  };

  if (loading) {
    return (
      <div className="flex justify-center items-center py-40">
        <Loader2 className="w-12 h-12 text-primary-600 animate-spin" />
      </div>
    );
  }

  return (
    <div className="max-w-6xl mx-auto w-full pb-16">
      <button
        onClick={() => navigate('/recruiter/dashboard')}
        className="flex items-center gap-2 text-gray-500 hover:text-dark font-medium mb-8 transition"
      >
        <ArrowLeft size={20} /> Back to Dashboard
      </button>

      <div className="mb-8">
        <h1 className="text-3xl font-bold text-dark mb-1">Applicants</h1>
        <p className="text-gray-500 font-medium">
          Reviewing <span className="text-primary-600 font-bold">{applicants.length}</span> application{applicants.length !== 1 ? 's' : ''} for <span className="text-dark font-semibold">{jobTitle}</span>
        </p>
      </div>

      <div className="flex flex-col lg:flex-row gap-6">
        {/* Applicant List */}
        <div className="flex-1 flex flex-col gap-4">
          {applicants.length === 0 ? (
            <div className="text-center py-20 glass rounded-3xl">
              <div className="text-6xl mb-4">📭</div>
              <h3 className="text-xl font-bold text-dark mb-2">No applicants yet</h3>
              <p className="text-gray-500">Applications will appear here once students start applying.</p>
            </div>
          ) : (
            applicants.map((app) => {
              const style = STATUS_STYLES[app.status] || STATUS_STYLES['pending'];
              const isSelected = selectedApplicant?._id === app._id;
              return (
                <div
                  key={app._id}
                  onClick={() => setSelectedApplicant(app)}
                  className={`glass p-5 rounded-2xl cursor-pointer transition-all duration-200 hover:-translate-y-0.5 ${
                    isSelected ? 'ring-2 ring-primary-400 shadow-lg' : 'hover:shadow-md'
                  }`}
                >
                  <div className="flex items-center justify-between gap-4">
                    <div className="flex items-center gap-4">
                      <div className="w-12 h-12 rounded-full bg-primary-100 text-primary-600 flex items-center justify-center font-bold text-lg flex-shrink-0">
                        {app.name.charAt(0).toUpperCase()}
                      </div>
                      <div>
                        <h3 className="font-bold text-dark text-base leading-tight">{app.name}</h3>
                        <p className="text-sm text-gray-500">{app.email}</p>
                        <p className="text-xs text-gray-400 mt-0.5">Applied {new Date(app.createdAt).toLocaleDateString()}</p>
                      </div>
                    </div>
                    <div className={`flex items-center gap-1.5 px-3 py-1.5 rounded-full text-xs font-semibold border ${style.bg} ${style.text} ${style.border} flex-shrink-0`}>
                      {style.icon}
                      {app.status.charAt(0).toUpperCase() + app.status.slice(1)}
                    </div>
                  </div>
                </div>
              );
            })
          )}
        </div>

        {/* Detail Panel */}
        {selectedApplicant && (() => {
          const app = selectedApplicant;
          const style = STATUS_STYLES[app.status] || STATUS_STYLES['pending'];
          return (
            <div className="w-full lg:w-96 glass rounded-3xl p-6 self-start sticky top-24 shadow-xl">
              <div className="flex items-center gap-4 mb-6 pb-6 border-b border-gray-100">
                <div className="w-16 h-16 rounded-2xl bg-primary-100 text-primary-600 flex items-center justify-center font-bold text-2xl">
                  {app.name.charAt(0).toUpperCase()}
                </div>
                <div>
                  <h2 className="text-xl font-bold text-dark">{app.name}</h2>
                  <p className="text-sm text-gray-500">{app.email}</p>
                </div>
              </div>

              <div className="space-y-4 mb-6">
                <div className="flex items-center gap-3 text-sm">
                  <Phone size={16} className="text-gray-400 flex-shrink-0" />
                  <span className="text-gray-700">{app.phone}</span>
                </div>
                {app.education && (
                  <div className="flex items-start gap-3 text-sm">
                    <Star size={16} className="text-gray-400 flex-shrink-0 mt-0.5" />
                    <div>
                      <p className="text-xs text-gray-400 mb-0.5">Education</p>
                      <p className="text-gray-700">{app.education}</p>
                    </div>
                  </div>
                )}
                {app.experience && (
                  <div className="flex items-start gap-3 text-sm">
                    <FileText size={16} className="text-gray-400 flex-shrink-0 mt-0.5" />
                    <div>
                      <p className="text-xs text-gray-400 mb-0.5">Experience</p>
                      <p className="text-gray-700">{app.experience}</p>
                    </div>
                  </div>
                )}
                {app.skills && app.skills.length > 0 && (
                  <div>
                    <p className="text-xs text-gray-400 mb-2">Skills</p>
                    <div className="flex flex-wrap gap-1.5">
                      {app.skills.map(s => (
                        <span key={s} className="bg-primary-50 text-primary-700 px-2.5 py-1 rounded-lg text-xs font-medium">{s}</span>
                      ))}
                    </div>
                  </div>
                )}
                {app.coverLetter && (
                  <div>
                    <p className="text-xs text-gray-400 mb-1.5">Cover Letter</p>
                    <p className="text-sm text-gray-600 bg-gray-50 p-3 rounded-xl leading-relaxed">{app.coverLetter}</p>
                  </div>
                )}
                {app.resume && (
                  <a
                    href={`http://localhost:5000/uploads/${app.resume}`}
                    target="_blank"
                    rel="noreferrer"
                    className="flex items-center gap-2 text-sm text-primary-600 font-semibold hover:underline"
                  >
                    <FileText size={16} /> View Resume ↗
                  </a>
                )}
              </div>

              <div>
                <p className="text-xs font-semibold text-gray-500 uppercase tracking-wide mb-3">Update Status</p>
                <div className="grid grid-cols-2 gap-2">
                  {STATUS_OPTIONS.map(status => {
                    const s = STATUS_STYLES[status];
                    const isActive = app.status === status;
                    return (
                      <button
                        key={status}
                        disabled={updatingId === app._id}
                        onClick={() => handleStatusChange(app._id, status)}
                        className={`flex items-center justify-center gap-1.5 py-2 px-3 rounded-xl text-xs font-semibold border transition-all ${
                          isActive
                            ? `${s.bg} ${s.text} ${s.border} ring-1 ring-offset-1 ring-current`
                            : 'bg-white text-gray-500 border-gray-200 hover:border-gray-300 hover:bg-gray-50'
                        } disabled:opacity-60 disabled:cursor-not-allowed`}
                      >
                        {s.icon}
                        {status.charAt(0).toUpperCase() + status.slice(1)}
                      </button>
                    );
                  })}
                </div>
              </div>
            </div>
          );
        })()}
      </div>
    </div>
  );
};

export default ApplicantsPage;
