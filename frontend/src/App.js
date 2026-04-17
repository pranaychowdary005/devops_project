import React from 'react';
import { BrowserRouter as Router, Routes, Route, Navigate } from 'react-router-dom';
import { AuthProvider } from './context/AuthContext';
import Layout from './components/Layout';
import Home from './pages/Home';
import Login from './pages/Login';
import Register from './pages/Register';
import JobDetail from './pages/JobDetail';
import StudentDashboard from './pages/Dashboards/StudentDashboard';
import RecruiterDashboard from './pages/Dashboards/RecruiterDashboard';
import ApplicantsPage from './pages/Dashboards/ApplicantsPage';

function App() {
  return (
    <AuthProvider>
      <Router>
        <Routes>
          <Route path="/" element={<Layout />}>
            <Route index element={<Home />} />
            <Route path="login" element={<Login />} />
            <Route path="register" element={<Register />} />
            <Route path="jobs/:id" element={<JobDetail />} />
            <Route path="student/dashboard" element={<StudentDashboard />} />
            <Route path="recruiter/dashboard" element={<RecruiterDashboard />} />
            <Route path="recruiter/jobs/:jobId/applicants" element={<ApplicantsPage />} />
            <Route path="*" element={<Navigate to="/" replace />} />
          </Route>
        </Routes>
      </Router>
    </AuthProvider>
  );
}

export default App;