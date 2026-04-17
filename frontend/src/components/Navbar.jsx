import React from 'react';
import { Link, useNavigate } from 'react-router-dom';
import { useAuth } from '../context/AuthContext';
import { Briefcase, LogOut } from 'lucide-react';

const Navbar = () => {
  const navigate = useNavigate();
  const { currentUser: loggedInUser, logout } = useAuth();

  const handleLogout = () => {
    logout();
    navigate('/login');
  };

  return (
    <nav className="glass sticky top-0 z-50 px-6 py-4">
      <div className="max-w-7xl mx-auto flex justify-between items-center">
        <Link to="/" className="flex items-center gap-2 group">
          <div className="w-10 h-10 rounded-xl bg-primary-600 flex items-center justify-center text-white group-hover:bg-primary-700 transition">
            <Briefcase size={22} />
          </div>
          <span className="text-2xl font-bold text-dark group-hover:text-primary-600 transition tracking-tight">
            JobPortal
          </span>
        </Link>
        
        <div className="flex gap-4 items-center">
          {loggedInUser ? (
            <div className="flex items-center gap-6">
              <Link 
                to={loggedInUser.role === 'student' ? '/student/dashboard' : '/recruiter/dashboard'}
                className="text-sm font-semibold text-primary-600 hover:text-primary-700 transition"
              >
                Dashboard
              </Link>
              
              <div className="flex items-center gap-4 border-l border-gray-200 pl-6">
                <span className="text-sm font-medium text-gray-600 hidden sm:block">
                  Hey, <span className="text-dark font-semibold">{loggedInUser.name}</span>
                </span>
                <button 
                  onClick={handleLogout}
                  className="flex items-center gap-2 px-4 py-2 text-sm font-medium text-red-600 hover:bg-red-50 rounded-lg transition"
                >
                  <LogOut size={16} />
                  Logout
                </button>
              </div>
            </div>
          ) : (
            <div className="flex items-center gap-3">
              <Link to="/login" className="px-4 py-2 text-sm font-medium text-gray-700 hover:text-dark hover:bg-gray-100 rounded-lg transition">
                Sign in
              </Link>
              <Link to="/register" className="btn-primary py-2 px-5 text-sm">
                Register
              </Link>
            </div>
          )}
        </div>
      </div>
    </nav>
  );
};

export default Navbar;
