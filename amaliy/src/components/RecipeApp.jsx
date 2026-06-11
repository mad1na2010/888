// components/RecipeApp.jsx
import React, { useState, useMemo, useCallback } from 'react';

const DUMMY_RECIPES = [
  { id: 1, name: 'Palov', category: 'Milliy', img: '🥘' },
  { id: 2, name: 'Margherita Pizza', category: 'Fast Food', img: '🍕' },
  { id: 3, name: 'Qovurma', category: 'Milliy', img: '🍖' },
  { id: 4, name: 'Cheeseburger', category: 'Fast Food', img: '🍔' },
];

const RecipeApp = () => {
  const [filter, setFilter] = useState('Hammasi');

  const handleFilter = useCallback((cat) => setFilter(cat), []);

  const filteredRecipes = useMemo(() => {
    return filter === 'Hammasi' ? DUMMY_RECIPES : DUMMY_RECIPES.filter(r => r.category === filter);
  }, [filter]);

  return (
    <div className="p-6 bg-white rounded-[2rem] shadow-xl border border-gray-100">
      <h2 className="text-2xl font-black text-gray-800 mb-6 flex items-center gap-2">
        <span className="p-2 bg-orange-100 rounded-lg">🍽</span> Food Menu
      </h2>
      
      <div className="flex gap-2 mb-8 p-1 bg-gray-100 rounded-2xl">
        {['Hammasi', 'Milliy', 'Fast Food'].map(cat => (
          <button 
            key={cat} 
            onClick={() => handleFilter(cat)}
            className={`flex-1 py-2 px-4 rounded-xl text-sm font-bold transition-all ${filter === cat ? 'bg-white text-orange-500 shadow-md' : 'text-gray-500 hover:text-gray-700'}`}
          >
            {cat}
          </button>
        ))}
      </div>

      <div className="grid grid-cols-2 gap-4">
        {filteredRecipes.map(recipe => (
          <div key={recipe.id} className="group p-4 bg-gray-50 rounded-2xl hover:bg-orange-500 transition-all cursor-pointer border border-transparent hover:border-orange-200 shadow-sm">
            <div className="text-4xl mb-3 group-hover:scale-125 transition-transform">{recipe.img}</div>
            <h3 className="font-bold text-gray-800 group-hover:text-white transition-colors">{recipe.name}</h3>
            <p className="text-xs text-gray-400 group-hover:text-orange-100 uppercase font-black">{recipe.category}</p>
          </div>
        ))}
      </div>
    </div>
  );
};

export default RecipeApp;