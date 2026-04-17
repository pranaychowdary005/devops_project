import React, { useState, useEffect } from 'react';
import { Navigate, useNavigate } from 'react-router-dom';
import api from '../../api';
import { useAuth } from '../../context/AuthContext';
import { Briefcase, Users, PlusCircle, TrendingUp, BarChart2, Loader2, Eye } from 'lucide-react';

const RecruiterDashboard = () => {
  const { currentUser: user } = useAuth();
  const navigate = useNavigate();

  const [showPostModal, setShowPostModal] = useState(false);
  const [myJobPostings, setMyJobPostings] = useState([]);
  const [loading, setLoading] = useState(true);
  const [formData, setFormData] = useState({
    title: '',
    role: '',
    location: '',
    ctc: '',
    description: '',
    jobType: 'Full-time'
  });
  const [postingLoading, setPostingLoading] = useState(false);

  useEffect(() => {
    if (user?.role === 'recruiter') {
      fetchMyJobs();
    }
  }, [user]);

  const fetchMyJobs = async () => {
    try {
      const response = await api.get('/jobs/my');
      setMyJobPostings(response.data);
    } catch (err) {
      console.error('Error fetching jobs', err);
    } finally {
      setLoading(false);
    }
  };

  const handlePostJob = async (e) => {
    e.preventDefault();
    setPostingLoading(true);
    try {
      const data = new FormData();
      Object.keys(formData).forEach(key => data.append(key, formData[key]));

      await api.post('/jobs', data, {
        headers: { 'Content-Type': 'multipart/form-data' }
      });
      setShowPostModal(false);
      setFormData({ title: '', role: '', location: '', ctc: '', description: '', jobType: 'Full-time' });
      fetchMyJobs();
    } catch (err) {
      console.error('Error posting job', err);
      alert(err.response?.data?.message || 'Error posting job');
    } finally {
      setPostingLoading(false);
    }
  };

  if (!user || user.role !== 'recruiter') {
    return <Navigate to="/login" replace />;
  }

  return (
    <div className="max-w-7xl mx-auto w-full pb-16">

      <div className="flex flex-col md:flex-row justify-between items-start md:items-end mb-8 gap-4">
        <div>
          <h1 className="text-3xl font-bold text-dark mb-2">Recruiter Dashboard</h1>
          <p className="text-gray-500 font-medium">
            Welcome back, {user.name} from{' '}
            <span className="text-primary-600 font-bold">{user.companyName || 'your company'}</span>.
          </p>
        </div>
        <button
          onClick={() => setShowPostModal(true)}
          className="btn-primary flex items-center justify-center gap-2"
        >
          <PlusCircle size={20} /> Post New Job
        </button>
      </div>

      {loading ? (
        <div className="flex justify-center items-center py-20">
          <Loader2 className="w-10 h-10 text-primary-600 animate-spin" />
        </div>
      ) : (
        <>
          {/* Stats Overview */}
          <div className="grid grid-cols-1 md:grid-cols-3 gap-6 mb-10">
            <div className="bg-white border border-gray-100 p-6 rounded-3xl shadow-sm flex items-center gap-5 relative overflow-hidden">
              <div className="w-14 h-14 bg-primary-50 rounded-2xl flex items-center justify-center text-primary-600">
                <Briefcase size={24} />
              </div>
              <div>
                <p className="text-gray-500 font-medium mb-1">Active Postings</p>
                <h3 className="text-3xl font-bold text-dark">{myJobPostings.length}</h3>
              </div>
              <div className="absolute -right-4 -bottom-4 opacity-5 text-primary-600">
                <Briefcase size={100} />
              </div>
            </div>

            <div className="bg-white border border-gray-100 p-6 rounded-3xl shadow-sm flex items-center gap-5 relative overflow-hidden">
              <div className="w-14 h-14 bg-green-50 rounded-2xl flex items-center justify-center text-green-600">
                <Users size={24} />
              </div>
              <div>
                <p className="text-gray-500 font-medium mb-1">Total Applicants</p>
                <h3 className="text-3xl font-bold text-dark">
                  {myJobPostings.reduce((sum, job) => sum + (job.applicationsCount || 0), 0)}
                </h3>
              </div>
              <div className="absolute -right-4 -bottom-4 opacity-5 text-green-600">
                <Users size={100} />
              </div>
            </div>

            <div className="bg-white border border-gray-100 p-6 rounded-3xl shadow-sm flex items-center gap-5 relative overflow-hidden">
              <div className="w-14 h-14 bg-amber-50 rounded-2xl flex items-center justify-center text-amber-600">
                <BarChart2 size={24} />
              </div>
              <div>
                <p className="text-gray-500 font-medium mb-1">Views This Week</p>
                <h3 className="text-3xl font-bold text-dark flex items-center gap-2">
                  1,204 <span className="text-green-500 text-sm flex items-center"><TrendingUp size={14} /> 12%</span>
                </h3>
              </div>
              <div className="absolute -right-4 -bottom-4 opacity-5 text-amber-600">
                <BarChart2 size={100} />
              </div>
            </div>
          </div>

          {/* Postings Table */}
          <h2 className="text-2xl font-bold text-dark mb-6">Manage Postings</h2>
          <div className="glass rounded-3xl overflow-hidden shadow-sm">
            <div className="overflow-x-auto">
              <table className="w-full text-left">
                <thead className="bg-gray-50 text-gray-600 text-sm font-semibold border-b border-gray-100">
                  <tr>
                    <th className="px-6 py-4">Job Title</th>
                    <th className="px-6 py-4">Type</th>
                    <th className="px-6 py-4">Applicants</th>
                    <th className="px-6 py-4">Status</th>
                    <th className="px-6 py-4">Actions</th>
                  </tr>
                </thead>
                <tbody className="divide-y divide-gray-100 text-sm">
                  {myJobPostings.map((job) => (
                    <tr key={job._id} className="hover:bg-gray-50/50 transition">
                      <td className="px-6 py-4 font-bold text-dark">{job.title}</td>
                      <td className="px-6 py-4 text-gray-500">{job.jobType}</td>
                      <td className="px-6 py-4 font-medium text-primary-600">
                        <span className="flex items-center gap-1.5">
                          <Users size={15} /> {job.applicationsCount || 0}
                        </span>
                      </td>
                      <td className="px-6 py-4">
                        <span className="bg-green-100 text-green-700 px-3 py-1 rounded-full text-xs font-semibold">
                          Active
                        </span>
                      </td>
                      <td className="px-6 py-4">
                        <button
                          onClick={() => navigate(`/recruiter/jobs/${job._id}/applicants`)}
                          className="flex items-center gap-1.5 text-sm font-semibold text-primary-600 hover:text-primary-800 hover:bg-primary-50 px-3 py-1.5 rounded-lg transition"
                        >
                          <Eye size={15} /> View
                        </button>
                      </td>
                    </tr>
                  ))}
                  {myJobPostings.length === 0 && (
                    <tr>
                      <td colSpan="5" className="px-6 py-8 text-center text-gray-500">
                        You haven't posted any jobs yet.
                      </td>
                    </tr>
                  )}
                </tbody>
              </table>
            </div>
          </div>
        </>
      )}

      {/* Post Job Modal */}
      {showPostModal && (
        <div className="fixed inset-0 z-50 flex items-center justify-center bg-dark/40 backdrop-blur-sm p-4">
          <div className="bg-white p-8 rounded-3xl max-w-lg w-full shadow-2xl max-h-[90vh] overflow-y-auto">
            <h3 className="text-2xl font-bold text-dark mb-4">Post a New Job</h3>
            <p className="text-gray-500 mb-6">Fill in the job details below.</p>
            <form className="space-y-4" onSubmit={handlePostJob}>
              <input
                type="text"
                placeholder="Job Title"
                className="input-field"
                required
                value={formData.title}
                onChange={e => setFormData({ ...formData, title: e.target.value })}
              />
              <input
                type="text"
                placeholder="Role (e.g. Frontend Engineer)"
                className="input-field"
                required
                value={formData.role}
                onChange={e => setFormData({ ...formData, role: e.target.value })}
              />
              <div className="grid grid-cols-2 gap-4">
                <input
                  type="text"
                  placeholder="Location"
                  className="input-field"
                  required
                  value={formData.location}
                  onChange={e => setFormData({ ...formData, location: e.target.value })}
                />
                <input
                  type="text"
                  placeholder="Salary/CTC e.g. $100k"
                  className="input-field"
                  required
                  value={formData.ctc}
                  onChange={e => setFormData({ ...formData, ctc: e.target.value })}
                />
              </div>
              <textarea
                placeholder="Job Description"
                rows="4"
                className="input-field py-3"
                required
                value={formData.description}
                onChange={e => setFormData({ ...formData, description: e.target.value })}
              />
              <div className="flex gap-4 mt-6">
                <button
                  type="button"
                  disabled={postingLoading}
                  onClick={() => setShowPostModal(false)}
                  className="btn-secondary flex-1 py-3 disabled:opacity-50"
                >
                  Cancel
                </button>
                <button
                  type="submit"
                  disabled={postingLoading}
                  className="btn-primary flex-1 py-3 disabled:bg-primary-400"
                >
                  {postingLoading ? 'Publishing...' : 'Publish Job'}
                </button>
              </div>
            </form>
          </div>
        </div>
      )}

    </div>
  );
};

export default RecruiterDashboard;
