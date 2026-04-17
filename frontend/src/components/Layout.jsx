import React from 'react';
import Navbar from './Navbar';
import { Outlet } from 'react-router-dom';

const Layout = () => {
  return (
    <div className="min-h-screen flex flex-col font-sans">
      <Navbar />
      <main className="flex-1 w-full flex flex-col relative z-0">
        <div className="absolute top-0 inset-x-0 h-96 bg-gradient-to-b from-primary-50 to-secondary -z-10" />
        <div className="max-w-7xl mx-auto w-full px-6 py-8 flex-1 flex flex-col">
          <Outlet />
        </div>
      </main>
      <footer className="py-8 text-center text-gray-500 text-sm border-t border-gray-200 mt-auto bg-white/50">
        <p>&copy; {new Date().getFullYear()} JobPortal. Designed for the Future of Work.</p>
      </footer>
    </div>
  );
};

export default Layout;
