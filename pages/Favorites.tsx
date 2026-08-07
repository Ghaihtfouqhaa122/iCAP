
import React, { useState, useEffect } from 'react';
import { Link } from 'react-router-dom';
import { Heart, Trash2, ArrowRight, Bookmark } from 'lucide-react';
import { MOCK_COURSES } from '../services/api';

const Favorites: React.FC = () => {
  const [favoriteIds, setFavoriteIds] = useState<string[]>([]);
  
  useEffect(() => {
    const savedFavs = localStorage.getItem('icap_favs');
    if (savedFavs) setFavoriteIds(JSON.parse(savedFavs));
  }, []);

  const removeFavorite = (id: string) => {
    const newFavs = favoriteIds.filter(favId => favId !== id);
    setFavoriteIds(newFavs);
    localStorage.setItem('icap_favs', JSON.stringify(newFavs));
  };

  const favoriteItems = MOCK_COURSES.filter(item => favoriteIds.includes(item.id));

  return (
    <div className="max-w-5xl mx-auto px-4 py-12">
      <div className="flex items-center gap-4 mb-12">
        <div className="p-4 bg-pink-50 rounded-2xl text-pink-600"><Heart className="w-8 h-8 fill-current" /></div>
        <div>
          <h1 className="text-3xl font-bold text-slate-900">Your Favorites</h1>
          <p className="text-slate-500">Access your saved learning modules and track resources.</p>
        </div>
      </div>

      <div className="space-y-4">
        {favoriteItems.length > 0 ? (
          favoriteItems.map(item => (
            <div key={item.id} className="bg-white border border-slate-200 rounded-3xl p-6 flex flex-col md:flex-row md:items-center gap-6 hover:shadow-lg transition-all">
              <div className="flex-1">
                <h3 className="text-xl font-bold text-slate-900 mb-1">{item.title}</h3>
                <p className="text-slate-500 text-sm">{item.description}</p>
              </div>
              <div className="flex items-center gap-3">
                <button className="px-6 py-2.5 bg-indigo-600 text-white font-semibold rounded-xl hover:bg-indigo-700 flex items-center gap-2">Continue <ArrowRight className="w-4 h-4" /></button>
                <button onClick={() => removeFavorite(item.id)} className="p-3 text-slate-400 hover:text-red-500 hover:bg-red-50 rounded-xl transition-all"><Trash2 className="w-5 h-5" /></button>
              </div>
            </div>
          ))
        ) : (
          <div className="text-center py-24 bg-slate-50 rounded-[40px] border-2 border-dashed border-slate-200">
            <Bookmark className="w-16 h-16 text-slate-200 mx-auto mb-4" />
            <h3 className="text-xl font-bold text-slate-400">No favorites yet</h3>
            <Link to="/search" className="text-indigo-600 font-bold hover:underline">Go to Search</Link>
          </div>
        )}
      </div>
    </div>
  );
};

export default Favorites;
