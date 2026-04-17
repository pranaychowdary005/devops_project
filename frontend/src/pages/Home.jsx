import React, { useState, useEffect } from 'react';
import SearchBar from '../components/SearchBar';
import JobCard from '../components/JobCard';
import api from '../api';
import { Loader2 } from 'lucide-react';

const Home = () => {
  const [jobs, setJobs] = useState([]);
  const [loading, setLoading] = useState(true);
  const [searchParams, setSearchParams] = useState({ query: '', location: '' });

  const fetchJobs = async (search = '', location = '') => {
    setLoading(true);
    try {
      const response = await api.get('/jobs', {
        params: { search, location }
      });
      setJobs(response.data);
    } catch (error) {
      console.error("Error fetching jobs:", error);
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    fetchJobs();
  }, []);

  const handleSearch = (query, location) => {
    setSearchParams({ query, location });
    fetchJobs(query, location);
  };

  return (
    <div className="flex flex-col gap-12 pb-16">
      <section className="text-center pt-12 pb-8">
        <div className="inline-block px-4 py-1.5 rounded-full bg-primary-100/50 text-primary-700 font-semibold text-sm mb-6 border border-primary-200/50">
          ✨ Over 10,000+ top companies hiring
        </div>
        <h1 className="text-5xl md:text-7xl font-extrabold text-dark tracking-tight mb-6 leading-tight">
          Find your <span className="text-transparent bg-clip-text bg-gradient-to-r from-primary-600 to-primary-400">dream job</span> <br className="hidden md:block"/> today.
        </h1>
        <p className="text-xl text-gray-600 max-w-2xl mx-auto mb-10 leading-relaxed">
          Discover opportunities tailored for you. Whether you're a student seeking an internship or a professional looking for the next big step.
        </p>
        <SearchBar onSearch={handleSearch} />
      </section>

      <section>
        <div className="flex justify-between items-end mb-8">
          <div>
            <h2 className="text-3xl font-bold text-dark tracking-tight">
              {searchParams.query || searchParams.location ? 'Search Results' : 'Recommended Jobs'}
            </h2>
            <p className="text-gray-500 mt-2 font-medium">Showing {jobs.length} open positions</p>
          </div>
        </div>
        
        {loading ? (
          <div className="flex justify-center items-center py-20">
            <Loader2 className="w-10 h-10 text-primary-600 animate-spin" />
          </div>
        ) : jobs.length > 0 ? (
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
            {jobs.map(job => (
              <JobCard key={job._id} job={job} />
            ))}
          </div>
        ) : (
          <div className="text-center py-20 glass rounded-3xl border-dashed">
            <div className="text-6xl mb-4">🔍</div>
            <h3 className="text-2xl font-bold text-dark mb-2">No jobs found</h3>
            <p className="text-gray-500 max-w-md mx-auto">We couldn't find any jobs matching your criteria. Try adjusting your search keywords or location.</p>
            <button 
              onClick={() => handleSearch('', '')}
              className="mt-6 px-6 py-2 bg-primary-100 text-primary-700 font-semibold rounded-lg hover:bg-primary-200 transition"
            >
              Clear Filters
            </button>
          </div>
        )}
      </section>
    </div>
  );
};

export default Home;
