import React from 'react';
import { useNavigate } from 'react-router-dom';
import { MapPin, DollarSign, Clock, Building } from 'lucide-react';

const JobCard = ({ job }) => {
  const navigate = useNavigate();
  
  // Backend returns recruiter as populated object
  const companyName = job.recruiter?.companyName || 'Unknown Company';
  const rawLogo = job.recruiter?.companyLogo;
  const companyLogo = rawLogo 
    ? `http://localhost:5000/uploads/${rawLogo}` 
    : `https://ui-avatars.com/api/?name=${companyName.charAt(0)}&background=3b82f6&color=fff`;

  return (
    <div 
      onClick={() => navigate(`/jobs/${job._id}`)}
      className="glass hover:-translate-y-1 transition-all duration-300 rounded-2xl p-6 group cursor-pointer h-full flex flex-col"
    >
      <div className="flex justify-between items-start mb-4">
        <div className="flex gap-4">
          <img 
            src={companyLogo} 
            alt={companyName} 
            className="w-14 h-14 rounded-xl shadow-sm object-cover"
          />
          <div>
            <h3 className="text-xl font-bold text-dark group-hover:text-primary-600 transition mb-1">{job.title}</h3>
            <div className="flex items-center text-gray-500 text-sm gap-2">
              <Building size={16} />
              <span className="font-medium">{companyName}</span>
            </div>
          </div>
        </div>
        <div className="bg-primary-50 text-primary-700 px-3 py-1 rounded-full text-xs font-semibold">
          {job.jobType}
        </div>
      </div>
      
      <p className="text-gray-600 text-sm mb-6 flex-1 line-clamp-2">
        {job.description}
      </p>
      
      <div className="flex flex-wrap gap-2 mb-6">
        {job.skills && job.skills.map((tag, idx) => (
          <span key={idx} className="bg-gray-100 text-gray-600 text-xs px-2.5 py-1 rounded-lg">
            {tag}
          </span>
        ))}
      </div>
      
      <div className="mt-auto pt-4 border-t border-gray-100 flex justify-between items-center text-sm text-gray-500 font-medium">
        <div className="flex items-center gap-1.5">
          <MapPin size={16} className="text-gray-400" />
          {job.location}
        </div>
        <div className="flex items-center gap-1.5 text-dark font-semibold">
          <DollarSign size={16} className="text-primary-500" />
          {job.ctc}
        </div>
      </div>
    </div>
  );
};

export default JobCard;
