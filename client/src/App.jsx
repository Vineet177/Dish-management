import React from 'react';
import './App.css';
import { DishProvider } from './context/DishContext';
import Header from './components/common/Header';
import Dashboard from './pages/Dashboard';

/**
 * ROOT: App Component
 * Main application wrapper with context provider
 */

function App() {
  return (
    <DishProvider>
      <div className="App min-h-screen bg-gradient-to-br from-slate-900 via-slate-800 to-slate-900">
        <Header />
        <Dashboard />
      </div>
    </DishProvider>
  );
}

export default App;
