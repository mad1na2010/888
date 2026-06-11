import React from 'react';
import MusicSearch from './components/MusicSearch';
import CurrencyConverter from './components/CurrencyConverter';
import RecipeApp from './components/RecipeApp';

function App() {
  return (
    <div className="min-h-screen bg-[#f8fafc] text-slate-900 font-sans selection:bg-indigo-100">
      {/* Yuqori Menu (Navbar) */}
      <nav className="sticky top-0 z-50 bg-white/80 backdrop-blur-md border-b border-slate-200">
        <div className="max-w-7xl mx-auto px-6 h-16 flex items-center justify-between">
          <div className="flex items-center gap-2">
            <div className="w-8 h-8 bg-indigo-600 rounded-lg flex items-center justify-center text-white font-bold">G</div>
            <span className="text-xl font-bold tracking-tight">Gemini<span className="text-indigo-600">Studio</span></span>
          </div>
          <div className="hidden md:flex gap-6 text-sm font-medium text-slate-600">
            <a href="#" className="hover:text-indigo-600 transition">Musiqa</a>
            <a href="#" className="hover:text-indigo-600 transition">Konvertor</a>
            <a href="#" className="hover:text-indigo-600 transition">Retseptlar</a>
          </div>
        </div>
      </nav>

      {/* Asosiy qism */}
      <main className="max-w-7xl mx-auto px-6 py-12">
        <div className="mb-12">
          <h1 className="text-4xl font-extrabold text-slate-900 tracking-tight mb-2">Multi-Tools Platform</h1>
          <p className="text-slate-500 text-lg">Barcha kerakli vositalar bir joyda jamlangan.</p>
        </div>
        
        {/* Responsive Grid - Orasi ochiq va chiroyli */}
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-start">
          
          {/* Chap taraf: Musiqa (Kattaroq) */}
          <div className="lg:col-span-8">
            <MusicSearch />
          </div>

          {/* O'ng taraf: Konvertor va Retsept (Vertikal) */}
          <div className="lg:col-span-4 space-y-8">
            <CurrencyConverter />
            <RecipeApp />
          </div>

        </div>
      </main>
    </div>
  );
}

export default App;