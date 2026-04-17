import React from 'react';
import { Search, MapPin } from 'lucide-react';

const SearchBar = ({ onSearch }) => {
  const handleSubmit = (e) => {
    e.preventDefault();
    const query = e.target.query.value;
    const location = e.target.location.value;
    onSearch(query, location);
  };

  return (
    <form onSubmit={handleSubmit} className="glass p-2 rounded-2xl flex flex-col md:flex-row gap-2 max-w-4xl mx-auto shadow-2xl relative z-10">
      <div className="flex-1 flex items-center bg-white/60 rounded-xl px-4 py-3 relative group focus-within:bg-white transition-colors">
        <Search className="text-primary-500 mr-3" size={24} />
        <input 
          type="text" 
          name="query"
          placeholder="Job title, keywords, or company" 
          className="bg-transparent border-none outline-none w-full text-dark placeholder-gray-400 font-medium"
        />
      </div>
      
      <div className="w-px bg-gray-200 hidden md:block my-2" />
      
      <div className="flex-1 flex items-center bg-white/60 rounded-xl px-4 py-3 relative group focus-within:bg-white transition-colors">
        <MapPin className="text-primary-500 mr-3" size={24} />
        <input 
          type="text" 
          name="location"
          placeholder="City, state, or 'Remote'" 
          className="bg-transparent border-none outline-none w-full text-dark placeholder-gray-400 font-medium"
        />
      </div>
      
      <button type="submit" className="btn-primary py-3 px-8 text-lg rounded-xl flex items-center justify-center gap-2">
        Search <span className="hidden md:inline">Jobs</span>
      </button>
    </form>
  );
};

export default SearchBar;
