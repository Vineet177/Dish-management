import React from 'react';

/**
 * COMPONENT: Header
 * Top navigation bar
 */

const Header = () => {
  return (
    <header className="bg-gradient-to-r from-slate-800 to-slate-900 border-b border-slate-700 shadow-lg sticky top-0 z-50">
      <div className="container mx-auto px-4 py-6">
        <div className="flex items-center justify-between">
          {/* Logo and Title */}
          <div className="flex items-center gap-3">
            <div className="w-10 h-10 bg-gradient-to-br from-orange-500 to-red-500 rounded-lg flex items-center justify-center shadow-lg">
              <span className="text-xl font-bold text-white">🍽️</span>
            </div>
            <div>
              <h1 className="text-2xl font-bold text-white">Dish Manager</h1>
            </div>
          </div>

          {/* Status Badge */}
          <div className="flex items-center gap-2">
            <div className="w-2 h-2 bg-green-500 rounded-full animate-pulse"></div>
            <span className="text-sm text-slate-300 font-medium">Live Updates Active</span>
          </div>
        </div>
      </div>
    </header>
  );
};

export default Header;
