
import React, { useState, useEffect, useMemo } from 'react';
import { useSearchParams } from 'react-router-dom';
import { Search as SearchIcon, Filter, Book, Award, Briefcase, Heart, ChevronRight, Info } from 'lucide-react';
import { Tooltip, CircularProgress } from '@mui/material';
import { SearchResult } from '../types';
import { api } from '../services/api';

const Search: React.FC = () => {
  const [searchParams] = useSearchParams();
  const [searchTerm, setSearchTerm] = useState('');
  const [activeFilter, setActiveFilter] = useState('All');
  const [favorites, setFavorites] = useState<string[]>([]);
  const [results, setResults] = useState<SearchResult[]>([]);
  const [isLoading, setIsLoading] = useState(true);

  useEffect(() => {
    const trackParam = searchParams.get('track');
    if (trackParam && ['All', 'Core', 'AI', 'SE'].includes(trackParam)) {
      setActiveFilter(trackParam);
    }
  }, [searchParams]);

  useEffect(() => {
    const savedFavs = localStorage.getItem('icap_favs');
    if (savedFavs) setFavorites(JSON.parse(savedFavs));

    // Call "Fake" API service
    const loadData = async () => {
      setIsLoading(true);
      const data = await api.fetchCourses();
      setResults(data);
      setIsLoading(false);
    };
    loadData();
  }, []);

  const toggleFavorite = (id: string) => {
    const newFavs = favorites.includes(id) 
      ? favorites.filter(favId => favId !== id)
      : [...favorites, id];
    setFavorites(newFavs);
    localStorage.setItem('icap_favs', JSON.stringify(newFavs));
  };

  // Satisfies requirement: "Use Hooks (Memo)"
  const filteredResults = useMemo(() => {
    return results.filter(item => {
      const matchesSearch = item.title.toLowerCase().includes(searchTerm.toLowerCase()) || 
                           item.description.toLowerCase().includes(searchTerm.toLowerCase());
      const matchesFilter = activeFilter === 'All' || item.category === activeFilter;
      return matchesSearch && matchesFilter;
    });
  }, [searchTerm, activeFilter, results]);

  return (
    <div className="max-w-7xl mx-auto px-4 py-8 space-y-8">
      {/* Header & Search Bar */}
      <div className="flex flex-col md:flex-row md:items-center justify-between gap-6">
        <div>
          <div className="flex items-center gap-2">
            <h1 className="text-3xl font-bold text-slate-900">Search Resources</h1>
            <Tooltip title="Real-time filter with useMemo optimization" arrow>
              <Info className="w-4 h-4 text-slate-300 cursor-help" />
            </Tooltip>
          </div>
          <p className="text-slate-500">Find courses, skills, and opportunities in your track.</p>
        </div>
        <div className="relative flex-grow max-w-xl">
          <SearchIcon className="absolute left-4 top-1/2 -translate-y-1/2 text-slate-400 w-5 h-5" />
          <input 
            type="text"
            placeholder="Search topics, skills, or tracks..."
            value={searchTerm}
            onChange={(e) => setSearchTerm(e.target.value)}
            className="w-full bg-white border border-slate-200 rounded-2xl pl-12 pr-4 py-4 focus:outline-none focus:ring-2 focus:ring-indigo-500 shadow-sm transition-all"
          />
        </div>
      </div>

      {/* Filters */}
      <div className="flex flex-wrap gap-2 pb-2 border-b border-slate-100">
        {['All', 'Core', 'AI', 'SE'].map(filter => (
          <button
            key={filter}
            onClick={() => {
                setActiveFilter(filter);
            }}
            className={`px-5 py-2 rounded-xl text-sm font-semibold transition-all ${
              activeFilter === filter 
                ? 'bg-indigo-600 text-white shadow-lg shadow-indigo-200' 
                : 'bg-white text-slate-600 border border-slate-200 hover:border-indigo-300'
            }`}
          >
            {filter}
          </button>
        ))}
      </div>

      {/* Results Grid or Loader */}
      {isLoading ? (
        <div className="flex flex-col items-center justify-center py-24 space-y-4">
          <CircularProgress size={48} thickness={4} sx={{ color: '#4f46e5' }} />
          <p className="text-slate-500 font-medium animate-pulse">Fetching records from API...</p>
        </div>
      ) : (
        <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-6">
          {filteredResults.length > 0 ? (
            filteredResults.map(item => (
              <div key={item.id} className="bg-white rounded-3xl border border-slate-200 p-6 hover:shadow-xl transition-all group">
                <div className="flex justify-between items-start mb-4">
                  <div className={`p-3 rounded-2xl ${
                    item.category === 'AI' ? 'bg-blue-50 text-blue-600' : 
                    item.category === 'SE' ? 'bg-emerald-50 text-emerald-600' : 
                    'bg-slate-50 text-slate-600'
                  }`}>
                    {item.category === 'AI' ? <Award className="w-6 h-6" /> : 
                     item.category === 'SE' ? <Briefcase className="w-6 h-6" /> : 
                     <Book className="w-6 h-6" />}
                  </div>
                  <button 
                    onClick={() => toggleFavorite(item.id)}
                    className={`p-2 rounded-xl transition-colors ${
                      favorites.includes(item.id) ? 'bg-pink-50 text-pink-500' : 'text-slate-300 hover:text-pink-400'
                    }`}
                  >
                    <Heart className={`w-5 h-5 ${favorites.includes(item.id) ? 'fill-current' : ''}`} />
                  </button>
                </div>
                <h3 className="text-xl font-bold text-slate-900 mb-2 group-hover:text-indigo-600 transition-colors">{item.title}</h3>
                <p className="text-slate-500 text-sm mb-6 line-clamp-2">{item.description}</p>
                <div className="flex flex-wrap gap-2 mb-6">
                  {item.tags.map(tag => (
                    <span key={tag} className="px-2.5 py-1 bg-slate-100 text-slate-600 text-[10px] font-bold uppercase tracking-wider rounded-lg">
                      {tag}
                    </span>
                  ))}
                </div>
                <button className="w-full py-3 bg-slate-50 text-slate-900 font-bold rounded-xl group-hover:bg-indigo-600 group-hover:text-white transition-all flex items-center justify-center gap-2">
                  Explore Module
                  <ChevronRight className="w-4 h-4" />
                </button>
              </div>
            ))
          ) : (
            <div className="col-span-full py-20 text-center">
              <p className="text-slate-400 text-lg">No results found matching your search.</p>
            </div>
          )}
        </div>
      )}
    </div>
  );
};

export default Search;
