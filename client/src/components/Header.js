import React from 'react';

const Header = () => {
  return (
    <header className="bg-gradient-to-r from-slate-800 to-slate-900 border-b border-slate-700 shadow-lg">
      <div className="container mx-auto px-4 py-6">
        <div className="flex items-center justify-between">
          <div className="flex items-center gap-3">
            <div className="w-10 h-10 bg-gradient-to-br from-orange-500 to-red-500 rounded-lg flex items-center justify-center">
              <span className="text-xl font-bold text-white">🍽️</span>
            </div>
            <h1 className="text-2xl font-bold text-white">Dish Manager</h1>
          </div>
          <div className="text-sm text-slate-400">
            <span className="bg-slate-700 px-3 py-1 rounded-full inline-block">
              🟢 Live Updates Active
            </span>
          </div>
        </div>
      </div>
    </header>
  );
};

export default Header;
