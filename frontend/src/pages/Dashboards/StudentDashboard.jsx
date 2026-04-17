import React, { useState, useEffect } from 'react';
import { Navigate, useNavigate } from 'react-router-dom';
import api from '../../api';
import { useAuth } from '../../context/AuthContext';
import { User, FileText, CheckCircle, Clock, Loader2, XCircle, Eye } from 'lucide-react';

const STATUS_STYLES = {
  pending:     { bg: 'bg-amber-50',  text: 'text-amber-700',  icon: <Clock size={14}/>,       label: 'Pending' },
  reviewed:    { bg: 'bg-blue-50',   text: 'text-blue-700',   icon: <Eye size={14}/>,         label: 'Reviewed' },
  shortlisted: { bg: 'bg-green-50',  text: 'text-green-700',  icon: <CheckCircle size={14}/>, label: 'Shortlisted' },
  rejected:    { bg: 'bg-red-50',    text: 'text-red-700',    icon: <XCircle size={14}/>,     label: 'Rejected' },
};

const StudentDashboard = () => {
  const { currentUser: user } = useAuth();
  const navigate = useNavigate();
  
  const [applications, setApplications] = useState([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    if (user?.role === 'student') {
      fetchMyApplications();
    }
  }, [user]);

  const fetchMyApplications = async () => {
    try {
      const response = await api.get('/applications/my');
      setApplications(response.data);
    } catch (err) {
      console.error("Error fetching applications", err);
    } finally {
      setLoading(false);
    }
  };

  if (!user || user.role !== 'student') {
    return <Navigate to="/login" replace />;
  }

  return (
    <div className="max-w-7xl mx-auto w-full pb-16">
      <div className="flex flex-col md:flex-row gap-8">
        
        {/* Profile Sidebar */}
        <div className="w-full md:w-1/3 lg:w-1/4">
          <div className="glass p-6 rounded-3xl shadow-lg flex flex-col items-center text-center">
            <div className="w-24 h-24 rounded-full bg-primary-100 flex items-center justify-center text-primary-600 mb-4 border-4 border-white shadow-sm overflow-hidden">
              {user.companyLogo ? (
                <img src={`http://localhost:5000/uploads/${user.companyLogo}`} alt="Profile" className="w-full h-full object-cover" />
              ) : (
                <User size={40} />
              )}
            </div>
            <h2 className="text-2xl font-bold text-dark">{user.name}</h2>
            <p className="text-gray-500 mb-6">{user.email}</p>
            
            <button className="w-full btn-secondary text-sm flex items-center justify-center gap-2 mb-3 cursor-not-allowed">
              <FileText size={16} /> Update Resume
            </button>
            <div className="w-full bg-primary-50 rounded-xl p-4 mt-4 text-left border border-primary-100/50">
               <h4 className="font-semibold text-primary-800 text-sm flex items-center gap-2 mb-1">
                 <CheckCircle size={16}/> Profile Strength
               </h4>
               <div className="w-full bg-primary-200 rounded-full h-2 mt-2">
                 <div className="bg-primary-600 h-2 rounded-full w-3/4"></div>
               </div>
               <p className="text-xs text-primary-600 mt-2">75% Complete</p>
            </div>
          </div>
        </div>

        {/* Main Content Area */}
        <div className="flex-1">
          <div className="mb-8">
            <h1 className="text-3xl font-bold text-dark mb-2">My Applications</h1>
            <p className="text-gray-500 font-medium">Track your recent job applications here.</p>
          </div>

          {loading ? (
             <div className="flex justify-center items-center py-20">
               <Loader2 className="w-10 h-10 text-primary-600 animate-spin" />
             </div>
          ) : (
            <div className="flex flex-col gap-4">
              {applications.length > 0 ? applications.map((app) => (
                <div 
                   key={app._id} 
                   onClick={() => navigate(`/jobs/${app.job._id}`)}
                   className="glass p-6 rounded-2xl flex flex-col md:flex-row justify-between md:items-center gap-4 hover:-translate-y-0.5 transition duration-300 cursor-pointer"
                >
                  <div className="flex items-center gap-4">
                    <div className="w-12 h-12 rounded-xl bg-primary-100 text-primary-600 flex items-center justify-center font-bold text-xl">
                      {app.job.title.charAt(0)}
                    </div>
                    <div>
                      <h3 className="text-lg font-bold text-dark leading-tight mb-1">{app.job.title}</h3>
                      <p className="text-sm text-gray-500 font-medium">{app.job.location} • {app.job.jobType}</p>
                    </div>
                  </div>
                  <div className="flex items-center gap-6">
                     <div className="text-sm">
                        <span className="text-gray-500 block mb-0.5">Applied on</span>
                        <span className="font-semibold text-dark">{new Date(app.createdAt).toLocaleDateString()}</span>
                     </div>
                     {(() => {
                       const s = STATUS_STYLES[app.status] || STATUS_STYLES['pending'];
                       return (
                         <div className={`px-4 py-1.5 rounded-full text-sm font-semibold flex items-center gap-1.5 ${s.bg} ${s.text}`}>
                           {s.icon} {s.label}
                         </div>
                       );
                     })()}
                  </div>
                </div>
              )) : (
                <div className="text-center py-16 bg-white rounded-3xl border border-gray-100">
                  <h3 className="text-xl font-bold text-gray-700 mb-2">No applications yet</h3>
                  <p className="text-gray-500">Go explore jobs and start applying!</p>
                  <button onClick={() => navigate('/')} className="mt-4 btn-primary text-sm px-6 py-2">Find Jobs</button>
                </div>
              )}
            </div>
          )}

        </div>
      </div>
    </div>
  );
};

export default StudentDashboard;
