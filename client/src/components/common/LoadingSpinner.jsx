import React from 'react';

/**
 * COMPONENT: LoadingSpinner
 * Loading indicator
 */

const LoadingSpinner = ({ message = 'Loading...' }) => {
  return (
    <div className="flex flex-col items-center justify-center py-12">
      <div className="relative w-16 h-16 mb-4">
        <div className="absolute inset-0 rounded-full border-4 border-slate-700"></div>
        <div className="absolute inset-0 rounded-full border-4 border-transparent border-t-orange-500 border-r-orange-500 animate-spin"></div>
      </div>
      <p className="text-slate-300 text-lg font-medium">{message}</p>
    </div>
  );
};

export default LoadingSpinner;
