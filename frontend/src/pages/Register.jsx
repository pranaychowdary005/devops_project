import React, { useState } from 'react';
import { Link, useNavigate } from 'react-router-dom';
import api from '../api';
import { useAuth } from '../context/AuthContext';
import { Mail, Lock, User, Briefcase, UserPlus, Phone, Globe, FileText } from 'lucide-react';

const Register = () => {
  const [role, setRole] = useState('student');
  const [formData, setFormData] = useState({
    name: '',
    email: '',
    password: '',
    phone: '',
    companyName: '',
    companyWebsite: '',
    companyDescription: ''
  });
  const [logoBase64, setLogoBase64] = useState(null); // Just for preview conceptually
  const [logoFile, setLogoFile] = useState(null);
  const [error, setError] = useState('');
  const [loading, setLoading] = useState(false);
  const navigate = useNavigate();
  const { login } = useAuth();

  const handleChange = (e) => setFormData({ ...formData, [e.target.name]: e.target.value });
  
  const handleFileChange = (e) => {
    if (e.target.files && e.target.files[0]) {
       setLogoFile(e.target.files[0]);
    }
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    setError('');
    setLoading(true);
    
    try {
      const data = new FormData();
      data.append('name', formData.name);
      data.append('email', formData.email);
      data.append('password', formData.password);
      data.append('role', role);
      
      if (role === 'student') {
         data.append('phone', formData.phone);
      } else {
         data.append('companyName', formData.companyName);
         data.append('companyWebsite', formData.companyWebsite);
         data.append('companyDescription', formData.companyDescription);
         if (logoFile) {
            data.append('companyLogo', logoFile);
         } else {
            // Mock an empty file if completely required, but backend checks if (req.file) so we assume it allows missing
         }
      }

      const response = await api.post('/auth/register', data, {
        headers: { 'Content-Type': 'multipart/form-data' }
      });
      
      login(response.data);  // updates context + localStorage
      navigate('/');
    } catch (err) {
      setError(err.response?.data?.message || 'Failed to register. Please try again.');
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="flex-1 flex items-center justify-center -mt-8 py-10">
      <div className="glass p-10 rounded-3xl w-full max-w-lg shadow-2xl relative overflow-hidden">
        <div className="absolute top-0 inset-x-0 h-2 bg-gradient-to-r from-primary-400 to-primary-600" />
        
        <div className="text-center mb-8">
          <h2 className="text-3xl font-bold text-dark tracking-tight mb-2">Create an Account</h2>
          <p className="text-gray-500">Join JobPortal to find your next opportunity</p>
        </div>

        {error && (
          <div className="bg-red-50 text-red-600 p-3 rounded-lg text-sm mb-6 font-medium text-center border border-red-200">
            {error}
          </div>
        )}

        <div className="flex p-1 bg-gray-100 rounded-xl mb-8">
          <button
            type="button"
            className={`flex-1 py-2.5 text-sm font-semibold rounded-lg flex items-center justify-center gap-2 transition-all ${
              role === 'student' ? 'bg-white shadow-md text-primary-600' : 'text-gray-500 hover:text-dark hover:bg-gray-200/50'
            }`}
            onClick={() => setRole('student')}
          >
            <User size={18} />
            I am a Student
          </button>
          <button
            type="button"
            className={`flex-1 py-2.5 text-sm font-semibold rounded-lg flex items-center justify-center gap-2 transition-all ${
              role === 'recruiter' ? 'bg-white shadow-md text-primary-600' : 'text-gray-500 hover:text-dark hover:bg-gray-200/50'
            }`}
            onClick={() => setRole('recruiter')}
          >
            <Briefcase size={18} />
            I am a Recruiter
          </button>
        </div>

        <form onSubmit={handleSubmit} className="space-y-4">
          <div>
            <label className="block text-sm font-semibold text-gray-700 mb-1.5 ml-1">Full Name</label>
            <div className="relative">
              <User className="absolute left-4 top-1/2 -translate-y-1/2 text-gray-400" size={20} />
              <input
                type="text"
                name="name"
                value={formData.name}
                onChange={handleChange}
                className="input-field pl-12"
                placeholder="John Doe"
                required
              />
            </div>
          </div>

          <div>
            <label className="block text-sm font-semibold text-gray-700 mb-1.5 ml-1">Email Address</label>
            <div className="relative">
              <Mail className="absolute left-4 top-1/2 -translate-y-1/2 text-gray-400" size={20} />
              <input
                type="email"
                name="email"
                value={formData.email}
                onChange={handleChange}
                className="input-field pl-12"
                placeholder="you@example.com"
                required
              />
            </div>
          </div>
          
          <div>
            <label className="block text-sm font-semibold text-gray-700 mb-1.5 ml-1">Password</label>
            <div className="relative">
              <Lock className="absolute left-4 top-1/2 -translate-y-1/2 text-gray-400" size={20} />
              <input
                type="password"
                name="password"
                value={formData.password}
                onChange={handleChange}
                className="input-field pl-12"
                placeholder="••••••••"
                required
              />
            </div>
          </div>

          {role === 'student' && (
             <div>
               <label className="block text-sm font-semibold text-gray-700 mb-1.5 ml-1">Phone Number</label>
               <div className="relative">
                 <Phone className="absolute left-4 top-1/2 -translate-y-1/2 text-gray-400" size={20} />
                 <input
                   type="text"
                   name="phone"
                   value={formData.phone}
                   onChange={handleChange}
                   className="input-field pl-12"
                   placeholder="+1 234 567 8900"
                 />
               </div>
             </div>
          )}

          {role === 'recruiter' && (
            <>
              <div>
                <label className="block text-sm font-semibold text-gray-700 mb-1.5 ml-1">Company Name</label>
                <div className="relative">
                  <Briefcase className="absolute left-4 top-1/2 -translate-y-1/2 text-gray-400" size={20} />
                  <input
                    type="text"
                    name="companyName"
                    value={formData.companyName}
                    onChange={handleChange}
                    className="input-field pl-12"
                    placeholder="Acme Corp"
                    required
                  />
                </div>
              </div>
              <div>
                <label className="block text-sm font-semibold text-gray-700 mb-1.5 ml-1">Website URL</label>
                <div className="relative">
                  <Globe className="absolute left-4 top-1/2 -translate-y-1/2 text-gray-400" size={20} />
                  <input
                    type="url"
                    name="companyWebsite"
                    value={formData.companyWebsite}
                    onChange={handleChange}
                    className="input-field pl-12"
                    placeholder="https://acme.com"
                  />
                </div>
              </div>
              <div>
                <label className="block text-sm font-semibold text-gray-700 mb-1.5 ml-1">Company Logo</label>
                <input
                  type="file"
                  accept="image/*"
                  onChange={handleFileChange}
                  className="w-full text-sm text-gray-500 file:mr-4 file:py-2 file:px-4 file:rounded-xl file:border-0 file:text-sm file:font-semibold file:bg-primary-50 file:text-primary-700 hover:file:bg-primary-100 transition"
                />
              </div>
            </>
          )}

          <button disabled={loading} type="submit" className="btn-primary w-full flex items-center justify-center gap-2 mt-4 disabled:bg-primary-400">
            {loading ? 'Creating Account...' : <>Create Account <UserPlus size={18} /></>}
          </button>
        </form>

        <div className="mt-8 text-center text-sm text-gray-600">
          Already have an account?{' '}
          <Link to="/login" className="text-primary-600 font-semibold hover:underline">
            Sign in
          </Link>
        </div>
      </div>
    </div>
  );
};

export default Register;
