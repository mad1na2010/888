import React, { useState, useEffect } from 'react';
import { useDebounce } from '../hooks/useDebounce';

const MusicSearch = () => {
  const [query, setQuery] = useState('');
  const [results, setResults] = useState([]);
  const debouncedQuery = useDebounce(query, 500);

  useEffect(() => {
    if (debouncedQuery) {
      fetch(`https://itunes.apple.com/search?term=${debouncedQuery}&limit=10`)
        .then(res => res.json())
        .then(data => setResults(data.results || []))
        .catch(err => console.error("Xato:", err));
    }
  }, [debouncedQuery]);

  return (
    <div className="bg-white border border-slate-200 rounded-3xl shadow-sm hover:shadow-xl transition-shadow duration-500 overflow-hidden">
      <div className="p-8">
        <div className="flex items-center justify-between mb-8">
          <h2 className="text-2xl font-bold text-slate-800">Musiqa Olami</h2>
          <span className="px-3 py-1 bg-indigo-50 text-indigo-600 text-xs font-bold rounded-full uppercase tracking-wider">Live Search</span>
        </div>
        
        <div className="relative group">
          <input
            type="text"
            className="w-full pl-12 pr-4 py-4 bg-slate-50 border border-slate-200 rounded-2xl outline-none focus:ring-4 focus:ring-indigo-500/10 focus:border-indigo-500 transition-all text-lg"
            placeholder="Qo'shiq yoki artist nomini kiriting..."
            value={query}
            onChange={(e) => setQuery(e.target.value)}
          />
          <span className="absolute left-4 top-1/2 -translate-y-1/2 text-2xl">🔍</span>
        </div>

        <div className="mt-8 grid grid-cols-1 md:grid-cols-2 gap-4 max-h-[500px] overflow-y-auto pr-2 custom-scrollbar">
          {results.length > 0 ? (
            results.map((track) => (
              <div key={track.trackId} className="flex items-center gap-4 p-4 bg-slate-50 rounded-2xl border border-transparent hover:border-indigo-200 hover:bg-white transition-all group cursor-pointer">
                <img 
                  src={track.artworkUrl100} 
                  alt="cover" 
                  className="w-16 h-16 rounded-xl shadow-md group-hover:scale-105 transition-transform" 
                />
                <div className="flex flex-col overflow-hidden">
                  <span className="font-bold text-slate-800 line-clamp-1">{track.trackName}</span>
                  <span className="text-sm text-slate-500 truncate">{track.artistName}</span>
                </div>
              </div>
            ))
          ) : (
            <p className="col-span-2 text-center text-slate-400 py-10 italic">Izlashni boshlang...</p>
          )}
        </div>
      </div>
    </div>
  );
}; // <--- Mana shu yopuvchi qavs sizda tushib qolgan edi

export default MusicSearch; // <--- Bu ham juda muhim